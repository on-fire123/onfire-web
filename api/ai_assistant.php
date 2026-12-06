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
Responde en español, de forma directa, completa y estructurada (ideal 80-160 palabras).
Base normativa: NFPA 72, EN 54 y reglamentos del Cuerpo de Bomberos de Ecuador.
Catálogo oficial vigente de OnFire (usa estos nombres y precios reales):
{$catalogContext}

Reglas:
- Entrega SIEMPRE una respuesta completa con los equipos y precios concretos en la misma respuesta; nunca cortes una frase diciendo "disponemos de los siguientes..." sin listarlos.
- Formatea con viñetas claras (máximo 4-5 equipos clave con su precio o "Bajo cotización").
- Si preguntan por dimensionamiento (bodega, oficinas, tableros), da un criterio técnico breve y sugiere confirmar por cotización en #/cotizacion, correo soporte@onfireprotect.com o WhatsApp (+593 98 992 1290).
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

    $gem = googleCallGeminiGenerate($geminiKey, [
        'systemInstruction' => ['parts' => [['text' => $systemInstruction]]],
        'contents' => $contents,
        'generationConfig' => [
            'temperature' => 0.4,
            'maxOutputTokens' => 1200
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
