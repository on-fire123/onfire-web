<?php
/**
 * ONFIRE ECUADOR - ENVÍO DE CORREOS TRANSACCIONALES Y DE RECUPERACIÓN
 * Lee config/mail.php (editable desde Admin -> Integraciones) o config/database.php / env,
 * soporta SMTP autenticado (SSL:465 / STARTTLS:587) y devuelve diagnóstico detallado.
 */

declare(strict_types=1);

function mailConfigPath(): string
{
    return __DIR__ . '/../config/mail.php';
}

function getMailConfig(): array
{
    global $ONFIRE_DB_CFG;

    $defaults = [
        'enabled' => true,
        'smtpHost' => trim((string)(getenv('ONFIRE_SMTP_HOST') ?: ($ONFIRE_DB_CFG['smtp_host'] ?? ''))),
        'smtpPort' => (int)(getenv('ONFIRE_SMTP_PORT') ?: ($ONFIRE_DB_CFG['smtp_port'] ?? 465)),
        'smtpUser' => trim((string)(getenv('ONFIRE_SMTP_USER') ?: ($ONFIRE_DB_CFG['smtp_user'] ?? ''))),
        'smtpPass' => (string)(getenv('ONFIRE_SMTP_PASS') ?: ($ONFIRE_DB_CFG['smtp_pass'] ?? '')),
        'fromEmail' => trim((string)(getenv('ONFIRE_MAIL_FROM') ?: ($ONFIRE_DB_CFG['mail_from'] ?? 'soporte@onfireprotect.com'))),
        'fromName' => trim((string)($ONFIRE_DB_CFG['mail_from_name'] ?? 'OnFire Protect Ecuador')),
        'updatedAt' => null
    ];

    $path = mailConfigPath();
    if (file_exists($path)) {
        $loaded = require $path;
        if (is_array($loaded)) {
            $merged = array_merge($defaults, $loaded);
            if (empty($merged['fromEmail']) && !empty($merged['smtpUser'])) {
                $merged['fromEmail'] = $merged['smtpUser'];
            }
            return $merged;
        }
    }

    return $defaults;
}

function saveMailConfig(array $cfg): bool
{
    $current = getMailConfig();
    $merged = array_merge($current, $cfg);
    $dir = dirname(mailConfigPath());
    if (!is_dir($dir)) {
        @mkdir($dir, 0755, true);
    }
    $content = "<?php\n/**\n * Configuración privada SMTP OnFire (no subir a Git).\n */\n\nreturn " . var_export($merged, true) . ";\n";
    return file_put_contents(mailConfigPath(), $content, LOCK_EX) !== false;
}

function onfireSendHtmlMailWithResult(string $toEmail, string $toName, string $subject, string $htmlBody): array
{
    $toEmail = trim($toEmail);
    if ($toEmail === '' || !filter_var($toEmail, FILTER_VALIDATE_EMAIL)) {
        return ['ok' => false, 'via' => 'none', 'error' => 'Correo destinatario inválido.', 'latencyMs' => 0];
    }

    $cfg = getMailConfig();
    $smtpHost = trim((string)($cfg['smtpHost'] ?? ''));
    $smtpPort = (int)($cfg['smtpPort'] ?? 465);
    $smtpUser = trim((string)($cfg['smtpUser'] ?? ''));
    $smtpPass = (string)($cfg['smtpPass'] ?? '');
    $fromEmail = trim((string)($cfg['fromEmail'] ?? ($smtpUser ?: 'soporte@onfireprotect.com')));
    $fromName = trim((string)($cfg['fromName'] ?? 'OnFire Protect Ecuador'));

    if (!empty($cfg['enabled']) && $smtpHost !== '' && $smtpUser !== '' && $smtpPass !== '') {
        return onfireSmtpSendDetailed($smtpHost, $smtpPort, $smtpUser, $smtpPass, $fromEmail, $fromName, $toEmail, $toName, $subject, $htmlBody);
    }

    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    $encodedFrom = '=?UTF-8?B?' . base64_encode($fromName) . '?= <' . $fromEmail . '>';
    $headers = implode("\r\n", [
        'MIME-Version: 1.0',
        'Content-Type: text/html; charset=UTF-8',
        'From: ' . $encodedFrom,
        'Reply-To: ' . $fromEmail,
        'X-Mailer: PHP/' . phpversion()
    ]);

    $t0 = microtime(true);
    $ok = false;
    try {
        $ok = @mail($toEmail, $encodedSubject, $htmlBody, $headers);
    } catch (Throwable $e) {
        $ok = false;
    }
    return [
        'ok' => $ok,
        'via' => 'mail()',
        'error' => $ok ? '' : 'SMTP no configurado y mail() nativo rechazó o no pudo entregar el envío.',
        'latencyMs' => (int)round((microtime(true) - $t0) * 1000)
    ];
}

function onfireSendHtmlMail(string $toEmail, string $toName, string $subject, string $htmlBody): bool
{
    $res = onfireSendHtmlMailWithResult($toEmail, $toName, $subject, $htmlBody);
    return !empty($res['ok']);
}

