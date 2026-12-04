<?php
/**
 * ONFIRE - GESTIÓN DE PEDIDOS (CHECKOUT + PANEL ADMIN + PORTAL CLIENTE)
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_hubspot.php';
require_once __DIR__ . '/_whatsapp.php';

$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $user = requireAuth();
    if (($user['role'] ?? '') === 'ADMIN') {
        $rows = $pdo->query('SELECT * FROM orders ORDER BY id DESC')->fetchAll();
    } else {
        $stmt = $pdo->prepare('SELECT * FROM orders WHERE LOWER(customer_email) = ? ORDER BY id DESC');
        $stmt->execute([strtolower((string)$user['email'])]);
        $rows = $stmt->fetchAll();
    }
    jsonResponse(['success' => true, 'orders' => array_map('formatOrderRow', $rows)]);
}

if ($method === 'POST') {
    $data = getJsonBody();
    $customer = $data['customer'] ?? [];
    $items = $data['items'] ?? [];
    $shipping = $data['shipping'] ?? [];
    $tax = $data['tax'] ?? [];

    $email = strtolower(trim((string)($customer['email'] ?? '')));
    if ($email === '' || empty($items) || !is_array($items)) {
        jsonResponse(['success' => false, 'error' => 'Datos de pedido incompletos.'], 400);
    }

    // Recalcular subtotal con precios reales desde MySQL cuando existan
    $subtotal = 0.0;
    $validatedItems = [];
    foreach ($items as $item) {
        $prodId = (string)($item['id'] ?? '');
        $qty = max(1, (int)($item['quantity'] ?? 1));
        $pStmt = $pdo->prepare('SELECT id, name, brand, price, thumbnail, stock FROM products WHERE id = ? LIMIT 1');
        $pStmt->execute([$prodId]);
        $prodRow = $pStmt->fetch();

        $unitPrice = $prodRow && $prodRow['price'] !== null
            ? (float)$prodRow['price']
            : max(0.0, (float)($item['price'] ?? 0));

        $subtotal += ($unitPrice * $qty);
        $validatedItems[] = [
            'id' => $prodRow ? $prodRow['id'] : $prodId,
            'name' => $prodRow ? $prodRow['name'] : (string)($item['name'] ?? 'Producto'),
            'brand' => $prodRow ? $prodRow['brand'] : (string)($item['brand'] ?? 'OnFire'),
            'price' => round($unitPrice, 2),
            'quantity' => $qty,
            'thumbnail' => $prodRow ? $prodRow['thumbnail'] : (string)($item['thumbnail'] ?? 'assets/images/prod-dod-220.svg')
        ];

        // Descontar stock si existe producto en BD
        if ($prodRow) {
            $newStock = max(0, ((int)$prodRow['stock']) - $qty);
            $updStock = $pdo->prepare('UPDATE products SET stock = ?, in_stock = ? WHERE id = ?');
            $updStock->execute([$newStock, $newStock > 0 ? 1 : 0, $prodRow['id']]);
        }
    }

    $shippingCost = round((float)($data['shippingCost'] ?? 0), 2);
    $taxes = round($subtotal * 0.15, 2); // IVA 15% Ecuador
    $total = round($subtotal + $shippingCost + $taxes, 2);

    $orderNumber = trim((string)($data['orderNumber'] ?? '')) ?: ('ONF-' . random_int(1000, 9999));
    $orderDate = trim((string)($data['date'] ?? '')) ?: date('d/m/Y H:i');
    $paymentMethod = trim((string)($data['paymentMethod'] ?? 'Transferencia Bancaria'));
    $isTransfer = stripos($paymentMethod, 'transferencia') !== false;
    $paymentStatus = $data['paymentStatus'] ?? ($isTransfer ? 'Pago pendiente' : 'Pagado');
    $status = $data['status'] ?? 'Nuevo';
    $receiptUrl = !empty($data['receiptUrl']) ? trim((string)$data['receiptUrl']) : null;
    $user = currentUser();

    $ins = $pdo->prepare(
        'INSERT INTO orders (order_number, user_id, customer_email, customer_json, shipping_json, tax_json, payment_method, payment_status, status, receipt_url, items_json, subtotal, shipping_cost, taxes, total, order_date)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $ins->execute([
        $orderNumber,
        $user ? $user['id'] : null,
        $email,
        json_encode($customer, JSON_UNESCAPED_UNICODE),
        json_encode($shipping, JSON_UNESCAPED_UNICODE),
        json_encode($tax, JSON_UNESCAPED_UNICODE),
        $paymentMethod,
        $paymentStatus,
        $status,
        $receiptUrl,
        json_encode($validatedItems, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        round($subtotal, 2),
        $shippingCost,
        $taxes,
        $total,
        $orderDate
    ]);

    // Sincronizar o crear cliente en directorio CRM
    $fullName = trim((string)($customer['firstName'] ?? '') . ' ' . (string)($customer['lastName'] ?? '')) ?: $email;
    $company = trim((string)($customer['company'] ?? '')) ?: 'Particular';
    $phone = trim((string)($customer['phone'] ?? ''));
    $city = trim((string)($shipping['city'] ?? 'Guayaquil'));
    $address = trim((string)($shipping['address'] ?? ''));
    $shortDate = explode(' ', $orderDate)[0];

    $cStmt = $pdo->prepare('SELECT * FROM customers WHERE LOWER(email) = ? LIMIT 1');
    $cStmt->execute([$email]);
    $existingCust = $cStmt->fetch();

    if ($existingCust) {
        $updC = $pdo->prepare(
            'UPDATE customers SET orders_count = orders_count + 1, total_spent = total_spent + ?, last_order = ? WHERE id = ?'
        );
        $updC->execute([$total, $shortDate, $existingCust['id']]);
    } else {
        $custId = 'CLI-' . random_int(100, 999) . '-' . bin2hex(random_bytes(2));
        $insC = $pdo->prepare(
            'INSERT INTO customers (id, name, company, email, phone, city, address, status, customer_type, orders_count, total_spent, last_order, notes)
             VALUES (?, ?, ?, ?, ?, ?, ?, "Activo", "Cliente Online", 1, ?, ?, "Registrado automáticamente a través de compra en línea.")'
        );
        $insC->execute([$custId, $fullName, $company, $email, $phone, $city, $address, $total, $shortDate]);
    }

    logActivity($pdo, "Nuevo pedido recibido: #$orderNumber por $$total USD", $fullName);

    $fetch = $pdo->prepare('SELECT * FROM orders WHERE order_number = ? LIMIT 1');
    $fetch->execute([$orderNumber]);
    $saved = $fetch->fetch();

    if ($saved) {
        $formattedOrder = formatOrderRow($saved);
        hubspotSafeRun(static function () use ($formattedOrder): void {
            hubspotSyncOrder($formattedOrder);
        });
        whatsappSafeRun(static function () use ($formattedOrder): void {
            whatsappNotifyOrder($formattedOrder);
        });
    }

    jsonResponse(['success' => true, 'order' => $saved ? formatOrderRow($saved) : null], 201);
}

if ($method === 'PATCH' || $method === 'PUT') {
    $admin = requireAdmin();
    $data = getJsonBody();
    $orderNumber = trim((string)($data['orderNumber'] ?? ''));
    $newStatus = trim((string)($data['status'] ?? ''));
    $newPayment = isset($data['paymentStatus']) ? trim((string)$data['paymentStatus']) : null;

    if ($orderNumber === '' || $newStatus === '') {
        jsonResponse(['success' => false, 'error' => 'Número de pedido y estado requeridos.'], 400);
    }

    if ($newPayment !== null && $newPayment !== '') {
        $stmt = $pdo->prepare('UPDATE orders SET status = ?, payment_status = ? WHERE order_number = ?');
        $stmt->execute([$newStatus, $newPayment, $orderNumber]);
    } else {
        $stmt = $pdo->prepare('UPDATE orders SET status = ? WHERE order_number = ?');
        $stmt->execute([$newStatus, $orderNumber]);
    }

    logActivity($pdo, "Actualizó estado del pedido #$orderNumber a '$newStatus'", $admin['name']);
    hubspotSafeRun(static function () use ($pdo, $orderNumber): void {
        $oStmt = $pdo->prepare('SELECT * FROM orders WHERE order_number = ? LIMIT 1');
        $oStmt->execute([$orderNumber]);
        $updated = $oStmt->fetch();
        if ($updated) {
            hubspotSyncOrder(formatOrderRow($updated));
        }
    });
    jsonResponse(['success' => true]);
}

jsonResponse(['success' => false, 'error' => 'Método no permitido.'], 405);
