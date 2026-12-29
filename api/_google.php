<?php
/**
 * ONFIRE ECUADOR - GOOGLE IDENTITY / OAUTH 2.0 HELPER
 * Verifica tokens de Google (ID Token / Access Token) en servidor usando APIs oficiales de Google.
 */

declare(strict_types=1);

function googleConfigPath(): string
{
    return __DIR__ . '/../config/google.php';
}

function getGoogleConfig(): array
{
    global $ONFIRE_DB_CFG;

    $defaults = [
        'enabled' => true,
        'clientId' => (string)(getenv('ONFIRE_GOOGLE_CLIENT_ID') ?: ($ONFIRE_DB_CFG['google_client_id'] ?? '')),
        'geminiApiKey' => (string)(getenv('ONFIRE_GEMINI_API_KEY') ?: ($ONFIRE_DB_CFG['gemini_api_key'] ?? '')),
        'ga4MeasurementId' => (string)(getenv('ONFIRE_GA4_ID') ?: ($ONFIRE_DB_CFG['ga4_id'] ?? '')),
        'mapsApiKey' => (string)(getenv('ONFIRE_GOOGLE_MAPS_KEY') ?: ($ONFIRE_DB_CFG['google_maps_key'] ?? '')),
        'updatedAt' => null
    ];

    $path = googleConfigPath();
    if (file_exists($path)) {
        $loaded = require $path;
        if (is_array($loaded)) {
            return array_merge($defaults, $loaded);
        }
    }

    return $defaults;
}

function saveGoogleConfig(array $cfg): bool
{
    $current = getGoogleConfig();
    $merged = array_merge($current, $cfg);
    $content = "<?php\n/**\n * Configuración privada de Google Cloud Suite (no subir a Git).\n */\n\nreturn " . var_export($merged, true) . ";\n";
    return file_put_contents(googleConfigPath(), $content, LOCK_EX) !== false;
}

function getGooglePublicClientId(): string
{
    $cfg = getGoogleConfig();
    if (empty($cfg['enabled'])) {
        return '';
    }
    return trim((string)($cfg['clientId'] ?? ''));
}

function getGooglePublicSettings(): array
{
    $cfg = getGoogleConfig();
    return [
        'googleClientId' => getGooglePublicClientId(),
        'ga4MeasurementId' => trim((string)($cfg['ga4MeasurementId'] ?? '')),
        'googleMapsApiKey' => trim((string)($cfg['mapsApiKey'] ?? '')),
        'geminiEnabled' => trim((string)($cfg['geminiApiKey'] ?? '')) !== ''
    ];
}

function maskGoogleSecret(string $val, int $prefixLen = 6, int $suffixLen = 4): string
{
    $len = strlen($val);
    if ($len === 0) {
        return 'Sin configurar';
    }
    if ($len <= ($prefixLen + $suffixLen)) {
        return str_repeat('*', $len);
    }
    return substr($val, 0, $prefixLen) . '...' . substr($val, -$suffixLen);
}

function maskGoogleClientId(string $clientId): string
{
    $len = strlen($clientId);
    if ($len <= 14) {
        return $clientId !== '' ? str_repeat('*', $len) : '';
    }
    return substr($clientId, 0, 12) . '...' . substr($clientId, -26);
}

function googleHttpGetJson(string $url, ?string $bearerToken = null): array
{
    if (!function_exists('curl_init')) {
        return ['ok' => false, 'status' => 0, 'data' => null, 'error' => 'Extensión cURL no disponible en PHP'];
    }

    $ch = curl_init($url);
    $headers = ['Accept: application/json'];
    if ($bearerToken !== null && $bearerToken !== '') {
        $headers[] = 'Authorization: Bearer ' . $bearerToken;
    }

    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_CONNECTTIMEOUT => 4,
        CURLOPT_TIMEOUT => 7
    ]);

    $raw = curl_exec($ch);
    $status = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlErr = curl_error($ch);
    curl_close($ch);

    if ($raw === false) {
        return ['ok' => false, 'status' => 0, 'data' => null, 'error' => $curlErr ?: 'Error conectando con Google'];
    }

    $decoded = $raw !== '' ? json_decode($raw, true) : null;
    $ok = $status >= 200 && $status < 300 && is_array($decoded);
    return [
        'ok' => $ok,
        'status' => $status,
        'data' => is_array($decoded) ? $decoded : null,
        'error' => $ok ? null : ($decoded['error_description'] ?? $decoded['error'] ?? ('HTTP ' . $status))
    ];
}

