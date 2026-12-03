<?php
/**
 * ONFIRE - CONFIGURACIÓN WEB CMS (GET público / POST solo ADMIN)
 */

require_once __DIR__ . '/_bootstrap.php';

$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $stmt = $pdo->query('SELECT config_json FROM site_config WHERE id = 1 LIMIT 1');
    $row = $stmt->fetch();
    $config = $row ? json_decode($row['config_json'], true) : null;
    jsonResponse(['success' => true, 'config' => $config]);
}

if ($method === 'POST') {
    $admin = requireAdmin();
    $body = getJsonBody();
    $config = $body['config'] ?? $body;

    if (!is_array($config) || empty($config['home'])) {
        jsonResponse(['success' => false, 'error' => 'Estructura de configuración web inválida.'], 400);
    }

    $version = (int)($config['version'] ?? 3);
    $json = json_encode($config, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

    $stmt = $pdo->prepare(
        'INSERT INTO site_config (id, version, config_json) VALUES (1, ?, ?)
         ON DUPLICATE KEY UPDATE version = VALUES(version), config_json = VALUES(config_json)'
    );
    $stmt->execute([$version, $json]);

    logActivity($pdo, 'Publicó cambios en Configuración Web (CMS)', $admin['name']);
    jsonResponse(['success' => true, 'config' => $config]);
}

jsonResponse(['success' => false, 'error' => 'Método no permitido.'], 405);
