<?php
/**
 * ONFIRE ECUADOR - ENVÍO DE CORREOS TRANSACCIONALES Y DE RECUPERACIÓN
 * Soporta SMTP autenticado opcional (en config/database.php o variables de entorno)
 * y fallback automático a mail() nativo de Hostinger sin bloquear los flujos si falla.
 */

declare(strict_types=1);

function onfireSendHtmlMail(string $toEmail, string $toName, string $subject, string $htmlBody): bool
{
    global $ONFIRE_DB_CFG;

    $toEmail = trim($toEmail);
    if ($toEmail === '' || !filter_var($toEmail, FILTER_VALIDATE_EMAIL)) {
        return false;
    }

    $fromEmail = (string)($ONFIRE_DB_CFG['mail_from'] ?? getenv('ONFIRE_MAIL_FROM') ?: 'soporte@onfireprotect.com');
    $fromName = (string)($ONFIRE_DB_CFG['mail_from_name'] ?? 'OnFire Protect Ecuador');

    $smtpHost = trim((string)($ONFIRE_DB_CFG['smtp_host'] ?? getenv('ONFIRE_SMTP_HOST') ?: ''));
    $smtpPort = (int)($ONFIRE_DB_CFG['smtp_port'] ?? getenv('ONFIRE_SMTP_PORT') ?: 465);
    $smtpUser = trim((string)($ONFIRE_DB_CFG['smtp_user'] ?? getenv('ONFIRE_SMTP_USER') ?: ''));
    $smtpPass = (string)($ONFIRE_DB_CFG['smtp_pass'] ?? getenv('ONFIRE_SMTP_PASS') ?: '');

    if ($smtpHost !== '' && $smtpUser !== '' && $smtpPass !== '') {
        if (onfireSmtpSend($smtpHost, $smtpPort, $smtpUser, $smtpPass, $fromEmail, $fromName, $toEmail, $toName, $subject, $htmlBody)) {
            return true;
        }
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

    try {
        return @mail($toEmail, $encodedSubject, $htmlBody, $headers);
    } catch (Throwable $e) {
        return false;
    }
}

function onfireSmtpSend(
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
): bool {
    try {
        $scheme = $port === 465 ? 'ssl://' : '';
        $sock = @stream_socket_client($scheme . $host . ':' . $port, $errno, $errstr, 8);
        if (!$sock) {
            return false;
        }
        stream_set_timeout($sock, 8);

        $read = static function () use ($sock): string {
            $out = '';
            while ($line = fgets($sock, 515)) {
                $out .= $line;
                if (isset($line[3]) && $line[3] === ' ') {
                    break;
                }
            }
            return $out;
        };
        $cmd = static function (string $c, string $expectPrefix) use ($sock, $read): bool {
            fwrite($sock, $c . "\r\n");
            $resp = $read();
            return str_starts_with($resp, $expectPrefix);
        };

        if (!str_starts_with($read(), '220')) {
            fclose($sock);
            return false;
        }
        if (!$cmd('EHLO onfireprotect.com', '250')) {
            fclose($sock);
            return false;
        }
        if ($port === 587) {
            if (!$cmd('STARTTLS', '220') || !@stream_socket_enable_crypto($sock, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                fclose($sock);
                return false;
            }
            if (!$cmd('EHLO onfireprotect.com', '250')) {
                fclose($sock);
                return false;
            }
        }
        if (!$cmd('AUTH LOGIN', '334') || !$cmd(base64_encode($user), '334') || !$cmd(base64_encode($pass), '235')) {
            fclose($sock);
            return false;
        }
        if (!$cmd("MAIL FROM:<{$fromEmail}>", '250') || !$cmd("RCPT TO:<{$toEmail}>", '250') || !$cmd('DATA', '354')) {
            fclose($sock);
            return false;
        }

        $msg = "From: =?UTF-8?B?" . base64_encode($fromName) . "?= <{$fromEmail}>\r\n"
             . "To: =?UTF-8?B?" . base64_encode($toName ?: $toEmail) . "?= <{$toEmail}>\r\n"
             . "Subject: =?UTF-8?B?" . base64_encode($subject) . "?=\r\n"
             . "MIME-Version: 1.0\r\n"
             . "Content-Type: text/html; charset=UTF-8\r\n\r\n"
             . $htmlBody . "\r\n.";
        $sent = $cmd($msg, '250');
        $cmd('QUIT', '221');
        fclose($sock);
        return $sent;
    } catch (Throwable $e) {
        return false;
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

function onfireSendResetEmail(string $email, string $name, string $resetUrl): bool
{
    $safeName = htmlspecialchars($name ?: 'Cliente', ENT_QUOTES, 'UTF-8');
    $safeUrl = htmlspecialchars($resetUrl, ENT_QUOTES, 'UTF-8');
    $body = "<p>Hola <strong>{$safeName}</strong>,</p>"
          . "<p>Recibimos una solicitud para restablecer la contraseña de tu cuenta en OnFire Protect.</p>"
          . "<p style=\"margin:20px 0;\"><a href=\"{$safeUrl}\" style=\"display:inline-block;background:#dc2626;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:10px;\">Restablecer mi contraseña</a></p>"
          . "<p style=\"font-size:12px;color:#4b5563;\">Este enlace expira en <strong>30 minutos</strong> y es de un solo uso. Si no solicitaste este cambio, puedes ignorar este correo con seguridad.</p>";
    return onfireSendHtmlMail($email, $name, 'Restablecer contraseña — OnFire Protect', onfireWrapEmailTemplate('Restablecer contraseña', $body));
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