function googleVerifyCredential(array $payload, string $expectedClientId): array
{
    $expectedClientId = trim($expectedClientId);
    if ($expectedClientId === '') {
        return ['ok' => false, 'error' => 'Google Client ID no configurado en el servidor.'];
    }

    $idToken = trim((string)($payload['idToken'] ?? ($payload['credential'] ?? '')));
    $accessToken = trim((string)($payload['accessToken'] ?? ''));

    if ($idToken !== '') {
        $infoRes = googleHttpGetJson('https://oauth2.googleapis.com/tokeninfo?id_token=' . urlencode($idToken));
        if (!$infoRes['ok'] || empty($infoRes['data'])) {
            return ['ok' => false, 'error' => 'Token de Google inválido o expirado.'];
        }
        $info = $infoRes['data'];
        if (trim((string)($info['aud'] ?? '')) !== $expectedClientId) {
            return ['ok' => false, 'error' => 'El token de Google no pertenece a esta aplicación.'];
        }
        $verified = ($info['email_verified'] ?? false) === true || ($info['email_verified'] ?? '') === 'true';
        $email = strtolower(trim((string)($info['email'] ?? '')));
        if (!$verified || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return ['ok' => false, 'error' => 'Tu cuenta de Google debe tener el correo verificado.'];
        }
        if ((int)($info['exp'] ?? 0) < time()) {
            return ['ok' => false, 'error' => 'La sesión de Google expiró, intenta de nuevo.'];
        }

        return googleFormatVerifiedProfile($email, $info);
    }

    if ($accessToken !== '') {
        $tokenInfoRes = googleHttpGetJson('https://oauth2.googleapis.com/tokeninfo?access_token=' . urlencode($accessToken));
        if (!$tokenInfoRes['ok'] || empty($tokenInfoRes['data'])) {
            return ['ok' => false, 'error' => 'Token de acceso de Google inválido o expirado.'];
        }
        $ti = $tokenInfoRes['data'];
        $audMatch = trim((string)($ti['aud'] ?? '')) === $expectedClientId || trim((string)($ti['azp'] ?? '')) === $expectedClientId;
        if (!$audMatch || (int)($ti['expires_in'] ?? 0) <= 0) {
            return ['ok' => false, 'error' => 'El token de acceso de Google no pertenece a esta aplicación.'];
        }

        $userInfoRes = googleHttpGetJson('https://www.googleapis.com/oauth2/v3/userinfo', $accessToken);
        if (!$userInfoRes['ok'] || empty($userInfoRes['data'])) {
            return ['ok' => false, 'error' => 'No se pudieron leer tus datos de perfil en Google.'];
        }
        $ui = $userInfoRes['data'];
        $verified = ($ui['email_verified'] ?? false) === true || ($ui['email_verified'] ?? '') === 'true';
        $email = strtolower(trim((string)($ui['email'] ?? '')));
        if (!$verified || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return ['ok' => false, 'error' => 'Tu cuenta de Google debe tener el correo verificado.'];
        }

        return googleFormatVerifiedProfile($email, $ui);
    }

    return ['ok' => false, 'error' => 'Falta credencial de Google para iniciar sesión.'];
}

function googleFormatVerifiedProfile(string $email, array $profile): array
{
    $first = trim((string)($profile['given_name'] ?? ''));
    $last = trim((string)($profile['family_name'] ?? ''));
    $name = trim((string)($profile['name'] ?? ($first . ' ' . $last)));
    if ($name === '') {
        $localPart = explode('@', $email)[0] ?? 'Usuario';
        $name = ucfirst(str_replace(['.', '_', '-'], ' ', $localPart));
    }

    return [
        'ok' => true,
        'email' => $email,
        'name' => mb_substr($name, 0, 135),
        'firstName' => $first !== '' ? $first : (explode(' ', $name)[0] ?? 'Usuario'),
        'lastName' => $last !== '' ? $last : (explode(' ', $name, 2)[1] ?? ''),
        'picture' => trim((string)($profile['picture'] ?? ''))
    ];
}

