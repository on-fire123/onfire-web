<?php
/**
 * ONFIRE - BIBLIOTECA DE MEDIOS EN SERVIDOR (Solo ADMIN)
 */

require_once __DIR__ . '/_bootstrap.php';

$admin = requireAdmin();
$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $rows = $pdo->query('SELECT * FROM media_files ORDER BY created_at DESC')->fetchAll();
    $media = array_map(static function ($m) {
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
    }, $rows);

    jsonResponse(['success' => true, 'media' => $media]);
}

if ($method === 'DELETE') {
    $id = trim((string)($_GET['id'] ?? ''));
    if ($id === '') {
        jsonResponse(['success' => false, 'error' => 'ID de archivo requerido.'], 400);
    }

    $sel = $pdo->prepare('SELECT * FROM media_files WHERE id = ? LIMIT 1');
    $sel->execute([$id]);
    $row = $sel->fetch();
    if (!$row) {
        jsonResponse(['success' => false, 'error' => 'Archivo no encontrado.'], 404);
    }

    $diskPath = realpath(__DIR__ . '/../' . $row['file_url']);
    $uploadsRoot = realpath(__DIR__ . '/../uploads');
    if ($diskPath && $uploadsRoot && str_starts_with($diskPath, $uploadsRoot) && is_file($diskPath)) {
        @unlink($diskPath);
    }

    $del = $pdo->prepare('DELETE FROM media_files WHERE id = ?');
    $del->execute([$id]);

    logActivity($pdo, 'Eliminó archivo multimedia: ' . $row['original_name'], $admin['name']);
    jsonResponse(['success' => true]);
}

jsonResponse(['success' => false, 'error' => 'Método no permitido.'], 405);
