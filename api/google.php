<?php
/**
 * ONFIRE - ENDPOINT ADMINISTRATIVO GOOGLE SIGN-IN (OAUTH 2.0)
 * Consulta y guarda el Google Client ID en config/google.php.
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_google.php';

$admin = requireAdmin();
$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? 'status';

function buildGoogleStatusPayload(): array
{
    $cfg = getGoogleConfig();
    $clientId = trim((string)($cfg['clientId'] ?? ''));
    $enabled = !empty($cfg['enabled']);

    return [
        'success' => true,
        'configured' => $clientId !== '',
        'enabled' => $enabled,
        'connected' => $enabled && $clientId !== '',
        'clientId' => $clientId,
        'clientIdPreview' => $clientId !== '' ? maskGoogleClientId($clientId) : 'Sin configurar',
        'updatedAt' => $cfg['updatedAt'] ?? null
    ];
}

if ($method === 'GET' && $action === 'status') {
    jsonResponse(buildGoogleStatusPayload());
}

if ($method === 'POST' && $action === 'save') {
    $data = getJsonBody();
    $enabled = array_key_exists('enabled', $data) ? (bool)$data['enabled'] : true;
    $clientId = trim((string)($data['clientId'] ?? ''));

    if ($clientId === '') {
        $current = getGoogleConfig();
        $clientId = trim((string)($current['clientId'] ?? ''));
    }

    if ($enabled && $clientId === '') {
        jsonResponse(['success' => false, 'error' => 'Pega tu Google OAuth Client ID (termina en .apps.googleusercontent.com).'], 400);
    }

    if ($clientId !== '' && stripos($clientId, '.apps.googleusercontent.com') === false) {
        jsonResponse(['success' => false, 'error' => 'El Google Client ID normalmente termina en .apps.googleusercontent.com. Verifícalo en Google Cloud Console.'], 400);
    }

    if (!saveGoogleConfig([
        'clientId' => $clientId,
        'enabled' => $enabled,
        'updatedAt' => date('d/m/Y H:i:s')
    ])) {
        jsonResponse(['success' => false, 'error' => 'No se pudo guardar config/google.php.'], 500);
    }

    logActivity($pdo, 'Actualizó configuración de Google Sign-In OAuth', $admin['name']);
    jsonResponse(buildGoogleStatusPayload());
}

jsonResponse(['success' => false, 'error' => 'Acción no válida.'], 400);
