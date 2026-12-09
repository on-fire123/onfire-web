<?php
/**
 * ONFIRE ECUADOR - VALIDADORES Y RATE LIMITING COMPARTIDOS PARA ENDPOINTS PHP
 */

declare(strict_types=1);

function onfireClientIp(): string
{
    $xff = trim((string)($_SERVER['HTTP_X_FORWARDED_FOR'] ?? ''));
    if ($xff !== '') {
        $parts = explode(',', $xff);
        return trim($parts[0]);
    }
    return (string)($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
}

function onfireRateLimitPath(string $bucketKey): string
{
    $dir = rtrim(sys_get_temp_dir(), '/\\') . DIRECTORY_SEPARATOR . 'onfire_auth_rl';
    if (!is_dir($dir)) {
        @mkdir($dir, 0750, true);
    }
    return $dir . DIRECTORY_SEPARATOR . hash('sha256', $bucketKey) . '.json';
}

function onfireCheckRateLimit(string $bucketKey, int $maxAttempts, int $windowSeconds): int
{
    $path = onfireRateLimitPath($bucketKey);
    if (!is_file($path)) {
        return 0;
    }
    $raw = @file_get_contents($path);
    $data = $raw ? json_decode($raw, true) : null;
    if (!is_array($data)) {
        return 0;
    }
    $now = time();
    $attempts = array_values(array_filter(
        $data['attempts'] ?? [],
        static fn ($ts) => is_int($ts) && ($now - $ts) < $windowSeconds
    ));
    if (count($attempts) < $maxAttempts) {
        return 0;
    }
    $oldest = (int)min($attempts);
    return max(1, $windowSeconds - ($now - $oldest));
}

function onfireRecordRateLimitHit(string $bucketKey, int $windowSeconds): void
{
    $path = onfireRateLimitPath($bucketKey);
    $now = time();
    $attempts = [];
    if (is_file($path)) {
        $raw = @file_get_contents($path);
        $data = $raw ? json_decode($raw, true) : null;
        if (is_array($data['attempts'] ?? null)) {
            $attempts = array_values(array_filter(
                $data['attempts'],
                static fn ($ts) => is_int($ts) && ($now - $ts) < $windowSeconds
            ));
        }
    }
    $attempts[] = $now;
    @file_put_contents($path, json_encode(['attempts' => $attempts]), LOCK_EX);
}

function onfireClearRateLimit(string $bucketKey): void
{
    $path = onfireRateLimitPath($bucketKey);
    if (is_file($path)) {
        @unlink($path);
    }
}

function onfireEnforceRateLimit(string $bucketKey, int $maxAttempts, int $windowSeconds, string $customMessage = ''): void
{
    $retrySec = onfireCheckRateLimit($bucketKey, $maxAttempts, $windowSeconds);
    if ($retrySec > 0) {
        $mins = (int)ceil($retrySec / 60);
        $msg = $customMessage !== ''
            ? $customMessage
            : "Demasiadas solicitudes seguidas. Espera {$mins} min antes de volver a intentar.";
        jsonResponse([
            'success' => false,
            'retryAfterSeconds' => $retrySec,
            'error' => $msg,
            'message' => $msg
        ], 429);
    }
}

function onfireValidEmail(string $email, bool $allowDisposable = true): array
{
    $clean = strtolower(trim($email));
    if ($clean === '') {
        return [false, $clean, 'Ingresa tu correo electrónico.'];
    }
    if (preg_match('/\s/', $clean) || strlen($clean) > 190 || !filter_var($clean, FILTER_VALIDATE_EMAIL)) {
        return [false, $clean, 'Ingresa un correo electrónico válido (ej. correo@empresa.ec).'];
    }
    $parts = explode('@', $clean, 2);
    $local = $parts[0] ?? '';
    $domain = $parts[1] ?? '';
    if ($local === '' || strlen($local) > 64 || str_contains($local, '..') || str_starts_with($local, '.') || str_ends_with($local, '.')) {
        return [false, $clean, 'El usuario del correo electrónico no es válido.'];
    }
    if (!str_contains($domain, '.') || str_contains($domain, '..') || !preg_match('/\.[a-z]{2,24}$/i', $domain)) {
        return [false, $clean, 'El dominio del correo debe incluir una extensión válida (ej. .ec, .com).'];
    }
    if (!$allowDisposable) {
        $blocked = [
            'mailinator.com', 'tempmail.com', 'guerrillamail.com', '10minutemail.com',
            'yopmail.com', 'trashmail.com', 'fakeinbox.com', 'sharklasers.com',
            'throwawaymail.com', 'dispostable.com', 'getnada.com', 'example.com', 'test.com'
        ];
        if (in_array($domain, $blocked, true)) {
            return [false, $clean, 'No se permiten correos temporales o de prueba para crear una cuenta.'];
        }
    }
    return [true, $clean, ''];
}

function onfireValidPersonName(string $raw, string $label): array
{
    $clean = trim((string)preg_replace('/\s+/', ' ', $raw));
    if ($clean === '') {
        return [false, $clean, 'Ingresa tu ' . strtolower($label) . '.'];
    }
    $len = mb_strlen($clean, 'UTF-8');
    if ($len < 2 || $len > 60) {
        return [false, $clean, $label . ' debe tener entre 2 y 60 caracteres.'];
    }
    if (preg_match('/\d/', $clean) || !preg_match("/^[\\p{L}' -]+$/u", $clean)) {
        return [false, $clean, $label . ' solo puede contener letras válidas, espacios, apóstrofes o guiones.'];
    }
    $compact = preg_replace('/\s+/', '', $clean);
    if ($compact !== '' && preg_match('/^(.)\1{2,}$/u', $compact)) {
        return [false, $clean, 'Ingresa un ' . strtolower($label) . ' real y válido.'];
    }
    return [true, $clean, ''];
}

function onfireValidPhone(string $raw): array
{
    $trimmed = trim($raw);
    if ($trimmed === '') {
        return [false, '', 'Ingresa un número de teléfono o WhatsApp.'];
    }
    if (!preg_match('/^[+\d\s().-]+$/', $trimmed)) {
        return [false, $trimmed, 'El teléfono solo puede contener números, espacios, paréntesis, guiones o "+".'];
    }
    $hasPlus = str_starts_with($trimmed, '+');
    $digits = preg_replace('/\D/', '', $trimmed);
    $normalized = $hasPlus ? ('+' . $digits) : $digits;

    if (preg_match('/^(\d)\1{6,}$/', $digits) || in_array($digits, ['0999999999', '0900000000', '0912345678', '123456789', '1234567890'], true)) {
        return [false, $normalized, 'Ingresa un número de teléfono real.'];
    }

    $isEcMobile = preg_match('/^09\d{8}$/', $normalized) || preg_match('/^\+5939\d{8}$/', $normalized);
    $isEcLandline = preg_match('/^0[2-7]\d{7}$/', $normalized) || preg_match('/^\+593[2-7]\d{7}$/', $normalized);
    $isIntl = preg_match('/^\+[1-9]\d{7,14}$/', $normalized) && !str_starts_with($normalized, '+5930');

    if (!$isEcMobile && !$isEcLandline && !$isIntl) {
        return [false, $normalized, 'Ingresa un celular de Ecuador válido (10 dígitos iniciando con 09) o número internacional (+código).'];
    }
    return [true, $normalized, ''];
}

function onfireValidEcuadorCedula(string $raw): array
{
    $clean = preg_replace('/[\s-]/', '', trim($raw));
    if (!preg_match('/^\d{10}$/', $clean)) {
        return [false, $clean, 'La cédula ecuatoriana debe tener exactamente 10 dígitos numéricos.'];
    }
    $prov = (int)substr($clean, 0, 2);
    if (($prov < 1 || $prov > 24) && $prov !== 30) {
        return [false, $clean, 'Código de provincia inválido en la cédula.'];
    }
    $third = (int)$clean[2];
    if ($third >= 6) {
        return [false, $clean, 'El tercer dígito de la cédula debe ser menor a 6.'];
    }
    $coef = [2, 1, 2, 1, 2, 1, 2, 1, 2];
    $sum = 0;
    for ($i = 0; $i < 9; $i++) {
        $val = ((int)$clean[$i]) * $coef[$i];
        if ($val >= 10) $val -= 9;
        $sum += $val;
    }
    $expected = (10 - ($sum % 10)) % 10;
    if ($expected !== (int)$clean[9]) {
        return [false, $clean, 'Número de cédula inválido (dígito verificador incorrecto).'];
    }
    return [true, $clean, ''];
}

function onfireValidEcuadorRuc(string $raw): array
{
    $clean = preg_replace('/[\s-]/', '', trim($raw));
    if (!preg_match('/^\d{13}$/', $clean)) {
        return [false, $clean, 'El RUC ecuatoriano debe tener exactamente 13 dígitos.'];
    }
    $prov = (int)substr($clean, 0, 2);
    if (($prov < 1 || $prov > 24) && $prov !== 30) {
        return [false, $clean, 'Código de provincia inválido en el RUC.'];
    }
    $third = (int)$clean[2];
    if ($third < 6) {
        [$cedOk] = onfireValidEcuadorCedula(substr($clean, 0, 10));
        if (!$cedOk || substr($clean, 10) === '000') {
            return [false, $clean, 'RUC de persona natural inválido.'];
        }
        return [true, $clean, ''];
    }
    if ($third === 6) {
        if (substr($clean, 9) === '0000') {
            return [false, $clean, 'Establecimiento de RUC público inválido.'];
        }
        $coef = [3, 2, 7, 6, 5, 4, 3, 2];
        $sum = 0;
        for ($i = 0; $i < 8; $i++) $sum += ((int)$clean[$i]) * $coef[$i];
        $rem = $sum % 11;
        $expected = $rem === 0 ? 0 : 11 - $rem;
        if ($expected !== (int)$clean[8]) {
            return [false, $clean, 'RUC de entidad pública inválido.'];
        }
        return [true, $clean, ''];
    }
    if ($third === 9) {
        if (substr($clean, 10) === '000') {
            return [false, $clean, 'Establecimiento de RUC jurídico inválido.'];
        }
        $coef = [4, 3, 2, 7, 6, 5, 4, 3, 2];
        $sum = 0;
        for ($i = 0; $i < 9; $i++) $sum += ((int)$clean[$i]) * $coef[$i];
        $rem = $sum % 11;
        $expected = $rem === 0 ? 0 : 11 - $rem;
        if ($expected !== (int)$clean[9]) {
            return [false, $clean, 'RUC de sociedad inválido.'];
        }
        return [true, $clean, ''];
    }
    return [false, $clean, 'El tercer dígito del RUC no es válido en Ecuador.'];
}

function onfireValidTaxDocument(string $docType, string $raw): array
{
    $type = trim($docType);
    $clean = trim($raw);
    if ($clean === '') {
        return [false, '', "Ingresa tu número de {$type}."];
    }
    if ($type === 'Cedula' || $type === 'Cédula') {
        return onfireValidEcuadorCedula($clean);
    }
    if ($type === 'RUC') {
        return onfireValidEcuadorRuc($clean);
    }
    $upper = strtoupper($clean);
    if (!preg_match('/^[A-Z0-9-]{5,20}$/', $upper)) {
        return [false, $upper, 'Ingresa un número de pasaporte válido (5 a 20 caracteres alfanuméricos).'];
    }
    return [true, $upper, ''];
}

function onfireValidStrongPassword(string $pwd, string $firstName, string $lastName, string $email): array
{
    if ($pwd === '') {
        return [false, 'Ingresa una contraseña segura.'];
    }
    if (preg_match('/\s/', $pwd)) {
        return [false, 'La contraseña no debe contener espacios en blanco.'];
    }
    $len = strlen($pwd);
    if ($len < 8 || $len > 72) {
        return [false, 'La contraseña debe tener entre 8 y 72 caracteres.'];
    }
    if (!preg_match('/[A-ZÁÉÍÓÚÑ]/u', $pwd) || !preg_match('/[a-záéíóúñ]/u', $pwd)) {
        return [false, 'La contraseña debe incluir al menos una letra mayúscula y una minúscula.'];
    }
    if (!preg_match('/[0-9]/', $pwd)) {
        return [false, 'La contraseña debe incluir al menos un número (0-9).'];
    }
    $lower = mb_strtolower($pwd, 'UTF-8');
    $common = [
        '12345678', '123456789', '1234567890', '00000000', '11111111',
        'password', 'password1', 'password123', 'qwerty12', 'qwerty123',
        'admin123', 'admin1234', 'onfire123', 'onfire2026', 'ecuador123',
        'abcdef12', 'abcd1234', 'pass1234', 'contraseña', 'contrasena'
    ];
    if (in_array($lower, $common, true) || preg_match('/^(.)\1+$/u', $pwd)) {
        return [false, 'Esta contraseña es muy común o predecible. Elige otra combinación.'];
    }
    $fLow = mb_strtolower($firstName, 'UTF-8');
    $lLow = mb_strtolower($lastName, 'UTF-8');
    $eLocal = mb_strtolower(explode('@', $email, 2)[0] ?? '', 'UTF-8');
    if (
        (mb_strlen($fLow, 'UTF-8') >= 3 && str_contains($lower, $fLow)) ||
        (mb_strlen($lLow, 'UTF-8') >= 3 && str_contains($lower, $lLow)) ||
        (mb_strlen($eLocal, 'UTF-8') >= 3 && str_contains($lower, $eLocal))
    ) {
        return [false, 'Por seguridad, la contraseña no debe contener tu nombre, apellido o usuario del correo.'];
    }
    return [true, ''];
}
