<?php
/**
 * ONFIRE - ENDPOINT DE CONFIGURACIÓN Y SINCRONIZACIÓN CON HUBSPOT CRM (ADMIN)
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_hubspot.php';

$admin = requireAdmin();
$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? 'status';

function buildHubspotStatusPayload(): array
{
    $cfg = getHubspotConfig();
    $token = trim((string)($cfg['token'] ?? ''));
    $hasToken = $token !== '';

    $apiStatus = 'Sin configurar';
    $connected = false;
    $latencyMs = 0;
    $error = null;

    if ($hasToken) {
        $ping = hubspotRequest('GET', '/crm/v3/objects/contacts?limit=1');
        $latencyMs = $ping['latencyMs'];
        if ($ping['ok']) {
            $connected = true;
            $apiStatus = '200 OK';
        } else {
            $apiStatus = 'Error ' . ($ping['status'] ?: 'Red');
            $error = $ping['error'];
        }
    }

    return [
        'success' => true,
        'configured' => $hasToken,
        'enabled' => (bool)($cfg['enabled'] ?? true),
        'connected' => $connected,
        'portalId' => (string)($cfg['portalId'] ?? '52411473'),
        'tokenPreview' => maskHubspotToken($token),
        'apiStatus' => $apiStatus,
        'latencyMs' => $latencyMs,
        'lastSync' => $cfg['lastSync'] ?? null,
        'error' => $error
    ];
}

if ($method === 'GET' && $action === 'status') {
    jsonResponse(buildHubspotStatusPayload());
}

if ($method === 'POST' && $action === 'save') {
    $data = getJsonBody();
    $current = getHubspotConfig();

    $newToken = trim((string)($data['token'] ?? ''));
    $portalId = preg_replace('/[^0-9]/', '', (string)($data['portalId'] ?? $current['portalId']));
    $enabled = isset($data['enabled']) ? (bool)$data['enabled'] : true;

    $tokenToSave = $newToken !== '' ? $newToken : (string)($current['token'] ?? '');
    if ($tokenToSave === '') {
        jsonResponse(['success' => false, 'error' => 'Ingresa el Access Token de tu App Privada de HubSpot.'], 400);
    }

    // Validar el token antes de guardar si se proporcionó uno nuevo
    if ($newToken !== '') {
        $test = hubspotRequest('GET', '/crm/v3/objects/contacts?limit=1', null, $newToken);
        if (!$test['ok']) {
            jsonResponse([
                'success' => false,
                'error' => 'HubSpot rechazó el token (' . ($test['error'] ?: 'HTTP ' . $test['status']) . '). Verifica los permisos contacts y deals.'
            ], 400);
        }
    }

    if (!saveHubspotConfig([
        'token' => $tokenToSave,
        'portalId' => $portalId !== '' ? $portalId : '52411473',
        'enabled' => $enabled
    ])) {
        jsonResponse(['success' => false, 'error' => 'No se pudo guardar config/hubspot.php. Verifica permisos de escritura en config/.'], 500);
    }

    logActivity($pdo, 'Actualizó configuración de HubSpot CRM', $admin['name']);
    jsonResponse(buildHubspotStatusPayload());
}

if ($method === 'POST' && $action === 'sync') {
    $cfg = getHubspotConfig();
    if (trim((string)($cfg['token'] ?? '')) === '') {
        jsonResponse(['success' => false, 'error' => 'Configura primero tu Access Token de HubSpot.'], 400);
    }

    $logs = [];
    $syncedContacts = 0;
    $syncedDeals = 0;

    $logs[] = '> Conectando a api.hubapi.com/crm/v3 (Portal ' . ($cfg['portalId'] ?? '52411473') . ')...';

    // 1. Sincronizar cotizaciones (hasta las últimas 25)
    $quotes = $pdo->query('SELECT * FROM quotes ORDER BY id DESC LIMIT 25')->fetchAll();
    foreach ($quotes as $qRow) {
        $q = formatQuoteRow($qRow);
        $res = hubspotSyncQuote($q);
        if (!empty($res['contactId'])) {
            $syncedContacts++;
        }
        if (!empty($res['dealId'])) {
            $syncedDeals++;
            $logs[] = '> Deal cotización ' . $q['code'] . ' (' . $q['company'] . ') -> ID #' . $res['dealId'];
        }
    }

    // 2. Sincronizar pedidos recientes (hasta 25)
    $orders = $pdo->query('SELECT * FROM orders ORDER BY id DESC LIMIT 25')->fetchAll();
    foreach ($orders as $oRow) {
        $o = formatOrderRow($oRow);
        $res = hubspotSyncOrder($o);
        if (!empty($res['contactId'])) {
            $syncedContacts++;
        }
        if (!empty($res['dealId'])) {
            $syncedDeals++;
            $logs[] = '> Deal pedido ' . $o['orderNumber'] . ' ($' . number_format((float)$o['total'], 2) . ' USD) -> ID #' . $res['dealId'];
        }
    }

    // 3. Sincronizar leads y mensajes de contacto (hasta 25)
    $leads = $pdo->query('SELECT * FROM leads_messages ORDER BY created_at DESC LIMIT 25')->fetchAll();
    foreach ($leads as $l) {
        $cid = hubspotUpsertContact([
            'name' => (string)$l['name'],
            'email' => (string)$l['email'],
            'phone' => (string)$l['phone'],
            'company' => (string)$l['company'],
            'lifecycle' => 'lead'
        ]);
        if ($cid !== null) {
            $syncedContacts++;
            $logs[] = '> Contacto ' . $l['email'] . ' -> HubSpot ID #' . $cid;
        }
    }

    // 4. Sincronización bidireccional de clientes (OnFire <-> HubSpot Contacts)
    $localCusts = $pdo->query('SELECT * FROM customers ORDER BY created_at DESC LIMIT 25')->fetchAll();
    foreach ($localCusts as $cust) {
        $cid = hubspotUpsertContact([
            'name' => (string)$cust['name'],
            'email' => (string)$cust['email'],
            'phone' => (string)$cust['phone'],
            'company' => (string)$cust['company'],
            'city' => (string)$cust['city'],
            'lifecycle' => 'customer'
        ]);
        if ($cid !== null) {
            $syncedContacts++;
        }
    }

    $pulled = hubspotPullContactsToDb($pdo, 100, 3);
    if (!empty($pulled['ok'])) {
        $logs[] = '> HubSpot -> OnFire: ' . (int)$pulled['upserted'] . ' contactos sincronizados al directorio de clientes.';
    }

    $nowStr = date('d/m/Y H:i:s');
    saveHubspotConfig(['lastSync' => $nowStr]);

    $logs[] = "> Sync completo: $syncedContacts contactos enviados, " . (int)($pulled['upserted'] ?? 0) . " importados y $syncedDeals negocios sincronizados.";
    logActivity($pdo, "Sincronizó bidireccionalmente con HubSpot CRM ($syncedContacts enviados, " . (int)($pulled['upserted'] ?? 0) . " importados)", $admin['name']);

    jsonResponse([
        'success' => true,
        'syncedContacts' => $syncedContacts,
        'pulledContacts' => (int)($pulled['upserted'] ?? 0),
        'syncedDeals' => $syncedDeals,
        'lastSync' => $nowStr,
        'logs' => $logs
    ]);
}

jsonResponse(['success' => false, 'error' => 'Acción no válida.'], 400);
