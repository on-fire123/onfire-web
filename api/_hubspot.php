<?php
/**
 * ONFIRE ECUADOR - CLIENTE HUBSPOT CRM API v3
 * Sincroniza contactos y negocios (Deals) desde Hostinger PHP hacia api.hubapi.com.
 */

declare(strict_types=1);

function hubspotConfigPath(): string
{
    return __DIR__ . '/../config/hubspot.php';
}

function getHubspotConfig(): array
{
    global $ONFIRE_DB_CFG;

    $defaults = [
        'enabled' => true,
        'token' => (string)(getenv('ONFIRE_HUBSPOT_TOKEN') ?: ($ONFIRE_DB_CFG['hubspot_token'] ?? '')),
        'portalId' => (string)(getenv('ONFIRE_HUBSPOT_PORTAL_ID') ?: '52411473'),
        'pipeline' => 'default',
        'lastSync' => null
    ];

    $path = hubspotConfigPath();
    if (file_exists($path)) {
        $loaded = require $path;
        if (is_array($loaded)) {
            return array_merge($defaults, $loaded);
        }
    }

    return $defaults;
}

function saveHubspotConfig(array $cfg): bool
{
    $current = getHubspotConfig();
    $merged = array_merge($current, $cfg);
    $content = "<?php\n/**\n * Configuración privada de HubSpot CRM (no subir a Git).\n */\n\nreturn " . var_export($merged, true) . ";\n";
    return file_put_contents(hubspotConfigPath(), $content, LOCK_EX) !== false;
}

function maskHubspotToken(string $token): string
{
    $len = strlen($token);
    if ($len <= 10) {
        return $len > 0 ? str_repeat('*', $len) : '';
    }
    return substr($token, 0, 8) . '...' . substr($token, -4);
}

function hubspotRequest(string $method, string $path, ?array $body = null, ?string $overrideToken = null): array
{
    $cfg = getHubspotConfig();
    $token = trim((string)($overrideToken !== null ? $overrideToken : ($cfg['token'] ?? '')));

    if ($token === '') {
        return ['ok' => false, 'status' => 0, 'data' => null, 'latencyMs' => 0, 'error' => 'Token de HubSpot no configurado'];
    }

    if (!function_exists('curl_init')) {
        return ['ok' => false, 'status' => 0, 'data' => null, 'latencyMs' => 0, 'error' => 'Extensión PHP cURL no disponible'];
    }

    $url = 'https://api.hubapi.com' . $path;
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
        CURLOPT_TIMEOUT => 7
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
        return ['ok' => false, 'status' => 0, 'data' => null, 'latencyMs' => $latencyMs, 'error' => $curlErr ?: 'Error de red con HubSpot'];
    }

    $decoded = $raw !== '' ? json_decode($raw, true) : null;
    $ok = $status >= 200 && $status < 300;
    $errMsg = null;
    if (!$ok) {
        $errMsg = is_array($decoded) ? ($decoded['message'] ?? ('HTTP ' . $status)) : ('HTTP ' . $status);
    }

    return [
        'ok' => $ok,
        'status' => $status,
        'data' => is_array($decoded) ? $decoded : null,
        'latencyMs' => $latencyMs,
        'error' => $errMsg
    ];
}

function hubspotSplitName(string $fullName): array
{
    $clean = trim(preg_replace('/\s+/', ' ', $fullName));
    if ($clean === '') {
        return ['Cliente', 'OnFire'];
    }
    $parts = explode(' ', $clean, 2);
    return [$parts[0], $parts[1] ?? ''];
}

function hubspotFindContactByEmail(string $email, ?string $token = null): ?string
{
    $res = hubspotRequest('POST', '/crm/v3/objects/contacts/search', [
        'filterGroups' => [[
            'filters' => [[
                'propertyName' => 'email',
                'operator' => 'EQ',
                'value' => strtolower(trim($email))
            ]]
        ]],
        'limit' => 1
    ], $token);

    if ($res['ok'] && !empty($res['data']['results'][0]['id'])) {
        return (string)$res['data']['results'][0]['id'];
    }
    return null;
}

function hubspotUpsertContact(array $contact): ?string
{
    $cfg = getHubspotConfig();
    if (empty($cfg['enabled']) || trim((string)$cfg['token']) === '') {
        return null;
    }

    $email = strtolower(trim((string)($contact['email'] ?? '')));
    if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        return null;
    }

    [$first, $last] = hubspotSplitName((string)($contact['name'] ?? ''));
    $firstName = trim((string)($contact['firstName'] ?? $first));
    $lastName = trim((string)($contact['lastName'] ?? $last));

    $props = array_filter([
        'email' => $email,
        'firstname' => $firstName,
        'lastname' => $lastName,
        'phone' => trim((string)($contact['phone'] ?? '')),
        'company' => trim((string)($contact['company'] ?? '')),
        'city' => trim((string)($contact['city'] ?? '')),
        'lifecyclestage' => trim((string)($contact['lifecycle'] ?? 'lead'))
    ], static fn($v) => $v !== '');

    $existingId = hubspotFindContactByEmail($email);
    if ($existingId !== null) {
        hubspotRequest('PATCH', '/crm/v3/objects/contacts/' . urlencode($existingId), ['properties' => $props]);
        return $existingId;
    }

    $create = hubspotRequest('POST', '/crm/v3/objects/contacts', ['properties' => $props]);
    if ($create['ok'] && !empty($create['data']['id'])) {
        return (string)$create['data']['id'];
    }

    if ($create['status'] === 409) {
        $retryId = hubspotFindContactByEmail($email);
        if ($retryId !== null) {
            hubspotRequest('PATCH', '/crm/v3/objects/contacts/' . urlencode($retryId), ['properties' => $props]);
            return $retryId;
        }
    }

    return null;
}

