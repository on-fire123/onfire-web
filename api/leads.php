<?php
/**
 * ONFIRE - FORMULARIO DE CONTACTO Y LEADS COMERCIALES
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_hubspot.php';

$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    requireAdmin();
    $rows = $pdo->query('SELECT * FROM leads_messages ORDER BY created_at DESC')->fetchAll();
    jsonResponse(['success' => true, 'items' => $rows]);
}

if ($method === 'POST') {
    $data = getJsonBody();
    $name = trim((string)($data['name'] ?? ''));
    $email = strtolower(trim((string)($data['email'] ?? '')));

    if ($name === '' || $email === '') {
        jsonResponse(['success' => false, 'error' => 'Nombre y correo electrónico son requeridos.'], 400);
    }

    $id = ($data['kind'] ?? 'message') === 'lead'
        ? ('LED-' . random_int(100, 9999))
        : ('MSG-' . random_int(100, 9999));

    $kind = in_array($data['kind'] ?? 'message', ['lead', 'message'], true) ? $data['kind'] : 'message';
    $reason = trim((string)($data['reason'] ?? 'Consulta Comercial'));
    $company = trim((string)($data['company'] ?? ''));
    $phone = trim((string)($data['phone'] ?? ''));
    $topic = trim((string)($data['topic'] ?? $reason));
    $message = trim((string)($data['message'] ?? ''));
    $source = trim((string)($data['source'] ?? 'Formulario de Contacto'));

    $ins = $pdo->prepare(
        'INSERT INTO leads_messages (id, kind, reason, name, company, email, phone, topic, message, source, status, unread)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, "Nuevo", 1)'
    );
    $ins->execute([$id, $kind, $reason, $name, $company, $email, $phone, $topic, $message, $source]);

    logActivity($pdo, "Nuevo mensaje de contacto ($reason): $name", $name);
    hubspotSafeRun(static function () use ($name, $email, $phone, $company): void {
        hubspotUpsertContact([
            'name' => $name,
            'email' => $email,
            'phone' => $phone,
            'company' => $company,
            'lifecycle' => 'lead'
        ]);
    });
    jsonResponse(['success' => true, 'id' => $id], 201);
}

jsonResponse(['success' => false, 'error' => 'Método no permitido.'], 405);
