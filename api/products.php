<?php
/**
 * ONFIRE - CATÁLOGO DE PRODUCTOS (GET público / POST y DELETE solo ADMIN)
 */

require_once __DIR__ . '/_bootstrap.php';

$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $rows = $pdo->query('SELECT * FROM products ORDER BY featured DESC, created_at DESC')->fetchAll();
    jsonResponse([
        'success' => true,
        'products' => array_map('formatProductRow', $rows)
    ]);
}

if ($method === 'POST') {
    $admin = requireAdmin();
    $data = getJsonBody();

    $name = trim((string)($data['name'] ?? ''));
    if ($name === '') {
        jsonResponse(['success' => false, 'error' => 'El nombre del producto es obligatorio.'], 400);
    }

    $id = trim((string)($data['id'] ?? ''));
    $existingCheck = $id !== '' ? $pdo->prepare('SELECT id FROM products WHERE id = ? LIMIT 1') : null;
    $existsInDb = false;
    if ($existingCheck) {
        $existingCheck->execute([$id]);
        $existsInDb = (bool)$existingCheck->fetch();
    }
    $isNew = !$existsInDb || !empty($data['isNew']);
    if ($id === '') {
        $id = 'prod-' . time() . '-' . bin2hex(random_bytes(2));
    }

    $slug = trim((string)($data['slug'] ?? '')) ?: $id;
    $sku = trim((string)($data['sku'] ?? '')) ?: strtoupper($id);
    $brand = trim((string)($data['brand'] ?? 'Detnov'));
    $category = trim((string)($data['category'] ?? 'Detección y Alarma'));
    $categoryName = trim((string)($data['categoryName'] ?? '')) ?: $category;
    $price = isset($data['price']) && $data['price'] !== '' && $data['price'] !== null ? (float)$data['price'] : null;
    if ($price !== null && $price < 0) {
        jsonResponse(['success' => false, 'error' => 'El precio del producto no puede ser negativo.'], 400);
    }
    $type = in_array($data['type'] ?? '', ['direct_sale', 'quote'], true)
        ? $data['type']
        : ($price !== null && $price > 0 ? 'direct_sale' : 'quote');
    $stock = isset($data['stock']) ? max(0, (int)$data['stock']) : 20;
    $thumbnail = trim((string)($data['thumbnail'] ?? '')) ?: 'assets/images/prod-dod-220.svg';
    $gallery = !empty($data['gallery']) && is_array($data['gallery']) ? $data['gallery'] : [$thumbnail];
    $datasheetUrl = !empty($data['datasheetUrl']) ? trim((string)$data['datasheetUrl']) : null;
    $shortDesc = trim((string)($data['shortDesc'] ?? ''));
    $description = trim((string)($data['description'] ?? ''));
    $features = !empty($data['features']) && is_array($data['features']) ? $data['features'] : ['Equipo certificado para protección contra incendios.'];
    $specs = !empty($data['specifications']) && is_array($data['specifications']) ? $data['specifications'] : [['label' => 'Marca', 'value' => $brand]];
    $apps = !empty($data['applications']) && is_array($data['applications']) ? $data['applications'] : ['Edificaciones comerciales e industriales'];
    $featured = !empty($data['featured']) ? 1 : 0;
    $inStock = $stock > 0 ? 1 : 0;
    $availability = trim((string)($data['availability'] ?? '')) ?: ($stock > 0 ? 'Disponible' : 'Bajo pedido');

    if ($isNew) {
        $stmt = $pdo->prepare(
            'INSERT INTO products (id, slug, sku, name, brand, category, category_name, type, price, stock, thumbnail, gallery_json, datasheet_url, short_desc, description, features_json, specs_json, applications_json, featured, in_stock, availability)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $id, $slug, $sku, $name, $brand, $category, $categoryName, $type, $price, $stock,
            $thumbnail, json_encode($gallery, JSON_UNESCAPED_SLASHES), $datasheetUrl,
            $shortDesc, $description,
            json_encode($features, JSON_UNESCAPED_UNICODE),
            json_encode($specs, JSON_UNESCAPED_UNICODE),
            json_encode($apps, JSON_UNESCAPED_UNICODE),
            $featured, $inStock, $availability
        ]);
        logActivity($pdo, 'Creó nuevo producto: ' . $name, $admin['name']);
    } else {
        $stmt = $pdo->prepare(
            'UPDATE products
             SET sku = ?, name = ?, brand = ?, category = ?, category_name = ?, type = ?, price = ?, stock = ?,
                 thumbnail = ?, gallery_json = ?, datasheet_url = ?, description = ?, featured = ?, in_stock = ?, availability = ?
             WHERE id = ?'
        );
        $stmt->execute([
            $sku, $name, $brand, $category, $categoryName, $type, $price, $stock,
            $thumbnail, json_encode($gallery, JSON_UNESCAPED_SLASHES), $datasheetUrl,
            $description, $featured, $inStock, $availability, $id
        ]);
        logActivity($pdo, 'Actualizó producto: ' . $name, $admin['name']);
    }

    $fetch = $pdo->prepare('SELECT * FROM products WHERE id = ? LIMIT 1');
    $fetch->execute([$id]);
    $savedRow = $fetch->fetch();

    jsonResponse([
        'success' => true,
        'product' => $savedRow ? formatProductRow($savedRow) : null
    ]);
}

if ($method === 'DELETE') {
    $admin = requireAdmin();
    $id = trim((string)($_GET['id'] ?? ''));
    if ($id === '') {
        jsonResponse(['success' => false, 'error' => 'ID de producto requerido.'], 400);
    }

    $sel = $pdo->prepare('SELECT name FROM products WHERE id = ? LIMIT 1');
    $sel->execute([$id]);
    $row = $sel->fetch();

    $del = $pdo->prepare('DELETE FROM products WHERE id = ?');
    $del->execute([$id]);

    if ($row) {
        logActivity($pdo, 'Eliminó producto: ' . $row['name'], $admin['name']);
    }

    jsonResponse(['success' => true]);
}

jsonResponse(['success' => false, 'error' => 'Método no permitido.'], 405);
