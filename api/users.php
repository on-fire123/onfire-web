<?php
/**
 * ONFIRE - GESTIÓN DE USUARIOS Y PERMISOS (Solo ADMIN)
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_validators.php';
require_once __DIR__ . '/_mailer.php';

$admin = requireAdmin();
$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $rows = $pdo->query('SELECT id, name, email, role, role_title, company, phone, avatar, status, last_login FROM users ORDER BY created_at DESC')->fetchAll();
    jsonResponse(['success' => true, 'users' => array_map('formatUserRow', $rows)]);
}

if ($method === 'POST') {
    $data = getJsonBody();
    $name = trim((string)preg_replace('/\s+/', ' ', strip_tags((string)($data['name'] ?? ''))));
    $rawEmail = (string)($data['email'] ?? '');
    $role = in_array($data['role'] ?? 'CLIENTE', ['ADMIN', 'CLIENTE'], true) ? $data['role'] : 'CLIENTE';
    $company = trim((string)preg_replace('/\s+/', ' ', strip_tags((string)($data['company'] ?? 'OnFire')))) ?: 'OnFire';
    $rawPhone = trim((string)($data['phone'] ?? ''));
    $password = (string)($data['password'] ?? '');

    if (mb_strlen($name, 'UTF-8') < 2 || mb_strlen($name, 'UTF-8') > 100 || preg_match('/\d/', $name)) {
        jsonResponse(['success' => false, 'error' => 'Ingresa un nombre válido (2 a 100 caracteres, sin números).'], 400);
    }
    [$emailOk, $email, $emailMsg] = onfireValidEmail($rawEmail, true);
    if (!$emailOk) {
        jsonResponse(['success' => false, 'error' => $emailMsg], 400);
    }
    $phone = '';
    if ($rawPhone !== '') {
        [$phoneOk, $normPhone, $phoneMsg] = onfireValidPhone($rawPhone);
        if (!$phoneOk) {
            jsonResponse(['success' => false, 'error' => $phoneMsg], 400);
        }
        $phone = $normPhone;
    }

    $nameParts = preg_split('/\s+/', $name);
    [$pwdOk, $pwdMsg] = onfireValidStrongPassword($password, $nameParts[0] ?? '', $nameParts[1] ?? '', $email);
    if (!$pwdOk) {
        jsonResponse(['success' => false, 'error' => $pwdMsg], 400);
    }

    $check = $pdo->prepare('SELECT id FROM users WHERE LOWER(email) = ? LIMIT 1');
    $check->execute([$email]);
    if ($check->fetch()) {
        jsonResponse(['success' => false, 'error' => 'Ya existe un usuario con ese correo.'], 409);
    }

    $userId = 'usr-' . bin2hex(random_bytes(5));
    $parts = preg_split('/\s+/', $name);
    $avatar = strtoupper(mb_substr($parts[0] ?? 'O', 0, 1) . mb_substr($parts[1] ?? ($parts[0] ?? 'F'), 0, 1));
    $roleTitle = $role === 'ADMIN' ? 'Administrador' : 'Cliente Registrado';

    $ins = $pdo->prepare(
        'INSERT INTO users (id, name, email, password_hash, role, role_title, company, phone, avatar, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, "Activo")'
    );
    $ins->execute([$userId, $name, $email, password_hash($password, PASSWORD_DEFAULT), $role, $roleTitle, $company, $phone, $avatar]);

    $setupUrl = '';
    try {
        $pdo->exec(
            'CREATE TABLE IF NOT EXISTS `password_resets` (
                `id` INT AUTO_INCREMENT PRIMARY KEY,
                `email` VARCHAR(160) NOT NULL,
                `token_hash` CHAR(64) NOT NULL,
                `expires_at` DATETIME NOT NULL,
                `used_at` DATETIME NULL DEFAULT NULL,
                `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                INDEX `idx_token_hash` (`token_hash`),
                INDEX `idx_email` (`email`)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci'
        );
        $rawToken = bin2hex(random_bytes(32));
        $tokenHash = hash('sha256', $rawToken);
        $expiresAt = gmdate('Y-m-d H:i:s', time() + 86400);
        $pdo->prepare('INSERT INTO password_resets (email, token_hash, expires_at) VALUES (?, ?, ?)')->execute([$email, $tokenHash, $expiresAt]);
        $setupUrl = 'https://onfireprotect.com/#/login?reset=' . urlencode($rawToken);
    } catch (Throwable $e) {
        $setupUrl = 'https://onfireprotect.com/#/login';
    }
    $welcomeMail = onfireSendUserWelcomeEmail($name, $email, $role, $setupUrl);

    logActivity($pdo, "Creó usuario $email ($role)", $admin['name']);

    jsonResponse([
        'success' => true,
        'welcomeMail' => $welcomeMail,
        'user' => [
            'id' => $userId,
            'name' => $name,
            'email' => $email,
            'role' => $role,
            'roleTitle' => $roleTitle,
            'company' => $company,
            'phone' => $phone,
            'avatar' => $avatar,
            'status' => 'Activo',
            'lastLogin' => ''
        ]
    ], 201);
}

if ($method === 'PATCH') {
    $data = getJsonBody();
    $id = trim((string)($data['id'] ?? ''));
    $status = in_array($data['status'] ?? '', ['Activo', 'Inactivo'], true) ? $data['status'] : '';

    if ($id === '' || $status === '') {
        jsonResponse(['success' => false, 'error' => 'ID y estado válido requeridos.'], 400);
    }
    if ($id === ($admin['id'] ?? '') && $status === 'Inactivo') {
        jsonResponse(['success' => false, 'error' => 'No puedes desactivar tu propia cuenta en sesión.'], 400);
    }

    $upd = $pdo->prepare('UPDATE users SET status = ? WHERE id = ?');
    $upd->execute([$status, $id]);

    logActivity($pdo, "Cambió estado de usuario ($id) a $status", $admin['name']);
    jsonResponse(['success' => true]);
}

jsonResponse(['success' => false, 'error' => 'Método no permitido.'], 405);
