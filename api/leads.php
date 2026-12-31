<?php
/**
 * ONFIRE - FORMULARIO DE CONTACTO Y LEADS COMERCIALES
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_validators.php';
require_once __DIR__ . '/_hubspot.php';
require_once __DIR__ . '/_mailer.php';

$pdo = getPDO();
onfireEnsureCrmTrackingColumns($pdo);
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

    $sessionUser = currentUser();
    $isAdminActor = $sessionUser && (($sessionUser['role'] ?? '') === 'ADMIN');
    $assignedTo = ($isAdminActor && !empty($data['assignedTo']))
        ? (trim((string)strip_tags((string)$data['assignedTo'])) ?: 'Por asignar')
        : 'Por asignar';
    $followUpAt = ($isAdminActor && !empty($data['followUpAt']))
        ? onfireNormalizeFollowUpAt($data['followUpAt'])
        : null;
    $followUpNote = ($isAdminActor && !empty($data['followUpNote']))
        ? mb_substr(trim((string)strip_tags((string)$data['followUpNote'])), 0, 240)
        : null;

    onfireRecordRateLimitHit('leads_ip:' . onfireClientIp(), 900);

    $ins = $pdo->prepare(
        'INSERT INTO leads_messages (id, kind, reason, name, company, email, phone, topic, message, source, status, unread, assigned_to, follow_up_at, follow_up_note)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, "Nuevo", 1, ?, ?, ?)'
    );
    $ins->execute([$id, $kind, $reason, $name, $company, $email, $phone, $topic, $message, $source, $assignedTo, $followUpAt, $followUpNote]);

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
    if (!$isAdminActor) {
        onfireSendContactConfirmationEmail([
            'id' => $id,
            'name' => $name,
            'email' => $email,
            'reason' => $reason,
            'topic' => $topic
        ]);
        onfireSendAdminAlertEmail(
            $pdo,
            ($kind === 'lead' ? "Nuevo Lead: {$name}" : "Nuevo Mensaje Web ({$reason}): {$name}"),
            $kind === 'lead' ? "Nuevo Lead Comercial [{$id}]" : "Nuevo Mensaje Web [{$id}]",
            [
                'Nombre' => $name,
                'Empresa' => $company ?: 'Particular',
                'Correo' => $email,
                'Teléfono' => $phone,
                'Motivo / Origen' => trim($reason . ($source !== '' ? " · {$source}" : '')),
                'Detalle' => $topic ?: $message
            ],
            $kind === 'lead' ? '#/admin/leads' : '#/admin/mensajes'
        );
    }
    if ($isAdminActor && $assignedTo !== 'Por asignar') {
        onfireSendAssignmentEmail($pdo, [
            'assignedTo' => $assignedTo,
            'notifyEmail' => (string)($data['notifyEmail'] ?? ''),
            'kind' => $kind === 'lead' ? 'Lead Comercial' : 'Mensaje',
            'ref' => $id,
            'client' => $name,
            'company' => $company ?: 'Particular',
            'clientEmail' => $email,
            'phone' => $phone,
            'summary' => $topic ?: $message,
            'assignedBy' => $sessionUser['name'] ?? 'Admin',
            'followUpAt' => (string)($data['followUpAt'] ?? ''),
            'followUpNote' => (string)($data['followUpNote'] ?? ''),
            'route' => $kind === 'lead' ? '#/admin/leads' : '#/admin/mensajes'
        ]);
    }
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

    if (($data['action'] ?? '') === 'reply_email') {
        require_once __DIR__ . '/_mailer.php';
        $replySubject = trim((string)strip_tags((string)($data['replySubject'] ?? '')));
        $replyBody = trim((string)strip_tags((string)($data['replyBody'] ?? '')));
        [$toOk, $toEmail, $toMsg] = onfireValidEmail((string)($row['email'] ?? ''), false);
        if (!$toOk) {
            jsonResponse(['success' => false, 'error' => 'El contacto no tiene un correo válido para responder.'], 400);
        }
        if ($replySubject === '' || mb_strlen($replyBody, 'UTF-8') < 3) {
            jsonResponse(['success' => false, 'error' => 'Asunto y mensaje de respuesta requeridos.'], 400);
        }

        $safeRecName = htmlspecialchars((string)($row['name'] ?: 'Cliente'), ENT_QUOTES, 'UTF-8');
        $safeMsgHtml = nl2br(htmlspecialchars($replyBody, ENT_QUOTES, 'UTF-8'));
        $safeSender = htmlspecialchars((string)($admin['name'] ?? 'Equipo Técnico OnFire'), ENT_QUOTES, 'UTF-8');
        $html = "<p>Hola <strong>{$safeRecName}</strong>,</p>"
              . "<div style=\"margin:12px 0;line-height:1.6;\">{$safeMsgHtml}</div>"
              . "<p style=\"font-size:12px;color:#4b5563;margin-top:16px;\">Atentamente,<br><strong>{$safeSender}</strong> · OnFire Protect Ecuador<br>WhatsApp: +593 98 992 1290</p>";
        $sendRes = onfireSendHtmlMailWithResult($toEmail, (string)($row['name'] ?: ''), $replySubject, onfireWrapEmailTemplate($replySubject, $html));
        if (empty($sendRes['ok'])) {
            jsonResponse(['success' => false, 'error' => $sendRes['error'] ?: 'No se pudo enviar la respuesta SMTP.'], 502);
        }

        $stamp = date('d/m/Y H:i');
        $existingMsg = trim((string)($row['message'] ?? ''));
        $updatedMsg = ($existingMsg !== '' ? $existingMsg . "\n\n" : '') . "[Respuesta enviada {$stamp} por {$admin['name']} — {$replySubject}]:\n{$replyBody}";
        $pdo->prepare('UPDATE leads_messages SET status = "Respondido", unread = 0, message = ? WHERE id = ?')->execute([$updatedMsg, $id]);

        logActivity($pdo, "Respondió por correo a {$toEmail} (ref {$id})", $admin['name']);
        hubspotSafeRun(static function () use ($toEmail, $replySubject, $replyBody): void {
            $cid = hubspotFindContactIdByEmail($toEmail);
            if ($cid) {
                hubspotCreateNote("✉️ Respuesta enviada desde Panel OnFire\nAsunto: {$replySubject}\n\n{$replyBody}", $cid);
            }
        });

        jsonResponse([
            'success' => true,
            'id' => $id,
            'status' => 'Respondido',
            'unread' => false,
            'message' => $updatedMsg,
            'replyMail' => ['sent' => true, 'email' => $toEmail]
        ]);
    }

    $newStatus = isset($data['status']) ? trim((string)strip_tags((string)$data['status'])) : (string)$row['status'];
    $newUnread = array_key_exists('unread', $data) ? ((bool)$data['unread'] ? 1 : 0) : (int)$row['unread'];
    $newAssigned = array_key_exists('assignedTo', $data)
        ? (trim((string)strip_tags((string)$data['assignedTo'])) ?: 'Por asignar')
        : (string)($row['assigned_to'] ?? 'Por asignar');
    $newFollowAt = array_key_exists('followUpAt', $data)
        ? onfireNormalizeFollowUpAt($data['followUpAt'])
        : ($row['follow_up_at'] ?? null);
    $newFollowNote = array_key_exists('followUpNote', $data)
        ? mb_substr(trim((string)strip_tags((string)$data['followUpNote'])), 0, 240)
        : (string)($row['follow_up_note'] ?? '');
    $newFollowDone = array_key_exists('followUpDone', $data)
        ? ((bool)$data['followUpDone'] ? 1 : 0)
        : (int)($row['follow_up_done'] ?? 0);
    $resetNotified = array_key_exists('followUpAt', $data) && $newFollowAt !== ($row['follow_up_at'] ?? null);

    $upd = $pdo->prepare(
        $resetNotified
            ? 'UPDATE leads_messages SET status = ?, unread = ?, assigned_to = ?, follow_up_at = ?, follow_up_note = ?, follow_up_done = ?, follow_up_notified_at = NULL WHERE id = ?'
            : 'UPDATE leads_messages SET status = ?, unread = ?, assigned_to = ?, follow_up_at = ?, follow_up_note = ?, follow_up_done = ? WHERE id = ?'
    );
    $upd->execute([
        $newStatus,
        $newUnread,
        $newAssigned,
        $newFollowAt,
        $newFollowNote !== '' ? $newFollowNote : null,
        $newFollowDone,
        $id
    ]);

    if (array_key_exists('assignedTo', $data) || array_key_exists('followUpAt', $data)) {
        hubspotSafeRun(static function () use ($row, $id, $data, $newAssigned, $newFollowAt, $newFollowNote): void {
            $cid = hubspotFindContactIdByEmail((string)($row['email'] ?? ''));
            if ($cid) {
                $notes = [];
                if (array_key_exists('assignedTo', $data)) {
                    $notes[] = "Responsable asignado: {$newAssigned}";
                }
                if (!empty($newFollowAt)) {
                    $notes[] = "Recordatorio programado: " . date('d/m/Y H:i', strtotime($newFollowAt)) . ($newFollowNote ? " ({$newFollowNote})" : '');
                }
                if ($notes) {
                    hubspotCreateNote("📌 Gestión comercial [{$id}]\n" . implode("\n", $notes), $cid);
                }
            }
        });
    }

    $assigneeChanged = array_key_exists('assignedTo', $data)
        && $newAssigned !== 'Por asignar'
        && ($newAssigned !== (string)($row['assigned_to'] ?? 'Por asignar') || !empty($data['notifyEmail']));
    $assignmentMail = null;
    if ($assigneeChanged || (!empty($data['sendNotifyEmail']) && $newAssigned !== 'Por asignar')) {
        $isLeadKind = ($row['kind'] ?? 'message') === 'lead';
        $assignmentMail = onfireSendAssignmentEmail($pdo, [
            'assignedTo' => $newAssigned,
            'notifyEmail' => (string)($data['notifyEmail'] ?? ''),
            'kind' => $isLeadKind ? 'Lead Comercial' : 'Mensaje de Contacto',
            'ref' => $id,
            'client' => (string)($row['name'] ?? ''),
            'company' => (string)($row['company'] ?: 'Particular'),
            'clientEmail' => (string)($row['email'] ?? ''),
            'phone' => (string)($row['phone'] ?? ''),
            'summary' => (string)($row['topic'] ?: $row['message']),
            'assignedBy' => $admin['name'] ?? 'Administrador',
            'followUpAt' => (string)($newFollowAt ?? ''),
            'followUpNote' => $newFollowNote,
            'route' => $isLeadKind ? '#/admin/leads' : '#/admin/mensajes'
        ]);
    }

    $actMsg = "Actualizó registro $id a '$newStatus'";
    if (array_key_exists('assignedTo', $data)) {
        $actMsg .= " · responsable: $newAssigned";
    }
    if (!empty($data['followUpAt'])) {
        $actMsg .= " · recordatorio: " . $data['followUpAt'];
    }
    logActivity($pdo, $actMsg, $admin['name']);
    jsonResponse([
        'success' => true,
        'id' => $id,
        'status' => $newStatus,
        'unread' => (bool)$newUnread,
        'assignedTo' => $newAssigned,
        'followUpAt' => onfireFormatDatetimeLocal($newFollowAt),
        'followUpNote' => $newFollowNote,
        'followUpDone' => (bool)$newFollowDone,
        'assignmentMail' => $assignmentMail
    ]);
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
