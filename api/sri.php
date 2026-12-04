<?php
/**
 * ONFIRE - ENDPOINT DE FACTURACIÓN ELECTRÓNICA SRI ECUADOR
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_sri.php';

$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? 'status';

function getCompanyFiscalFromDb(PDO $pdo): array
{
    $stmt = $pdo->query('SELECT config_json FROM site_config WHERE id = 1 LIMIT 1');
    $row = $stmt->fetch();
    $cfg = $row ? json_decode((string)$row['config_json'], true) : [];
    return is_array($cfg['company'] ?? null) ? $cfg['company'] : [
        'name' => 'OnFire',
        'legalName' => 'OnFire Ecuador Cía. Ltda.',
        'ruc' => '0992345678001',
        'address' => 'Guayaquil, Ecuador'
    ];
}

function buildSriStatusPayload(PDO $pdo): array
{
    $sriCfg = getSriConfig();
    $company = getCompanyFiscalFromDb($pdo);
    $env = ($sriCfg['environment'] ?? '1') === '2' ? '2' : '1';
    $check = sriCheckWebServices($env);

    return [
        'success' => true,
        'environment' => $env,
        'environmentLabel' => $env === '2' ? 'Producción' : 'Ambiente Pruebas',
        'establishment' => $sriCfg['establishment'] ?? '001',
        'emissionPoint' => $sriCfg['emissionPoint'] ?? '001',
        'accountingRequired' => $sriCfg['accountingRequired'] ?? 'SI',
        'signatureProvider' => $sriCfg['signatureProvider'] ?? 'Security Data',
        'signatureExpiry' => $sriCfg['signatureExpiry'] ?? '2028',
        'company' => [
            'legalName' => $company['legalName'] ?? ($company['name'] ?? 'OnFire Ecuador'),
            'ruc' => $company['ruc'] ?? '0992345678001',
            'address' => $company['address'] ?? 'Guayaquil, Ecuador'
        ],
        'wsConnected' => $check['ok'],
        'wsStatus' => $check['ok'] ? '200 OK' : ('Error ' . ($check['status'] ?: 'Red')),
        'latencyMs' => $check['latencyMs'],
        'endpoint' => $check['endpoint'],
        'lastCheckAt' => $sriCfg['lastCheckAt'] ?? null,
        'error' => $check['error']
    ];
}

if ($method === 'GET' && $action === 'status') {
    requireAdmin();
    jsonResponse(buildSriStatusPayload($pdo));
}

if ($method === 'POST' && $action === 'save') {
    $admin = requireAdmin();
    $data = getJsonBody();
    $current = getSriConfig();

    $env = in_array((string)($data['environment'] ?? $current['environment']), ['1', '2'], true)
        ? (string)($data['environment'] ?? $current['environment'])
        : '1';
    $estab = str_pad(preg_replace('/[^0-9]/', '', (string)($data['establishment'] ?? $current['establishment'])) ?: '001', 3, '0', STR_PAD_LEFT);
    $pto = str_pad(preg_replace('/[^0-9]/', '', (string)($data['emissionPoint'] ?? $current['emissionPoint'])) ?: '001', 3, '0', STR_PAD_LEFT);
    $acc = ($data['accountingRequired'] ?? $current['accountingRequired']) === 'NO' ? 'NO' : 'SI';
    $provider = trim((string)($data['signatureProvider'] ?? $current['signatureProvider'])) ?: 'Security Data';
    $expiry = trim((string)($data['signatureExpiry'] ?? $current['signatureExpiry'])) ?: '2028';

    if (!saveSriConfig([
        'environment' => $env,
        'establishment' => substr($estab, 0, 3),
        'emissionPoint' => substr($pto, 0, 3),
        'accountingRequired' => $acc,
        'signatureProvider' => $provider,
        'signatureExpiry' => $expiry,
        'lastCheckAt' => date('d/m/Y H:i:s')
    ])) {
        jsonResponse(['success' => false, 'error' => 'No se pudo guardar config/sri.php.'], 500);
    }

    logActivity($pdo, 'Actualizó configuración SRI (' . ($env === '2' ? 'Producción' : 'Pruebas') . ')', $admin['name']);
    jsonResponse(buildSriStatusPayload($pdo));
}

if ($method === 'POST' && $action === 'check') {
    $admin = requireAdmin();
    saveSriConfig(['lastCheckAt' => date('d/m/Y H:i:s')]);
    $payload = buildSriStatusPayload($pdo);
    logActivity($pdo, 'Verificó conectividad Web Services SRI (' . $payload['wsStatus'] . ')', $admin['name']);
    jsonResponse($payload);
}

if ($method === 'GET' && $action === 'invoice') {
    $user = requireAuth();
    $orderNumber = trim((string)($_GET['orderNumber'] ?? ''));
    if ($orderNumber === '') {
        jsonResponse(['success' => false, 'error' => 'Número de pedido requerido.'], 400);
    }

    $stmt = $pdo->prepare('SELECT * FROM orders WHERE order_number = ? LIMIT 1');
    $stmt->execute([$orderNumber]);
    $row = $stmt->fetch();
    if (!$row) {
        jsonResponse(['success' => false, 'error' => 'Pedido no encontrado.'], 404);
    }

    if (($user['role'] ?? '') !== 'ADMIN' && strcasecmp((string)$row['customer_email'], (string)$user['email']) !== 0) {
        jsonResponse(['success' => false, 'error' => 'No tienes permiso para ver este comprobante.'], 403);
    }

    $order = formatOrderRow($row);
    $company = getCompanyFiscalFromDb($pdo);
    $sriCfg = getSriConfig();
    $invoice = sriBuildInvoiceXml($order, $company, $sriCfg);

    jsonResponse([
        'success' => true,
        'order' => $order,
        'company' => $company,
        'sri' => [
            'environment' => $sriCfg['environment'],
            'environmentLabel' => $invoice['environmentLabel'],
            'sequential' => $invoice['sequential'],
            'accessKey' => $invoice['accessKey'],
            'accountingRequired' => $sriCfg['accountingRequired'] ?? 'SI'
        ],
        'xml' => $invoice['xml']
    ]);
}

jsonResponse(['success' => false, 'error' => 'Acción SRI no válida.'], 400);
