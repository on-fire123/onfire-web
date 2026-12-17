<?php
/**
 * ONFIRE - AUTENTICACIÓN Y SESIONES REALES (HOSTINGER)
 * Login con password_verify(), registro de clientes con password_hash() y cierre de sesión.
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_validators.php';
require_once __DIR__ . '/_mailer.php';
require_once __DIR__ . '/_hubspot.php';
require_once __DIR__ . '/_google.php';

$pdo = getPDO();
$action = $_GET['action'] ?? ($_POST['action'] ?? 'me');
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

function ensurePasswordResetsTable(PDO $pdo): void
{
    $pdo->exec(
        'CREATE TABLE IF NOT EXISTS `password_resets` (
          `id` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
          `email` VARCHAR(190) NOT NULL,
          `token_hash` VARCHAR(64) NOT NULL,
          `expires_at` DATETIME NOT NULL,
          `used_at` DATETIME DEFAULT NULL,
          `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          INDEX `idx_pr_email` (`email`),
          INDEX `idx_pr_token` (`token_hash`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci'
    );
}

function onfireApplyRememberCookie(bool $remember): void
{
    if (!ini_get('session.use_cookies')) {
        return;
    }
    $isHttps = (
        (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ||
        (($_SERVER['SERVER_PORT'] ?? '') === '443') ||
        (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https')
    );
    setcookie(session_name(), session_id(), [
        'expires' => $remember ? (time() + 60 * 60 * 24 * 7) : 0,
        'path' => '/',
        'domain' => '',
        'secure' => $isHttps,
        'httponly' => true,
        'samesite' => 'Lax'
    ]);
}

if ($action === 'me' && $method === 'GET') {
    jsonResponse(['success' => true, 'user' => currentUser(), 'csrfToken' => onfireCsrfToken()]);
}

if ($action === 'logout') {
    $user = currentUser();
    if ($user) {
        logActivity($pdo, 'Cierre de sesión de ' . $user['name'], $user['name']);
    }
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(
            session_name(),
            '',
            time() - 42000,
            $params['path'],
            $params['domain'],
            $params['secure'],
            $params['httponly']
        );
    }
    session_destroy();
    jsonResponse(['success' => true]);
}

if ($method !== 'POST') {
    jsonResponse(['success' => false, 'error' => 'Método no permitido.'], 405);
}

$body = getJsonBody();

if ($action === 'login') {
    $rawEmail = (string)($body['email'] ?? '');
    $password = (string)($body['password'] ?? '');
    $remember = !isset($body['remember']) || (bool)$body['remember'];

    [$emailOk, $email, $emailMsg] = onfireValidEmail($rawEmail, true);
    if (!$emailOk) {
        jsonResponse(['success' => false, 'field' => 'email', 'message' => $emailMsg], 400);
    }
    if ($password === '') {
        jsonResponse(['success' => false, 'field' => 'password', 'message' => 'Ingresa tu contraseña.'], 400);
    }
    if (strlen($password) > 128) {
        jsonResponse(['success' => false, 'field' => 'password', 'message' => 'La contraseña excede la longitud máxima permitida.'], 400);
    }

    $ip = onfireClientIp();
    $pairBucket = 'login_pair:' . $ip . ':' . $email;
    $ipBucket = 'login_ip:' . $ip;
    $retrySec = max(
        onfireCheckRateLimit($pairBucket, 5, 900),
        onfireCheckRateLimit($ipBucket, 15, 900)
    );
    if ($retrySec > 0) {
        $mins = (int)ceil($retrySec / 60);
        jsonResponse([
            'success' => false,
            'retryAfterSeconds' => $retrySec,
            'message' => "Demasiados intentos fallidos. Espera {$mins} min antes de volver a intentar."
        ], 429);
    }

    $stmt = $pdo->prepare('SELECT * FROM users WHERE LOWER(email) = ? LIMIT 1');
    $stmt->execute([$email]);
    $userRow = $stmt->fetch();

    if (!$userRow || !password_verify($password, $userRow['password_hash'])) {
        onfireRecordRateLimitHit($pairBucket, 900);
        onfireRecordRateLimitHit($ipBucket, 900);
        jsonResponse(['success' => false, 'message' => 'Correo electrónico o contraseña incorrectos.'], 401);
    }

    if (($userRow['status'] ?? 'Activo') !== 'Activo') {
        jsonResponse(['success' => false, 'message' => 'Tu cuenta se encuentra inactiva. Contacta soporte.'], 403);
    }

    onfireClearRateLimit($pairBucket);

    $nowLabel = date('d/m/Y H:i');
    $upd = $pdo->prepare('UPDATE users SET last_login = ? WHERE id = ?');
    $upd->execute([$nowLabel, $userRow['id']]);
    $userRow['last_login'] = $nowLabel;

    session_regenerate_id(true);
    onfireApplyRememberCookie($remember);
    $sessionUser = formatUserRow($userRow);
    $sessionUser['loggedInAt'] = gmdate('c');
    $_SESSION['onfire_user'] = $sessionUser;

    logActivity($pdo, 'Inicio de sesión de ' . $sessionUser['name'] . ' (' . $sessionUser['role'] . ')', $sessionUser['name']);

    jsonResponse(['success' => true, 'user' => $sessionUser, 'csrfToken' => onfireCsrfToken()]);
}

if ($action === 'google_login') {
    $expectedClientId = getGooglePublicClientId();
    if ($expectedClientId === '') {
        jsonResponse([
            'success' => false,
            'code' => 'GOOGLE_NOT_CONFIGURED',
            'message' => 'Google Sign-In aún no está configurado. Pega tu Google Client ID en Admin → Integraciones.'
        ], 400);
    }

    $verified = googleVerifyCredential($body, $expectedClientId);
    if (empty($verified['ok'])) {
        jsonResponse([
            'success' => false,
            'message' => $verified['error'] ?? 'No se pudo verificar tu cuenta de Google.'
        ], 401);
    }

    $email = $verified['email'];
    $stmt = $pdo->prepare('SELECT * FROM users WHERE LOWER(email) = ? LIMIT 1');
    $stmt->execute([$email]);
    $userRow = $stmt->fetch();
    $nowLabel = date('d/m/Y H:i');
    $isNew = false;

    if ($userRow) {
        if (($userRow['status'] ?? 'Activo') !== 'Activo') {
            jsonResponse(['success' => false, 'message' => 'Tu cuenta se encuentra inactiva. Contacta soporte.'], 403);
        }
        $upd = $pdo->prepare('UPDATE users SET last_login = ? WHERE id = ?');
        $upd->execute([$nowLabel, $userRow['id']]);
        $userRow['last_login'] = $nowLabel;
        $sessionUser = formatUserRow($userRow);
    } else {
        $isNew = true;
        $userId = 'usr-' . bin2hex(random_bytes(5));
        $fullName = $verified['name'];
        $firstName = $verified['firstName'];
        $lastName = $verified['lastName'];
        $avatar = strtoupper(mb_substr($firstName, 0, 1) . mb_substr($lastName !== '' ? $lastName : $firstName, 0, 1));
        $hash = password_hash(bin2hex(random_bytes(24)), PASSWORD_DEFAULT);

        $ins = $pdo->prepare(
            'INSERT INTO users (id, name, email, password_hash, role, role_title, company, phone, avatar, status, last_login)
             VALUES (?, ?, ?, ?, "CLIENTE", "Cliente Google", "Particular", "", ?, "Activo", ?)'
        );
        $ins->execute([$userId, $fullName, $email, $hash, $avatar, $nowLabel]);

        $custCheck = $pdo->prepare('SELECT id FROM customers WHERE LOWER(email) = ? LIMIT 1');
        $custCheck->execute([$email]);
        if (!$custCheck->fetch()) {
            $custId = 'CLI-' . random_int(100, 999) . '-' . bin2hex(random_bytes(2));
            $custIns = $pdo->prepare(
                'INSERT INTO customers (id, name, company, email, phone, city, address, status, customer_type, notes)
                 VALUES (?, ?, "Particular", ?, "", "Guayaquil", "", "Activo", "Cliente Online", "Registrado mediante Google Sign-In.")'
            );
            $custIns->execute([$custId, $fullName, $email]);
        }

        hubspotSafeRun(static function () use ($firstName, $lastName, $email): void {
            hubspotUpsertContact([
                'firstName' => $firstName,
                'lastName' => $lastName,
                'email' => $email,
                'company' => 'Particular',
                'lifecycle' => 'lead'
            ]);
        });

        $sessionUser = [
            'id' => $userId,
            'name' => $fullName,
            'email' => $email,
            'role' => 'CLIENTE',
            'roleTitle' => 'Cliente Google',
            'company' => 'Particular',
            'phone' => '',
            'avatar' => $avatar,
            'status' => 'Activo',
            'lastLogin' => $nowLabel
        ];
    }

    session_regenerate_id(true);
    $sessionUser['loggedInAt'] = gmdate('c');
    $_SESSION['onfire_user'] = $sessionUser;

    logActivity(
        $pdo,
        ($isNew ? 'Nuevo cliente registrado con Google: ' : 'Inicio de sesión con Google de ') . $sessionUser['name'],
        $sessionUser['name']
    );

    jsonResponse(['success' => true, 'user' => $sessionUser, 'isNew' => $isNew, 'csrfToken' => onfireCsrfToken()]);
}

if ($action === 'register') {
    $ip = onfireClientIp();
    $regBucket = 'register_ip:' . $ip;
    $retrySec = onfireCheckRateLimit($regBucket, 5, 900);
    if ($retrySec > 0) {
        $mins = (int)ceil($retrySec / 60);
        jsonResponse([
            'success' => false,
            'retryAfterSeconds' => $retrySec,
            'message' => "Límite temporal de registros alcanzado. Intenta en {$mins} min."
        ], 429);
    }

    [$firstOk, $firstName, $firstMsg] = onfireValidPersonName((string)($body['firstName'] ?? ''), 'Nombre');
    if (!$firstOk) {
        jsonResponse(['success' => false, 'field' => 'firstName', 'message' => $firstMsg], 400);
    }

    [$lastOk, $lastName, $lastMsg] = onfireValidPersonName((string)($body['lastName'] ?? ''), 'Apellido');
    if (!$lastOk) {
        jsonResponse(['success' => false, 'field' => 'lastName', 'message' => $lastMsg], 400);
    }

    $rawCompany = trim((string)preg_replace('/\s+/', ' ', strip_tags((string)($body['company'] ?? ''))));
    if ($rawCompany !== '') {
        $compLen = mb_strlen($rawCompany, 'UTF-8');
        if ($compLen < 2 || $compLen > 120) {
            jsonResponse(['success' => false, 'field' => 'company', 'message' => 'Si ingresas empresa, debe tener entre 2 y 120 caracteres.'], 400);
        }
        $company = $rawCompany;
    } else {
        $company = 'Particular';
    }

    [$phoneOk, $phone, $phoneMsg] = onfireValidPhone((string)($body['phone'] ?? ''));
    if (!$phoneOk) {
        jsonResponse(['success' => false, 'field' => 'phone', 'message' => $phoneMsg], 400);
    }

    [$emailOk, $email, $emailMsg] = onfireValidEmail((string)($body['email'] ?? ''), false);
    if (!$emailOk) {
        jsonResponse(['success' => false, 'field' => 'email', 'message' => $emailMsg], 400);
    }

    $password = (string)($body['password'] ?? '');
    [$pwdOk, $pwdMsg] = onfireValidStrongPassword($password, $firstName, $lastName, $email);
    if (!$pwdOk) {
        jsonResponse(['success' => false, 'field' => 'password', 'message' => $pwdMsg], 400);
    }

    if (array_key_exists('confirmPassword', $body) && $password !== (string)$body['confirmPassword']) {
        jsonResponse(['success' => false, 'field' => 'confirmPassword', 'message' => 'Las contraseñas no coinciden.'], 400);
    }

    if (array_key_exists('acceptTerms', $body) && !$body['acceptTerms']) {
        jsonResponse(['success' => false, 'field' => 'acceptTerms', 'message' => 'Debes aceptar las políticas comerciales y términos de uso.'], 400);
    }

    $check = $pdo->prepare('SELECT id FROM users WHERE LOWER(email) = ? LIMIT 1');
    $check->execute([$email]);
    if ($check->fetch()) {
        onfireRecordRateLimitHit($regBucket, 900);
        jsonResponse(['success' => false, 'field' => 'email', 'message' => 'Este correo ya cuenta con una cuenta registrada.'], 409);
    }

    onfireRecordRateLimitHit($regBucket, 900);

    $userId = 'usr-' . bin2hex(random_bytes(5));
    $fullName = trim($firstName . ' ' . $lastName);
    $avatar = strtoupper(mb_substr($firstName, 0, 1) . mb_substr($lastName, 0, 1));
    $hash = password_hash($password, PASSWORD_DEFAULT);
    $nowLabel = date('d/m/Y H:i');

    $ins = $pdo->prepare(
        'INSERT INTO users (id, name, email, password_hash, role, role_title, company, phone, avatar, status, last_login)
         VALUES (?, ?, ?, ?, "CLIENTE", "Cliente Registrado", ?, ?, ?, "Activo", ?)'
    );
    $ins->execute([$userId, $fullName, $email, $hash, $company, $phone, $avatar, $nowLabel]);

    // Registrar también en directorio CRM de clientes si no existe
    $custCheck = $pdo->prepare('SELECT id FROM customers WHERE LOWER(email) = ? LIMIT 1');
    $custCheck->execute([$email]);
    if (!$custCheck->fetch()) {
        $custId = 'CLI-' . random_int(100, 999) . '-' . bin2hex(random_bytes(2));
        $custIns = $pdo->prepare(
            'INSERT INTO customers (id, name, company, email, phone, city, address, status, customer_type, notes)
             VALUES (?, ?, ?, ?, ?, "Guayaquil", "", "Activo", "Cliente Online", "Registrado desde portal web.")'
        );
        $custIns->execute([$custId, $fullName, $company, $email, $phone]);
    }

    session_regenerate_id(true);
    $sessionUser = [
        'id' => $userId,
        'name' => $fullName,
        'email' => $email,
        'role' => 'CLIENTE',
        'roleTitle' => 'Cliente Registrado',
        'company' => $company,
        'phone' => $phone,
        'avatar' => $avatar,
        'status' => 'Activo',
        'lastLogin' => $nowLabel,
        'loggedInAt' => gmdate('c')
    ];
    $_SESSION['onfire_user'] = $sessionUser;

    logActivity($pdo, 'Nuevo cliente registrado: ' . $fullName, $fullName);
    hubspotSafeRun(static function () use ($firstName, $lastName, $email, $phone, $company): void {
        hubspotUpsertContact([
            'firstName' => $firstName,
            'lastName' => $lastName,
            'email' => $email,
            'phone' => $phone,
            'company' => $company,
            'lifecycle' => 'lead'
        ]);
    });

    jsonResponse(['success' => true, 'user' => $sessionUser, 'csrfToken' => onfireCsrfToken()], 201);
}

if ($action === 'forgot_password') {
    [$emailOk, $email, $emailMsg] = onfireValidEmail((string)($body['email'] ?? ''), true);
    if (!$emailOk) {
        jsonResponse(['success' => false, 'field' => 'email', 'message' => $emailMsg], 400);
    }

    $ip = onfireClientIp();
    $fpBucket = 'forgot:' . $ip . ':' . $email;
    $retrySec = onfireCheckRateLimit($fpBucket, 3, 900);
    if ($retrySec > 0) {
        $mins = (int)ceil($retrySec / 60);
        jsonResponse([
            'success' => false,
            'retryAfterSeconds' => $retrySec,
            'message' => "Ya recibimos solicitudes recientes para este correo. Espera {$mins} min."
        ], 429);
    }
    onfireRecordRateLimitHit($fpBucket, 900);

    $stmt = $pdo->prepare('SELECT id, name, status FROM users WHERE LOWER(email) = ? LIMIT 1');
    $stmt->execute([$email]);
    $found = $stmt->fetch();
    if ($found && ($found['status'] ?? 'Activo') === 'Activo') {
        ensurePasswordResetsTable($pdo);
        $rawToken = bin2hex(random_bytes(32));
        $tokenHash = hash('sha256', $rawToken);
        $expiresAt = gmdate('Y-m-d H:i:s', time() + 1800);

        $pdo->prepare('UPDATE password_resets SET used_at = UTC_TIMESTAMP() WHERE LOWER(email) = ? AND used_at IS NULL')->execute([$email]);
        $pdo->prepare('INSERT INTO password_resets (email, token_hash, expires_at) VALUES (?, ?, ?)')->execute([$email, $tokenHash, $expiresAt]);

        $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'https';
        $host = (string)($_SERVER['HTTP_HOST'] ?? 'onfireprotect.com');
        $resetUrl = "{$scheme}://{$host}/#/login?reset_token={$rawToken}&email=" . urlencode($email);
        $mailRes = onfireSendResetEmailWithResult($email, (string)$found['name'], $resetUrl);
        if (!empty($mailRes['ok'])) {
            logActivity($pdo, "Envió enlace de restablecimiento a {$email} vía {$mailRes['via']}", (string)$found['name']);
        } else {
            logActivity($pdo, "Error enviando recuperación a {$email}: " . ($mailRes['error'] ?? 'fallo de envío'), (string)$found['name']);
        }
    }

    jsonResponse([
        'success' => true,
        'message' => "Si {$email} está registrado, enviaremos instrucciones de recuperación a tu correo."
    ]);
}

if ($action === 'reset_password') {
    ensurePasswordResetsTable($pdo);
    [$emailOk, $email, $emailMsg] = onfireValidEmail((string)($body['email'] ?? ''), true);
    if (!$emailOk) {
        jsonResponse(['success' => false, 'field' => 'email', 'message' => $emailMsg], 400);
    }
    $token = trim((string)($body['token'] ?? ''));
    $password = (string)($body['password'] ?? '');
    $confirm = (string)($body['confirmPassword'] ?? '');

    if ($token === '' || !preg_match('/^[a-f0-9]{32,128}$/i', $token)) {
        jsonResponse(['success' => false, 'message' => 'El enlace de restablecimiento es inválido o está incompleto.'], 400);
    }
    if ($password !== $confirm) {
        jsonResponse(['success' => false, 'field' => 'confirmPassword', 'message' => 'Las contraseñas no coinciden.'], 400);
    }

    $tokenHash = hash('sha256', $token);
    $stmt = $pdo->prepare(
        'SELECT id, expires_at, used_at FROM password_resets WHERE LOWER(email) = ? AND token_hash = ? ORDER BY id DESC LIMIT 1'
    );
    $stmt->execute([$email, $tokenHash]);
    $prRow = $stmt->fetch();

    if (!$prRow || !empty($prRow['used_at']) || strtotime((string)$prRow['expires_at'] . ' UTC') < time()) {
        jsonResponse(['success' => false, 'message' => 'El enlace ya expiró o fue utilizado. Solicita uno nuevo desde "¿Olvidaste tu contraseña?".'], 400);
    }

    $uStmt = $pdo->prepare('SELECT id, name FROM users WHERE LOWER(email) = ? LIMIT 1');
    $uStmt->execute([$email]);
    $userRow = $uStmt->fetch();
    if (!$userRow) {
        jsonResponse(['success' => false, 'message' => 'Cuenta no encontrada.'], 404);
    }

    $parts = preg_split('/\s+/', (string)$userRow['name']);
    [$pwdOk, $pwdMsg] = onfireValidStrongPassword($password, $parts[0] ?? '', $parts[1] ?? '', $email);
    if (!$pwdOk) {
        jsonResponse(['success' => false, 'field' => 'password', 'message' => $pwdMsg], 400);
    }

    $pdo->prepare('UPDATE users SET password_hash = ? WHERE id = ?')->execute([password_hash($password, PASSWORD_DEFAULT), $userRow['id']]);
    $pdo->prepare('UPDATE password_resets SET used_at = UTC_TIMESTAMP() WHERE id = ?')->execute([$prRow['id']]);
    onfireClearRateLimit('login_pair:' . onfireClientIp() . ':' . $email);

    logActivity($pdo, 'Restableció su contraseña mediante enlace seguro', (string)$userRow['name']);
    jsonResponse(['success' => true, 'message' => '¡Tu contraseña ha sido actualizada! Ya puedes iniciar sesión.']);
}

if ($action === 'update_profile') {
    $user = requireAuth();
    $name = trim((string)preg_replace('/\s+/', ' ', (string)($body['name'] ?? '')));
    $company = trim((string)preg_replace('/\s+/', ' ', strip_tags((string)($body['company'] ?? '')))) ?: 'Particular';
    $rawPhone = trim((string)($body['phone'] ?? ''));

    if (mb_strlen($name, 'UTF-8') < 2 || mb_strlen($name, 'UTF-8') > 100 || preg_match('/[<>0-9]/', $name)) {
        jsonResponse(['success' => false, 'message' => 'Ingresa un nombre válido (2 a 100 caracteres, sin números).'], 400);
    }

    $phone = '';
    if ($rawPhone !== '') {
        [$phoneOk, $normPhone, $phoneMsg] = onfireValidPhone($rawPhone);
        if (!$phoneOk) {
            jsonResponse(['success' => false, 'message' => $phoneMsg], 400);
        }
        $phone = $normPhone;
    }

    $parts = preg_split('/\s+/', $name);
    $avatar = strtoupper(mb_substr($parts[0] ?? 'O', 0, 1) . mb_substr($parts[1] ?? ($parts[0] ?? 'F'), 0, 1));

    $upd = $pdo->prepare('UPDATE users SET name = ?, company = ?, phone = ?, avatar = ? WHERE id = ?');
    $upd->execute([$name, $company, $phone, $avatar, $user['id']]);

    $_SESSION['onfire_user']['name'] = $name;
    $_SESSION['onfire_user']['company'] = $company;
    $_SESSION['onfire_user']['phone'] = $phone;
    $_SESSION['onfire_user']['avatar'] = $avatar;

    logActivity($pdo, 'Actualizó su perfil personal', $name);
    jsonResponse(['success' => true, 'user' => $_SESSION['onfire_user']]);
}

if ($action === 'change_password') {
    $user = requireAuth();
    $currentPassword = (string)($body['currentPassword'] ?? '');
    $newPassword = (string)($body['newPassword'] ?? '');
    $confirmPassword = (string)($body['confirmPassword'] ?? '');

    if ($currentPassword === '' || $newPassword === '') {
        jsonResponse(['success' => false, 'message' => 'Ingresa tu contraseña actual y la nueva contraseña.'], 400);
    }
    if ($newPassword !== $confirmPassword) {
        jsonResponse(['success' => false, 'field' => 'confirmPassword', 'message' => 'Las nuevas contraseñas no coinciden.'], 400);
    }

    $stmt = $pdo->prepare('SELECT id, name, email, password_hash FROM users WHERE id = ? LIMIT 1');
    $stmt->execute([$user['id']]);
    $row = $stmt->fetch();
    if (!$row || !password_verify($currentPassword, $row['password_hash'])) {
        jsonResponse(['success' => false, 'field' => 'currentPassword', 'message' => 'La contraseña actual no es correcta.'], 401);
    }

    $parts = preg_split('/\s+/', (string)$row['name']);
    [$pwdOk, $pwdMsg] = onfireValidStrongPassword(
        $newPassword,
        $parts[0] ?? '',
        $parts[1] ?? '',
        (string)$row['email']
    );
    if (!$pwdOk) {
        jsonResponse(['success' => false, 'field' => 'newPassword', 'message' => $pwdMsg], 400);
    }
    if ($currentPassword === $newPassword) {
        jsonResponse(['success' => false, 'field' => 'newPassword', 'message' => 'La nueva contraseña debe ser diferente a la actual.'], 400);
    }

    $upd = $pdo->prepare('UPDATE users SET password_hash = ? WHERE id = ?');
    $upd->execute([password_hash($newPassword, PASSWORD_DEFAULT), $user['id']]);
    logActivity($pdo, 'Cambió su contraseña personal', (string)$row['name']);
    jsonResponse(['success' => true, 'message' => 'Tu contraseña se actualizó correctamente.']);
}

jsonResponse(['success' => false, 'error' => 'Acción de autenticación no válida.'], 400);
