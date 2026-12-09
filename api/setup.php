<?php
/**
 * ONFIRE ECUADOR - INSTALADOR INICIAL DE BASE DE DATOS MYSQL (HOSTINGER)
 * Ejecutar UNA SOLA VEZ en el navegador:
 * https://tudominio.com/api/setup.php?token=ONFIRE-SETUP-2026
 */

require_once __DIR__ . '/_bootstrap.php';

global $ONFIRE_DB_CFG;
$expectedToken = (string)($ONFIRE_DB_CFG['setup_token'] ?? 'ONFIRE-SETUP-2026');
$providedToken = (string)($_GET['token'] ?? ($_POST['token'] ?? ''));

if ($providedToken === '' || !hash_equals($expectedToken, $providedToken)) {
    jsonResponse([
        'success' => false,
        'error' => 'Token de instalación inválido. Pasa ?token=TU_TOKEN según config/database.php.'
    ], 403);
}

$pdo = getPDO();

// Evitar re-ejecución accidental si ya existe un administrador instalado
try {
    $existingAdmins = (int)$pdo->query("SELECT COUNT(*) FROM users WHERE role = 'ADMIN'")->fetchColumn();
    if ($existingAdmins > 0 && ($_GET['force'] ?? '0') !== '1') {
        jsonResponse([
            'success' => false,
            'error' => 'La base de datos ya fue inicializada. Si necesitas re-ejecutar el instalador usa &force=1.'
        ], 403);
    }
} catch (Throwable $e) {
    // Tabla aún no creada: continuar instalación inicial normalmente
}

// 1. Ejecutar schema.sql
$schemaPath = __DIR__ . '/../sql/schema.sql';
if (!file_exists($schemaPath)) {
    jsonResponse(['success' => false, 'error' => 'No se encontró sql/schema.sql'], 500);
}

$schemaSql = file_get_contents($schemaPath);
$schemaSqlNoComments = preg_replace('/^\s*--.*$/m', '', $schemaSql);
$statements = array_filter(array_map('trim', preg_split('/;\s*(\r?\n|$)/', $schemaSqlNoComments)));
foreach ($statements as $sql) {
    if ($sql === '') {
        continue;
    }
    $pdo->exec($sql);
}

// 2. Cargar datos iniciales desde sql/seed_data.json
$seedPath = __DIR__ . '/../sql/seed_data.json';
if (!file_exists($seedPath)) {
    jsonResponse(['success' => false, 'error' => 'No se encontró sql/seed_data.json'], 500);
}
$seed = json_decode(file_get_contents($seedPath), true);
if (!is_array($seed)) {
    jsonResponse(['success' => false, 'error' => 'sql/seed_data.json inválido'], 500);
}

$seeded = [];

