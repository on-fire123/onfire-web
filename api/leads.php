<?php
/**
 * ONFIRE - FORMULARIO DE CONTACTO Y LEADS COMERCIALES
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_validators.php';
require_once __DIR__ . '/_hubspot.php';

$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    requireAdmin();
    $rows = $pdo->query('SELECT * FROM leads_messages ORDER BY created_at DESC')->fetchAll();
    jsonResponse(['success' => true, 'items' => $rows]);
}

if ($method === 'POST') {
    onfireEnforceRateLimit('leads_ip:' . onfireClientIp(), 10, 900);
    $data = getJsonBody();
    $name = trim((string)preg_replace('/\s+/', ' ', strip_tags((string)($data['name'] ?? ''))));
    $rawEmail = (string)($data['email'] ?? '');
    $rawPhone = (string)($data['phone'] ?? '');
    $kind = in_array($data['kind'] ?? 'message', ['lead', 'message'], true) ? $data['kind'] : 'message';
    $reason = trim((string)strip_tags((string)($data['reason'] ?? 'Consulta Comercial')));
    $company = trim((string)preg_replace('/\s+/', ' ', strip_tags((string)($data['company'] ?? ''))));
    $topic = trim((string)strip_tags((string)($data['topic'] ?? $reason)));
    $message = trim((string)strip_tags((string)($data['message'] ?? '')));
    $source = trim((string)strip_tags((string)($data['source'] ?? 'Formulario de Contacto')));

    if (mb_strlen($name, 'UTF-8') < 2 || mb_strlen($name, 'UTF-8') > 100 || preg_match('/\d/', $name)) {
        jsonResponse(['success' => false, 'field' => 'name', 'error' => 'Ingresa un nombre válido (sin números).', 'message' => 'Ingresa un nombre válido (sin números).'], 400);
    }
    [$emailOk, $email, $emailMsg] = onfireValidEmail($rawEmail, true);
    if (!$emailOk) {
        jsonResponse(['success' => false, 'field' => 'email', 'error' => $emailMsg, 'message' => $emailMsg], 400);
    }
    $phone = '';
    if ($rawPhone !== '' || $kind === 'message') {
        [$phoneOk, $normPhone, $phoneMsg] = onfireValidPhone($rawPhone);
        if (!$phoneOk) {
            jsonResponse(['success' => false, 'field' => 'phone', 'error' => $phoneMsg, 'message' => $phoneMsg], 400);
        }
        $phone = $normPhone;
    }
    if ($kind === 'message' && mb_strlen($message, 'UTF-8') < 8) {
        jsonResponse(['success' => false, 'field' => 'message', 'error' => 'Escribe un mensaje de al menos 8 caracteres.', 'message' => 'Escribe un mensaje de al menos 8 caracteres.'], 400);
    }

    $id = $kind === 'lead'
        ? ('LED-' . random_int(100, 9999))
        : ('MSG-' . random_int(100, 9999));

    onfireRecordRateLimitHit('leads_ip:' . onfireClientIp(), 900);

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