function onfireSmtpSendDetailed(
    string $host,
    int $port,
    string $user,
    string $pass,
    string $fromEmail,
    string $fromName,
    string $toEmail,
    string $toName,
    string $subject,
    string $htmlBody
): array {
    $t0 = microtime(true);
    $ms = static fn () => (int)round((microtime(true) - $t0) * 1000);

    try {
        $scheme = $port === 465 ? 'ssl://' : '';
        $sock = @stream_socket_client($scheme . $host . ':' . $port, $errno, $errstr, 10);
        if (!$sock) {
            return ['ok' => false, 'via' => 'smtp', 'error' => "No se pudo conectar a {$host}:{$port} ({$errstr})", 'latencyMs' => $ms()];
        }
        stream_set_timeout($sock, 10);

        $read = static function () use ($sock): string {
            $out = '';
            while ($line = fgets($sock, 515)) {
                $out .= $line;
                if (strlen($line) < 4 || $line[3] === ' ') {
                    break;
                }
            }
            return $out;
        };
        $cmd = static function (string $c, string $expectPrefix) use ($sock, $read): array {
            fwrite($sock, $c . "\r\n");
            $resp = $read();
            return [str_starts_with($resp, $expectPrefix), trim($resp)];
        };

        $banner = trim($read());
        if (!str_starts_with($banner, '220')) {
            fclose($sock);
            return ['ok' => false, 'via' => 'smtp', 'error' => "Saludo SMTP inesperado: {$banner}", 'latencyMs' => $ms()];
        }
        [$ok, $resp] = $cmd('EHLO onfireprotect.com', '250');
        if (!$ok) {
            fclose($sock);
            return ['ok' => false, 'via' => 'smtp', 'error' => "EHLO rechazado: {$resp}", 'latencyMs' => $ms()];
        }
        if ($port === 587) {
            [$tlsOk, $tlsResp] = $cmd('STARTTLS', '220');
            if (!$tlsOk || !@stream_socket_enable_crypto($sock, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                fclose($sock);
                return ['ok' => false, 'via' => 'smtp', 'error' => "Fallo STARTTLS: {$tlsResp}", 'latencyMs' => $ms()];
            }
            [$ehloOk, $ehloResp] = $cmd('EHLO onfireprotect.com', '250');
            if (!$ehloOk) {
                fclose($sock);
                return ['ok' => false, 'via' => 'smtp', 'error' => "EHLO post-TLS falló: {$ehloResp}", 'latencyMs' => $ms()];
            }
        }

        [$a1] = $cmd('AUTH LOGIN', '334');
        $authOk = false;
        $authResp = '';
        if ($a1) {
            [$uOk, $uResp] = $cmd(base64_encode($user), '334');
            if ($uOk) {
                [$pOk, $pResp] = $cmd(base64_encode($pass), '235');
                $authOk = $pOk;
                $authResp = $pResp;
            } else {
                $authResp = $uResp;
            }
        } else {
            $plainToken = base64_encode("\0" . $user . "\0" . $pass);
            [$authOk, $authResp] = $cmd("AUTH PLAIN {$plainToken}", '235');
        }
        if (!$authOk) {
            fclose($sock);
            return ['ok' => false, 'via' => 'smtp', 'error' => "Autenticación SMTP fallida (revisa correo/contraseña): {$authResp}", 'latencyMs' => $ms()];
        }

        $envelopeFrom = filter_var($fromEmail, FILTER_VALIDATE_EMAIL) ? $fromEmail : $user;
        [$mOk, $mResp] = $cmd("MAIL FROM:<{$envelopeFrom}>", '250');
        if (!$mOk) {
            fclose($sock);
            return ['ok' => false, 'via' => 'smtp', 'error' => "MAIL FROM rechazado: {$mResp}", 'latencyMs' => $ms()];
        }
        [$rOk, $rResp] = $cmd("RCPT TO:<{$toEmail}>", '250');
        if (!$rOk) {
            fclose($sock);
            return ['ok' => false, 'via' => 'smtp', 'error' => "RCPT TO rechazado: {$rResp}", 'latencyMs' => $ms()];
        }
        [$dOk, $dResp] = $cmd('DATA', '354');
        if (!$dOk) {
            fclose($sock);
            return ['ok' => false, 'via' => 'smtp', 'error' => "DATA rechazado: {$dResp}", 'latencyMs' => $ms()];
        }

        $normalizedBody = str_replace(["\r\n", "\r"], "\n", $htmlBody);
        $normalizedBody = preg_replace('/^\./m', '..', $normalizedBody);
        $normalizedBody = str_replace("\n", "\r\n", (string)$normalizedBody);

        $msg = "From: =?UTF-8?B?" . base64_encode($fromName) . "?= <{$envelopeFrom}>\r\n"
             . "To: =?UTF-8?B?" . base64_encode($toName ?: $toEmail) . "?= <{$toEmail}>\r\n"
             . "Reply-To: {$envelopeFrom}\r\n"
             . "Subject: =?UTF-8?B?" . base64_encode($subject) . "?=\r\n"
             . "Date: " . date('r') . "\r\n"
             . "Message-ID: <" . bin2hex(random_bytes(8)) . "@onfireprotect.com>\r\n"
             . "MIME-Version: 1.0\r\n"
             . "Content-Type: text/html; charset=UTF-8\r\n\r\n"
             . $normalizedBody . "\r\n.";
        [$sOk, $sResp] = $cmd($msg, '250');
        $cmd('QUIT', '221');
        fclose($sock);
        return [
            'ok' => $sOk,
            'via' => 'smtp',
            'error' => $sOk ? '' : "Servidor SMTP no aceptó el mensaje: {$sResp}",
            'latencyMs' => $ms()
        ];
    } catch (Throwable $e) {
        return ['ok' => false, 'via' => 'smtp', 'error' => $e->getMessage(), 'latencyMs' => $ms()];
    }
}

function onfireWrapEmailTemplate(string $title, string $bodyHtml): string
{
    $safeTitle = htmlspecialchars($title, ENT_QUOTES, 'UTF-8');
    return '<div style="font-family:Arial,sans-serif;background:#eef1f6;padding:24px;">'
         . '<div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e5e7eb;">'
         . '<div style="background:#07090e;color:#ffffff;padding:20px 24px;">'
         . '<strong style="font-size:18px;letter-spacing:0.5px;">ON <span style="color:#ef4444;">FIRE</span> PROTECT</strong>'
         . '<div style="font-size:11px;color:#9ca3af;margin-top:4px;">Ecuador · Sistemas Contra Incendios</div>'
         . '</div>'
         . '<div style="padding:24px;color:#111827;font-size:14px;line-height:1.6;">'
         . '<h2 style="margin:0 0 12px 0;font-size:18px;">' . $safeTitle . '</h2>'
         . $bodyHtml
         . '</div>'
         . '<div style="background:#f8fafc;padding:14px 24px;font-size:11px;color:#6b7280;border-top:1px solid #e5e7eb;">'
         . 'OnFire Protect Ecuador · Mucho Lote 2, C.C. San Antonio Local 29, Guayaquil · WhatsApp +593 98 992 1290'
         . '</div></div></div>';
}

function onfireSendResetEmailWithResult(string $email, string $name, string $resetUrl): array
{
    $safeName = htmlspecialchars($name ?: 'Cliente', ENT_QUOTES, 'UTF-8');
    $safeUrl = htmlspecialchars($resetUrl, ENT_QUOTES, 'UTF-8');
    $body = "<p>Hola <strong>{$safeName}</strong>,</p>"
          . "<p>Recibimos una solicitud para restablecer la contraseña de tu cuenta en OnFire Protect.</p>"
          . "<p style=\"margin:20px 0;\"><a href=\"{$safeUrl}\" style=\"display:inline-block;background:#dc2626;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:10px;\">Restablecer mi contraseña</a></p>"
          . "<p style=\"font-size:12px;color:#4b5563;\">Si el botón no abre, copia y pega este enlace:<br><span style=\"word-break:break-all;color:#dc2626;\">{$safeUrl}</span></p>"
          . "<p style=\"font-size:12px;color:#4b5563;\">Este enlace expira en <strong>30 minutos</strong> y es de un solo uso.</p>";
    return onfireSendHtmlMailWithResult($email, $name, 'Restablecer contraseña — OnFire Protect', onfireWrapEmailTemplate('Restablecer contraseña', $body));
}

function onfireSendResetEmail(string $email, string $name, string $resetUrl): bool
{
    $res = onfireSendResetEmailWithResult($email, $name, $resetUrl);
    return !empty($res['ok']);
}

function onfireSendOrderConfirmationEmail(array $order): void
{
    $email = (string)($order['customer']['email'] ?? '');
    if ($email === '') {
        return;
    }
    $orderNum = htmlspecialchars((string)($order['orderNumber'] ?? ''), ENT_QUOTES, 'UTF-8');
    $total = number_format((float)($order['total'] ?? 0), 2);
    $name = trim((string)($order['customer']['firstName'] ?? '') . ' ' . (string)($order['customer']['lastName'] ?? ''));
    $safeName = htmlspecialchars($name ?: 'Cliente', ENT_QUOTES, 'UTF-8');

    $body = "<p>Hola <strong>{$safeName}</strong>,</p>"
          . "<p>Registramos tu pedido <strong>#{$orderNum}</strong> por un total de <strong>\${$total} USD</strong> (transferencia bancaria pendiente de validación).</p>"
          . "<p>Puedes hacer seguimiento ingresando a <a href=\"https://onfireprotect.com/#/cuenta\">Mi Cuenta</a> o escribirnos por WhatsApp al +593 98 992 1290.</p>";
    onfireSendHtmlMail($email, $name, "Pedido #{$orderNum} recibido — OnFire Protect", onfireWrapEmailTemplate("Pedido #{$orderNum} registrado", $body));
}

function onfireSendQuoteConfirmationEmail(array $quote): void
{
    $email = (string)($quote['email'] ?? '');
    if ($email === '') {
        return;
    }
    $code = htmlspecialchars((string)($quote['code'] ?? ''), ENT_QUOTES, 'UTF-8');
    $name = (string)($quote['client'] ?? 'Cliente');
    $safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');

    $body = "<p>Hola <strong>{$safeName}</strong>,</p>"
          . "<p>Hemos recibido tu solicitud de cotización <strong>#{$code}</strong>. Nuestro equipo de ingeniería la revisará en menos de 24 horas laborables.</p>"
          . "<p>Si deseas acelerar el envío de planos adicionales, escríbenos por WhatsApp al +593 98 992 1290 indicando el código <strong>#{$code}</strong>.</p>";
    onfireSendHtmlMail($email, $name, "Cotización #{$code} recibida — OnFire Protect", onfireWrapEmailTemplate("Cotización #{$code} registrada", $body));
}

function onfireResolveAssigneeRecipient(PDO $pdo, string $assigneeName, string $overrideEmail = ''): ?array
{
    $cleanName = trim($assigneeName);
    if ($cleanName === '' || strcasecmp($cleanName, 'Por asignar') === 0) {
        return null;
    }

    $override = strtolower(trim($overrideEmail));
    if ($override !== '' && filter_var($override, FILTER_VALIDATE_EMAIL)) {
        return ['name' => $cleanName, 'email' => $override];
    }

    try {
        $stmt = $pdo->prepare(
            'SELECT name, email FROM users WHERE LOWER(TRIM(name)) = LOWER(?) AND status = "Activo" LIMIT 1'
        );
        $stmt->execute([$cleanName]);
        $row = $stmt->fetch();
        if ($row && !empty($row['email']) && filter_var($row['email'], FILTER_VALIDATE_EMAIL)) {
            return ['name' => (string)$row['name'], 'email' => (string)$row['email']];
        }
    } catch (Throwable $e) {
        // Ignorar errores de búsqueda
    }
    return null;
}

function onfireSendAssignmentEmail(PDO $pdo, array $ctx): array
{
    $assigneeName = trim((string)($ctx['assignedTo'] ?? ''));
    $overrideEmail = trim((string)($ctx['notifyEmail'] ?? ''));
    $recipient = onfireResolveAssigneeRecipient($pdo, $assigneeName, $overrideEmail);
    if (!$recipient) {
        return ['sent' => false, 'reason' => 'no-email', 'email' => null];
    }

    $kind = htmlspecialchars((string)($ctx['kind'] ?? 'Solicitud Comercial'), ENT_QUOTES, 'UTF-8');
    $ref = htmlspecialchars((string)($ctx['ref'] ?? ''), ENT_QUOTES, 'UTF-8');
    $client = htmlspecialchars((string)($ctx['client'] ?? 'Cliente'), ENT_QUOTES, 'UTF-8');
    $company = htmlspecialchars((string)($ctx['company'] ?? 'Particular'), ENT_QUOTES, 'UTF-8');
    $clientEmail = htmlspecialchars((string)($ctx['clientEmail'] ?? ''), ENT_QUOTES, 'UTF-8');
    $phone = htmlspecialchars((string)($ctx['phone'] ?? ''), ENT_QUOTES, 'UTF-8');
    $summary = nl2br(htmlspecialchars(mb_substr((string)($ctx['summary'] ?? ''), 0, 500), ENT_QUOTES, 'UTF-8'));
    $assignedBy = htmlspecialchars((string)($ctx['assignedBy'] ?? 'Consola Admin'), ENT_QUOTES, 'UTF-8');
    $followUpAt = trim((string)($ctx['followUpAt'] ?? ''));
    $followUpNote = trim((string)($ctx['followUpNote'] ?? ''));
    $adminRoute = (string)($ctx['route'] ?? '#/admin');
    $adminUrl = 'https://onfireprotect.com/' . $adminRoute;

    $followHtml = '';
    if ($followUpAt !== '') {
        $ts = strtotime(str_replace('T', ' ', $followUpAt));
        $fmtDate = $ts ? date('d/m/Y H:i', $ts) : $followUpAt;
        $safeNote = $followUpNote !== '' ? (' — ' . htmlspecialchars($followUpNote, ENT_QUOTES, 'UTF-8')) : '';
        $followHtml = "<p style=\"margin:12px 0;padding:10px 14px;background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;color:#1e3a8a;font-size:13px;\">"
            . "<strong>Recordatorio programado:</strong> " . htmlspecialchars($fmtDate, ENT_QUOTES, 'UTF-8') . $safeNote
            . "</p>";
    }

    $safeRecName = htmlspecialchars($recipient['name'], ENT_QUOTES, 'UTF-8');
    $body = "<p>Hola <strong>{$safeRecName}</strong>,</p>"
          . "<p><strong>{$assignedBy}</strong> te asignó el seguimiento de <strong>{$kind} ({$ref})</strong>:</p>"
          . "<div style=\"background:#f8fafc;border:1px solid #e5e7eb;border-radius:12px;padding:14px;margin:14px 0;font-size:13px;\">"
          . "<p style=\"margin:0 0 6px 0;\"><strong>Cliente:</strong> {$client} ({$company})</p>"
          . ($clientEmail !== '' ? "<p style=\"margin:0 0 6px 0;\"><strong>Correo:</strong> {$clientEmail}</p>" : '')
          . ($phone !== '' ? "<p style=\"margin:0 0 6px 0;\"><strong>Teléfono:</strong> {$phone}</p>" : '')
          . ($summary !== '' ? "<p style=\"margin:8px 0 0 0;\"><strong>Detalle:</strong><br>{$summary}</p>" : '')
          . "</div>"
          . $followHtml
          . "<p style=\"margin:18px 0;\"><a href=\"{$adminUrl}\" style=\"display:inline-block;background:#dc2626;color:#ffffff;text-decoration:none;font-weight:bold;padding:11px 20px;border-radius:10px;\">Ver solicitud en el Panel Admin →</a></p>";

    $subject = "[OnFire CRM] Asignación de {$kind}: {$ref}";
    $res = onfireSendHtmlMailWithResult($recipient['email'], $recipient['name'], $subject, onfireWrapEmailTemplate("Nueva asignación: {$ref}", $body));
    return [
        'sent' => !empty($res['ok']),
        'reason' => !empty($res['ok']) ? 'ok' : ($res['error'] ?? 'smtp-error'),
        'email' => $recipient['email']
    ];
}

function onfireResolveAdminAlertEmails(PDO $pdo): array
{
    $emails = [];
    try {
        $stmt = $pdo->query("SELECT name, email FROM users WHERE role = 'ADMIN' AND status = 'Activo'");
        if ($stmt) {
            foreach ($stmt->fetchAll() as $row) {
                $em = strtolower(trim((string)($row['email'] ?? '')));
                if ($em !== '' && filter_var($em, FILTER_VALIDATE_EMAIL)) {
                    $emails[$em] = (string)($row['name'] ?? 'Administrador');
                }
            }
        }
    } catch (Throwable $e) {
        // Ignorar errores de lectura de usuarios
    }

    $cfg = getMailConfig();
    $fallback = strtolower(trim((string)($cfg['fromEmail'] ?? $cfg['smtpUser'] ?? 'soporte@onfireprotect.com')));
    if ($fallback !== '' && filter_var($fallback, FILTER_VALIDATE_EMAIL) && empty($emails)) {
        $emails[$fallback] = 'Equipo OnFire';
    }
    return $emails;
}

function onfireSendAdminAlertEmail(PDO $pdo, string $subjectTag, string $title, array $fields, string $adminRoute = '#/admin'): array
{
    $recipients = onfireResolveAdminAlertEmails($pdo);
    if (empty($recipients)) {
        return ['sent' => 0, 'emails' => []];
    }

    $rowsHtml = '';
    foreach ($fields as $label => $val) {
        $cleanVal = trim((string)$val);
        if ($cleanVal === '') {
            continue;
        }
        $safeLabel = htmlspecialchars((string)$label, ENT_QUOTES, 'UTF-8');
        $safeVal = nl2br(htmlspecialchars(mb_substr($cleanVal, 0, 500), ENT_QUOTES, 'UTF-8'));
        $rowsHtml .= "<p style=\"margin:0 0 6px 0;\"><strong>{$safeLabel}:</strong> {$safeVal}</p>";
    }

    $safeTitle = htmlspecialchars($title, ENT_QUOTES, 'UTF-8');
    $adminUrl = 'https://onfireprotect.com/' . $adminRoute;
    $body = "<p>Se registró un nuevo evento en la plataforma:</p>"
          . "<div style=\"background:#f8fafc;border:1px solid #e5e7eb;border-radius:12px;padding:14px;margin:14px 0;font-size:13px;\">"
          . $rowsHtml
          . "</div>"
          . "<p style=\"margin:16px 0;\"><a href=\"{$adminUrl}\" style=\"display:inline-block;background:#dc2626;color:#ffffff;text-decoration:none;font-weight:bold;padding:11px 20px;border-radius:10px;\">Revisar en el Panel Admin →</a></p>";

    $wrapped = onfireWrapEmailTemplate($safeTitle, $body);
    $sentEmails = [];
    foreach ($recipients as $em => $recName) {
        $res = onfireSendHtmlMailWithResult($em, $recName, "[OnFire Alert] {$subjectTag}", $wrapped);
        if (!empty($res['ok'])) {
            $sentEmails[] = $em;
        }
    }
    return ['sent' => count($sentEmails), 'emails' => $sentEmails];
}

function onfireSendContactConfirmationEmail(array $ctx): array
{
    $email = strtolower(trim((string)($ctx['email'] ?? '')));
    if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        return ['sent' => false];
    }
    $name = (string)($ctx['name'] ?? 'Cliente');
    $safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
    $ref = htmlspecialchars((string)($ctx['id'] ?? ''), ENT_QUOTES, 'UTF-8');
    $topic = htmlspecialchars((string)($ctx['topic'] ?? $ctx['reason'] ?? 'Consulta Técnica'), ENT_QUOTES, 'UTF-8');

    $body = "<p>Hola <strong>{$safeName}</strong>,</p>"
          . "<p>Recibimos tu mensaje (<strong>#{$ref}</strong>) sobre <strong>{$topic}</strong>. Un asesor técnico de OnFire Ecuador se comunicará contigo a la brevedad.</p>"
          . "<p style=\"font-size:12px;color:#4b5563;\">Atención directa por WhatsApp: +593 98 992 1290 · Guayaquil, Ecuador.</p>";
    $res = onfireSendHtmlMailWithResult($email, $name, "Recibimos tu consulta #{$ref} — OnFire Protect", onfireWrapEmailTemplate('Consulta recibida', $body));
    return ['sent' => !empty($res['ok']), 'email' => $email];
}

