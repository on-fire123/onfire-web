<?php
/**
 * ONFIRE - ENDPOINT INICIAL DE HIDRATACIÓN (BOOTSTRAP)
 * Devuelve configuración CMS, catálogo, capacitaciones y, según rol de sesión,
 * pedidos/cotizaciones del cliente o tablero completo del administrador.
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_hubspot.php';
require_once __DIR__ . '/_google.php';

$pdo = getPDO();
$user = currentUser();

// 1. Site Config (CMS)
$cfgStmt = $pdo->query('SELECT config_json FROM site_config WHERE id = 1 LIMIT 1');
$cfgRow = $cfgStmt->fetch();
$siteConfig = $cfgRow ? json_decode($cfgRow['config_json'], true) : null;
if (is_array($siteConfig)) {
    $cfgChanged = false;
    if (isset($siteConfig['whatsapp']['phone']) && preg_replace('/[^0-9]/', '', (string)$siteConfig['whatsapp']['phone']) === '593987654321') {
        $siteConfig['whatsapp']['phone'] = '593989921290';
        $cfgChanged = true;
    }

    // Migrar datos de contacto de ejemplo heredados en site_config hacia los oficiales
    if (!isset($siteConfig['company']) || !is_array($siteConfig['company'])) {
        $siteConfig['company'] = [];
        $cfgChanged = true;
    }
    $comp = &$siteConfig['company'];
    $cleanCompPhone = preg_replace('/[^0-9]/', '', (string)($comp['phone'] ?? ''));
    if ($cleanCompPhone === '' || $cleanCompPhone === '593987654321') {
        $comp['phone'] = '+593 98 992 1290';
        $comp['phoneClean'] = '593989921290';
        $cfgChanged = true;
    } elseif (preg_replace('/[^0-9]/', '', (string)($comp['phoneClean'] ?? '')) === '593987654321' || empty($comp['phoneClean'])) {
        $comp['phoneClean'] = $cleanCompPhone;
        $cfgChanged = true;
    }
    if (empty($comp['email']) || trim((string)$comp['email']) === 'contacto@onfire.ec') {
        $comp['email'] = 'soporte@onfireprotect.com';
        $cfgChanged = true;
    }
    if (empty($comp['quoteEmail']) || trim((string)$comp['quoteEmail']) === 'cotizaciones@onfire.ec') {
        $comp['quoteEmail'] = 'soporte@onfireprotect.com';
        $cfgChanged = true;
    }
    if (empty($comp['location']) || trim((string)$comp['location']) === 'Guayaquil, Ecuador') {
        $comp['location'] = 'Av. Costanera C.C. San Antonio, Guayaquil, Ecuador';
        $cfgChanged = true;
    }
    if (empty($comp['addressSummary']) || trim((string)$comp['addressSummary']) === 'Guayaquil, Guayas - Ecuador') {
        $comp['addressSummary'] = 'Av. Costanera C.C. San Antonio · Guayaquil, Ecuador';
        $cfgChanged = true;
    }
    unset($comp);

    if (isset($siteConfig['banner']['text']) && strpos((string)$siteConfig['banner']['text'], '🔥') !== false) {
        $siteConfig['banner']['text'] = trim(str_replace('🔥', '', (string)$siteConfig['banner']['text']));
        $cfgChanged = true;
    }
    if (!isset($siteConfig['maintenance']) || !is_array($siteConfig['maintenance'])) {
        $siteConfig['maintenance'] = [
            'enabled' => true,
            'title' => 'Sitio en Mantenimiento y Actualización',
            'message' => 'Estamos realizando mejoras técnicas en nuestra plataforma para ofrecerte una mejor experiencia. Muy pronto estaremos completamente en línea.',
            'etaText' => 'Atención comercial y cotizaciones disponibles por nuestros canales directos.',
            'previewKey' => 'onfire-preview'
        ];
        $cfgChanged = true;
    }
    if ($cfgChanged) {
        $updWaCfg = $pdo->prepare('UPDATE site_config SET config_json = ? WHERE id = 1');
        $updWaCfg->execute([json_encode($siteConfig, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]);
    }
}

// 2. Productos públicos
$prodStmt = $pdo->query('SELECT * FROM products ORDER BY featured DESC, created_at DESC');
$products = array_map('formatProductRow', $prodStmt->fetchAll());

// 3. Capacitaciones públicas
$trStmt = $pdo->query('SELECT * FROM trainings ORDER BY created_at DESC');
$trainings = array_map('formatTrainingRow', $trStmt->fetchAll());

$response = [
    'success' => true,
    'backend' => 'hostinger-php-mysql',
    'user' => $user,
    'authProviders' => [
        'googleClientId' => getGooglePublicClientId()
    ],
    'googleSuite' => getGooglePublicSettings(),
    'config' => $siteConfig,
    'products' => $products,
    'trainings' => $trainings,
    'orders' => [],
    'quotes' => [],
    'customers' => [],
    'users' => [],
    'leads' => [],
    'messages' => [],
    'media' => [],
    'activity' => []
];

if ($user) {
    $isAdmin = ($user['role'] ?? '') === 'ADMIN';

    if ($isAdmin) {
        $ordRows = $pdo->query('SELECT * FROM orders ORDER BY id DESC')->fetchAll();
        $response['orders'] = array_map('formatOrderRow', $ordRows);

        $quoteRows = $pdo->query('SELECT * FROM quotes ORDER BY id DESC')->fetchAll();
        $response['quotes'] = array_map('formatQuoteRow', $quoteRows);

        hubspotSafeRun(static function () use ($pdo) {
            hubspotPullContactsToDb($pdo, 100, 1);
        });

        $custRows = $pdo->query('SELECT * FROM customers ORDER BY created_at DESC')->fetchAll();
        $response['customers'] = array_map('formatCustomerRow', $custRows);

        $userRows = $pdo->query('SELECT id, name, email, role, role_title, company, phone, avatar, status, last_login FROM users ORDER BY created_at DESC')->fetchAll();
        $response['users'] = array_map('formatUserRow', $userRows);

        $lmStmt = $pdo->query('SELECT * FROM leads_messages ORDER BY created_at DESC');
        foreach ($lmStmt->fetchAll() as $row) {
            if ($row['kind'] === 'lead') {
                $response['leads'][] = [
                    'id' => $row['id'],
                    'date' => date('d/m/Y', strtotime($row['created_at'])),
                    'name' => $row['name'],
                    'company' => $row['company'],
                    'email' => $row['email'],
                    'phone' => $row['phone'],
                    'topic' => $row['topic'] ?: $row['message'],
                    'source' => $row['source'],
                    'status' => $row['status']
                ];
            } else {
                $response['messages'][] = [
                    'id' => $row['id'],
                    'from' => $row['name'],
                    'email' => $row['email'],
                    'subject' => $row['topic'] ?: $row['reason'],
                    'message' => $row['message'],
                    'date' => date('d/m/Y H:i', strtotime($row['created_at'])),
                    'unread' => (bool)$row['unread']
                ];
            }
        }

        $mediaRows = $pdo->query('SELECT * FROM media_files ORDER BY created_at DESC')->fetchAll();
        $response['media'] = array_map(static function ($m) {
            $kb = max(1, round(((int)$m['file_size']) / 1024, 1));
            return [
                'id' => $m['id'],
                'name' => $m['original_name'],
                'fileName' => $m['file_name'],
                'type' => strtoupper(pathinfo($m['file_name'], PATHINFO_EXTENSION)),
                'mime' => $m['mime_type'],
                'size' => $kb . ' KB',
                'path' => $m['file_url'],
                'folder' => $m['folder'],
                'createdAt' => $m['created_at']
            ];
        }, $mediaRows);

        $actRows = $pdo->query('SELECT * FROM activity_logs ORDER BY created_at DESC LIMIT 50')->fetchAll();
        $response['activity'] = array_map(static function ($a) {
            return [
                'id' => $a['id'],
                'admin' => $a['admin_name'],
                'action' => $a['action_text'],
                'ip' => $a['ip_address'],
                'date' => date('d/m/Y H:i', strtotime($a['created_at']))
            ];
        }, $actRows);
    } else {
        // Cliente autenticado: solo sus propios pedidos y cotizaciones
        $email = strtolower(trim((string)($user['email'] ?? '')));
        $ordStmt = $pdo->prepare('SELECT * FROM orders WHERE LOWER(customer_email) = ? ORDER BY id DESC');
        $ordStmt->execute([$email]);
        $response['orders'] = array_map('formatOrderRow', $ordStmt->fetchAll());

        $quoteStmt = $pdo->prepare('SELECT * FROM quotes WHERE LOWER(email) = ? ORDER BY id DESC');
        $quoteStmt->execute([$email]);
        $response['quotes'] = array_map('formatQuoteRow', $quoteStmt->fetchAll());
    }
}

jsonResponse($response);
