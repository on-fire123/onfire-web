<?php
/**
 * ONFIRE ECUADOR - CLIENTE WHATSAPP BUSINESS CLOUD API (META)
 * Envía mensajes vía graph.facebook.com y administra la configuración privada.
 */

declare(strict_types=1);

function whatsappConfigPath(): string
{
    return __DIR__ . '/../config/whatsapp.php';
}

function getWhatsappConfig(): array
{
    global $ONFIRE_DB_CFG;

    $defaults = [
        'enabled' => true,
        'phoneNumberId' => (string)(getenv('ONFIRE_WA_PHONE_ID') ?: ''),
        'wabaId' => (string)(getenv('ONFIRE_WA_WABA_ID') ?: ''),
        'displayPhone' => '+593 98 992 1290',
        'verifiedName' => 'OnFire',
        'qualityRating' => 'Pendiente',
        'token' => (string)(getenv('ONFIRE_WA_TOKEN') ?: ($ONFIRE_DB_CFG['whatsapp_token'] ?? '')),
        'verifyToken' => (string)(getenv('ONFIRE_WA_VERIFY_TOKEN') ?: 'onfire-wa-verify-2026'),
        'templateName' => 'hello_world',
        'templateLang' => 'en_US',
        'adminNotifyPhone' => '',
        'lastTestAt' => null
    ];

    $path = whatsappConfigPath();
    if (file_exists($path)) {
        $loaded = require $path;
        if (is_array($loaded)) {
            return array_merge($defaults, $loaded);
        }
    }

    return $defaults;
}

function saveWhatsappConfig(array $cfg): bool
{
    $current = getWhatsappConfig();
    $merged = array_merge($current, $cfg);
    $content = "<?php\n/**\n * Configuración privada de WhatsApp Business Cloud API (no subir a Git).\n */\n\nreturn " . var_export($merged, true) . ";\n";
    return file_put_contents(whatsappConfigPath(), $content, LOCK_EX) !== false;
}

function maskWhatsappToken(string $token): string
{
    $len = strlen($token);
    if ($len <= 12) {
        return $len > 0 ? str_repeat('*', $len) : '';
    }
    return substr($token, 0, 8) . '...' . substr($token, -6);
}

function whatsappNormalizePhone(string $rawPhone): string
{
    $digits = preg_replace('/[^0-9]/', '', $rawPhone);
    if ($digits === '' || $digits === null) {
        return '';
    }
    // Ecuador móvil local: 09XXXXXXXX -> 5939XXXXXXXX
    if (strlen($digits) === 10 && str_starts_with($digits, '09')) {
        return '593' . substr($digits, 1);
    }
    // Ecuador fijo local: 0[2-7]XXXXXXX -> 593[2-7]XXXXXXX
    if (strlen($digits) === 9 && str_starts_with($digits, '0')) {
        return '593' . substr($digits, 1);
    }
    return $digits;
}

function whatsappGraphRequest(string $method, string $path, ?array $body = null, ?string $overrideToken = null): array
{
    $cfg = getWhatsappConfig();
    $token = trim((string)($overrideToken !== null ? $overrideToken : ($cfg['token'] ?? '')));

    if ($token === '') {
        return ['ok' => false, 'status' => 0, 'data' => null, 'latencyMs' => 0, 'error' => 'Token de Meta Cloud API no configurado'];
    }

    if (!function_exists('curl_init')) {
        return ['ok' => false, 'status' => 0, 'data' => null, 'latencyMs' => 0, 'error' => 'Extensión PHP cURL no disponible'];
    }

    $url = 'https://graph.facebook.com/v21.0' . $path;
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
        CURLOPT_CONNECTTIMEOUT => 4,
        CURLOPT_TIMEOUT => 8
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
        return ['ok' => false, 'status' => 0, 'data' => null, 'latencyMs' => $latencyMs, 'error' => $curlErr ?: 'Error de red con Meta Graph API'];
    }

    $decoded = $raw !== '' ? json_decode($raw, true) : null;
    $ok = $status >= 200 && $status < 300;
    $errMsg = null;
    if (!$ok) {
        $errMsg = is_array($decoded)
            ? ($decoded['error']['message'] ?? ($decoded['message'] ?? ('HTTP ' . $status)))
            : ('HTTP ' . $status);
    }

    return [
        'ok' => $ok,
        'status' => $status,
        'data' => is_array($decoded) ? $decoded : null,
        'latencyMs' => $latencyMs,
        'error' => $errMsg
    ];
}