function onfireSendTrainingConfirmationEmail(array $ctx): array
{
    $email = strtolower(trim((string)($ctx['email'] ?? '')));
    if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        return ['sent' => false];
    }
    $name = (string)($ctx['name'] ?? 'Participante');
    $safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
    $title = htmlspecialchars((string)($ctx['title'] ?? 'Capacitación Técnica OnFire'), ENT_QUOTES, 'UTF-8');
    $modality = htmlspecialchars((string)($ctx['modality'] ?? 'Guayaquil'), ENT_QUOTES, 'UTF-8');
    $date = htmlspecialchars((string)($ctx['date'] ?? 'Próxima convocatoria'), ENT_QUOTES, 'UTF-8');
    $time = htmlspecialchars((string)($ctx['time'] ?? ''), ENT_QUOTES, 'UTF-8');
    $priceNum = (float)($ctx['price'] ?? 0);
    $priceTxt = $priceNum > 0 ? ('$' . number_format($priceNum, 2) . ' USD') : 'Gratuito';

    $body = "<p>Hola <strong>{$safeName}</strong>,</p>"
          . "<p>Tu registro en la jornada técnica <strong>{$title}</strong> quedó confirmado:</p>"
          . "<div style=\"background:#f8fafc;border:1px solid #e5e7eb;border-radius:12px;padding:14px;margin:14px 0;font-size:13px;\">"
          . "<p style=\"margin:0 0 6px 0;\"><strong>Modalidad:</strong> {$modality}</p>"
          . "<p style=\"margin:0 0 6px 0;\"><strong>Fecha / Horario:</strong> {$date}" . ($time !== '' ? " · {$time}" : '') . "</p>"
          . "<p style=\"margin:0;\"><strong>Inversión:</strong> {$priceTxt}</p>"
          . "</div>"
          . "<p>Puedes consultar tus inscripciones desde <a href=\"https://onfireprotect.com/#/cuenta\">Mi Cuenta</a> o escribirnos al +593 98 992 1290.</p>";
    $res = onfireSendHtmlMailWithResult($email, $name, "Cupo confirmado: {$title} — OnFire Protect", onfireWrapEmailTemplate('Inscripción confirmada', $body));
    return ['sent' => !empty($res['ok']), 'email' => $email];
}

