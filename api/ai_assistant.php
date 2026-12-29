<?php
/**
 * ONFIRE - ASISTENTE TÉCNICO IA (POWERED BY GEMINI API + CATÁLOGO LIVE MYSQL)
 * Recomienda soluciones EN 54 / NFPA 72 / DSPA y equipos reales de OnFire Ecuador.
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_google.php';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    jsonResponse(['success' => false, 'error' => 'Método no permitido.'], 405);
}

$body = getJsonBody();
$userMessage = trim((string)($body['message'] ?? ''));
$history = is_array($body['history'] ?? null) ? array_slice($body['history'], -6) : [];

if ($userMessage === '' || mb_strlen($userMessage) > 1500) {
    jsonResponse(['success' => false, 'error' => 'Escribe una consulta técnica (máximo 1500 caracteres).'], 400);
}

function aiCheckRateLimit(int $maxCalls = 20, int $windowSeconds = 600): bool
{
    $now = time();
    $cutoff = $now - $windowSeconds;

    $sessionHits = array_values(array_filter(
        is_array($_SESSION['onfire_ai_hits'] ?? null) ? $_SESSION['onfire_ai_hits'] : [],
        static fn($ts) => (int)$ts >= $cutoff
    ));
    if (count($sessionHits) >= $maxCalls) {
        $_SESSION['onfire_ai_hits'] = $sessionHits;
        return false;
    }

    $ip = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
    $rateFile = rtrim(sys_get_temp_dir(), '/\\') . DIRECTORY_SEPARATOR . 'onfire_ai_' . sha1($ip) . '.json';
    $ipHits = [];
    if (is_file($rateFile)) {
        $raw = @file_get_contents($rateFile);
        $decoded = is_string($raw) ? json_decode($raw, true) : null;
        if (is_array($decoded)) {
            $ipHits = array_values(array_filter($decoded, static fn($ts) => (int)$ts >= $cutoff));
        }
    }
    if (count($ipHits) >= $maxCalls) {
        return false;
    }

    $sessionHits[] = $now;
    $ipHits[] = $now;
    $_SESSION['onfire_ai_hits'] = $sessionHits;
    @file_put_contents($rateFile, json_encode($ipHits), LOCK_EX);
    return true;
}

$pdo = getPDO();
$prodRows = $pdo->query(
    'SELECT id, sku, name, brand, category, type, price, short_desc FROM products ORDER BY featured DESC, created_at DESC LIMIT 30'
)->fetchAll();

$catalogLines = [];
foreach ($prodRows as $p) {
    $priceLabel = $p['price'] !== null ? ('$' . number_format((float)$p['price'], 2) . ' USD') : 'Bajo cotización técnica';
    $catalogLines[] = "- [#/producto/{$p['id']}] {$p['name']} | Marca: {$p['brand']} | Categoría: {$p['category']} | {$priceLabel} — " . mb_substr((string)$p['short_desc'], 0, 120);
}
$catalogContext = implode("\n", $catalogLines);

$trRows = $pdo->query(
    'SELECT id, title, date_label, modality, status FROM trainings ORDER BY created_at DESC LIMIT 6'
)->fetchAll();
$trainingLines = [];
foreach ($trRows as $t) {
    $trainingLines[] = "- {$t['title']} ({$t['date_label']} · {$t['modality']} · {$t['status']})";
}
$trainingsContext = $trainingLines ? implode("\n", $trainingLines) : '- Consultar calendario vigente en #/capacitaciones';

function aiLocalCatalogFallback(string $query, array $products): string
{
    $q = mb_strtolower($query);
    $matches = [];
    $keywords = array_filter(preg_split('/[\s,.;:!?]+/', $q), static fn($w) => mb_strlen($w) >= 3);

    foreach ($products as $p) {
        $haystack = mb_strtolower("{$p['name']} {$p['brand']} {$p['category']} {$p['short_desc']}");
        $score = 0;
        foreach ($keywords as $kw) {
            if (mb_strpos($haystack, $kw) !== false) {
                $score += 2;
            }
        }
        if ((mb_strpos($q, 'bodega') !== false || mb_strpos($q, 'galpon') !== false || mb_strpos($q, 'nave') !== false)
            && (mb_strpos($haystack, 'humo') !== false || mb_strpos($haystack, 'aspiración') !== false || mb_strpos($haystack, 'central') !== false)) {
            $score += 3;
        }
        if ((mb_strpos($q, 'tablero') !== false || mb_strpos($q, 'server') !== false || mb_strpos($q, 'data') !== false || mb_strpos($q, 'extincion') !== false)
            && (mb_strpos($haystack, 'dspa') !== false || mb_strpos($haystack, 'aerosol') !== false)) {
            $score += 4;
        }
        if ($score > 0) {
            $matches[] = ['score' => $score, 'product' => $p];
        }
    }

    usort($matches, static fn($a, $b) => $b['score'] <=> $a['score']);
    $top = array_slice($matches, 0, 3);

    $lines = [];
    $lines[] = 'Con gusto te oriento según los requerimientos técnicos de OnFire Ecuador (EN 54 / NFPA 72 / Cuerpo de Bomberos):';
    if ($top) {
        $lines[] = "\nEquipos sugeridos de nuestro catálogo:";
        foreach ($top as $item) {
            $p = $item['product'];
            $price = $p['price'] !== null ? ('$' . number_format((float)$p['price'], 2) . ' USD') : 'Bajo cotización';
            $lines[] = "• **{$p['name']}** ({$p['brand']}) — {$price} (#/producto/{$p['id']})";
        }
    } else {
        $lines[] = "\n• Para detección convencional o direccionable: línea Detnov EN 54 (centrales, detectores ópticos/térmicos y pulsadores).";
        $lines[] = "• Para salas eléctricas, racks o cuartos críticos: generadores de aerosol DSPA sin tuberías ni cilindros presurizados.";
    }
    $lines[] = "\nSi nos indicas los m² del área, altura del techo y uso (oficina, bodega, tablero eléctrico), te preparamos una cotización formal.";

    return implode("\n", $lines);
}

$cfg = getGoogleConfig();
$geminiKey = trim((string)($cfg['geminiApiKey'] ?? ''));

if (!aiCheckRateLimit(20, 600)) {
    jsonResponse([
        'success' => true,
        'mode' => 'rate-limited-fallback',
        'reply' => aiLocalCatalogFallback($userMessage, $prodRows) . "\n\n(Por control de tráfico temporal respondo desde el catálogo rápido; también puedes escribir directo a #/cotizacion o WhatsApp +593 98 992 1290)."
    ]);
}

if ($geminiKey !== '' && function_exists('curl_init')) {
    $systemInstruction = <<<SYS
Eres el asesor virtual de **OnFire Protect Ecuador** (Guayaquil, Mucho Lote 2 Av. Costanera C.C. San Antonio).
Responde SIEMPRE en español neutro/ecuatoriano natural, cercano y conversacional, como un ingeniero asesor real atendiendo por chat (evita saludos robóticos largos tipo carta y jamás uses palabras en otros idiomas).

Catálogo oficial vigente (usa exactamente la ruta entre corchetes cuando recomiendes un producto):
{$catalogContext}

Capacitaciones técnicas vigentes (#/capacitaciones):
{$trainingsContext}

Cómo responder según lo que pregunte el cliente:
1. Si solo saluda ("hola", "buenas", "qué tal"): saluda amable en 1-2 líneas y pregúntale brevemente en qué proyecto, equipo o capacitación le puedes ayudar hoy.
2. Si pregunta por equipos o precios: responde directo con 2 a 4 opciones reales de la lista (nombre, marca y precio exacto), escribiendo enlaces en formato `[Nombre del producto](#/producto/ID_EXACTO)` tal como aparece en la lista arriba (nunca inventes IDs ni repitas la marca en el ID).
3. Si pregunta por dimensionamiento o soluciones (bodega, oficinas, tableros eléctricos, servidor): da una recomendación práctica breve basada en NFPA 72 / EN 54 / DSPA y pregunta los m² o detalle para orientarlo mejor o invítalo a cotizar en [Solicitar cotización](#/cotizacion) o WhatsApp (+593 98 992 1290).
4. Mantén las respuestas claras y fáciles de leer en chat móvil (40-120 palabras), con viñetas simples cuando listes equipos y una pregunta útil al final para continuar la conversación.
SYS;

    $contents = [];
    foreach ($history as $h) {
        $role = (($h['role'] ?? 'user') === 'assistant') ? 'model' : 'user';
        $text = trim((string)($h['text'] ?? ''));
        if ($text !== '') {
            $contents[] = ['role' => $role, 'parts' => [['text' => mb_substr($text, 0, 800)]]];
        }
    }
    $contents[] = ['role' => 'user', 'parts' => [['text' => $userMessage]]];

    $gem = googleCallGeminiGenerate($geminiKey, [
        'systemInstruction' => ['parts' => [['text' => $systemInstruction]]],
        'contents' => $contents,
        'generationConfig' => [
            'maxOutputTokens' => 700
        ]
    ], 15);

    if (!empty($gem['ok'])) {
        jsonResponse([
            'success' => true,
            'mode' => 'gemini',
            'model' => $gem['model'],
            'reply' => $gem['text']
        ]);
    }
}

jsonResponse([
    'success' => true,
    'mode' => 'catalog-assistant',
    'reply' => aiLocalCatalogFallback($userMessage, $prodRows)
]);
