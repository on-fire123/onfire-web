<?php
/**
 * ONFIRE - DIRECTORIO DE CLIENTES CRM (Solo ADMIN)
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_hubspot.php';

$admin = requireAdmin();
$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $hubspotPull = ['ok' => false, 'fetched' => 0, 'upserted' => 0];
    hubspotSafeRun(static function () use ($pdo, &$hubspotPull) {
        $hubspotPull = hubspotPullContactsToDb($pdo);
    });
    $rows = $pdo->query('SELECT * FROM customers ORDER BY created_at DESC')->fetchAll();
    jsonResponse([
        'success' => true,
        'customers' => array_map('formatCustomerRow', $rows),
        'hubspot' => $hubspotPull
    ]);
}

if ($method === 'POST') {
    $data = getJsonBody();
    $name = trim((string)($data['name'] ?? ''));
    $email = strtolower(trim((string)($data['email'] ?? '')));

    if ($name === '' || $email === '') {
        jsonResponse(['success' => false, 'error' => 'Nombre y correo del cliente requeridos.'], 400);
    }

    $id = trim((string)($data['id'] ?? '')) ?: ('CLI-' . random_int(100, 999) . '-' . bin2hex(random_bytes(2)));
    $company = trim((string)($data['company'] ?? 'Particular'));
    $phone = trim((string)($data['phone'] ?? ''));
    $city = trim((string)($data['city'] ?? 'Guayaquil'));
    $address = trim((string)($data['address'] ?? ''));
    $status = trim((string)($data['status'] ?? 'Activo'));
    $type = trim((string)($data['type'] ?? 'Empresa'));
    $notes = trim((string)($data['notes'] ?? ''));

    $stmt = $pdo->prepare(
        'INSERT INTO customers (id, name, company, email, phone, city, address, status, customer_type, notes)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           name = VALUES(name), company = VALUES(company), phone = VALUES(phone),
           city = VALUES(city), address = VALUES(address), status = VALUES(status),
           customer_type = VALUES(customer_type), notes = VALUES(notes)'
    );
    $stmt->execute([$id, $name, $company, $email, $phone, $city, $address, $status, $type, $notes]);

    hubspotSafeRun(static function () use ($name, $email, $phone, $company, $city, $type) {
        hubspotUpsertContact([
            'name' => $name,
            'email' => $email,
            'phone' => $phone,
            'company' => $company,
            'city' => $city,
            'lifecycle' => (stripos($type, 'lead') !== false || stripos($type, 'prospect') !== false) ? 'lead' : 'customer'
        ]);
    });

    logActivity($pdo, "Guardó cliente CRM: $name ($company)", $admin['name']);
    jsonResponse(['success' => true]);
}

jsonResponse(['success' => false, 'error' => 'Método no permitido.'], 405);