function onfireSendOrderStatusEmail(array $order, string $previousStatus = '', string $trackingCode = ''): array
{
    $email = strtolower(trim((string)($order['customer']['email'] ?? '')));
    if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        return ['sent' => false, 'reason' => 'no-email'];
    }
    $orderNum = htmlspecialchars((string)($order['orderNumber'] ?? ''), ENT_QUOTES, 'UTF-8');
    $status = (string)($order['status'] ?? '');
    $safeStatus = htmlspecialchars($status, ENT_QUOTES, 'UTF-8');
    $payStatus = htmlspecialchars((string)($order['paymentStatus'] ?? ''), ENT_QUOTES, 'UTF-8');
    $name = trim((string)($order['customer']['firstName'] ?? '') . ' ' . (string)($order['customer']['lastName'] ?? ''));
    $safeName = htmlspecialchars($name ?: 'Cliente', ENT_QUOTES, 'UTF-8');
    $safeTrack = htmlspecialchars(trim($trackingCode), ENT_QUOTES, 'UTF-8');

    $extraTrack = $safeTrack !== ''
        ? "<p style=\"margin:12px 0;padding:10px 14px;background:#ecfdf5;border:1px solid #a7f3d0;border-radius:10px;color:#065f46;font-size:13px;\"><strong>Guía / Referencia de envío:</strong> {$safeTrack}</p>"
        : '';

    $body = "<p>Hola <strong>{$safeName}</strong>,</p>"
          . "<p>Tu pedido <strong>#{$orderNum}</strong> cambió de estado a: <strong style=\"color:#dc2626;\">{$safeStatus}</strong>"
          . ($payStatus !== '' ? " (Pago: <strong>{$payStatus}</strong>)" : '') . ".</p>"
          . $extraTrack
          . "<p style=\"margin:16px 0;\"><a href=\"https://onfireprotect.com/#/cuenta\" style=\"display:inline-block;background:#dc2626;color:#ffffff;text-decoration:none;font-weight:bold;padding:11px 20px;border-radius:10px;\">Ver detalle en Mi Cuenta →</a></p>";

    $res = onfireSendHtmlMailWithResult($email, $name ?: 'Cliente', "Actualización Pedido #{$orderNum}: {$safeStatus} — OnFire Protect", onfireWrapEmailTemplate("Pedido #{$orderNum} · {$safeStatus}", $body));
    return ['sent' => !empty($res['ok']), 'reason' => !empty($res['ok']) ? 'ok' : ($res['error'] ?? 'smtp-error'), 'email' => $email];
}

