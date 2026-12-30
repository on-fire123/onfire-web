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
