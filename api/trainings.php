<?php
/**
 * ONFIRE - CAPACITACIONES TÉCNICAS E INSCRIPCIONES
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_validators.php';
require_once __DIR__ . '/_hubspot.php';
require_once __DIR__ . '/_mailer.php';

$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? '';

if ($method === 'GET' && $action === 'registrations') {
    requireAdmin();
    $trainingId = trim((string)($_GET['trainingId'] ?? ''));
    if ($trainingId !== '') {
        $stmt = $pdo->prepare('SELECT * FROM training_registrations WHERE training_id = ? ORDER BY created_at DESC');
        $stmt->execute([$trainingId]);
    } else {
        $stmt = $pdo->query('SELECT * FROM training_registrations ORDER BY created_at DESC');
    }
    $rows = $stmt->fetchAll();
    $registrations = array_map(static function ($r) {
        return [
            'id' => $r['id'],
            'trainingId' => $r['training_id'],
            'name' => trim($r['first_name'] . ' ' . $r['last_name']),
            'company' => $r['company'] ?: 'Particular',
            'role' => $r['job_role'],
            'email' => $r['email'],
            'phone' => $r['phone'],
            'date' => date('d/m/Y H:i', strtotime($r['created_at']))
        ];
    }, $rows);
    jsonResponse(['success' => true, 'registrations' => $registrations]);
}

if ($method === 'GET') {
    $rows = $pdo->query('SELECT * FROM trainings ORDER BY created_at DESC')->fetchAll();
    jsonResponse(['success' => true, 'trainings' => array_map('formatTrainingRow', $rows)]);
}

if ($method === 'POST' && $action === 'register') {
    onfireEnforceRateLimit('training_reg_ip:' . onfireClientIp(), 10, 900);
    $data = getJsonBody();
    $trainingId = trim((string)($data['trainingId'] ?? ''));
    [$firstOk, $firstName, $firstMsg] = onfireValidPersonName((string)($data['firstName'] ?? ''), 'Nombre');
    if (!$firstOk) {
        jsonResponse(['success' => false, 'field' => 'firstName', 'error' => $firstMsg, 'message' => $firstMsg], 400);
    }
    [$lastOk, $lastName, $lastMsg] = onfireValidPersonName((string)($data['lastName'] ?? ''), 'Apellido');
    if (!$lastOk) {
        jsonResponse(['success' => false, 'field' => 'lastName', 'error' => $lastMsg, 'message' => $lastMsg], 400);
    }
    $company = trim((string)preg_replace('/\s+/', ' ', strip_tags((string)($data['company'] ?? '')))) ?: 'Particular';
    $jobRole = trim((string)preg_replace('/\s+/', ' ', strip_tags((string)($data['role'] ?? ''))));
    if (mb_strlen($jobRole, 'UTF-8') < 2) {
        jsonResponse(['success' => false, 'field' => 'role', 'error' => 'Indica tu cargo o especialidad.', 'message' => 'Indica tu cargo o especialidad.'], 400);
    }
    [$emailOk, $email, $emailMsg] = onfireValidEmail((string)($data['email'] ?? ''), false);
    if (!$emailOk) {
        jsonResponse(['success' => false, 'field' => 'email', 'error' => $emailMsg, 'message' => $emailMsg], 400);
    }
    [$phoneOk, $phone, $phoneMsg] = onfireValidPhone((string)($data['phone'] ?? ''));
    if (!$phoneOk) {
        jsonResponse(['success' => false, 'field' => 'phone', 'error' => $phoneMsg, 'message' => $phoneMsg], 400);
    }
    if ($trainingId === '') {
        jsonResponse(['success' => false, 'error' => 'Actividad no especificada.'], 400);
    }

    $trStmt = $pdo->prepare('SELECT id, title, modality, date_label, time_label, price, status_type, capacity, enrolled FROM trainings WHERE id = ? LIMIT 1');
    $trStmt->execute([$trainingId]);
    $trainingRow = $trStmt->fetch();
    if (!$trainingRow) {
        jsonResponse(['success' => false, 'error' => 'La capacitación seleccionada no existe.'], 404);
    }
    if (($trainingRow['status_type'] ?? 'open') !== 'open') {
        jsonResponse(['success' => false, 'error' => 'Las inscripciones para esta actividad no están abiertas actualmente.'], 400);
    }
    if ((int)$trainingRow['enrolled'] >= (int)$trainingRow['capacity']) {
        jsonResponse(['success' => false, 'error' => 'Los cupos para esta capacitación ya están completos.'], 409);
    }

    $dupCheck = $pdo->prepare('SELECT id FROM training_registrations WHERE training_id = ? AND LOWER(email) = ? LIMIT 1');
    $dupCheck->execute([$trainingId, $email]);
    if ($dupCheck->fetch()) {
        jsonResponse(['success' => false, 'field' => 'email', 'error' => 'Este correo ya está inscrito en esta capacitación.', 'message' => 'Este correo ya está inscrito en esta capacitación.'], 409);
    }

    onfireRecordRateLimitHit('training_reg_ip:' . onfireClientIp(), 900);

    $ins = $pdo->prepare(
        'INSERT INTO training_registrations (training_id, first_name, last_name, company, job_role, email, phone)
         VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    $ins->execute([$trainingId, $firstName, $lastName, $company, $jobRole, $email, $phone]);

    $upd = $pdo->prepare('UPDATE trainings SET enrolled = enrolled + 1 WHERE id = ?');
    $upd->execute([$trainingId]);

    $tTitle = (string)($trainingRow['title'] ?? 'Capacitación OnFire');
    $leadId = 'LED-' . random_int(100, 9999);
    $leadIns = $pdo->prepare(
        'INSERT INTO leads_messages (id, kind, reason, name, company, email, phone, topic, message, source, status, unread)
         VALUES (?, "lead", "Capacitaciones", ?, ?, ?, ?, ?, ?, "Academia / Capacitaciones", "Nuevo", 1)'
    );
    $leadIns->execute([$leadId, "$firstName $lastName", $company, $email, $phone, "Inscripción: $tTitle", "Cargo: $jobRole"]);

    logActivity($pdo, "Nueva inscripción a capacitación ($trainingId): $firstName $lastName", "$firstName $lastName");
    onfireSendTrainingConfirmationEmail([
        'name' => "$firstName $lastName",
        'email' => $email,
        'title' => $tTitle,
        'modality' => (string)($trainingRow['modality'] ?? 'Guayaquil'),
        'date' => (string)($trainingRow['date_label'] ?? 'Próxima convocatoria'),
        'time' => (string)($trainingRow['time_label'] ?? ''),
        'price' => (float)($trainingRow['price'] ?? 0)
    ]);
    onfireSendAdminAlertEmail($pdo, "Nueva Inscripción: {$tTitle}", "Nueva Inscripción a Capacitación", [
        'Capacitación' => $tTitle,
        'Participante' => "$firstName $lastName",
        'Empresa' => $company,
        'Cargo / Especialidad' => $jobRole,
        'Correo' => $email,
        'Teléfono' => $phone
    ], '#/admin/capacitaciones');
    hubspotSafeRun(static function () use ($firstName, $lastName, $email, $phone, $company, $jobRole, $trainingRow): void {
        $cid = hubspotUpsertContact([
            'firstName' => $firstName,
            'lastName' => $lastName,
            'email' => $email,
            'phone' => $phone,
            'company' => $company,
            'lifecycle' => 'lead'
        ]);
        if ($cid !== null) {
            $tTitle = (string)($trainingRow['title'] ?? 'Capacitación OnFire');
            hubspotCreateNote(
                "🎓 Inscripción a Capacitación Web\nCurso: $tTitle\nCargo / Especialidad: $jobRole\nEmpresa: $company\nTeléfono: $phone",
                $cid
            );
        }
    });
    jsonResponse(['success' => true], 201);
}

if ($method === 'POST') {
    $admin = requireAdmin();
    $data = getJsonBody();
    $title = trim((string)($data['title'] ?? ''));
    if ($title === '') {
        jsonResponse(['success' => false, 'error' => 'El título de la capacitación es requerido.'], 400);
    }

    $id = trim((string)($data['id'] ?? '')) ?: ('cap-' . time() . '-' . bin2hex(random_bytes(2)));
    $category = trim((string)($data['category'] ?? 'Formación Técnica'));
    $modality = trim((string)($data['modality'] ?? 'Presencial · Guayaquil'));
    $dateLabel = trim((string)($data['date'] ?? 'Próximamente'));
    $timeLabel = trim((string)($data['time'] ?? '09:00 - 13:00'));
    $duration = trim((string)($data['duration'] ?? '4 horas'));
    $instructor = trim((string)($data['instructor'] ?? 'Equipo Ingeniería OnFire'));
    $audience = trim((string)($data['targetAudience'] ?? 'Ingenieros y personal técnico'));
    $topics = !empty($data['topics']) && is_array($data['topics']) ? $data['topics'] : ['Normativa y aplicación práctica'];
    $price = (float)($data['price'] ?? 0);
    $capacity = max(1, (int)($data['capacity'] ?? 25));
    $enrolled = max(0, (int)($data['enrolled'] ?? 0));
    $status = trim((string)($data['status'] ?? 'Inscripciones Abiertas'));
    $statusType = trim((string)($data['statusType'] ?? 'open'));

    $stmt = $pdo->prepare(
        'INSERT INTO trainings (id, title, category, modality, date_label, time_label, duration, instructor, target_audience, topics_json, price, capacity, enrolled, status, status_type)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           title = VALUES(title), category = VALUES(category), modality = VALUES(modality),
           date_label = VALUES(date_label), time_label = VALUES(time_label), duration = VALUES(duration),
           instructor = VALUES(instructor), target_audience = VALUES(target_audience),
           topics_json = VALUES(topics_json), price = VALUES(price), capacity = VALUES(capacity),
           status = VALUES(status), status_type = VALUES(status_type)'
    );
    $stmt->execute([
        $id, $title, $category, $modality, $dateLabel, $timeLabel, $duration,
        $instructor, $audience, json_encode($topics, JSON_UNESCAPED_UNICODE),
        $price, $capacity, $enrolled, $status, $statusType
    ]);

    logActivity($pdo, "Guardó capacitación: $title", $admin['name']);
    jsonResponse(['success' => true, 'id' => $id]);
}

jsonResponse(['success' => false, 'error' => 'Método no permitido.'], 405);