function onfireSendUserWelcomeEmail(string $name, string $email, string $role, string $setupUrl = ''): array
{
    $cleanEmail = strtolower(trim($email));
    if ($cleanEmail === '' || !filter_var($cleanEmail, FILTER_VALIDATE_EMAIL)) {
        return ['sent' => false, 'reason' => 'no-email'];
    }
    $safeName = htmlspecialchars($name ?: 'Usuario', ENT_QUOTES, 'UTF-8');
    $roleLabel = $role === 'ADMIN' ? 'Administrador (Consola CRM / Tienda)' : 'Cliente Registrado';
    $loginUrl = $setupUrl !== '' ? $setupUrl : 'https://onfireprotect.com/#/login';
    $ctaLabel = $setupUrl !== '' ? 'Activar acceso y definir mi contraseña →' : 'Ingresar a OnFire Protect →';

    $body = "<p>Hola <strong>{$safeName}</strong>,</p>"
          . "<p>Se habilitó tu cuenta en <strong>OnFire Protect Ecuador</strong> con el rol <strong>{$roleLabel}</strong>.</p>"
          . "<div style=\"background:#f8fafc;border:1px solid #e5e7eb;border-radius:12px;padding:14px;margin:14px 0;font-size:13px;\">"
          . "<p style=\"margin:0 0 6px 0;\"><strong>Correo de acceso:</strong> {$cleanEmail}</p>"
          . "<p style=\"margin:0;\"><strong>Enlace del sistema:</strong> https://onfireprotect.com/#/login</p>"
          . "</div>"
          . "<p style=\"margin:16px 0;\"><a href=\"" . htmlspecialchars($loginUrl, ENT_QUOTES, 'UTF-8') . "\" style=\"display:inline-block;background:#dc2626;color:#ffffff;text-decoration:none;font-weight:bold;padding:11px 20px;border-radius:10px;\">{$ctaLabel}</a></p>";

    $res = onfireSendHtmlMailWithResult($cleanEmail, $name, 'Bienvenido a OnFire Protect — Cuenta habilitada', onfireWrapEmailTemplate('Acceso habilitado', $body));
    return ['sent' => !empty($res['ok']), 'reason' => !empty($res['ok']) ? 'ok' : ($res['error'] ?? 'smtp-error'), 'email' => $cleanEmail];
}

