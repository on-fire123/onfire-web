<?php
/**
 * ONFIRE ECUADOR - AUTOCOMPLETADO GRATUITO DE DIRECCIONES (ECUADOR)
 * Usa OpenStreetMap Photon API sin clave de pago ni tarjeta de facturación.
 */

require_once __DIR__ . '/_bootstrap.php';

$q = trim((string)($_GET['q'] ?? ''));
if (mb_strlen($q) < 2) {
    jsonResponse(['success' => true, 'suggestions' => []]);
}

$suggestions = [];

if (function_exists('curl_init')) {
    $url = 'https://photon.komoot.io/api/?q=' . urlencode($q)
        . '&limit=6&lat=-2.17&lon=-79.92&bbox=-81.1,-5.0,-75.1,1.5';

    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => ['Accept: application/json', 'User-Agent: OnFireProtect/1.0'],
        CURLOPT_CONNECTTIMEOUT => 3,
        CURLOPT_TIMEOUT => 5
    ]);
    $raw = curl_exec($ch);
    $status = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    $decoded = is_string($raw) ? json_decode($raw, true) : null;
    if ($status >= 200 && $status < 300 && !empty($decoded['features']) && is_array($decoded['features'])) {
        $seen = [];
        foreach ($decoded['features'] as $feat) {
            $p = $feat['properties'] ?? [];
            $cc = strtoupper((string)($p['countrycode'] ?? ''));
            $country = strtolower((string)($p['country'] ?? ''));
            if ($cc !== '' && $cc !== 'EC' && $country !== 'ecuador') {
                continue;
            }

            $street = trim((string)($p['street'] ?? ($p['name'] ?? '')));
            $housenumber = trim((string)($p['housenumber'] ?? ''));
            $district = trim((string)($p['district'] ?? ($p['locality'] ?? '')));
            $city = trim((string)($p['city'] ?? ($p['town'] ?? ($p['county'] ?? ''))));
            $state = trim((string)($p['state'] ?? ''));

            $mainAddr = trim(($street !== '' ? $street : '') . ($housenumber !== '' ? ' ' . $housenumber : ''));
            if ($mainAddr === '' && $district !== '') {
                $mainAddr = $district;
            } elseif ($mainAddr !== '' && $district !== '' && mb_stripos($mainAddr, $district) === false) {
                $mainAddr .= ', ' . $district;
            }
            if ($mainAddr === '') {
                $mainAddr = $city ?: $state;
            }
            if ($mainAddr === '') {
                continue;
            }

            $cityClean = $city !== '' ? $city : ($district !== '' ? $district : 'Guayaquil');
            $labelParts = array_values(array_unique(array_filter([$mainAddr, $cityClean, $state])));
            $label = implode(' · ', $labelParts);

            if (isset($seen[$label])) {
                continue;
            }
            $seen[$label] = true;

            $suggestions[] = [
                'label' => $label,
                'address' => $mainAddr,
                'city' => $cityClean,
                'province' => $state
            ];
        }
    }
}

jsonResponse(['success' => true, 'suggestions' => array_slice($suggestions, 0, 6)]);
