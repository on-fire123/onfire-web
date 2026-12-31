<?php
/**
 * ONFIRE - ENDPOINT ADMINISTRATIVO SMTP / CORREO TRANSACCIONAL
 * Permite configurar y probar el correo de Hostinger (smtp.hostinger.com) desde Admin -> Integraciones.
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_validators.php';
require_once __DIR__ . '/_mailer.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? 'status';

// Cron público autenticado con clave HMAC derivada del servidor para Hostinger Cron Jobs
if ($action === 'send_due_reminders') {
    $pdo = getPDO();
    global $ONFIRE_DB_CFG;
    $expectedKey = hash_hmac('sha256', 'onfire-reminders-cron', (string)($ONFIRE_DB_CFG['db_pass'] ?? 'onfire'));
    $providedKey = trim((string)($_GET['cron_key'] ?? ''));
    $actorName = 'Cron Automático';
    if ($providedKey === '' || !hash_equals($expectedKey, $providedKey)) {
        $admin = requireAdmin();
        $actorName = $admin['name'] ?? 'Administrador';
    }
    $windowMin = max(1, min(1440, (int)($_GET['window'] ?? 15)));
    $result = onfireSendDueFollowUpReminders($pdo, $windowMin);
    if (($result['sent'] ?? 0) > 0) {
        logActivity($pdo, "Envió {$result['sent']} recordatorio(s) de seguimiento por correo", $actorName);
    }
    jsonResponse(['success' => true] + $result);
}

$admin = requireAdmin();
$pdo = getPDO();

if ($method === 'GET' && $action === 'cron_info') {
    global $ONFIRE_DB_CFG;
    $cronKey = hash_hmac('sha256', 'onfire-reminders-cron', (string)($ONFIRE_DB_CFG['db_pass'] ?? 'onfire'));
    jsonResponse([
        'success' => true,
        'cronUrl' => 'https://onfireprotect.com/api/mail.php?action=send_due_reminders&cron_key=' . $cronKey
    ]);
}

function buildMailStatusPayload(): array
{
    $cfg = getMailConfig();
    $host = trim((string)($cfg['smtpHost'] ?? ''));
    $user = trim((string)($cfg['smtpUser'] ?? ''));
    $pass = (string)($cfg['smtpPass'] ?? '');
    $configured = ($host !== '' && $user !== '' && $pass !== '');

    return [
        'success' => true,
        'configured' => $configured,
        'enabled' => !empty($cfg['enabled']),
        'connected' => $configured && !empty($cfg['enabled']),
        'smtpHost' => $host ?: 'smtp.hostinger.com',
        'smtpPort' => (int)($cfg['smtpPort'] ?? 465),
        'smtpUser' => $user ?: 'soporte@onfireprotect.com',
        'fromEmail' => trim((string)($cfg['fromEmail'] ?? ($user ?: 'soporte@onfireprotect.com'))),
        'fromName' => trim((string)($cfg['fromName'] ?? 'OnFire Protect Ecuador')),
        'passConfigured' => $pass !== '',
        'updatedAt' => $cfg['updatedAt'] ?? null
    ];
}

if ($method === 'GET' && $action === 'status') {
    jsonResponse(buildMailStatusPayload());
}

if ($method === 'POST' && $action === 'save') {
    $data = getJsonBody();
    $current = getMailConfig();

    $smtpHost = trim((string)($data['smtpHost'] ?? ($current['smtpHost'] ?: 'smtp.hostinger.com')));
    $smtpPort = (int)($data['smtpPort'] ?? ($current['smtpPort'] ?: 465));
    if (!in_array($smtpPort, [465, 587], true)) {
        jsonResponse(['success' => false, 'error' => 'El puerto SMTP debe ser 465 (SSL) o 587 (STARTTLS).'], 400);
    }

    [$uOk, $smtpUser, $uMsg] = onfireValidEmail((string)($data['smtpUser'] ?? ($current['smtpUser'] ?? '')), true);
    if (!$uOk) {
        jsonResponse(['success' => false, 'error' => $uMsg], 400);
    }

    $rawPass = (string)($data['smtpPass'] ?? '');
    $smtpPass = $rawPass !== '' ? $rawPass : (string)($current['smtpPass'] ?? '');
    if ($smtpPass === '') {
        jsonResponse(['success' => false, 'error' => 'Ingresa la contraseña del buzón SMTP.'], 400);
    }

    $fromEmail = trim((string)($data['fromEmail'] ?? '')) ?: $smtpUser;
    [$fOk, $cleanFrom, $fMsg] = onfireValidEmail($fromEmail, true);
    if (!$fOk) {
        jsonResponse(['success' => false, 'error' => $fMsg], 400);
    }
    $fromName = trim((string)($data['fromName'] ?? ($current['fromName'] ?: 'OnFire Protect Ecuador')));

    if (!saveMailConfig([
        'enabled' => true,
        'smtpHost' => $smtpHost,
        'smtpPort' => $smtpPort,
        'smtpUser' => $smtpUser,
        'smtpPass' => $smtpPass,
        'fromEmail' => $cleanFrom,
        'fromName' => $fromName,
        'updatedAt' => date('d/m/Y H:i:s')
    ])) {
        jsonResponse(['success' => false, 'error' => 'No se pudo guardar config/mail.php en el servidor.'], 500);
    }

    logActivity($pdo, "Configuró servidor SMTP ({$smtpHost}:{$smtpPort} · {$smtpUser})", $admin['name']);
    jsonResponse(buildMailStatusPayload());
}

if ($method === 'POST' && $action === 'test') {
    $data = getJsonBody();
    [$ok, $toEmail, $msg] = onfireValidEmail((string)($data['toEmail'] ?? ($admin['email'] ?? '')), true);
    if (!$ok) {
        jsonResponse(['success' => false, 'error' => $msg], 400);
    }

    $res = onfireSendHtmlMailWithResult(
        $toEmail,
        (string)($admin['name'] ?? 'Administrador'),
        'Prueba SMTP — OnFire Protect Ecuador',
        onfireWrapEmailTemplate(
            'Conexión SMTP verificada',
            '<p>Hola,</p><p>Este correo confirma que el servidor SMTP de <strong>OnFire Protect</strong> está configurado y enviando mensajes reales correctamente (recuperación de contraseña, pedidos y cotizaciones).</p>'
        )
    );

    if (empty($res['ok'])) {
        jsonResponse([
            'success' => false,
            'via' => $res['via'] ?? 'smtp',
            'latencyMs' => $res['latencyMs'] ?? 0,
            'error' => $res['error'] ?: 'No se pudo completar el envío de prueba SMTP.'
        ], 502);
    }

    logActivity($pdo, "Envió correo de prueba SMTP a {$toEmail} ({$res['latencyMs']}ms)", $admin['name']);
    jsonResponse([
        'success' => true,
        'via' => $res['via'] ?? 'smtp',
        'latencyMs' => $res['latencyMs'] ?? 0,
        'toEmail' => $toEmail
    ]);
}

jsonResponse(['success' => false, 'error' => 'Acción SMTP no válida.'], 400);
