<?php
/**
 * ONFIRE - ENDPOINT PAYPHONE ECUADOR (ADMIN CONFIG + CHECKOUT PREPARE & CONFIRM)
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_payphone.php';
require_once __DIR__ . '/_hubspot.php';
require_once __DIR__ . '/_whatsapp.php';

$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? 'public_status';

if ($method === 'GET' && $action === 'public_status') {
    $cfg = getPayphoneConfig();
    $configured = !empty($cfg['enabled']) && trim((string)$cfg['token']) !== '' && trim((string)$cfg['storeId']) !== '';
    jsonResponse([
        'success' => true,
        'configured' => $configured,
        'mode' => (string)($cfg['mode'] ?? 'sandbox')
    ]);
}

function buildPayphoneStatusPayload(): array
{
    $cfg = getPayphoneConfig();
    $token = trim((string)($cfg['token'] ?? ''));
    $storeId = trim((string)($cfg['storeId'] ?? ''));
    $configured = ($token !== '' && $storeId !== '');

    $connected = false;
    $apiStatus = 'Sin configurar';
    $latencyMs = 0;
    $error = null;

    if ($token !== '') {
        $ping = payphonePingToken($token);
        $latencyMs = $ping['latencyMs'];
        $connected = $ping['ok'] && $storeId !== '';
        $apiStatus = $ping['ok'] ? ($storeId !== '' ? '200 OK' : 'Falta Store ID') : ('Error ' . ($ping['status'] ?: 'Red'));
        $error = $ping['error'] ?: ($storeId === '' ? 'Ingresa tu Store ID de PayPhone' : null);
    }

    return [
        'success' => true,
        'configured' => $configured,
        'enabled' => (bool)($cfg['enabled'] ?? true),
        'connected' => $connected,
        'mode' => (string)($cfg['mode'] ?? 'sandbox'),
        'storeId' => $storeId,
        'tokenPreview' => maskPayphoneToken($token),
        'apiStatus' => $apiStatus,
        'latencyMs' => $latencyMs,
        'lastCheckedAt' => $cfg['lastCheckedAt'] ?? null,
        'error' => $error
    ];
}

if ($method === 'GET' && $action === 'status') {
    requireAdmin();
    jsonResponse(buildPayphoneStatusPayload());
}

if ($method === 'POST' && $action === 'save') {
    $admin = requireAdmin();
    $data = getJsonBody();
    $current = getPayphoneConfig();

    $newToken = trim((string)($data['token'] ?? ''));
    $tokenToSave = $newToken !== '' ? $newToken : (string)($current['token'] ?? '');
    $storeId = trim((string)($data['storeId'] ?? $current['storeId']));
    $mode = in_array($data['mode'] ?? 'sandbox', ['sandbox', 'production'], true) ? $data['mode'] : 'sandbox';
    $enabled = isset($data['enabled']) ? (bool)$data['enabled'] : true;

    if ($tokenToSave === '' || $storeId === '') {
        jsonResponse(['success' => false, 'error' => 'Token y Store ID de PayPhone son obligatorios.'], 400);
    }

    $ping = payphonePingToken($tokenToSave);
    if (!$ping['ok']) {
        jsonResponse(['success' => false, 'error' => $ping['error'] ?: 'PayPhone rechazó el token.'], 400);
    }

    if (!savePayphoneConfig([
        'token' => $tokenToSave,
        'storeId' => $storeId,
        'mode' => $mode,
        'enabled' => $enabled,
        'lastCheckedAt' => date('d/m/Y H:i:s')
    ])) {
        jsonResponse(['success' => false, 'error' => 'No se pudo guardar config/payphone.php.'], 500);
    }

    logActivity($pdo, 'Configuró pasarela PayPhone (' . $mode . ')', $admin['name']);
    jsonResponse(buildPayphoneStatusPayload());
}

if ($method === 'POST' && $action === 'prepare') {
    $cfg = getPayphoneConfig();
    if (empty($cfg['enabled']) || trim((string)$cfg['token']) === '' || trim((string)$cfg['storeId']) === '') {
        jsonResponse(['success' => false, 'error' => 'PayPhone no está configurado en el servidor.'], 400);
    }

    $data = getJsonBody();
    $customer = $data['customer'] ?? [];
    $items = $data['items'] ?? [];
    $shipping = $data['shipping'] ?? [];
    $tax = $data['tax'] ?? [];
    $email = strtolower(trim((string)($customer['email'] ?? '')));

    if ($email === '' || empty($items) || !is_array($items)) {
        jsonResponse(['success' => false, 'error' => 'Datos de pedido incompletos.'], 400);
    }

    $subtotal = 0.0;
    $validatedItems = [];
    foreach ($items as $item) {
        $prodId = (string)($item['id'] ?? '');
        $qty = max(1, (int)($item['quantity'] ?? 1));
        $pStmt = $pdo->prepare('SELECT id, name, brand, price, thumbnail FROM products WHERE id = ? LIMIT 1');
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
    }

    // PayPhone exige montos en centavos y suma exacta: amount = amountWithTax + amountWithoutTax + tax
    $amountWithTaxCents = (int)round($subtotal * 100);
    $amountWithoutTaxCents = (int)round(max(0.0, (float)($data['shippingCost'] ?? 0)) * 100);
    $taxCents = (int)round($amountWithTaxCents * 0.15);
    $totalCents = $amountWithTaxCents + $amountWithoutTaxCents + $taxCents;

    $orderNumber = 'ONF-' . random_int(1000, 9999);
    $orderDate = date('d/m/Y H:i');
    $user = currentUser();

    $ins = $pdo->prepare(
        'INSERT INTO orders (order_number, user_id, customer_email, customer_json, shipping_json, tax_json, payment_method, payment_status, status, receipt_url, items_json, subtotal, shipping_cost, taxes, total, order_date)
         VALUES (?, ?, ?, ?, ?, ?, "PayPhone / Tarjeta", "Pago pendiente", "Pendiente pago", NULL, ?, ?, ?, ?, ?, ?)'
    );
    $ins->execute([
        $orderNumber,
        $user ? $user['id'] : null,
        $email,
        json_encode($customer, JSON_UNESCAPED_UNICODE),
        json_encode($shipping, JSON_UNESCAPED_UNICODE),
        json_encode($tax, JSON_UNESCAPED_UNICODE),
        json_encode($validatedItems, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        round($amountWithTaxCents / 100, 2),
        round($amountWithoutTaxCents / 100, 2),
        round($taxCents / 100, 2),
        round($totalCents / 100, 2),
        $orderDate
    ]);

    $origin = payphoneSiteOrigin();
    $prep = payphoneRequest('POST', '/api/button/Prepare', [
        'amount' => $totalCents,
        'amountWithoutTax' => $amountWithoutTaxCents,
        'amountWithTax' => $amountWithTaxCents,
        'tax' => $taxCents,
        'service' => 0,
        'tip' => 0,
        'currency' => 'USD',
        'clientTransactionId' => $orderNumber,
        'storeId' => (string)$cfg['storeId'],
        'reference' => 'Pedido OnFire #' . $orderNumber,
        'responseUrl' => $origin . '/#/confirmacion',
        'cancellationUrl' => $origin . '/#/checkout'
    ]);

    if (!$prep['ok'] || empty($prep['data'])) {
        jsonResponse([
            'success' => false,
            'error' => 'PayPhone no pudo preparar el cobro: ' . ($prep['error'] ?: 'Error desconocido')
        ], 400);
    }

    $payUrl = $prep['data']['payWithCard'] ?? ($prep['data']['payWithPayPhone'] ?? '');
    if ($payUrl === '') {
        jsonResponse(['success' => false, 'error' => 'PayPhone no devolvió URL de pago.'], 400);
    }

    $fetch = $pdo->prepare('SELECT * FROM orders WHERE order_number = ? LIMIT 1');
    $fetch->execute([$orderNumber]);
    $saved = $fetch->fetch();

    jsonResponse([
        'success' => true,
        'payUrl' => $payUrl,
        'order' => $saved ? formatOrderRow($saved) : null
    ]);
}

if ($method === 'POST' && $action === 'confirm') {
    $data = getJsonBody();
    $txId = (int)($data['id'] ?? 0);
    $clientTxId = trim((string)($data['clientTransactionId'] ?? ($data['clientTxId'] ?? '')));

    if ($txId <= 0 || $clientTxId === '') {
        jsonResponse(['success' => false, 'error' => 'Parámetros de confirmación PayPhone incompletos.'], 400);
    }

    $res = payphoneRequest('POST', '/api/button/V2/Confirm', [
        'id' => $txId,
        'clientTxId' => $clientTxId
    ]);

    if (!$res['ok'] || !is_array($res['data'])) {
        jsonResponse(['success' => false, 'error' => 'No se pudo confirmar con PayPhone: ' . ($res['error'] ?: 'Error')], 400);
    }

    $txStatus = (string)($res['data']['transactionStatus'] ?? '');
    $approved = strcasecmp($txStatus, 'Approved') === 0 || ((int)($res['data']['statusCode'] ?? 0) === 3);

    $sel = $pdo->prepare('SELECT * FROM orders WHERE order_number = ? LIMIT 1');
    $sel->execute([$clientTxId]);
    $orderRow = $sel->fetch();

    if ($orderRow && $approved && $orderRow['payment_status'] !== 'Pagado') {
        $upd = $pdo->prepare('UPDATE orders SET payment_status = "Pagado", status = "Nuevo" WHERE order_number = ?');
        $upd->execute([$clientTxId]);

        $items = decodeJsonColumn($orderRow['items_json'], []);
        foreach ($items as $item) {
            $pStmt = $pdo->prepare('SELECT id, stock FROM products WHERE id = ? LIMIT 1');
            $pStmt->execute([(string)($item['id'] ?? '')]);
            $prod = $pStmt->fetch();
            if ($prod) {
                $newStock = max(0, (int)$prod['stock'] - max(1, (int)($item['quantity'] ?? 1)));
                $pdo->prepare('UPDATE products SET stock = ?, in_stock = ? WHERE id = ?')
                    ->execute([$newStock, $newStock > 0 ? 1 : 0, $prod['id']]);
            }
        }

        $sel->execute([$clientTxId]);
        $updatedOrder = $sel->fetch();
        if ($updatedOrder) {
            $formatted = formatOrderRow($updatedOrder);
            logActivity($pdo, "Pago PayPhone aprobado para pedido #$clientTxId (Tx #$txId)", 'PayPhone');
            hubspotSafeRun(static fn() => hubspotSyncOrder($formatted, true));
            whatsappSafeRun(static fn() => whatsappNotifyOrder($formatted));
            jsonResponse(['success' => true, 'approved' => true, 'transactionStatus' => $txStatus, 'order' => $formatted]);
        }
    }

    jsonResponse([
        'success' => true,
        'approved' => $approved,
        'transactionStatus' => $txStatus,
        'order' => $orderRow ? formatOrderRow($orderRow) : null
    ]);
}

jsonResponse(['success' => false, 'error' => 'Acción PayPhone no válida.'], 400);