function hubspotMapQuoteStage(string $stage): string
{
    $map = [
        'nueva' => 'appointmentscheduled',
        'revision' => 'qualifiedtobuy',
        'enviada' => 'presentationscheduled',
        'negociacion' => 'decisionmakerboughtin',
        'ganada' => 'closedwon',
        'perdida' => 'closedlost'
    ];
    return $map[strtolower(trim($stage))] ?? 'appointmentscheduled';
}

function hubspotFindDealByCode(string $code): ?string
{
    $res = hubspotRequest('POST', '/crm/v3/objects/deals/search', [
        'filterGroups' => [[
            'filters' => [[
                'propertyName' => 'dealname',
                'operator' => 'CONTAINS_TOKEN',
                'value' => $code
            ]]
        ]],
        'limit' => 1
    ]);

    if ($res['ok'] && !empty($res['data']['results'][0]['id'])) {
        return (string)$res['data']['results'][0]['id'];
    }
    return null;
}

function hubspotUpsertDeal(string $code, array $dealProps, ?string $contactId = null): ?string
{
    $cfg = getHubspotConfig();
    if (empty($cfg['enabled']) || trim((string)$cfg['token']) === '') {
        return null;
    }

    $existingId = hubspotFindDealByCode($code);
    if ($existingId !== null) {
        hubspotRequest('PATCH', '/crm/v3/objects/deals/' . urlencode($existingId), ['properties' => $dealProps]);
        return $existingId;
    }

    $payload = ['properties' => $dealProps];
    if ($contactId !== null && $contactId !== '') {
        $payload['associations'] = [[
            'to' => ['id' => $contactId],
            'types' => [[
                'associationCategory' => 'HUBSPOT_DEFINED',
                'associationTypeId' => 3
            ]]
        ]];
    }

    $res = hubspotRequest('POST', '/crm/v3/objects/deals', $payload);
    return ($res['ok'] && !empty($res['data']['id'])) ? (string)$res['data']['id'] : null;
}

function hubspotSyncQuote(array $quote): array
{
    $contactId = hubspotUpsertContact([
        'name' => (string)($quote['client'] ?? ($quote['client_name'] ?? 'Cliente')),
        'email' => (string)($quote['email'] ?? ''),
        'phone' => (string)($quote['phone'] ?? ''),
        'company' => (string)($quote['company'] ?? ''),
        'city' => (string)($quote['city'] ?? ''),
        'lifecycle' => 'salesqualifiedlead'
    ]);

    $code = (string)($quote['code'] ?? '');
    $company = (string)($quote['company'] ?? 'Particular');
    $solution = (string)($quote['solution'] ?? ($quote['requirement'] ?? 'Cotización OnFire'));
    $desc = (string)($quote['description'] ?? $solution);
    $amount = (float)($quote['estimatedValue'] ?? ($quote['estimated_value'] ?? 0));
    $stage = hubspotMapQuoteStage((string)($quote['stage'] ?? 'nueva'));

    $dealId = null;
    if ($code !== '') {
        $dealId = hubspotUpsertDeal($code, [
            'dealname' => "[$code] $company - $solution",
            'amount' => (string)round($amount, 2),
            'pipeline' => 'default',
            'dealstage' => $stage,
            'description' => mb_substr("Tipo: " . ($quote['requestType'] ?? $quote['request_type'] ?? 'Proyecto') . " | " . $desc, 0, 1000)
        ], $contactId);
    }

    return ['contactId' => $contactId, 'dealId' => $dealId];
}

function hubspotSyncOrder(array $order): array
{
    $customer = $order['customer'] ?? [];
    $shipping = $order['shipping'] ?? [];
    $fullName = trim((string)($customer['firstName'] ?? '') . ' ' . (string)($customer['lastName'] ?? ''));

    $contactId = hubspotUpsertContact([
        'firstName' => (string)($customer['firstName'] ?? ''),
        'lastName' => (string)($customer['lastName'] ?? ''),
        'name' => $fullName,
        'email' => (string)($customer['email'] ?? ''),
        'phone' => (string)($customer['phone'] ?? ''),
        'company' => (string)($customer['company'] ?? ''),
        'city' => (string)($shipping['city'] ?? ''),
        'lifecycle' => 'customer'
    ]);

    $code = (string)($order['orderNumber'] ?? '');
    $total = (float)($order['total'] ?? 0);
    $isPaid = stripos((string)($order['paymentStatus'] ?? ''), 'pagado') !== false;
    $dealId = null;

    if ($code !== '') {
        $dealId = hubspotUpsertDeal($code, [
            'dealname' => "[$code] Pedido Online - " . ($fullName ?: ($customer['email'] ?? 'Cliente')),
            'amount' => (string)round($total, 2),
            'pipeline' => 'default',
            'dealstage' => $isPaid ? 'closedwon' : 'contractsent',
            'description' => 'Método de pago: ' . ($order['paymentMethod'] ?? 'Online') . ' | Estado: ' . ($order['status'] ?? 'Nuevo')
        ], $contactId);
    }

    return ['contactId' => $contactId, 'dealId' => $dealId];
}

function hubspotSafeRun(callable $fn): void
{
    try {
        $cfg = getHubspotConfig();
        if (empty($cfg['enabled']) || trim((string)$cfg['token']) === '') {
            return;
        }
        $fn();
    } catch (Throwable $e) {
        // Nunca bloquear la operación principal en MySQL si HubSpot falla temporalmente
    }
}
