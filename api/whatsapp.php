<?php
/**
 * ONFIRE - ENDPOINT ADMIN DE WHATSAPP BUSINESS CLOUD API
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_whatsapp.php';

$admin = requireAdmin();
$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? 'status';

function whatsappWebhookUrl(): string
{
    $scheme = (
        (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ||
        (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https')
    ) ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'] ?? 'onfireprotect.com';
    return $scheme . '://' . $host . '/api/whatsapp_webhook.php';
}

function buildWhatsappStatusPayload(): array
{
    $cfg = getWhatsappConfig();
    $token = trim((string)($cfg['token'] ?? ''));
    $phoneId = trim((string)($cfg['phoneNumberId'] ?? ''));
    $configured = ($token !== '' && $phoneId !== '');

    $connected = false;
    $apiStatus = 'Sin configurar';
    $latencyMs = 0;
    $error = null;
    $displayPhone = (string)($cfg['displayPhone'] ?? '+593 98 765 4321');
    $verifiedName = (string)($cfg['verifiedName'] ?? 'OnFire');
    $qualityRating = (string)($cfg['qualityRating'] ?? 'Pendiente');

    if ($configured) {
        $ping = whatsappGraphRequest('GET', '/' . rawurlencode($phoneId) . '?fields=display_phone_number,verified_name,quality_rating');
        $latencyMs = $ping['latencyMs'];
        if ($ping['ok'] && is_array($ping['data'])) {
            $connected = true;
            $apiStatus = '200 OK';
            $displayPhone = (string)($ping['data']['display_phone_number'] ?? $displayPhone);
            $verifiedName = (string)($ping['data']['verified_name'] ?? $verifiedName);
            $qualityRating = (string)($ping['data']['quality_rating'] ?? 'GREEN');
        } else {
            $apiStatus = 'Error ' . ($ping['status'] ?: 'Red');
            $error = $ping['error'];
        }
    }

    return [
        'success' => true,
        'configured' => $configured,
        'enabled' => (bool)($cfg['enabled'] ?? true),
        'connected' => $connected,
        'phoneNumberId' => $phoneId,
        'wabaId' => (string)($cfg['wabaId'] ?? ''),
        'displayPhone' => $displayPhone,
        'verifiedName' => $verifiedName,
        'qualityRating' => $qualityRating,
        'verifyToken' => (string)($cfg['verifyToken'] ?? 'onfire-wa-verify-2026'),
        'webhookUrl' => whatsappWebhookUrl(),
        'templateName' => (string)($cfg['templateName'] ?? 'hello_world'),
        'templateLang' => (string)($cfg['templateLang'] ?? 'en_US'),
        'adminNotifyPhone' => (string)($cfg['adminNotifyPhone'] ?? ''),
        'tokenPreview' => maskWhatsappToken($token),
        'apiStatus' => $apiStatus,
        'latencyMs' => $latencyMs,
        'lastTestAt' => $cfg['lastTestAt'] ?? null,
        'error' => $error
    ];
}

if ($method === 'GET' && $action === 'status') {
    jsonResponse(buildWhatsappStatusPayload());
}

if ($method === 'POST' && $action === 'save') {
    $data = getJsonBody();
    $current = getWhatsappConfig();

    $phoneNumberId = preg_replace('/[^0-9]/', '', (string)($data['phoneNumberId'] ?? $current['phoneNumberId']));
    $wabaId = preg_replace('/[^0-9]/', '', (string)($data['wabaId'] ?? $current['wabaId']));
    $newToken = trim((string)($data['token'] ?? ''));
    $tokenToSave = $newToken !== '' ? $newToken : (string)($current['token'] ?? '');
    $verifyToken = trim((string)($data['verifyToken'] ?? $current['verifyToken'])) ?: 'onfire-wa-verify-2026';
    $templateName = trim((string)($data['templateName'] ?? $current['templateName'])) ?: 'hello_world';
    $templateLang = trim((string)($data['templateLang'] ?? $current['templateLang'])) ?: 'en_US';
    $adminNotifyPhone = trim((string)($data['adminNotifyPhone'] ?? $current['adminNotifyPhone']));
    $enabled = isset($data['enabled']) ? (bool)$data['enabled'] : true;

    if ($phoneNumberId === '' || $tokenToSave === '') {
        jsonResponse(['success' => false, 'error' => 'Phone Number ID y Access Token de Meta son obligatorios.'], 400);
    }

    $check = whatsappGraphRequest('GET', '/' . rawurlencode($phoneNumberId) . '?fields=display_phone_number,verified_name,quality_rating', null, $tokenToSave);
    if (!$check['ok']) {
        jsonResponse([
            'success' => false,
            'error' => 'Meta rechazó las credenciales (' . ($check['error'] ?: 'HTTP ' . $check['status']) . ').'
        ], 400);
    }

    $displayPhone = (string)($check['data']['display_phone_number'] ?? $current['displayPhone']);
    $verifiedName = (string)($check['data']['verified_name'] ?? $current['verifiedName']);
    $qualityRating = (string)($check['data']['quality_rating'] ?? 'GREEN');

    if (!saveWhatsappConfig([
        'phoneNumberId' => $phoneNumberId,
        'wabaId' => $wabaId,
        'token' => $tokenToSave,
        'verifyToken' => $verifyToken,
        'templateName' => $templateName,
        'templateLang' => $templateLang,
        'adminNotifyPhone' => $adminNotifyPhone,
        'displayPhone' => $displayPhone,
        'verifiedName' => $verifiedName,
        'qualityRating' => $qualityRating,
        'enabled' => $enabled
    ])) {
        jsonResponse(['success' => false, 'error' => 'No se pudo guardar config/whatsapp.php.'], 500);
    }

    logActivity($pdo, 'Configuró WhatsApp Business Cloud API (' . $displayPhone . ')', $admin['name']);
    jsonResponse(buildWhatsappStatusPayload());
}

if ($method === 'POST' && $action === 'test') {
    $data = getJsonBody();
    $toPhone = trim((string)($data['to'] ?? ''));
    $mode = trim((string)($data['mode'] ?? 'template'));
    $customText = trim((string)($data['message'] ?? 'Hola desde OnFire Protect · Prueba de WhatsApp Business Cloud API.'));

    if ($toPhone === '') {
        jsonResponse(['success' => false, 'error' => 'Ingresa un número de WhatsApp destino (ej. +593987654321).'], 400);
    }

    $res = ($mode === 'text')
        ? whatsappSendText($toPhone, $customText)
        : whatsappSendTemplate($toPhone);

    if (!$res['ok']) {
        jsonResponse([
            'success' => false,
            'error' => $res['error'] ?: 'Error enviando mensaje de prueba',
            'status' => $res['status'],
            'details' => $res['data']
        ], 400);
    }

    $nowStr = date('d/m/Y H:i:s');
    saveWhatsappConfig(['lastTestAt' => $nowStr]);
    $messageId = (string)($res['data']['messages'][0]['id'] ?? 'wamid.ok');
    logActivity($pdo, "Envió mensaje de prueba WhatsApp API a $toPhone ($messageId)", $admin['name']);

    jsonResponse([
        'success' => true,
        'messageId' => $messageId,
        'to' => whatsappNormalizePhone($toPhone),
        'latencyMs' => $res['latencyMs'],
        'lastTestAt' => $nowStr
    ]);
}

jsonResponse(['success' => false, 'error' => 'Acción no válida.'], 400);
