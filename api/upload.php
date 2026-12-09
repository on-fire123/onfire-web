<?php
/**
 * ONFIRE - CARGA REAL Y SEGURA DE ARCHIVOS AL SERVIDOR (HOSTINGER)
 * Soporta: imágenes de productos/CMS, fichas técnicas PDF, planos de cotización y comprobantes bancarios.
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_validators.php';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    jsonResponse(['success' => false, 'error' => 'Solo se permite POST multipart/form-data.'], 405);
}

$pdo = getPDO();
$folder = preg_replace('/[^a-z0-9_-]/', '', strtolower((string)($_POST['folder'] ?? 'media')));

$allowedFolders = ['products', 'datasheets', 'quotes', 'receipts', 'media'];
if (!in_array($folder, $allowedFolders, true)) {
    $folder = 'media';
}

// Carpetas administrativas requieren sesión ADMIN; quotes y receipts permiten envíos de formularios públicos con límite de frecuencia
$publicFolders = ['quotes', 'receipts'];
$actorName = 'Visitante Web';
if (!in_array($folder, $publicFolders, true)) {
    $admin = requireAdmin();
    $actorName = $admin['name'];
} else {
    onfireEnforceRateLimit('upload_ip:' . onfireClientIp(), 15, 900);
    onfireRecordRateLimitHit('upload_ip:' . onfireClientIp(), 900);
    $u = currentUser();
    if ($u) {
        $actorName = $u['name'];
    }
}

if (empty($_FILES['file']) || !is_array($_FILES['file'])) {
    jsonResponse(['success' => false, 'error' => 'No se recibió ningún archivo.'], 400);
}

$file = $_FILES['file'];
if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
    jsonResponse(['success' => false, 'error' => 'Error al subir archivo (código ' . (int)$file['error'] . ').'], 400);
}

global $ONFIRE_DB_CFG;
$maxBytes = (int)($ONFIRE_DB_CFG['max_upload_bytes'] ?? (10 * 1024 * 1024));
$fileSize = (int)($file['size'] ?? 0);
if ($fileSize <= 0 || $fileSize > $maxBytes) {
    jsonResponse(['success' => false, 'error' => 'El archivo supera el tamaño máximo permitido (10 MB).'], 400);
}

$originalName = basename((string)($file['name'] ?? 'archivo'));
$ext = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));

$allowedExtsByFolder = [
    'products'   => ['jpg', 'jpeg', 'png', 'webp', 'svg'],
    'media'      => ['jpg', 'jpeg', 'png', 'webp', 'svg', 'pdf'],
    'datasheets' => ['pdf'],
    'quotes'     => ['pdf', 'jpg', 'jpeg', 'png', 'webp'],
    'receipts'   => ['pdf', 'jpg', 'jpeg', 'png', 'webp']
];

if (!in_array($ext, $allowedExtsByFolder[$folder], true)) {
    jsonResponse([
        'success' => false,
        'error' => 'Extensión no permitida para esta sección (' . strtoupper($ext) . ').'
    ], 400);
}

// Validación real de tipo MIME con fileinfo (protege contra scripts PHP renombrados)
$finfo = finfo_open(FILEINFO_MIME_TYPE);
$detectedMime = $finfo ? (string)finfo_file($finfo, $file['tmp_name']) : '';
if ($finfo) {
    finfo_close($finfo);
}

$mimeWhitelist = [
    'jpg'  => ['image/jpeg'],
    'jpeg' => ['image/jpeg'],
    'png'  => ['image/png'],
    'webp' => ['image/webp'],
    'svg'  => ['image/svg+xml', 'text/plain', 'text/xml', 'application/xml'],
    'pdf'  => ['application/pdf']
];

if (!in_array($detectedMime, $mimeWhitelist[$ext], true)) {
    jsonResponse(['success' => false, 'error' => 'El contenido del archivo no coincide con un formato válido.'], 400);
}

// Validación adicional anti-XSS para archivos SVG subidos
if ($ext === 'svg') {
    $svgContent = file_get_contents($file['tmp_name']) ?: '';
    if (preg_match('/<\s*script|\bon\w+\s*=|javascript:/i', $svgContent)) {
        jsonResponse(['success' => false, 'error' => 'El archivo SVG contiene código activo no permitido.'], 400);
    }
}

$uploadsRoot = __DIR__ . '/../uploads';
if (!is_dir($uploadsRoot)) {
    @mkdir($uploadsRoot, 0755, true);
}
$htaccessPath = $uploadsRoot . '/.htaccess';
if (!is_file($htaccessPath)) {
    @file_put_contents($htaccessPath, "Options -Indexes\n<FilesMatch \"\\.(php|phtml|php\\d|pl|py|jsp|asp|sh|cgi)$\">\n  <IfModule mod_authz_core.c>\n    Require all denied\n  </IfModule>\n  <IfModule !mod_authz_core.c>\n    Order allow,deny\n    Deny from all\n  </IfModule>\n</FilesMatch>\n");
}

$targetDir = $uploadsRoot . '/' . $folder;
if (!is_dir($targetDir) && !mkdir($targetDir, 0755, true)) {
    jsonResponse(['success' => false, 'error' => 'No se pudo crear la carpeta de destino en el servidor.'], 500);
}

$safeFileName = date('Ymd_His') . '_' . bin2hex(random_bytes(5)) . '.' . $ext;
$targetPath = $targetDir . '/' . $safeFileName;
$publicRelativeUrl = 'uploads/' . $folder . '/' . $safeFileName;

if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
    jsonResponse(['success' => false, 'error' => 'No se pudo guardar el archivo en uploads/. Verifica permisos (0755).'], 500);
}

$mediaId = 'med-' . bin2hex(random_bytes(5));
$ins = $pdo->prepare(
    'INSERT INTO media_files (id, file_name, original_name, mime_type, file_size, file_url, folder, uploaded_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
);
$ins->execute([
    $mediaId,
    $safeFileName,
    mb_substr($originalName, 0, 255),
    $detectedMime,
    $fileSize,
    $publicRelativeUrl,
    $folder,
    $actorName
]);

logActivity($pdo, "Subió archivo ($folder): $originalName", $actorName);

$kb = max(1, round($fileSize / 1024, 1));
jsonResponse([
    'success' => true,
    'url' => $publicRelativeUrl,
    'file' => [
        'id' => $mediaId,
        'name' => $originalName,
        'fileName' => $safeFileName,
        'type' => strtoupper($ext),
        'mime' => $detectedMime,
        'size' => $kb . ' KB',
        'path' => $publicRelativeUrl,
        'folder' => $folder
    ]
], 201);
