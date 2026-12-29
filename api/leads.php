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

    $leadId = null;
    if ($kind === 'message' && in_array($reason, ['Compras', 'Cotizaciones', 'Capacitaciones', 'Consulta Comercial'], true)) {
        $leadTopic = ($topic !== '' && $topic !== $reason) ? "$reason · $topic" : "$reason · Consulta Comercial";
        $dupLeadStmt = $pdo->prepare(
            'SELECT id FROM leads_messages WHERE kind = "lead" AND LOWER(email) = LOWER(?) AND created_at >= DATE_SUB(NOW(), INTERVAL 1 DAY) LIMIT 1'
        );
        $dupLeadStmt->execute([$email]);
        if (!$dupLeadStmt->fetch()) {
            $leadId = 'LED-' . random_int(100, 9999);
            $insLead = $pdo->prepare(
                'INSERT INTO leads_messages (id, kind, reason, name, company, email, phone, topic, message, source, status, unread)
                 VALUES (?, "lead", ?, ?, ?, ?, ?, ?, ?, ?, "Nuevo", 1)'
            );
            $insLead->execute([$leadId, $reason, $name, $company, $email, $phone, $leadTopic, $message, $source ?: 'Formulario Web']);
        }
    }

    logActivity($pdo, ($kind === 'lead' ? "Nuevo lead comercial" : "Nuevo mensaje de contacto ($reason)") . ": $name", $name);
    hubspotSafeRun(static function () use ($id, $kind, $reason, $name, $company, $email, $phone, $topic, $message, $source): void {
        $cid = hubspotUpsertContact([
            'name' => $name,
            'email' => $email,
            'phone' => $phone,
            'company' => $company,
            'lifecycle' => 'lead'
        ]);
        if ($cid !== null) {
            $kindLabel = $kind === 'lead' ? 'Lead Comercial Web' : 'Formulario de Contacto Web';
            $noteLines = [
                "✉️ $kindLabel [$id]",
                "Motivo: $reason",
                "Origen: $source",
                $company !== '' ? "Empresa: $company" : null,
                $phone !== '' ? "Teléfono: $phone" : null,
                $topic !== '' && $topic !== $reason ? "Tema / Interés: $topic" : null,
                $message !== '' ? "Mensaje:\n$message" : null
            ];
            hubspotCreateNote(implode("\n", array_filter($noteLines, static fn($l) => $l !== null)), $cid);
        }
    });
    jsonResponse(['success' => true, 'id' => $id, 'leadId' => $leadId], 201);
}

if ($method === 'PATCH' || $method === 'PUT') {
    $admin = requireAdmin();
    $data = getJsonBody();
    $id = trim((string)($data['id'] ?? ''));
    if ($id === '') {
        jsonResponse(['success' => false, 'error' => 'ID de registro requerido.'], 400);
    }

    $sel = $pdo->prepare('SELECT * FROM leads_messages WHERE id = ? LIMIT 1');
    $sel->execute([$id]);
    $row = $sel->fetch();
    if (!$row) {
        jsonResponse(['success' => false, 'error' => 'Registro no encontrado.'], 404);
    }

    $newStatus = isset($data['status']) ? trim((string)strip_tags((string)$data['status'])) : (string)$row['status'];
    $newUnread = array_key_exists('unread', $data) ? ((bool)$data['unread'] ? 1 : 0) : (int)$row['unread'];

    $upd = $pdo->prepare('UPDATE leads_messages SET status = ?, unread = ? WHERE id = ?');
    $upd->execute([$newStatus, $newUnread, $id]);

    logActivity($pdo, "Actualizó mensaje/lead $id a '$newStatus'", $admin['name']);
    jsonResponse(['success' => true, 'id' => $id, 'status' => $newStatus, 'unread' => (bool)$newUnread]);
}

if ($method === 'DELETE') {
    $admin = requireAdmin();
    $id = trim((string)($_GET['id'] ?? ''));
    if ($id === '') {
        $data = getJsonBody();
        $id = trim((string)($data['id'] ?? ''));
    }
    if ($id === '') {
        jsonResponse(['success' => false, 'error' => 'ID requerido para eliminar.'], 400);
    }

    $del = $pdo->prepare('DELETE FROM leads_messages WHERE id = ?');
    $del->execute([$id]);
    logActivity($pdo, "Eliminó mensaje/lead $id", $admin['name']);
    jsonResponse(['success' => true, 'id' => $id]);
}

jsonResponse(['success' => false, 'error' => 'Método no permitido.'], 405);
