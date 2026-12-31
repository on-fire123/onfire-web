<?php
/**
 * ONFIRE - GESTIÓN DE PEDIDOS (CHECKOUT + PANEL ADMIN + PORTAL CLIENTE)
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_validators.php';
require_once __DIR__ . '/_mailer.php';
require_once __DIR__ . '/_hubspot.php';
require_once __DIR__ . '/_whatsapp.php';

$pdo = getPDO();
onfireEnsureCrmTrackingColumns($pdo);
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
    onfireEnforceRateLimit('orders_ip:' . onfireClientIp(), 10, 900);
    $data = getJsonBody();
    $customer = is_array($data['customer'] ?? null) ? $data['customer'] : [];
    $items = $data['items'] ?? [];
    $shipping = is_array($data['shipping'] ?? null) ? $data['shipping'] : [];
    $tax = is_array($data['tax'] ?? null) ? $data['tax'] : [];

    [$firstOk, $firstName, $firstMsg] = onfireValidPersonName((string)($customer['firstName'] ?? ''), 'Nombre');
    if (!$firstOk) {
        jsonResponse(['success' => false, 'field' => 'firstName', 'error' => $firstMsg, 'message' => $firstMsg], 400);
    }
    [$lastOk, $lastName, $lastMsg] = onfireValidPersonName((string)($customer['lastName'] ?? ''), 'Apellido');
    if (!$lastOk) {
        jsonResponse(['success' => false, 'field' => 'lastName', 'error' => $lastMsg, 'message' => $lastMsg], 400);
    }
    [$emailOk, $email, $emailMsg] = onfireValidEmail((string)($customer['email'] ?? ''), true);
    if (!$emailOk) {
        jsonResponse(['success' => false, 'field' => 'email', 'error' => $emailMsg, 'message' => $emailMsg], 400);
    }
    [$phoneOk, $phone, $phoneMsg] = onfireValidPhone((string)($customer['phone'] ?? ''));
    if (!$phoneOk) {
        jsonResponse(['success' => false, 'field' => 'phone', 'error' => $phoneMsg, 'message' => $phoneMsg], 400);
    }

    $deliveryMethod = ($shipping['method'] ?? 'envio') === 'retiro' ? 'retiro' : 'envio';
    $city = trim((string)($shipping['city'] ?? ''));
    $address = trim((string)($shipping['address'] ?? ''));
    if ($deliveryMethod === 'envio' && ($city === '' || mb_strlen($address, 'UTF-8') < 5)) {
        jsonResponse(['success' => false, 'field' => 'address', 'error' => 'Ingresa la ciudad y dirección completa de entrega.', 'message' => 'Ingresa la ciudad y dirección completa de entrega.'], 400);
    }

    $taxType = (string)($tax['type'] ?? 'RUC');
    [$taxOk, $taxId, $taxMsg] = onfireValidTaxDocument($taxType, (string)($tax['id'] ?? ''));
    if (!$taxOk) {
        jsonResponse(['success' => false, 'field' => 'taxId', 'error' => $taxMsg, 'message' => $taxMsg], 400);
    }
    $taxName = trim((string)($tax['name'] ?? ''));
    if (mb_strlen($taxName, 'UTF-8') < 2) {
        jsonResponse(['success' => false, 'field' => 'taxName', 'error' => 'Ingresa la razón social o nombre para facturación.', 'message' => 'Ingresa la razón social o nombre para facturación.'], 400);
    }

    if (empty($items) || !is_array($items)) {
        jsonResponse(['success' => false, 'error' => 'El carrito está vacío.', 'message' => 'El carrito está vacío.'], 400);
    }

    // Recalcular subtotal y stock exclusivamente desde MySQL
    $subtotal = 0.0;
    $validatedItems = [];
    foreach ($items as $item) {
        $prodId = trim((string)($item['id'] ?? ''));
        $qty = max(1, min(999, (int)($item['quantity'] ?? 1)));
        $pStmt = $pdo->prepare('SELECT id, name, brand, price, thumbnail, stock, type FROM products WHERE id = ? LIMIT 1');
        $pStmt->execute([$prodId]);
        $prodRow = $pStmt->fetch();

        if (!$prodRow || $prodRow['price'] === null || (float)$prodRow['price'] <= 0 || ($prodRow['type'] ?? '') !== 'direct_sale') {
            jsonResponse(['success' => false, 'error' => 'Uno de los productos ya no está disponible para compra directa.'], 400);
        }
        $availStock = (int)$prodRow['stock'];
        if ($availStock > 0 && $qty > $availStock) {
            jsonResponse([
                'success' => false,
                'error' => "Stock insuficiente para {$prodRow['name']} (disponibles: {$availStock}).",
                'message' => "Stock insuficiente para {$prodRow['name']} (disponibles: {$availStock})."
            ], 400);
        }

        $unitPrice = (float)$prodRow['price'];
        $subtotal += ($unitPrice * $qty);
        $validatedItems[] = [
            'id' => $prodRow['id'],
            'name' => $prodRow['name'],
            'brand' => $prodRow['brand'],
            'price' => round($unitPrice, 2),
            'quantity' => $qty,
            'thumbnail' => $prodRow['thumbnail']
        ];

        if ($availStock > 0) {
            $newStock = max(0, $availStock - $qty);
            $updStock = $pdo->prepare('UPDATE products SET stock = ?, in_stock = ? WHERE id = ?');
            $updStock->execute([$newStock, $newStock > 0 ? 1 : 0, $prodRow['id']]);
        }
    }

    $shippingCost = ($deliveryMethod === 'retiro' || $subtotal >= 200.0) ? 0.00 : 5.00;
    $taxes = round($subtotal * 0.15, 2); // IVA 15% Ecuador
    $total = round($subtotal + $shippingCost + $taxes, 2);

    $customer['firstName'] = $firstName;
    $customer['lastName'] = $lastName;
    $customer['email'] = $email;
    $customer['phone'] = $phone;
    $shipping['method'] = $deliveryMethod;
    $shipping['city'] = $deliveryMethod === 'retiro' ? 'Guayaquil (Oficina)' : $city;
    $shipping['address'] = $deliveryMethod === 'retiro' ? 'Retiro en Oficina C.C. San Antonio Local 29' : $address;
    $tax['id'] = $taxId;
    $tax['name'] = $taxName;

    $orderNumber = 'ONF-' . random_int(1000, 9999);
    $orderDate = date('d/m/Y H:i');
    $paymentMethod = 'Transferencia Bancaria Directa';
    $paymentStatus = 'Pago pendiente';
    $status = 'Nuevo';
    $receiptUrl = !empty($data['receiptUrl']) && preg_match('#^uploads/receipts/[a-zA-Z0-9_.-]+$#', trim((string)$data['receiptUrl']))
        ? trim((string)$data['receiptUrl'])
        : null;
    $user = currentUser();

    onfireRecordRateLimitHit('orders_ip:' . onfireClientIp(), 900);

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
            hubspotSyncOrder($formattedOrder, true);
        });
        whatsappSafeRun(static function () use ($formattedOrder): void {
            whatsappNotifyOrder($formattedOrder);
        });
        onfireSendOrderConfirmationEmail($formattedOrder);
        onfireSendAdminAlertEmail($pdo, "Nuevo Pedido #{$orderNumber} (\${$total} USD)", "Nuevo Pedido #{$orderNumber}", [
            'Cliente' => $fullName,
            'Empresa' => $company,
            'Correo' => $email,
            'Teléfono' => $phone,
            'Ciudad' => $city,
            'Total' => '$' . number_format((float)$total, 2) . ' USD',
            'Método' => $paymentMethod
        ], '#/admin/pedidos');
    }

    jsonResponse(['success' => true, 'order' => $saved ? formatOrderRow($saved) : null], 201);
}

if ($method === 'PATCH' || $method === 'PUT') {
    $admin = requireAdmin();
    $data = getJsonBody();
    $orderNumber = trim((string)($data['orderNumber'] ?? ''));
    $newStatus = trim((string)($data['status'] ?? ''));
    $newPayment = isset($data['paymentStatus']) ? trim((string)$data['paymentStatus']) : null;
    $trackingCode = array_key_exists('trackingCode', $data) ? mb_substr(trim((string)strip_tags((string)$data['trackingCode'])), 0, 120) : null;

    if ($orderNumber === '' || $newStatus === '') {
        jsonResponse(['success' => false, 'error' => 'Número de pedido y estado requeridos.'], 400);
    }

    $sel = $pdo->prepare('SELECT * FROM orders WHERE order_number = ? LIMIT 1');
    $sel->execute([$orderNumber]);
    $existing = $sel->fetch();
    if (!$existing) {
        jsonResponse(['success' => false, 'error' => 'Pedido no encontrado.'], 404);
    }

    $prevStatus = (string)($existing['status'] ?? '');
    $prevPayment = (string)($existing['payment_status'] ?? '');
    $prevTracking = (string)($existing['tracking_code'] ?? '');
    $stockRestoredFlag = !empty($existing['stock_restored']) ? 1 : 0;

    // Reposición automática de inventario si se cancela el pedido (idempotente)
    $itemsList = decodeJsonColumn($existing['items_json'], []);
    if ($newStatus === 'Cancelado' && $prevStatus !== 'Cancelado' && $stockRestoredFlag === 0) {
        foreach ($itemsList as $it) {
            $pid = trim((string)($it['id'] ?? ''));
            $qty = max(1, (int)($it['quantity'] ?? 1));
            if ($pid !== '') {
                $pdo->prepare('UPDATE products SET stock = stock + ?, in_stock = 1 WHERE id = ?')->execute([$qty, $pid]);
            }
        }
        $stockRestoredFlag = 1;
    } elseif ($prevStatus === 'Cancelado' && $newStatus !== 'Cancelado' && $stockRestoredFlag === 1) {
        foreach ($itemsList as $it) {
            $pid = trim((string)($it['id'] ?? ''));
            $qty = max(1, (int)($it['quantity'] ?? 1));
            if ($pid !== '') {
                $pdo->prepare('UPDATE products SET stock = GREATEST(0, stock - ?), in_stock = IF(stock > 0, 1, 0) WHERE id = ?')->execute([$qty, $pid]);
            }
        }
        $stockRestoredFlag = 0;
    }

    $finalTracking = $trackingCode !== null ? $trackingCode : $prevTracking;
    if ($newPayment !== null && $newPayment !== '') {
        $stmt = $pdo->prepare('UPDATE orders SET status = ?, payment_status = ?, tracking_code = ?, stock_restored = ? WHERE order_number = ?');
        $stmt->execute([$newStatus, $newPayment, $finalTracking !== '' ? $finalTracking : null, $stockRestoredFlag, $orderNumber]);
    } else {
        $stmt = $pdo->prepare('UPDATE orders SET status = ?, tracking_code = ?, stock_restored = ? WHERE order_number = ?');
        $stmt->execute([$newStatus, $finalTracking !== '' ? $finalTracking : null, $stockRestoredFlag, $orderNumber]);
    }

    $actDetail = "Actualizó estado del pedido #$orderNumber a '$newStatus'";
    if ($newStatus === 'Cancelado' && $prevStatus !== 'Cancelado') {
        $actDetail .= ' (stock repuesto a Bodega Guayaquil)';
    }
    logActivity($pdo, $actDetail, $admin['name']);

    $oStmt = $pdo->prepare('SELECT * FROM orders WHERE order_number = ? LIMIT 1');
    $oStmt->execute([$orderNumber]);
    $updated = $oStmt->fetch();
    $formattedOrder = $updated ? formatOrderRow($updated) : null;

    hubspotSafeRun(static function () use ($formattedOrder): void {
        if ($formattedOrder) {
            hubspotSyncOrder($formattedOrder);
        }
    });

    $statusMail = null;
    $shouldNotify = $formattedOrder && (
        $newStatus !== $prevStatus ||
        ($newPayment !== null && $newPayment !== '' && $newPayment !== $prevPayment) ||
        ($finalTracking !== '' && $finalTracking !== $prevTracking)
    );
    if ($shouldNotify) {
        $statusMail = onfireSendOrderStatusEmail($formattedOrder, $prevStatus, $finalTracking);
    }

    jsonResponse([
        'success' => true,
        'stockRestored' => (bool)$stockRestoredFlag,
        'statusMail' => $statusMail,
        'order' => $formattedOrder
    ]);
}

jsonResponse(['success' => false, 'error' => 'Método no permitido.'], 405);