function onfireSendDueFollowUpReminders(PDO $pdo, int $windowMinutes = 15): array
{
    onfireEnsureCrmTrackingColumns($pdo);
    $windowMinutes = max(1, min(1440, $windowMinutes));
    $fallbackAdmins = onfireResolveAdminAlertEmails($pdo);
    $defaultEmail = array_key_first($fallbackAdmins) ?: '';
    $defaultName = $defaultEmail !== '' ? ($fallbackAdmins[$defaultEmail] ?? 'Administrador') : 'Administrador';

    $checked = 0;
    $sent = 0;
    $details = [];

    $qStmt = $pdo->prepare(
        "SELECT code, client_name, company, email, phone, assigned_to, follow_up_at, follow_up_note
         FROM quotes
         WHERE follow_up_at IS NOT NULL
           AND follow_up_done = 0
           AND follow_up_notified_at IS NULL
           AND follow_up_at <= DATE_ADD(NOW(), INTERVAL ? MINUTE)
         ORDER BY follow_up_at ASC
         LIMIT 50"
    );
    $qStmt->execute([$windowMinutes]);
    foreach ($qStmt->fetchAll() as $row) {
        $checked++;
        $rec = onfireResolveAssigneeRecipient($pdo, (string)($row['assigned_to'] ?? ''), '');
        if (!$rec && $defaultEmail !== '') {
            $rec = ['name' => $defaultName, 'email' => $defaultEmail];
        }
        if (!$rec) {
            continue;
        }
        $code = (string)$row['code'];
        $fmtDate = date('d/m/Y H:i', strtotime((string)$row['follow_up_at']));
        $safeRec = htmlspecialchars($rec['name'], ENT_QUOTES, 'UTF-8');
        $safeNote = htmlspecialchars((string)($row['follow_up_note'] ?: 'Retomar seguimiento comercial'), ENT_QUOTES, 'UTF-8');
        $safeClient = htmlspecialchars((string)($row['client_name'] ?: $row['company']), ENT_QUOTES, 'UTF-8');

        $body = "<p>Hola <strong>{$safeRec}</strong>,</p>"
              . "<p>Tienes un recordatorio de seguimiento programado para la cotización <strong>#{$code}</strong>:</p>"
              . "<div style=\"background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:14px;margin:14px 0;font-size:13px;\">"
              . "<p style=\"margin:0 0 6px 0;\"><strong>Cliente / Empresa:</strong> {$safeClient}</p>"
              . "<p style=\"margin:0 0 6px 0;\"><strong>Fecha / Hora:</strong> {$fmtDate}</p>"
              . "<p style=\"margin:0;\"><strong>Acción:</strong> {$safeNote}</p>"
              . "</div>"
              . "<p><a href=\"https://onfireprotect.com/#/admin/cotizaciones?mine=1\" style=\"display:inline-block;background:#dc2626;color:#ffffff;text-decoration:none;font-weight:bold;padding:10px 18px;border-radius:10px;\">Abrir Cotizaciones →</a></p>";
        $res = onfireSendHtmlMailWithResult($rec['email'], $rec['name'], "[OnFire Recordatorio] Cotización #{$code} ({$fmtDate})", onfireWrapEmailTemplate("Recordatorio: #{$code}", $body));
        if (!empty($res['ok'])) {
            $sent++;
            $pdo->prepare('UPDATE quotes SET follow_up_notified_at = UTC_TIMESTAMP() WHERE code = ?')->execute([$code]);
            $details[] = "Cotización #{$code} -> {$rec['email']}";
        }
    }

    $lStmt = $pdo->prepare(
        "SELECT id, kind, name, company, email, assigned_to, follow_up_at, follow_up_note
         FROM leads_messages
         WHERE follow_up_at IS NOT NULL
           AND follow_up_done = 0
           AND follow_up_notified_at IS NULL
           AND follow_up_at <= DATE_ADD(NOW(), INTERVAL ? MINUTE)
         ORDER BY follow_up_at ASC
         LIMIT 50"
    );
    $lStmt->execute([$windowMinutes]);
    foreach ($lStmt->fetchAll() as $row) {
        $checked++;
        $rec = onfireResolveAssigneeRecipient($pdo, (string)($row['assigned_to'] ?? ''), '');
        if (!$rec && $defaultEmail !== '') {
            $rec = ['name' => $defaultName, 'email' => $defaultEmail];
        }
        if (!$rec) {
            continue;
        }
        $id = (string)$row['id'];
        $isLead = ($row['kind'] ?? 'message') === 'lead';
        $kindLabel = $isLead ? 'Lead Comercial' : 'Mensaje';
        $route = $isLead ? '#/admin/leads?mine=1' : '#/admin/mensajes?mine=1';
        $fmtDate = date('d/m/Y H:i', strtotime((string)$row['follow_up_at']));
        $safeRec = htmlspecialchars($rec['name'], ENT_QUOTES, 'UTF-8');
        $safeNote = htmlspecialchars((string)($row['follow_up_note'] ?: 'Retomar contacto'), ENT_QUOTES, 'UTF-8');
        $safeClient = htmlspecialchars((string)($row['name'] ?: $row['email']), ENT_QUOTES, 'UTF-8');

        $body = "<p>Hola <strong>{$safeRec}</strong>,</p>"
              . "<p>Recordatorio programado para <strong>{$kindLabel} ({$id})</strong>:</p>"
              . "<div style=\"background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:14px;margin:14px 0;font-size:13px;\">"
              . "<p style=\"margin:0 0 6px 0;\"><strong>Contacto:</strong> {$safeClient}</p>"
              . "<p style=\"margin:0 0 6px 0;\"><strong>Fecha / Hora:</strong> {$fmtDate}</p>"
              . "<p style=\"margin:0;\"><strong>Acción:</strong> {$safeNote}</p>"
              . "</div>"
              . "<p><a href=\"https://onfireprotect.com/{$route}\" style=\"display:inline-block;background:#dc2626;color:#ffffff;text-decoration:none;font-weight:bold;padding:10px 18px;border-radius:10px;\">Abrir {$kindLabel} →</a></p>";
        $res = onfireSendHtmlMailWithResult($rec['email'], $rec['name'], "[OnFire Recordatorio] {$kindLabel} {$id} ({$fmtDate})", onfireWrapEmailTemplate("Recordatorio: {$id}", $body));
        if (!empty($res['ok'])) {
            $sent++;
            $pdo->prepare('UPDATE leads_messages SET follow_up_notified_at = UTC_TIMESTAMP() WHERE id = ?')->execute([$id]);
            $details[] = "{$kindLabel} {$id} -> {$rec['email']}";
        }
    }

    return ['checked' => $checked, 'sent' => $sent, 'details' => $details];
}
