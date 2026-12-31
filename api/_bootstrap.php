<?php
/**
 * ONFIRE ECUADOR - BOOTSTRAP COMÚN PARA ENDPOINTS PHP 8+ (HOSTINGER)
 */

declare(strict_types=1);

// Evitar salida HTML de errores hacia la API JSON
ini_set('display_errors', '0');
error_reporting(E_ALL);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

$onfireConfigPath = __DIR__ . '/../config/database.php';
if (!file_exists($onfireConfigPath)) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Falta el archivo config/database.php. Configura tus credenciales MySQL de Hostinger.'
    ]);
    exit;
}

$ONFIRE_DB_CFG = require $onfireConfigPath;

// Iniciar sesión segura con cookie HttpOnly
if (session_status() === PHP_SESSION_NONE) {
    $isHttps = (
        (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ||
        (($_SERVER['SERVER_PORT'] ?? '') === '443') ||
        (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https')
    );

    session_name('ONFIRE_SID');
    session_set_cookie_params([
        'lifetime' => 60 * 60 * 24 * 7,
        'path' => '/',
        'domain' => '',
        'secure' => $isHttps,
        'httponly' => true,
        'samesite' => 'Lax'
    ]);
    session_start();
}

function jsonResponse(array $payload, int $statusCode = 200): void
{
    http_response_code($statusCode);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function getJsonBody(): array
{
    $raw = file_get_contents('php://input');
    if (!$raw) {
        return [];
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function getPDO(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    global $ONFIRE_DB_CFG;
    $dsn = sprintf(
        'mysql:host=%s;port=%s;dbname=%s;charset=%s',
        $ONFIRE_DB_CFG['db_host'],
        $ONFIRE_DB_CFG['db_port'],
        $ONFIRE_DB_CFG['db_name'],
        $ONFIRE_DB_CFG['db_charset'] ?? 'utf8mb4'
    );

    try {
        $pdo = new PDO($dsn, $ONFIRE_DB_CFG['db_user'], $ONFIRE_DB_CFG['db_pass'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false
        ]);
        return $pdo;
    } catch (Throwable $e) {
        jsonResponse([
            'success' => false,
            'error' => 'No se pudo conectar a la base de datos MySQL. Verifica config/database.php.'
        ], 500);
    }
}

function currentUser(): ?array
{
    if (!empty($_SESSION['onfire_user']) && is_array($_SESSION['onfire_user'])) {
        return $_SESSION['onfire_user'];
    }
    return null;
}

function onfireCsrfToken(): string
{
    if (empty($_SESSION['onfire_csrf']) || !is_string($_SESSION['onfire_csrf'])) {
        $_SESSION['onfire_csrf'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['onfire_csrf'];
}

function onfireVerifyCsrfOrOrigin(): void
{
    $method = strtoupper((string)($_SERVER['REQUEST_METHOD'] ?? 'GET'));
    if (in_array($method, ['GET', 'HEAD', 'OPTIONS'], true)) {
        return;
    }

    $provided = trim((string)($_SERVER['HTTP_X_CSRF_TOKEN'] ?? ''));
    if ($provided !== '' && !hash_equals(onfireCsrfToken(), $provided)) {
        jsonResponse(['success' => false, 'error' => 'Token de seguridad CSRF inválido o expirado.'], 403);
    }

    // Validar Same-Origin en cabecera Origin o Referer cuando exista
    $host = strtolower((string)($_SERVER['HTTP_HOST'] ?? ''));
    $origin = trim((string)($_SERVER['HTTP_ORIGIN'] ?? ''));
    $referer = trim((string)($_SERVER['HTTP_REFERER'] ?? ''));
    $sourceUrl = $origin !== '' ? $origin : $referer;
    if ($host !== '' && $sourceUrl !== '') {
        $srcHost = strtolower((string)(parse_url($sourceUrl, PHP_URL_HOST) ?? ''));
        $srcPort = parse_url($sourceUrl, PHP_URL_PORT);
        $srcHostWithPort = $srcPort ? "{$srcHost}:{$srcPort}" : $srcHost;
        $hostClean = explode(':', $host)[0];
        if ($srcHost !== '' && $srcHost !== $hostClean && $srcHostWithPort !== $host) {
            jsonResponse(['success' => false, 'error' => 'Origen de solicitud no autorizado.'], 403);
        }
    } elseif ($provided === '') {
        // Si no envía Origin/Referer ni token CSRF en sesión autenticada, rechazar petición
        jsonResponse(['success' => false, 'error' => 'Validación de origen/CSRF requerida.'], 403);
    }
}

function requireAuth(): array
{
    $user = currentUser();
    if (!$user) {
        jsonResponse(['success' => false, 'error' => 'Sesión no iniciada o expirada.'], 401);
    }
    onfireVerifyCsrfOrOrigin();
    return $user;
}

function requireAdmin(): array
{
    $user = requireAuth();
    if (($user['role'] ?? '') !== 'ADMIN') {
        jsonResponse(['success' => false, 'error' => 'Permisos insuficientes. Se requiere rol ADMIN.'], 403);
    }
    return $user;
}

function clientIpAddress(): string
{
    if (!empty($_SERVER['HTTP_CF_CONNECTING_IP'])) {
        return substr((string)$_SERVER['HTTP_CF_CONNECTING_IP'], 0, 64);
    }
    if (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        $parts = explode(',', (string)$_SERVER['HTTP_X_FORWARDED_FOR']);
        return substr(trim($parts[0]), 0, 64);
    }
    return substr((string)($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0'), 0, 64);
}

function logActivity(PDO $pdo, string $actionText, ?string $adminName = null): void
{
    try {
        $user = currentUser();
        $actor = $adminName ?: ($user['name'] ?? 'Sistema');
        $stmt = $pdo->prepare(
            'INSERT INTO activity_logs (id, admin_name, action_text, ip_address) VALUES (?, ?, ?, ?)'
        );
        $stmt->execute([
            'act-' . str_replace('.', '', (string)microtime(true)) . '-' . bin2hex(random_bytes(2)),
            mb_substr($actor, 0, 140),
            mb_substr($actionText, 0, 500),
            clientIpAddress()
        ]);
    } catch (Throwable $e) {
        // No bloquear flujo principal si falla el log
    }
}

function decodeJsonColumn(?string $raw, array $fallback = []): array
{
    if (!$raw) {
        return $fallback;
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : $fallback;
}

function formatUserRow(array $row): array
{
    return [
        'id' => $row['id'],
        'name' => $row['name'],
        'email' => $row['email'],
        'role' => $row['role'],
        'roleTitle' => $row['role_title'] ?: ($row['role'] === 'ADMIN' ? 'Administrador General' : 'Cliente Registrado'),
        'company' => $row['company'] ?: 'OnFire',
        'phone' => $row['phone'] ?: '',
        'avatar' => $row['avatar'] ?: 'OF',
        'status' => $row['status'] ?: 'Activo',
        'lastLogin' => $row['last_login'] ?: ''
    ];
}

function formatProductRow(array $row): array
{
    return [
        'id' => $row['id'],
        'slug' => $row['slug'],
        'sku' => $row['sku'] ?: $row['id'],
        'name' => $row['name'],
        'brand' => $row['brand'],
        'category' => $row['category'],
        'categoryName' => $row['category_name'] ?: $row['category'],
        'type' => $row['type'] ?: 'direct_sale',
        'price' => $row['price'] !== null ? (float)$row['price'] : null,
        'stock' => (int)$row['stock'],
        'thumbnail' => $row['thumbnail'] ?: 'assets/images/prod-dod-220.svg',
        'gallery' => decodeJsonColumn($row['gallery_json'], [$row['thumbnail'] ?: 'assets/images/prod-dod-220.svg']),
        'datasheetUrl' => $row['datasheet_url'] ?: null,
        'shortDesc' => $row['short_desc'] ?: '',
        'description' => $row['description'] ?: '',
        'features' => decodeJsonColumn($row['features_json'], []),
        'specifications' => decodeJsonColumn($row['specs_json'], []),
        'applications' => decodeJsonColumn($row['applications_json'], []),
        'featured' => (bool)$row['featured'],
        'inStock' => (bool)$row['in_stock'],
        'availability' => $row['availability'] ?: (((int)$row['stock'] > 0) ? 'Disponible' : 'Bajo pedido')
    ];
}

function formatOrderRow(array $row): array
{
    return [
        'orderNumber' => $row['order_number'],
        'date' => $row['order_date'],
        'customer' => decodeJsonColumn($row['customer_json'], []),
        'shipping' => decodeJsonColumn($row['shipping_json'], []),
        'tax' => decodeJsonColumn($row['tax_json'], []),
        'paymentMethod' => $row['payment_method'],
        'paymentStatus' => $row['payment_status'],
        'status' => $row['status'],
        'receiptUrl' => $row['receipt_url'] ?: null,
        'trackingCode' => $row['tracking_code'] ?: '',
        'stockRestored' => (bool)($row['stock_restored'] ?? 0),
        'items' => decodeJsonColumn($row['items_json'], []),
        'subtotal' => (float)$row['subtotal'],
        'shippingCost' => (float)$row['shipping_cost'],
        'taxes' => (float)$row['taxes'],
        'total' => (float)$row['total']
    ];
}

function formatQuoteRow(array $row): array
{
    return [
        'code' => $row['code'],
        'client' => $row['client_name'],
        'contact' => $row['client_name'],
        'company' => $row['company'],
        'email' => $row['email'],
        'phone' => $row['phone'],
        'city' => $row['city'],
        'requestType' => $row['request_type'],
        'solution' => $row['solution'] ?: '',
        'description' => $row['description'] ?: '',
        'requirement' => $row['description'] ?: ($row['solution'] ?: 'Sistema contra incendios'),
        'status' => $row['status'],
        'stage' => $row['stage'],
        'assignedTo' => $row['assigned_to'] ?: 'Por asignar',
        'followUpAt' => onfireFormatDatetimeLocal($row['follow_up_at'] ?? null),
        'followUpNote' => $row['follow_up_note'] ?: '',
        'followUpDone' => (bool)($row['follow_up_done'] ?? 0),
        'estimatedValue' => (float)$row['estimated_value'],
        'date' => $row['quote_date'],
        'preferWhatsapp' => (bool)$row['prefer_whatsapp'],
        'hasAttachment' => (bool)$row['has_attachment'],
        'attachmentName' => $row['attachment_name'] ?: null,
        'attachmentUrl' => $row['attachment_url'] ?: null,
        'notes' => decodeJsonColumn($row['notes_json'], [])
    ];
}

function formatCustomerRow(array $row): array
{
    return [
        'id' => $row['id'],
        'name' => $row['name'],
        'company' => $row['company'],
        'email' => $row['email'],
        'phone' => $row['phone'],
        'city' => $row['city'],
        'address' => $row['address'],
        'status' => $row['status'],
        'type' => $row['customer_type'],
        'ordersCount' => (int)$row['orders_count'],
        'totalSpent' => (float)$row['total_spent'],
        'lastOrder' => $row['last_order'] ?: '',
        'quotesCount' => (int)$row['quotes_count'],
        'trainingsCount' => (int)$row['trainings_count'],
        'notes' => $row['notes'] ?: ''
    ];
}

function formatTrainingRow(array $row): array
{
    return [
        'id' => $row['id'],
        'title' => $row['title'],
        'category' => $row['category'],
        'modality' => $row['modality'],
        'date' => $row['date_label'],
        'time' => $row['time_label'],
        'duration' => $row['duration'],
        'instructor' => $row['instructor'],
        'targetAudience' => $row['target_audience'],
        'topics' => decodeJsonColumn($row['topics_json'], []),
        'price' => (float)$row['price'],
        'capacity' => (int)$row['capacity'],
        'enrolled' => (int)$row['enrolled'],
        'status' => $row['status'],
        'statusType' => $row['status_type']
    ];
}

function onfireFormatDatetimeLocal(?string $mysqlDt): string
{
    $raw = trim((string)$mysqlDt);
    if ($raw === '' || $raw === '0000-00-00 00:00:00') {
        return '';
    }
    $ts = strtotime($raw);
    return $ts ? date('Y-m-d\TH:i', $ts) : '';
}

function onfireNormalizeFollowUpAt($rawVal): ?string
{
    $str = trim((string)$rawVal);
    if ($str === '') {
        return null;
    }
    $clean = str_replace('T', ' ', $str);
    $ts = strtotime($clean);
    if (!$ts) {
        return null;
    }
    return date('Y-m-d H:i:s', $ts);
}

function onfireEnsureCrmTrackingColumns(PDO $pdo): void
{
    static $checked = false;
    if ($checked) {
        return;
    }
    $checked = true;

    $migrations = [
        ['quotes', 'follow_up_at', 'ALTER TABLE quotes ADD COLUMN follow_up_at DATETIME NULL DEFAULT NULL'],
        ['quotes', 'follow_up_note', 'ALTER TABLE quotes ADD COLUMN follow_up_note VARCHAR(255) NULL DEFAULT NULL'],
        ['quotes', 'follow_up_done', 'ALTER TABLE quotes ADD COLUMN follow_up_done TINYINT(1) NOT NULL DEFAULT 0'],
        ['quotes', 'follow_up_notified_at', 'ALTER TABLE quotes ADD COLUMN follow_up_notified_at DATETIME NULL DEFAULT NULL'],
        ['leads_messages', 'assigned_to', "ALTER TABLE leads_messages ADD COLUMN assigned_to VARCHAR(120) NOT NULL DEFAULT 'Por asignar'"],
        ['leads_messages', 'follow_up_at', 'ALTER TABLE leads_messages ADD COLUMN follow_up_at DATETIME NULL DEFAULT NULL'],
        ['leads_messages', 'follow_up_note', 'ALTER TABLE leads_messages ADD COLUMN follow_up_note VARCHAR(255) NULL DEFAULT NULL'],
        ['leads_messages', 'follow_up_done', 'ALTER TABLE leads_messages ADD COLUMN follow_up_done TINYINT(1) NOT NULL DEFAULT 0'],
        ['leads_messages', 'follow_up_notified_at', 'ALTER TABLE leads_messages ADD COLUMN follow_up_notified_at DATETIME NULL DEFAULT NULL'],
        ['orders', 'tracking_code', 'ALTER TABLE orders ADD COLUMN tracking_code VARCHAR(120) NULL DEFAULT NULL'],
        ['orders', 'stock_restored', 'ALTER TABLE orders ADD COLUMN stock_restored TINYINT(1) NOT NULL DEFAULT 0'],
    ];

    foreach ($migrations as [$table, $col, $sql]) {
        try {
            $colCheck = $pdo->query("SHOW COLUMNS FROM `$table` LIKE '$col'");
            if ($colCheck && !$colCheck->fetch()) {
                $pdo->exec($sql);
            }
        } catch (Throwable $e) {
            // No interrumpir peticiones ante restricciones de esquema
        }
    }
}
