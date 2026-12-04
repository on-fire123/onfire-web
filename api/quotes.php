<?php
/**
 * ONFIRE - COTIZACIONES Y PIPELINE KANBAN (Público POST / Admin GET & PATCH)
 */

require_once __DIR__ . '/_bootstrap.php';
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
    $data = getJsonBody();

    $code = trim((string)($data['code'] ?? '')) ?: ('COT-' . date('Y') . '-' . random_int(1000, 9999));
    $clientName = trim((string)($data['client'] ?? ($data['contact'] ?? 'Cliente')));
    $company = trim((string)($data['company'] ?? 'Particular')) ?: 'Particular';
    $email = strtolower(trim((string)($data['email'] ?? '')));
    $phone = trim((string)($data['phone'] ?? ''));
    $city = trim((string)($data['city'] ?? 'Guayaquil'));
    $requestType = trim((string)($data['requestType'] ?? 'Proyecto'));
    $solution = trim((string)($data['solution'] ?? ($data['requirement'] ?? '')));
    $description = trim((string)($data['description'] ?? ($data['requirement'] ?? '')));
    $status = trim((string)($data['status'] ?? 'Nueva'));
    $stage = trim((string)($data['stage'] ?? 'nueva'));
    $assignedTo = trim((string)($data['assignedTo'] ?? 'Por asignar'));
    $estimatedValue = (float)($data['estimatedValue'] ?? 0);
    $quoteDate = trim((string)($data['date'] ?? '')) ?: date('d/m/Y');
    $preferWa = isset($data['preferWhatsapp']) ? ((bool)$data['preferWhatsapp'] ? 1 : 0) : 1;
    $hasAttachment = !empty($data['hasAttachment']) || !empty($data['attachmentUrl']) ? 1 : 0;
    $attachmentName = !empty($data['attachmentName']) ? trim((string)$data['attachmentName']) : null;
    $attachmentUrl = !empty($data['attachmentUrl']) ? trim((string)$data['attachmentUrl']) : null;
    $notes = !empty($data['notes']) && is_array($data['notes']) ? $data['notes'] : [];

    if ($email === '') {
        jsonResponse(['success' => false, 'error' => 'El correo electrónico es obligatorio.'], 400);
    }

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

    $fetch = $pdo->prepare('SELECT * FROM quotes WHERE code = ? LIMIT 1');
    $fetch->execute([$code]);
    $saved = $fetch->fetch();

    if ($saved) {
        $formattedQuote = formatQuoteRow($saved);
        hubspotSafeRun(static function () use ($formattedQuote): void {
            hubspotSyncQuote($formattedQuote);
        });
        whatsappSafeRun(static function () use ($formattedQuote): void {
            whatsappNotifyQuote($formattedQuote);
        });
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
