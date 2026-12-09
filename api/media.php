<?php
/**
 * ONFIRE - BIBLIOTECA DE MEDIOS EN SERVIDOR (Solo ADMIN)
 */

require_once __DIR__ . '/_bootstrap.php';

$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? '';

if ($method === 'GET' && $action === 'download') {
    $user = requireAuth();
    $relPath = ltrim(trim((string)($_GET['path'] ?? '')), '/');
    if (!preg_match('#^uploads/(receipts|quotes)/[a-zA-Z0-9_.-]+$#', $relPath)) {
        jsonResponse(['success' => false, 'error' => 'Ruta de archivo inválida.'], 400);
    }

    $isAdmin = ($user['role'] ?? '') === 'ADMIN';
    if (!$isAdmin) {
        $email = strtolower(trim((string)($user['email'] ?? '')));
        $folder = explode('/', $relPath)[1] ?? '';
        if ($folder === 'receipts') {
            $chk = $pdo->prepare('SELECT id FROM orders WHERE receipt_url = ? AND LOWER(customer_email) = ? LIMIT 1');
            $chk->execute([$relPath, $email]);
        } else {
            $chk = $pdo->prepare('SELECT id FROM quotes WHERE attachment_url = ? AND LOWER(email) = ? LIMIT 1');
            $chk->execute([$relPath, $email]);
        }
        if (!$chk->fetch()) {
            jsonResponse(['success' => false, 'error' => 'No tienes permiso para ver este archivo.'], 403);
        }
    }

    $diskPath = realpath(__DIR__ . '/../' . $relPath);
    $protectedRoot = realpath(__DIR__ . '/../uploads/' . (explode('/', $relPath)[1] ?? ''));
    if (!$diskPath || !$protectedRoot || !str_starts_with($diskPath, $protectedRoot) || !is_file($diskPath)) {
        jsonResponse(['success' => false, 'error' => 'Archivo no encontrado en servidor.'], 404);
    }

    $finfo = finfo_open(FILEINFO_MIME_TYPE);
    $mime = $finfo ? (string)finfo_file($finfo, $diskPath) : 'application/octet-stream';
    if ($finfo) finfo_close($finfo);

    $safeName = basename($diskPath);
    header('Content-Type: ' . $mime);
    header('Content-Length: ' . (string)filesize($diskPath));
    header('Content-Disposition: inline; filename="' . $safeName . '"');
    header('X-Content-Type-Options: nosniff');
    header('Cache-Control: private, no-store');
    readfile($diskPath);
    exit;
}

$admin = requireAdmin();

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
