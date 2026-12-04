<?php
/**
 * ONFIRE - WEBHOOK OFICIAL PARA WHATSAPP BUSINESS CLOUD API (META)
 * URL: https://onfireprotect.com/api/whatsapp_webhook.php
 * - GET: Verificación inicial de Webhook por Meta (hub.challenge).
 * - POST: Recepción de mensajes entrantes y sincronización con Buzón y HubSpot.
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_whatsapp.php';
require_once __DIR__ . '/_hubspot.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $cfg = getWhatsappConfig();
    $mode = (string)($_GET['hub_mode'] ?? ($_GET['hub.mode'] ?? ''));
    $token = (string)($_GET['hub_verify_token'] ?? ($_GET['hub.verify_token'] ?? ''));
    $challenge = (string)($_GET['hub_challenge'] ?? ($_GET['hub.challenge'] ?? ''));

    $expected = (string)($cfg['verifyToken'] ?? 'onfire-wa-verify-2026');
    if ($mode === 'subscribe' && $token !== '' && hash_equals($expected, $token)) {
        header('Content-Type: text/plain; charset=utf-8');
        http_response_code(200);
        echo $challenge;
        exit;
    }

    jsonResponse(['success' => false, 'error' => 'Verify Token inválido.'], 403);
}

if ($method === 'POST') {
    $payload = getJsonBody();
    $pdo = getPDO();

    $entries = $payload['entry'] ?? [];
    if (is_array($entries)) {
        foreach ($entries as $entry) {
            $changes = $entry['changes'] ?? [];
            foreach ($changes as $change) {
                $value = $change['value'] ?? [];
                $contacts = $value['contacts'] ?? [];
                $contactName = $contacts[0]['profile']['name'] ?? 'Contacto WhatsApp';
                $messages = $value['messages'] ?? [];

                foreach ($messages as $msg) {
                    $from = (string)($msg['from'] ?? '');
                    $type = (string)($msg['type'] ?? 'text');
                    $bodyText = '';
                    if ($type === 'text') {
                        $bodyText = (string)($msg['text']['body'] ?? '');
                    } elseif ($type === 'button') {
                        $bodyText = (string)($msg['button']['text'] ?? '[Botón]');
                    } else {
                        $bodyText = '[Mensaje multimedia: ' . $type . ']';
                    }

                    $msgId = 'WA-' . random_int(100, 9999) . '-' . bin2hex(random_bytes(2));
                    $ins = $pdo->prepare(
                        'INSERT INTO leads_messages (id, kind, reason, name, company, email, phone, topic, message, source, status, unread)
                         VALUES (?, "message", "WhatsApp API", ?, "", "", ?, "Mensaje entrante WhatsApp", ?, "WhatsApp Cloud API", "Nuevo", 1)'
                    );
                    $ins->execute([
                        $msgId,
                        mb_substr((string)$contactName, 0, 140),
                        mb_substr($from, 0, 40),
                        mb_substr($bodyText, 0, 2000)
                    ]);

                    logActivity($pdo, "Mensaje WhatsApp recibido de $contactName (+$from)", 'WhatsApp Webhook');
                }
            }
        }
    }

    jsonResponse(['status' => 'ok']);
}

jsonResponse(['success' => false, 'error' => 'Método no permitido.'], 405);
