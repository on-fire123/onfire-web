<?php
/**
 * ONFIRE ECUADOR - SITEMAP XML DINÁMICO (/sitemap.xml)
 */

require_once __DIR__ . '/_bootstrap.php';

header('Content-Type: application/xml; charset=utf-8');

$scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
$host = $_SERVER['HTTP_HOST'] ?? 'onfireprotect.com';
$base = $scheme . '://' . $host;
$today = gmdate('Y-m-d');

$staticRoutes = [
    ['loc' => "$base/", 'priority' => '1.0', 'freq' => 'daily'],
    ['loc' => "$base/#/productos", 'priority' => '0.9', 'freq' => 'weekly'],
    ['loc' => "$base/#/soluciones", 'priority' => '0.9', 'freq' => 'monthly'],
    ['loc' => "$base/#/servicios", 'priority' => '0.8', 'freq' => 'monthly'],
    ['loc' => "$base/#/capacitaciones", 'priority' => '0.8', 'freq' => 'weekly'],
    ['loc' => "$base/#/cotizacion", 'priority' => '0.9', 'freq' => 'monthly'],
    ['loc' => "$base/#/nosotros", 'priority' => '0.7', 'freq' => 'monthly'],
    ['loc' => "$base/#/contacto", 'priority' => '0.8', 'freq' => 'monthly']
];

echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";

foreach ($staticRoutes as $r) {
    echo "  <url>\n";
    echo '    <loc>' . htmlspecialchars($r['loc'], ENT_XML1, 'UTF-8') . "</loc>\n";
    echo "    <lastmod>{$today}</lastmod>\n";
    echo "    <changefreq>{$r['freq']}</changefreq>\n";
    echo "    <priority>{$r['priority']}</priority>\n";
    echo "  </url>\n";
}

try {
    $pdo = getPDO();
    $rows = $pdo->query('SELECT id, updated_at FROM products ORDER BY featured DESC, created_at DESC')->fetchAll();
    foreach ($rows as $row) {
        $lastmod = !empty($row['updated_at']) ? gmdate('Y-m-d', strtotime((string)$row['updated_at'])) : $today;
        $url = $base . '/#/producto/' . rawurlencode((string)$row['id']);
        echo "  <url>\n";
        echo '    <loc>' . htmlspecialchars($url, ENT_XML1, 'UTF-8') . "</loc>\n";
        echo "    <lastmod>{$lastmod}</lastmod>\n";
        echo "    <changefreq>weekly</changefreq>\n";
        echo "    <priority>0.8</priority>\n";
        echo "  </url>\n";
    }
} catch (Throwable $e) {
    // Mantener rutas base si la BD no responde
}

echo "</urlset>\n";
