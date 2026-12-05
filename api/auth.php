<?php
/**
 * ONFIRE - AUTENTICACIÓN Y SESIONES REALES (HOSTINGER)
 * Login con password_verify(), registro de clientes con password_hash() y cierre de sesión.
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_hubspot.php';
require_once __DIR__ . '/_google.php';

$pdo = getPDO();
$action = $_GET['action'] ?? ($_POST['action'] ?? 'me');
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($action === 'me' && $method === 'GET') {
    jsonResponse(['success' => true, 'user' => currentUser()]);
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
    $email = strtolower(trim((string)($body['email'] ?? '')));
    $password = (string)($body['password'] ?? '');

    if ($email === '' || $password === '') {
        jsonResponse(['success' => false, 'message' => 'Ingresa tu correo electrónico y contraseña.'], 400);
    }

    $stmt = $pdo->prepare('SELECT * FROM users WHERE LOWER(email) = ? LIMIT 1');
    $stmt->execute([$email]);
    $userRow = $stmt->fetch();

    if (!$userRow || !password_verify($password, $userRow['password_hash'])) {
        jsonResponse(['success' => false, 'message' => 'Correo electrónico o contraseña incorrectos.'], 401);
    }

    if (($userRow['status'] ?? 'Activo') !== 'Activo') {
        jsonResponse(['success' => false, 'message' => 'Tu cuenta se encuentra inactiva. Contacta soporte.'], 403);
    }

    $nowLabel = date('d/m/Y H:i');
    $upd = $pdo->prepare('UPDATE users SET last_login = ? WHERE id = ?');
    $upd->execute([$nowLabel, $userRow['id']]);
    $userRow['last_login'] = $nowLabel;

    session_regenerate_id(true);
    $sessionUser = formatUserRow($userRow);
    $sessionUser['loggedInAt'] = gmdate('c');
    $_SESSION['onfire_user'] = $sessionUser;

    logActivity($pdo, 'Inicio de sesión de ' . $sessionUser['name'] . ' (' . $sessionUser['role'] . ')', $sessionUser['name']);

    jsonResponse(['success' => true, 'user' => $sessionUser]);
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

    jsonResponse(['success' => true, 'user' => $sessionUser, 'isNew' => $isNew]);
}

if ($action === 'register') {
    $firstName = trim((string)($body['firstName'] ?? ''));
    $lastName = trim((string)($body['lastName'] ?? ''));
    $company = trim((string)($body['company'] ?? '')) ?: 'Particular';
    $phone = trim((string)($body['phone'] ?? ''));
    $email = strtolower(trim((string)($body['email'] ?? '')));
    $password = (string)($body['password'] ?? '');

    if ($firstName === '' || $lastName === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        jsonResponse(['success' => false, 'message' => 'Completa correctamente tu nombre y correo electrónico.'], 400);
    }
    if (strlen($password) < 6) {
        jsonResponse(['success' => false, 'message' => 'La contraseña debe tener al menos 6 caracteres.'], 400);
    }

    $check = $pdo->prepare('SELECT id FROM users WHERE LOWER(email) = ? LIMIT 1');
    $check->execute([$email]);
    if ($check->fetch()) {
        jsonResponse(['success' => false, 'message' => 'Este correo ya cuenta con una cuenta registrada.'], 409);
    }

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

    jsonResponse(['success' => true, 'user' => $sessionUser], 201);
}

if ($action === 'update_profile') {
    $user = requireAuth();
    $name = trim((string)($body['name'] ?? ''));
    $company = trim((string)($body['company'] ?? '')) ?: 'Particular';
    $phone = trim((string)($body['phone'] ?? ''));

    if ($name === '') {
        jsonResponse(['success' => false, 'message' => 'El nombre no puede estar vacío.'], 400);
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

jsonResponse(['success' => false, 'error' => 'Acción de autenticación no válida.'], 400);
