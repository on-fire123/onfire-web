<?php
/**
 * ONFIRE ECUADOR - CLIENTE PAYPHONE DEVELOPER API (BOTÓN / CAJITA DE PAGOS)
 * Endpoints oficiales: https://pay.payphonetodoesposible.com/api/button/Prepare y V2/Confirm
 */

declare(strict_types=1);

function payphoneConfigPath(): string
{
    return __DIR__ . '/../config/payphone.php';
}

function getPayphoneConfig(): array
{
    global $ONFIRE_DB_CFG;

    $defaults = [
        'enabled' => true,
        'mode' => 'sandbox', // 'sandbox' o 'production'
        'token' => (string)(getenv('ONFIRE_PAYPHONE_TOKEN') ?: ($ONFIRE_DB_CFG['payphone_token'] ?? '')),
        'storeId' => (string)(getenv('ONFIRE_PAYPHONE_STORE_ID') ?: ($ONFIRE_DB_CFG['payphone_store_id'] ?? '')),
        'lastCheckedAt' => null
    ];

    $path = payphoneConfigPath();
    if (file_exists($path)) {
        $loaded = require $path;
        if (is_array($loaded)) {
            return array_merge($defaults, $loaded);
        }
    }

    return $defaults;
}

function savePayphoneConfig(array $cfg): bool
{
    $current = getPayphoneConfig();
    $merged = array_merge($current, $cfg);
    $content = "<?php\n/**\n * Configuración privada de PayPhone Ecuador (no subir a Git).\n */\n\nreturn " . var_export($merged, true) . ";\n";
    return file_put_contents(payphoneConfigPath(), $content, LOCK_EX) !== false;
}

function maskPayphoneToken(string $token): string
{
    $len = strlen($token);
    if ($len <= 10) {
        return $len > 0 ? str_repeat('*', $len) : '';
    }
    return substr($token, 0, 6) . '...' . substr($token, -4);
}

function payphoneRequest(string $method, string $path, ?array $body = null, ?string $overrideToken = null): array
{
    $cfg = getPayphoneConfig();
    $token = trim((string)($overrideToken !== null ? $overrideToken : ($cfg['token'] ?? '')));

    if ($token === '') {
        return ['ok' => false, 'status' => 0, 'data' => null, 'latencyMs' => 0, 'error' => 'Token de PayPhone no configurado'];
    }

    if (!function_exists('curl_init')) {
        return ['ok' => false, 'status' => 0, 'data' => null, 'latencyMs' => 0, 'error' => 'Extensión PHP cURL no disponible'];
    }

    $url = 'https://pay.payphonetodoesposible.com' . $path;
    $ch = curl_init($url);
    $headers = [
        'Authorization: Bearer ' . $token,
        'Content-Type: application/json',
        'Accept: application/json'
    ];

    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CUSTOMREQUEST => strtoupper($method),
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 12
    ]);

    if ($body !== null) {
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
    }

    $start = microtime(true);
    $raw = curl_exec($ch);
    $latencyMs = (int)round((microtime(true) - $start) * 1000);
    $status = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlErr = curl_error($ch);
    curl_close($ch);

    if ($raw === false) {
        return ['ok' => false, 'status' => 0, 'data' => null, 'latencyMs' => $latencyMs, 'error' => $curlErr ?: 'Error de red con PayPhone'];
    }

    $decoded = $raw !== '' ? json_decode($raw, true) : null;
    $ok = $status >= 200 && $status < 300;
    $errMsg = null;
    if (!$ok) {
        if (is_array($decoded)) {
            $errMsg = $decoded['message'] ?? ($decoded['errorDescription'] ?? ('HTTP ' . $status));
        } else {
            $errMsg = 'HTTP ' . $status;
        }
    }

    return [
        'ok' => $ok,
        'status' => $status,
        'data' => is_array($decoded) ? $decoded : null,
        'latencyMs' => $latencyMs,
        'error' => $errMsg
    ];
}

function payphonePingToken(?string $overrideToken = null): array
{
    // Consulta un clientTransactionId inexistente para validar conectividad y Bearer Token sin generar cobros
    $res = payphoneRequest('GET', '/api/Sale/clientTransactionId/ONFIRE-PING-CHECK', null, $overrideToken);
    if ($res['status'] === 401 || $res['status'] === 403) {
        return [
            'ok' => false,
            'status' => $res['status'],
            'latencyMs' => $res['latencyMs'],
            'error' => 'Token de PayPhone rechazado (HTTP ' . $res['status'] . ')'
        ];
    }
    if ($res['status'] === 0) {
        return [
            'ok' => false,
            'status' => 0,
            'latencyMs' => $res['latencyMs'],
            'error' => $res['error'] ?: 'Sin conexión a PayPhone'
        ];
    }
    // 200 o 404/400 por ID inexistente confirman que la API autenticó el token correctamente
    return [
        'ok' => true,
        'status' => 200,
        'latencyMs' => $res['latencyMs'],
        'error' => null
    ];
}

function payphoneSiteOrigin(): string
{
    $scheme = (
        (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ||
        (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https')
    ) ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'] ?? 'onfireprotect.com';
    return $scheme . '://' . $host;
}
