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

$pdo = getPDO();
$prodRows = $pdo->query(
    'SELECT id, sku, name, brand, category, type, price, short_desc FROM products ORDER BY featured DESC, created_at DESC LIMIT 30'
)->fetchAll();

$catalogLines = [];
foreach ($prodRows as $p) {
    $priceLabel = $p['price'] !== null ? ('$' . number_format((float)$p['price'], 2) . ' USD') : 'Bajo cotización técnica';
    $catalogLines[] = "- [{$p['id']}] {$p['name']} | Marca: {$p['brand']} | Categoría: {$p['category']} | {$priceLabel} — " . mb_substr((string)$p['short_desc'], 0, 120);
}
$catalogContext = implode("\n", $catalogLines);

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
            $lines[] = "• {$p['name']} ({$p['brand']}) — {$price}";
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

if ($geminiKey !== '' && function_exists('curl_init')) {
    $systemInstruction = <<<SYS
Eres el Asistente Técnico de Ingeniería Contra Incendios de OnFire Protect en Guayaquil, Ecuador.
Responde en español, de forma concisa, profesional y útil (máximo 140 palabras salvo cálculo técnico indispensable).
Base normativa: NFPA 72, EN 54 y reglamentos del Cuerpo de Bomberos de Ecuador.
Catálogo oficial vigente de OnFire (usa estos nombres y precios reales cuando aplique):
{$catalogContext}

Reglas:
- Recomienda equipos concretos del catálogo de arriba cuando encajen con lo que pide el cliente.
- Si preguntan por dimensionamiento (por ejemplo bodega, local, oficinas o tableros), da un criterio orientativo claro y sugiere confirmar en inspección/cotización formal en #/cotizacion o WhatsApp (+593 98 992 1290).
- No inventes certificaciones ni precios que no estén en el catálogo.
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

    $url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => [
            'Content-Type: application/json',
            'x-goog-api-key: ' . $geminiKey
        ],
        CURLOPT_POSTFIELDS => json_encode([
            'systemInstruction' => ['parts' => [['text' => $systemInstruction]]],
            'contents' => $contents,
            'generationConfig' => [
                'temperature' => 0.4,
                'maxOutputTokens' => 450,
                'thinkingConfig' => ['thinkingBudget' => 0]
            ]
        ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 12
    ]);

    $raw = curl_exec($ch);
    $status = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    $decoded = is_string($raw) ? json_decode($raw, true) : null;
    $replyText = trim((string)($decoded['candidates'][0]['content']['parts'][0]['text'] ?? ''));

    if ($status >= 200 && $status < 300 && $replyText !== '') {
        jsonResponse([
            'success' => true,
            'mode' => 'gemini',
            'model' => 'gemini-2.5-flash',
            'reply' => $replyText
        ]);
    }
}

jsonResponse([
    'success' => true,
    'mode' => 'catalog-assistant',
    'reply' => aiLocalCatalogFallback($userMessage, $prodRows)
]);