function googleCallGeminiGenerate(string $apiKey, array $payload, int $timeoutSeconds = 12): array
{
    $apiKey = trim($apiKey);
    if ($apiKey === '' || !function_exists('curl_init')) {
        return ['ok' => false, 'model' => null, 'latencyMs' => 0, 'text' => '', 'error' => 'API Key o cURL no disponible'];
    }

    $models = ['gemini-3.8-flash', 'gemini-2.5-flash', 'gemini-3.5-flash-lite'];
    $lastError = 'No se pudo obtener respuesta de Gemini';
    $lastLatency = 0;

    foreach ($models as $model) {
        $isGemini3 = str_starts_with($model, 'gemini-3');
        $cleanPayload = $payload;
        if ($isGemini3) {
            if (isset($cleanPayload['generationConfig']) && is_array($cleanPayload['generationConfig'])) {
                unset(
                    $cleanPayload['generationConfig']['temperature'],
                    $cleanPayload['generationConfig']['topP'],
                    $cleanPayload['generationConfig']['topK']
                );
                if (!isset($cleanPayload['generationConfig']['thinkingConfig'])) {
                    $cleanPayload['generationConfig']['thinkingConfig'] = ['thinkingLevel' => 'low'];
                }
            }
            $attemptPayloads = [$cleanPayload];
        } else {
            $withZeroThinking = $payload;
            if (!isset($withZeroThinking['generationConfig']['thinkingConfig'])) {
                $withZeroThinking['generationConfig'] = array_merge(
                    $withZeroThinking['generationConfig'] ?? [],
                    ['thinkingConfig' => ['thinkingBudget' => 0]]
                );
            }
            $attemptPayloads = [$withZeroThinking, $payload];
        }

        foreach ($attemptPayloads as $tryPayload) {
            $url = 'https://generativelanguage.googleapis.com/v1beta/models/' . rawurlencode($model) . ':generateContent';
            $ch = curl_init($url);
            $start = microtime(true);
            curl_setopt_array($ch, [
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_POST => true,
                CURLOPT_HTTPHEADER => [
                    'Content-Type: application/json',
                    'x-goog-api-key: ' . $apiKey
                ],
                CURLOPT_POSTFIELDS => json_encode($tryPayload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
                CURLOPT_CONNECTTIMEOUT => 5,
                CURLOPT_TIMEOUT => $timeoutSeconds
            ]);

            $raw = curl_exec($ch);
            $lastLatency = (int)round((microtime(true) - $start) * 1000);
            $status = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
            $curlErr = curl_error($ch);
            curl_close($ch);

            $decoded = is_string($raw) ? json_decode($raw, true) : null;
            if ($status >= 200 && $status < 300 && !empty($decoded['candidates'][0]['content']['parts'])) {
                $parts = $decoded['candidates'][0]['content']['parts'];
                $chunks = [];
                foreach ($parts as $part) {
                    if (isset($part['text']) && is_string($part['text'])) {
                        $chunks[] = $part['text'];
                    }
                }
                $text = trim(implode('', $chunks));
                if ($text !== '') {
                    return ['ok' => true, 'model' => $model, 'latencyMs' => $lastLatency, 'text' => $text, 'error' => null];
                }
            }

            $lastError = $decoded['error']['message'] ?? ($curlErr ?: ('HTTP ' . $status));
            if ($status === 401 || $status === 403) {
                return ['ok' => false, 'model' => $model, 'latencyMs' => $lastLatency, 'text' => '', 'error' => $lastError];
            }
            if ($status !== 400) {
                break;
            }
        }
    }

    return ['ok' => false, 'model' => $models[0], 'latencyMs' => $lastLatency, 'text' => '', 'error' => $lastError];
}