function whatsappSendTemplate(string $toPhone, ?string $templateName = null, ?string $langCode = null, array $bodyParams = []): array
{
    $cfg = getWhatsappConfig();
    $phoneId = trim((string)($cfg['phoneNumberId'] ?? ''));
    $to = whatsappNormalizePhone($toPhone);

    if ($phoneId === '' || trim((string)($cfg['token'] ?? '')) === '') {
        return ['ok' => false, 'status' => 0, 'data' => null, 'latencyMs' => 0, 'error' => 'Falta Phone Number ID o Access Token'];
    }
    if ($to === '') {
        return ['ok' => false, 'status' => 0, 'data' => null, 'latencyMs' => 0, 'error' => 'Número de destino inválido'];
    }

    $tpl = trim((string)($templateName ?: ($cfg['templateName'] ?? 'hello_world'))) ?: 'hello_world';
    $lang = trim((string)($langCode ?: ($cfg['templateLang'] ?? 'en_US'))) ?: 'en_US';

    $templateObj = [
        'name' => $tpl,
        'language' => ['code' => $lang]
    ];

    if ($tpl !== 'hello_world' && !empty($bodyParams)) {
        $params = array_map(static fn($val) => ['type' => 'text', 'text' => (string)$val], $bodyParams);
        $templateObj['components'] = [[
            'type' => 'body',
            'parameters' => $params
        ]];
    }

    return whatsappGraphRequest('POST', '/' . rawurlencode($phoneId) . '/messages', [
        'messaging_product' => 'whatsapp',
        'to' => $to,
        'type' => 'template',
        'template' => $templateObj
    ]);
}

function whatsappSendText(string $toPhone, string $messageText): array
{
    $cfg = getWhatsappConfig();
    $phoneId = trim((string)($cfg['phoneNumberId'] ?? ''));
    $to = whatsappNormalizePhone($toPhone);

    if ($phoneId === '' || trim((string)($cfg['token'] ?? '')) === '') {
        return ['ok' => false, 'status' => 0, 'data' => null, 'latencyMs' => 0, 'error' => 'Falta Phone Number ID o Access Token'];
    }
    if ($to === '' || trim($messageText) === '') {
        return ['ok' => false, 'status' => 0, 'data' => null, 'latencyMs' => 0, 'error' => 'Destino o mensaje vacío'];
    }

    return whatsappGraphRequest('POST', '/' . rawurlencode($phoneId) . '/messages', [
        'messaging_product' => 'whatsapp',
        'recipient_type' => 'individual',
        'to' => $to,
        'type' => 'text',
        'text' => [
            'preview_url' => false,
            'body' => mb_substr($messageText, 0, 4096)
        ]
    ]);
}

function whatsappNotifyQuote(array $quote): void
{
    $cfg = getWhatsappConfig();
    $clientPhone = (string)($quote['phone'] ?? '');
    $code = (string)($quote['code'] ?? '');
    $company = (string)($quote['company'] ?? 'Particular');
    $clientName = (string)($quote['client'] ?? ($quote['client_name'] ?? 'Cliente'));

    if (!empty($quote['preferWhatsapp']) && $clientPhone !== '') {
        whatsappSendTemplate($clientPhone, null, null, [$clientName, $code]);
    }

    $adminPhone = trim((string)($cfg['adminNotifyPhone'] ?? ''));
    if ($adminPhone !== '') {
        $text = "📋 Nueva cotización OnFire #$code\nCliente: $clientName ($company)\nTel: $clientPhone";
        $res = whatsappSendText($adminPhone, $text);
        if (!$res['ok']) {
            whatsappSendTemplate($adminPhone, null, null, [$clientName, $code]);
        }
    }
}

function whatsappNotifyOrder(array $order): void
{
    $cfg = getWhatsappConfig();
    $customer = $order['customer'] ?? [];
    $clientPhone = (string)($customer['phone'] ?? '');
    $orderNum = (string)($order['orderNumber'] ?? '');
    $total = number_format((float)($order['total'] ?? 0), 2);
    $fullName = trim((string)($customer['firstName'] ?? '') . ' ' . (string)($customer['lastName'] ?? '')) ?: 'Cliente';

    if ($clientPhone !== '') {
        whatsappSendTemplate($clientPhone, null, null, [$fullName, $orderNum, '$' . $total . ' USD']);
    }

    $adminPhone = trim((string)($cfg['adminNotifyPhone'] ?? ''));
    if ($adminPhone !== '') {
        $text = "🛒 Nuevo pedido OnFire #$orderNum\nCliente: $fullName\nTotal: $$total USD\nPago: " . ($order['paymentMethod'] ?? 'Online');
        $res = whatsappSendText($adminPhone, $text);
        if (!$res['ok']) {
            whatsappSendTemplate($adminPhone, null, null, [$fullName, $orderNum, '$' . $total . ' USD']);
        }
    }
}

function whatsappSafeRun(callable $fn): void
{
    try {
        $cfg = getWhatsappConfig();
        if (empty($cfg['enabled']) || trim((string)($cfg['token'] ?? '')) === '' || trim((string)($cfg['phoneNumberId'] ?? '')) === '') {
            return;
        }
        $fn();
    } catch (Throwable $e) {
        // Nunca bloquear flujo principal de pedidos/cotizaciones si falla Meta API
    }
}
