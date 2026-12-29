<?php
/**
 * ONFIRE - COTIZACIONES Y PIPELINE KANBAN (Público POST / Admin GET & PATCH)
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_validators.php';
require_once __DIR__ . '/_mailer.php';
require_once __DIR__ . '/_hubspot.php';
require_once __DIR__ . '/_whatsapp.php';

$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $user = requireAuth();
    if (($user['role'] ?? '') === 'ADMIN') {
        $rows = $pdo->query('SELECT * FROM quotes ORDER BY id DESC')->fetchAll();
    } else {
        $stmt = $pdo->prepare('SELECT * FROM quotes WHERE LOWER(email) = ? ORDER BY id DESC');
        $stmt->execute([strtolower((string)$user['email'])]);
        $rows = $stmt->fetchAll();
    }
    jsonResponse(['success' => true, 'quotes' => array_map('formatQuoteRow', $rows)]);
}

if ($method === 'POST') {
    onfireEnforceRateLimit('quotes_ip:' . onfireClientIp(), 10, 900);
    $data = getJsonBody();

    $code = 'COT-' . date('Y') . '-' . random_int(1000, 9999);
    $clientName = trim((string)preg_replace('/\s+/', ' ', strip_tags((string)($data['client'] ?? ($data['contact'] ?? '')))));
    $company = trim((string)preg_replace('/\s+/', ' ', strip_tags((string)($data['company'] ?? 'Particular')))) ?: 'Particular';
    $rawEmail = (string)($data['email'] ?? '');
    $rawPhone = (string)($data['phone'] ?? '');
    $city = trim((string)preg_replace('/\s+/', ' ', strip_tags((string)($data['city'] ?? 'Guayaquil'))));
    $requestType = trim((string)($data['requestType'] ?? 'Proyecto'));
    $solution = trim((string)strip_tags((string)($data['solution'] ?? ($data['requirement'] ?? ''))));
    $description = trim((string)strip_tags((string)($data['description'] ?? ($data['requirement'] ?? ''))));

    if (mb_strlen($clientName, 'UTF-8') < 2 || mb_strlen($clientName, 'UTF-8') > 120) {
        jsonResponse(['success' => false, 'error' => 'Ingresa tu nombre y apellido válidos.', 'message' => 'Ingresa tu nombre y apellido válidos.'], 400);
    }
    [$emailOk, $email, $emailMsg] = onfireValidEmail($rawEmail, true);
    if (!$emailOk) {
        jsonResponse(['success' => false, 'error' => $emailMsg, 'message' => $emailMsg], 400);
    }
    [$phoneOk, $phone, $phoneMsg] = onfireValidPhone($rawPhone);
    if (!$phoneOk) {
        jsonResponse(['success' => false, 'error' => $phoneMsg, 'message' => $phoneMsg], 400);
    }
    if (mb_strlen($description, 'UTF-8') < 8) {
        jsonResponse(['success' => false, 'error' => 'Describe brevemente tu requerimiento (mínimo 8 caracteres).', 'message' => 'Describe brevemente tu requerimiento (mínimo 8 caracteres).'], 400);
    }

    $status = 'Nueva Solicitud';
    $stage = 'nueva';
    $assignedTo = 'Por asignar';
    $estimatedValue = 0.00;
    $quoteDate = date('d/m/Y H:i');
    $preferWa = isset($data['preferWhatsapp']) ? ((bool)$data['preferWhatsapp'] ? 1 : 0) : 1;
    $attachmentName = !empty($data['attachmentName']) ? mb_substr(basename((string)$data['attachmentName']), 0, 180) : null;
    $attachmentUrl = !empty($data['attachmentUrl']) && preg_match('#^uploads/quotes/[a-zA-Z0-9_.-]+$#', trim((string)$data['attachmentUrl']))
        ? trim((string)$data['attachmentUrl'])
        : null;
    $hasAttachment = $attachmentUrl !== null ? 1 : 0;
    $notes = [['author' => 'Web Inbound', 'text' => 'Registrado a través del formulario de cotización.', 'date' => date('d/m/Y')]];

    onfireRecordRateLimitHit('quotes_ip:' . onfireClientIp(), 900);

    $stmt = $pdo->prepare(
        'INSERT INTO quotes (code, client_name, company, email, phone, city, request_type, solution, description, status, stage, assigned_to, estimated_value, quote_date, prefer_whatsapp, has_attachment, attachment_name, attachment_url, notes_json)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([
        $code, $clientName, $company, $email, $phone, $city, $requestType, $solution,
        $description, $status, $stage, $assignedTo, $estimatedValue, $quoteDate,
        $preferWa, $hasAttachment, $attachmentName, $attachmentUrl,
        json_encode($notes, JSON_UNESCAPED_UNICODE)
    ]);

    logActivity($pdo, "Nueva solicitud de cotización: #$code ($company)", $clientName);

    // Sincronizar también en Directorio de Clientes y Bandeja de Leads
    $custCheck = $pdo->prepare('SELECT id FROM customers WHERE LOWER(email) = ? LIMIT 1');
    $custCheck->execute([$email]);
    $existingCust = $custCheck->fetch();
    if ($existingCust) {
        $pdo->prepare('UPDATE customers SET quotes_count = quotes_count + 1 WHERE id = ?')->execute([$existingCust['id']]);
    } else {
        $custId = 'CLI-' . random_int(100, 999) . '-' . bin2hex(random_bytes(2));
        $pdo->prepare(
            'INSERT INTO customers (id, name, company, email, phone, city, address, status, customer_type, quotes_count, notes)
             VALUES (?, ?, ?, ?, ?, ?, "", "Activo", "Prospecto Cotización", 1, "Registrado automáticamente desde formulario de cotización.")'
        )->execute([$custId, $clientName, $company, $email, $phone, $city]);
    }

    $dupLead = $pdo->prepare(
        'SELECT id FROM leads_messages WHERE kind = "lead" AND LOWER(email) = LOWER(?) AND created_at >= DATE_SUB(NOW(), INTERVAL 1 DAY) LIMIT 1'
    );
    $dupLead->execute([$email]);
    if (!$dupLead->fetch()) {
        $leadId = 'LED-' . random_int(100, 9999);
        $leadTopic = trim($requestType . ($solution !== '' ? " · $solution" : ' · Cotización Web'));
        $pdo->prepare(
            'INSERT INTO leads_messages (id, kind, reason, name, company, email, phone, topic, message, source, status, unread)
             VALUES (?, "lead", "Cotizaciones", ?, ?, ?, ?, ?, ?, "Formulario de Cotización", "Nuevo", 1)'
        )->execute([$leadId, $clientName, $company, $email, $phone, $leadTopic, $description]);
    }

    $fetch = $pdo->prepare('SELECT * FROM quotes WHERE code = ? LIMIT 1');
    $fetch->execute([$code]);
    $saved = $fetch->fetch();

    if ($saved) {
        $formattedQuote = formatQuoteRow($saved);
        hubspotSafeRun(static function () use ($formattedQuote): void {
            hubspotSyncQuote($formattedQuote, true);
        });
        whatsappSafeRun(static function () use ($formattedQuote): void {
            whatsappNotifyQuote($formattedQuote);
        });
        onfireSendQuoteConfirmationEmail($formattedQuote);
    }

    jsonResponse(['success' => true, 'quote' => $saved ? formatQuoteRow($saved) : null], 201);
}

if ($method === 'PATCH' || $method === 'PUT') {
    $admin = requireAdmin();
    $data = getJsonBody();
    $code = trim((string)($data['code'] ?? ''));

    if ($code === '') {
        jsonResponse(['success' => false, 'error' => 'Código de cotización requerido.'], 400);
    }

    $sel = $pdo->prepare('SELECT * FROM quotes WHERE code = ? LIMIT 1');
    $sel->execute([$code]);
    $row = $sel->fetch();
    if (!$row) {
        jsonResponse(['success' => false, 'error' => 'Cotización no encontrada.'], 404);
    }

    if (!empty($data['noteText'])) {
        $notes = decodeJsonColumn($row['notes_json'], []);
        array_unshift($notes, [
            'author' => trim((string)($data['author'] ?? $admin['name'])),
            'text' => trim((string)$data['noteText']),
            'date' => date('d/m/Y H:i')
        ]);
        $upd = $pdo->prepare('UPDATE quotes SET notes_json = ? WHERE code = ?');
        $upd->execute([json_encode($notes, JSON_UNESCAPED_UNICODE), $code]);
        logActivity($pdo, "Agregó nota a cotización #$code", $admin['name']);
        jsonResponse(['success' => true]);
    }

    $newStatus = trim((string)($data['status'] ?? $row['status']));
    $newStage = trim((string)($data['stage'] ?? $row['stage']));
    $upd = $pdo->prepare('UPDATE quotes SET status = ?, stage = ? WHERE code = ?');
    $upd->execute([$newStatus, $newStage, $code]);

    hubspotSafeRun(static function () use ($pdo, $code): void {
        $qStmt = $pdo->prepare('SELECT * FROM quotes WHERE code = ? LIMIT 1');
        $qStmt->execute([$code]);
        $updated = $qStmt->fetch();
        if ($updated) {
            hubspotSyncQuote(formatQuoteRow($updated));
        }
    });

    logActivity($pdo, "Actualizó cotización #$code a '$newStatus'", $admin['name']);
    jsonResponse(['success' => true]);
}

jsonResponse(['success' => false, 'error' => 'Método no permitido.'], 405);