// Config CMS
$cfgCount = (int)$pdo->query('SELECT COUNT(*) FROM site_config')->fetchColumn();
if ($cfgCount === 0 && !empty($seed['config'])) {
    $cfgJson = json_encode($seed['config'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    $stmt = $pdo->prepare('INSERT INTO site_config (id, version, config_json) VALUES (1, ?, ?)');
    $stmt->execute([(int)($seed['config']['version'] ?? 3), $cfgJson]);
    $seeded['site_config'] = 1;
}

// Por defecto en producción solo carga catálogo, capacitaciones, CMS y admin (sin ejemplos demo).
// Para incluir datos de ejemplo en staging, pasa &demo=1 en la URL.
$includeDemoData = (($_GET['demo'] ?? '0') === '1');

// Usuarios iniciales con hash seguro
$usrCount = (int)$pdo->query('SELECT COUNT(*) FROM users')->fetchColumn();
if ($usrCount === 0) {
    $uStmt = $pdo->prepare(
        'INSERT INTO users (id, name, email, password_hash, role, role_title, company, phone, avatar, status, last_login)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, "Activo", ?)'
    );
    $uStmt->execute([
        'usr-admin',
        'Administrador OnFire',
        'admin@onfire.ec',
        password_hash('OnFireAdmin2026!', PASSWORD_DEFAULT),
        'ADMIN',
        'Administrador General',
        'OnFire',
        '+593 98 992 1290',
        'AO',
        date('d/m/Y H:i')
    ]);
    $seeded['users'] = 1;

    if ($includeDemoData) {
        $uStmt->execute([
            'usr-client',
            'Roberto Alvarado',
            'cliente@empresa.ec',
            password_hash('OnFireCliente2026!', PASSWORD_DEFAULT),
            'CLIENTE',
            'Cliente Registrado',
            'ElectroSeguridad S.A.',
            '0991234567',
            'RA',
            date('d/m/Y H:i')
        ]);
        $seeded['users'] = 2;
    }
}

// Productos
$prodCount = (int)$pdo->query('SELECT COUNT(*) FROM products')->fetchColumn();
if ($prodCount === 0 && !empty($seed['products'])) {
    $pStmt = $pdo->prepare(
        'INSERT INTO products (id, slug, sku, name, brand, category, category_name, type, price, stock, thumbnail, gallery_json, datasheet_url, short_desc, description, features_json, specs_json, applications_json, featured, in_stock, availability)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    foreach ($seed['products'] as $p) {
        $stock = isset($p['stock']) ? (int)$p['stock'] : 24;
        $pStmt->execute([
            $p['id'],
            $p['slug'] ?? $p['id'],
            $p['sku'] ?? $p['id'],
            $p['name'],
            $p['brand'] ?? 'Detnov',
            $p['category'] ?? 'deteccion',
            $p['categoryName'] ?? ($p['category'] ?? 'Detección'),
            $p['type'] ?? 'direct_sale',
            isset($p['price']) && $p['price'] !== null ? (float)$p['price'] : null,
            $stock,
            $p['thumbnail'] ?? 'assets/images/prod-dod-220.svg',
            json_encode($p['gallery'] ?? [$p['thumbnail'] ?? 'assets/images/prod-dod-220.svg'], JSON_UNESCAPED_SLASHES),
            $p['datasheetUrl'] ?? null,
            $p['shortDesc'] ?? '',
            $p['description'] ?? '',
            json_encode($p['features'] ?? [], JSON_UNESCAPED_UNICODE),
            json_encode($p['specifications'] ?? [], JSON_UNESCAPED_UNICODE),
            json_encode($p['applications'] ?? [], JSON_UNESCAPED_UNICODE),
            !empty($p['featured']) ? 1 : 0,
            $stock > 0 ? 1 : 0,
            $p['availability'] ?? ($stock > 0 ? 'Disponible' : 'Bajo pedido')
        ]);
    }
    $seeded['products'] = count($seed['products']);
}

// Pedidos iniciales (solo si se solicita &demo=1)
$ordCount = (int)$pdo->query('SELECT COUNT(*) FROM orders')->fetchColumn();
if ($includeDemoData && $ordCount === 0 && !empty($seed['orders'])) {
    $oStmt = $pdo->prepare(
        'INSERT INTO orders (order_number, customer_email, customer_json, shipping_json, tax_json, payment_method, payment_status, status, items_json, subtotal, shipping_cost, taxes, total, order_date)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    foreach ($seed['orders'] as $o) {
        $oStmt->execute([
            $o['orderNumber'],
            strtolower((string)($o['customer']['email'] ?? 'cliente@empresa.ec')),
            json_encode($o['customer'] ?? [], JSON_UNESCAPED_UNICODE),
            json_encode($o['shipping'] ?? [], JSON_UNESCAPED_UNICODE),
            json_encode($o['tax'] ?? [], JSON_UNESCAPED_UNICODE),
            $o['paymentMethod'] ?? 'Transferencia Bancaria',
            $o['paymentStatus'] ?? 'Pagado',
            $o['status'] ?? 'Nuevo',
            json_encode($o['items'] ?? [], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
            (float)($o['subtotal'] ?? 0),
            (float)($o['shippingCost'] ?? 0),
            (float)($o['taxes'] ?? 0),
            (float)($o['total'] ?? 0),
            $o['date'] ?? date('d/m/Y H:i')
        ]);
    }
    $seeded['orders'] = count($seed['orders']);
}

// Cotizaciones iniciales (solo si se solicita &demo=1)
$qCount = (int)$pdo->query('SELECT COUNT(*) FROM quotes')->fetchColumn();
if ($includeDemoData && $qCount === 0 && !empty($seed['quotes'])) {
    $qStmt = $pdo->prepare(
        'INSERT INTO quotes (code, client_name, company, email, phone, city, request_type, solution, description, status, stage, assigned_to, estimated_value, quote_date, prefer_whatsapp, has_attachment, attachment_name, notes_json)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    foreach ($seed['quotes'] as $q) {
        $qStmt->execute([
            $q['code'],
            $q['client'] ?? ($q['contact'] ?? 'Cliente'),
            $q['company'] ?? 'Particular',
            strtolower((string)($q['email'] ?? 'contacto@empresa.ec')),
            $q['phone'] ?? '',
            $q['city'] ?? 'Guayaquil',
            $q['requestType'] ?? 'Proyecto',
            $q['solution'] ?? '',
            $q['description'] ?? '',
            $q['status'] ?? 'Nueva',
            $q['stage'] ?? 'nueva',
            $q['assignedTo'] ?? 'Por asignar',
            (float)($q['estimatedValue'] ?? 0),
            $q['date'] ?? date('d/m/Y'),
            !empty($q['preferWhatsapp']) ? 1 : 0,
            !empty($q['hasAttachment']) ? 1 : 0,
            $q['attachmentName'] ?? null,
            json_encode($q['notes'] ?? [], JSON_UNESCAPED_UNICODE)
        ]);
    }
    $seeded['quotes'] = count($seed['quotes']);
}

// Clientes iniciales (solo si se solicita &demo=1)
$cCount = (int)$pdo->query('SELECT COUNT(*) FROM customers')->fetchColumn();
if ($includeDemoData && $cCount === 0 && !empty($seed['customers'])) {
    $cStmt = $pdo->prepare(
        'INSERT INTO customers (id, name, company, email, phone, city, address, status, customer_type, orders_count, total_spent, last_order, quotes_count, trainings_count, notes)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    foreach ($seed['customers'] as $c) {
        $cStmt->execute([
            $c['id'],
            $c['name'],
            $c['company'] ?? 'Particular',
            strtolower((string)$c['email']),
            $c['phone'] ?? '',
            $c['city'] ?? 'Guayaquil',
            $c['address'] ?? '',
            $c['status'] ?? 'Activo',
            $c['type'] ?? 'Empresa',
            (int)($c['ordersCount'] ?? 0),
            (float)($c['totalSpent'] ?? 0),
            $c['lastOrder'] ?? '',
            (int)($c['quotesCount'] ?? 0),
            (int)($c['trainingsCount'] ?? 0),
            $c['notes'] ?? ''
        ]);
    }
    $seeded['customers'] = count($seed['customers']);
}

// Capacitaciones iniciales
$tCount = (int)$pdo->query('SELECT COUNT(*) FROM trainings')->fetchColumn();
if ($tCount === 0 && !empty($seed['trainings'])) {
    $tStmt = $pdo->prepare(
        'INSERT INTO trainings (id, title, category, modality, date_label, time_label, duration, instructor, target_audience, topics_json, price, capacity, enrolled, status, status_type)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    foreach ($seed['trainings'] as $t) {
        $tStmt->execute([
            $t['id'],
            $t['title'],
            $t['category'] ?? 'Formación Técnica',
            $t['modality'] ?? 'Presencial · Guayaquil',
            $t['date'] ?? 'Próximamente',
            $t['time'] ?? '09:00 - 13:00',
            $t['duration'] ?? '4 horas',
            $t['instructor'] ?? 'Equipo Ingeniería OnFire',
            $t['targetAudience'] ?? 'Ingenieros y personal técnico',
            json_encode($t['topics'] ?? [], JSON_UNESCAPED_UNICODE),
            (float)($t['price'] ?? 0),
            (int)($t['capacity'] ?? 25),
            $includeDemoData ? (int)($t['enrolled'] ?? 0) : 0,
            $t['status'] ?? 'Inscripciones Abiertas',
            $t['statusType'] ?? 'open'
        ]);
    }
    $seeded['trainings'] = count($seed['trainings']);
}

// Registrar instalación
logActivity($pdo, 'Instalación inicial de base de datos OnFire ejecutada correctamente', 'Sistema Setup');

// Crear carpetas uploads/ listas para usar
foreach (['products', 'datasheets', 'quotes', 'receipts', 'media'] as $sub) {
    $dir = __DIR__ . '/../uploads/' . $sub;
    if (!is_dir($dir)) {
        @mkdir($dir, 0755, true);
    }
}

jsonResponse([
    'success' => true,
    'message' => 'Base de datos OnFire instalada correctamente en Hostinger.',
    'mode' => $includeDemoData ? 'demo' : 'production-clean',
    'seeded' => $seeded,
    'adminAccount' => ['email' => 'admin@onfire.ec', 'password' => 'OnFireAdmin2026!'],
    'securityReminder' => 'Cambia la contraseña del administrador al iniciar sesión y elimina api/setup.php.'
]);
