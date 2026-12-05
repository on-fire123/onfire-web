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
    $geminiKey = trim((string)($data['geminiApiKey'] ?? ''));
    if ($geminiKey === '') {
        $geminiKey = trim((string)($current['geminiApiKey'] ?? ''));
    }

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

    $url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';
    $ch = curl_init($url);
    $start = microtime(true);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => [
            'Content-Type: application/json',
            'x-goog-api-key: ' . $key
        ],
        CURLOPT_POSTFIELDS => json_encode([
            'contents' => [['parts' => [['text' => 'Responde exactamente: OK OnFire Gemini']]]],
            'generationConfig' => [
                'maxOutputTokens' => 32,
                'temperature' => 0,
                'thinkingConfig' => ['thinkingBudget' => 0]
            ]
        ]),
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 10
    ]);
    $raw = curl_exec($ch);
    $latencyMs = (int)round((microtime(true) - $start) * 1000);
    $status = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $err = curl_error($ch);
    curl_close($ch);

    $decoded = is_string($raw) ? json_decode($raw, true) : null;
    if ($status >= 200 && $status < 300 && !empty($decoded['candidates'][0]['content']['parts'][0]['text'])) {
        jsonResponse([
            'success' => true,
            'model' => 'gemini-2.5-flash',
            'latencyMs' => $latencyMs,
            'reply' => trim((string)$decoded['candidates'][0]['content']['parts'][0]['text'])
        ]);
    }

    $errMsg = $decoded['error']['message'] ?? ($err ?: ('HTTP ' . $status));
    jsonResponse(['success' => false, 'error' => 'Gemini API error: ' . $errMsg], 400);
}

jsonResponse(['success' => false, 'error' => 'Acción no válida.'], 400);
