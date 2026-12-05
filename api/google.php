<?php
/**
 * ONFIRE - ENDPOINT ADMINISTRATIVO GOOGLE CLOUD SUITE
 * Gestiona Google Sign-In OAuth, Gemini API Key, Google Analytics 4 y Google Maps API Key.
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
    $geminiKey = trim((string)($cfg['geminiApiKey'] ?? ''));
    $ga4Id = trim((string)($cfg['ga4MeasurementId'] ?? ''));
    $mapsKey = trim((string)($cfg['mapsApiKey'] ?? ''));
    $enabled = !empty($cfg['enabled']);

    return [
        'success' => true,
        'configured' => $clientId !== '',
        'enabled' => $enabled,
        'connected' => $enabled && $clientId !== '',
        'clientId' => $clientId,
        'clientIdPreview' => $clientId !== '' ? maskGoogleClientId($clientId) : 'Sin configurar',
        'ga4MeasurementId' => $ga4Id,
        'ga4Configured' => $ga4Id !== '',
        'geminiConfigured' => $geminiKey !== '',
        'geminiPreview' => maskGoogleSecret($geminiKey),
        'mapsConfigured' => $mapsKey !== '',
        'mapsPreview' => maskGoogleSecret($mapsKey),
        'updatedAt' => $cfg['updatedAt'] ?? null
    ];
}

if ($method === 'GET' && $action === 'status') {
    jsonResponse(buildGoogleStatusPayload());
}

if ($method === 'POST' && $action === 'save') {
    $data = getJsonBody();
    $current = getGoogleConfig();

    $enabled = array_key_exists('enabled', $data) ? (bool)$data['enabled'] : !empty($current['enabled']);
    $clientId = array_key_exists('clientId', $data)
        ? trim((string)$data['clientId'])
        : trim((string)($current['clientId'] ?? ''));

    // Mantener secretos existentes si el formulario los deja vacíos
    $rawGemini = trim((string)($data['geminiApiKey'] ?? ''));
    if ($rawGemini !== '' && stripos($rawGemini, 'pat-') === 0) {
        jsonResponse(['success' => false, 'error' => 'Ese campo recibió por error un token de HubSpot (pat-...) por autocompletado del navegador. Borra el campo Gemini API Key o pega tu clave real de Google AI Studio.'], 400);
    }
    $geminiKey = $rawGemini !== '' ? $rawGemini : trim((string)($current['geminiApiKey'] ?? ''));

    $mapsKey = trim((string)($data['mapsApiKey'] ?? ''));
    if ($mapsKey === '') {
        $mapsKey = trim((string)($current['mapsApiKey'] ?? ''));
    }

    $ga4Id = array_key_exists('ga4MeasurementId', $data)
        ? strtoupper(trim((string)$data['ga4MeasurementId']))
        : trim((string)($current['ga4MeasurementId'] ?? ''));

    if ($clientId !== '' && stripos($clientId, '.apps.googleusercontent.com') === false) {
        jsonResponse(['success' => false, 'error' => 'El Google Client ID normalmente termina en .apps.googleusercontent.com. Verifícalo en Google Cloud Console.'], 400);
    }

    if ($ga4Id !== '' && !preg_match('/^G-[A-Z0-9]{6,15}$/', $ga4Id)) {
        jsonResponse(['success' => false, 'error' => 'El ID de Google Analytics 4 debe tener el formato G-XXXXXXXXXX.'], 400);
    }

    if (!saveGoogleConfig([
        'clientId' => $clientId,
        'geminiApiKey' => $geminiKey,
        'ga4MeasurementId' => $ga4Id,
        'mapsApiKey' => $mapsKey,
        'enabled' => $enabled,
        'updatedAt' => date('d/m/Y H:i:s')
    ])) {
        jsonResponse(['success' => false, 'error' => 'No se pudo guardar config/google.php.'], 500);
    }

    logActivity($pdo, 'Actualizó configuración de Google Cloud Suite', $admin['name']);
    jsonResponse(buildGoogleStatusPayload());
}

if ($method === 'POST' && $action === 'test_gemini') {
    $cfg = getGoogleConfig();
    $key = trim((string)($cfg['geminiApiKey'] ?? ''));
    if ($key === '') {
        jsonResponse(['success' => false, 'error' => 'Configura primero tu Gemini API Key en Google Cloud Suite.'], 400);
    }

    $res = googleCallGeminiGenerate($key, [
        'contents' => [['parts' => [['text' => 'Responde exactamente: OK OnFire Gemini']]]],
        'generationConfig' => ['maxOutputTokens' => 32, 'temperature' => 0]
    ], 10);

    if (!empty($res['ok'])) {
        jsonResponse([
            'success' => true,
            'model' => $res['model'],
            'latencyMs' => $res['latencyMs'],
            'reply' => $res['text']
        ]);
    }

    jsonResponse(['success' => false, 'error' => 'Gemini API error: ' . ($res['error'] ?? 'Error desconocido')], 400);
}

jsonResponse(['success' => false, 'error' => 'Acción no válida.'], 400);
