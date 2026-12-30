<?php
/**
 * ONFIRE - ENDPOINT INICIAL DE HIDRATACIÓN (BOOTSTRAP)
 * Devuelve configuración CMS, catálogo, capacitaciones y, según rol de sesión,
 * pedidos/cotizaciones del cliente o tablero completo del administrador.
 */

require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_hubspot.php';
require_once __DIR__ . '/_google.php';

$pdo = getPDO();
$user = currentUser();

// 1. Site Config (CMS)
$cfgStmt = $pdo->query('SELECT config_json FROM site_config WHERE id = 1 LIMIT 1');
$cfgRow = $cfgStmt->fetch();
$siteConfig = $cfgRow ? json_decode($cfgRow['config_json'], true) : null;
if (is_array($siteConfig)) {
    $cfgChanged = false;
    if (isset($siteConfig['whatsapp']['phone']) && preg_replace('/[^0-9]/', '', (string)$siteConfig['whatsapp']['phone']) === '593987654321') {
        $siteConfig['whatsapp']['phone'] = '593989921290';
        $cfgChanged = true;
    }

    // Migrar datos de contacto de ejemplo heredados en site_config hacia los oficiales
    if (!isset($siteConfig['company']) || !is_array($siteConfig['company'])) {
        $siteConfig['company'] = [];
        $cfgChanged = true;
    }
    $comp = &$siteConfig['company'];
    $cleanCompPhone = preg_replace('/[^0-9]/', '', (string)($comp['phone'] ?? ''));
    if ($cleanCompPhone === '' || $cleanCompPhone === '593987654321') {
        $comp['phone'] = '+593 98 992 1290';
        $comp['phoneClean'] = '593989921290';
        $cfgChanged = true;
    } elseif (preg_replace('/[^0-9]/', '', (string)($comp['phoneClean'] ?? '')) === '593987654321' || empty($comp['phoneClean'])) {
        $comp['phoneClean'] = $cleanCompPhone;
        $cfgChanged = true;
    }
    if (empty($comp['email']) || trim((string)$comp['email']) === 'contacto@onfire.ec') {
        $comp['email'] = 'soporte@onfireprotect.com';
        $cfgChanged = true;
    }
    if (empty($comp['quoteEmail']) || trim((string)$comp['quoteEmail']) === 'cotizaciones@onfire.ec') {
        $comp['quoteEmail'] = 'soporte@onfireprotect.com';
        $cfgChanged = true;
    }
    $oldLocs = ['', 'Guayaquil, Ecuador', 'Av. Costanera C.C. San Antonio, Guayaquil, Ecuador'];
    if (in_array(trim((string)($comp['location'] ?? '')), $oldLocs, true)) {
        $comp['location'] = 'Mucho Lote 2, Av. Costanera C.C. San Antonio, Local 29 · Guayaquil, Ecuador';
        $cfgChanged = true;
    }
    $oldSummaries = ['', 'Guayaquil, Guayas - Ecuador', 'Av. Costanera C.C. San Antonio · Guayaquil, Ecuador'];
    if (in_array(trim((string)($comp['addressSummary'] ?? '')), $oldSummaries, true)) {
        $comp['addressSummary'] = 'Mucho Lote 2, C.C. San Antonio Local 29 · Guayaquil, Ecuador';
        $cfgChanged = true;
    }
    if (empty($comp['name']) || trim((string)$comp['name']) === 'OnFire') {
        $comp['name'] = 'OnFire Protect';
        $cfgChanged = true;
    }
    if (empty($comp['tagline']) || trim((string)$comp['tagline']) === 'Tecnología, conocimiento y soluciones para protección contra incendios') {
        $comp['tagline'] = 'Tecnología que protege. Conocimiento que salva.';
        $cfgChanged = true;
    }
    unset($comp);

    if (isset($siteConfig['banner']['text'])) {
        $bTxt = trim(str_replace('🔥', '', (string)$siteConfig['banner']['text']));
        if ($bTxt === '' || $bTxt === 'Nuevas jornadas de certificación técnica en Guayaquil y online') {
            $siteConfig['banner']['text'] = 'Certificaciones oficiales Bosch AVENAR, capacitación multimarcas y webinars técnicos';
            $cfgChanged = true;
        }
    }
    if (isset($siteConfig['home']['hero']) && is_array($siteConfig['home']['hero'])) {
        if (($siteConfig['home']['hero']['subtitle'] ?? '') === 'Equipos certificados y soluciones técnicas para tu empresa.') {
            $siteConfig['home']['hero']['subtitle'] = 'Más de una década brindando equipamiento certificado, asesoría NFPA y capacitación oficial Bosch en Ecuador.';
            $cfgChanged = true;
        }
        if (($siteConfig['home']['hero']['normativeBadge'] ?? '') === 'Guayaquil · EN 54 & NFPA') {
            $siteConfig['home']['hero']['normativeBadge'] = 'NFPA 72, 2001 y 101 · EN 54';
            $cfgChanged = true;
        }
        $legacyHeroMap = [
            'assets/images/prod-dod-220.svg' => 'assets/images/products/detnov-dod-220.jpg',
            'assets/images/prod-cad-150-mini.svg' => 'assets/images/products/detnov-cad-150-mini.jpg',
            'assets/images/prod-dspa-5-1.svg' => 'assets/images/products/dspa-5-1.png',
            'assets/images/prod-sgd-010.svg' => 'assets/images/products/detnov-sfd-230.jpg',
        ];
        $curHeroImg = (string)($siteConfig['home']['hero']['image'] ?? '');
        if ($curHeroImg === '' || isset($legacyHeroMap[$curHeroImg])) {
            $siteConfig['home']['hero']['image'] = $legacyHeroMap[$curHeroImg] ?? 'assets/images/products/detnov-dod-220.jpg';
            $cfgChanged = true;
        }
    }
    if (!isset($siteConfig['maintenance']) || !is_array($siteConfig['maintenance'])) {
        $siteConfig['maintenance'] = [
            'enabled' => true,
            'title' => 'Sitio en Mantenimiento y Actualización',
            'message' => 'Estamos realizando mejoras técnicas en nuestra plataforma para ofrecerte una mejor experiencia. Muy pronto estaremos completamente en línea.',
            'etaText' => 'Atención comercial y cotizaciones disponibles por nuestros canales directos.',
            'previewKey' => 'onfire-preview'
        ];
        $cfgChanged = true;
    }
    if ($cfgChanged) {
        $updWaCfg = $pdo->prepare('UPDATE site_config SET config_json = ? WHERE id = 1');
        $updWaCfg->execute([json_encode($siteConfig, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]);
    }
}

// 2. Productos públicos (asegurar líneas estrella Bosch, Jade Bird, Securiton, FM-200 y Puertas Cortafuego)
$flagshipQuoteProducts = [
    [
        'bosch-avenar-2000',
        'central-modular-bosch-avenar-2000-8000',
        'AVENAR-2000-8000',
        'Central Modular de Detección de Incendios Bosch AVENAR 2000 / 8000',
        'Bosch',
        'centrales',
        'Centrales y paneles',
        'quote',
        null,
        0,
        'assets/images/products/bosch-avenar-panel.jpg',
        json_encode(['assets/images/products/bosch-avenar-panel.jpg', 'assets/images/products/bosch-avenar-kit.jpg'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        '#fichatecnica-bosch-avenar',
        'Central modular de alta escalabilidad con topología LSN improved, gestión RPS y servicios en la nube.',
        'La familia Bosch AVENAR 2000 y 8000 ofrece arquitectura modular para proyectos comerciales, hospitalarios e industriales críticos.',
        json_encode(['Tecnología de lazo LSN improved.', 'Programación mediante software Bosch RPS y Herramienta de Diseño.', 'Redes de nodos y servicios en la nube.', 'Respaldo de certificadores autorizados Bosch en Ecuador.'], JSON_UNESCAPED_UNICODE),
        json_encode([['label' => 'Fabricante', 'value' => 'Bosch Security Systems'], ['label' => 'Línea', 'value' => 'AVENAR panel 2000 / 8000'], ['label' => 'Normativa', 'value' => 'EN 54 / UL / NFPA 72']], JSON_UNESCAPED_UNICODE),
        json_encode(['Edificios corporativos y hospitales', 'Plantas industriales', 'Integración BMS y audioevacuación'], JSON_UNESCAPED_UNICODE),
        1,
        0,
        'Bajo cotización'
    ],
    [
        'jade-bird-jbf-control',
        'sistema-direccionable-jade-bird-jbf',
        'JBF-CONTROL',
        'Sistema Analógico Direccionable Jade Bird (Central y Periféricos)',
        'Jade Bird',
        'deteccion',
        'Detección de incendios',
        'quote',
        null,
        0,
        'assets/images/products/jade-bird-2loop.webp',
        json_encode(['assets/images/products/jade-bird-2loop.webp'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        '#fichatecnica-jade-bird',
        'Solución integral de detección direccionable con distribución directa de fábrica en Ecuador.',
        'Centrales direccionables, detectores, módulos y sirenas Jade Bird con respaldo directo de vendedor oficial en Ecuador.',
        json_encode(['Distribución directa de fábrica Jade Bird.', 'Arquitectura direccionable escalable.', 'Soporte técnico local y capacitación en Ecuador.'], JSON_UNESCAPED_UNICODE),
        json_encode([['label' => 'Fabricante', 'value' => 'Jade Bird Fire Alarm Systems'], ['label' => 'Canal', 'value' => 'Vendedor oficial en Ecuador'], ['label' => 'Normativa', 'value' => 'UL / EN 54 / NFPA 72']], JSON_UNESCAPED_UNICODE),
        json_encode(['Proyectos comerciales y oficinas', 'Bodegas logísticas', 'Edificios multifamiliares'], JSON_UNESCAPED_UNICODE),
        1,
        0,
        'Bajo cotización'
    ],
    [
        'securiton-asd-535',
        'deteccion-aspiracion-humo-securiton-asd',
        'SECURITON-ASD',
        'Sistema de Detección Temprana por Aspiración Securiton ASD',
        'Securiton',
        'deteccion',
        'Detección de incendios',
        'quote',
        null,
        0,
        'assets/images/products/securiton-asd-535.png',
        json_encode(['assets/images/products/securiton-asd-535.png'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        '#fichatecnica-securiton-asd',
        'Detección de humo por muestreo activo de aire para centros de datos, cámaras frías y naves altas.',
        'Sistemas de aspiración Securiton ASD para detección temprana antes de que el humo sea visible.',
        json_encode(['Sensibilidad programable EN 54-20.', 'Ideal para bodegas altas, Data Centers y cuartos fríos.'], JSON_UNESCAPED_UNICODE),
        json_encode([['label' => 'Fabricante', 'value' => 'Securiton AG (Suiza)'], ['label' => 'Normativa', 'value' => 'EN 54-20 / NFPA 72']], JSON_UNESCAPED_UNICODE),
        json_encode(['Data Centers', 'Bodegas de almacenamiento alto', 'Cámaras frigoríficas'], JSON_UNESCAPED_UNICODE),
        0,
        0,
        'Bajo cotización'
    ],
    [
        'chemori-agente-limpio-fm200',
        'sistema-extincion-agente-limpio-fm200-fk5112',
        'FM200-FK5112-CO2',
        'Sistema de Extinción Automática FM-200 / FK 5-1-12 y CO₂',
        'Chemori',
        'extincion',
        'Extinción y supresión',
        'quote',
        null,
        0,
        'assets/images/products/chemori-fm200.webp',
        json_encode(['assets/images/products/chemori-fm200.webp'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        '#fichatecnica-agente-limpio',
        'Ingeniería y suministro de sistemas automáticos con agente limpio FM-200, FK 5-1-12 y CO₂.',
        'Sistemas automáticos bajo NFPA 2001 para extinguir incendios en segundos sin dejar residuos en equipamiento crítico.',
        json_encode(['Diseño y cálculo bajo NFPA 2001.', 'Seguro para centros de datos y salas eléctricas.', 'Integración con detección cruzada.'], JSON_UNESCAPED_UNICODE),
        json_encode([['label' => 'Agentes', 'value' => 'FM-200 / FK 5-1-12 / CO₂'], ['label' => 'Normativa', 'value' => 'NFPA 2001 / NFPA 12']], JSON_UNESCAPED_UNICODE),
        json_encode(['Data Centers', 'Subestaciones y cuartos eléctricos'], JSON_UNESCAPED_UNICODE),
        0,
        0,
        'Bajo cotización'
    ],
    [
        'onfire-puerta-cortafuego',
        'fabricacion-puerta-cortafuego-nfpa',
        'PUERTA-CORTAFUEGO',
        'Fabricación de Puertas Cortafuego Certificadas (NFPA 101)',
        'OnFire Protect',
        'equipos',
        'Equipos y accesorios',
        'quote',
        null,
        0,
        'assets/images/about-engineering.jpg',
        json_encode(['assets/images/about-engineering.jpg'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        '#fichatecnica-puertas-cortafuego',
        'Fabricación a medida de puertas cortafuego con barra antipánico para salidas de emergencia y cuartos técnicos.',
        'Puertas cortafuego a medida para rutas de evacuación bajo criterio NFPA 101 con integración a control de accesos.',
        json_encode(['Fabricación a medida según obra.', 'Barra antipánico, cierrapuertas y retenedor electromagnético.', 'Integración con detección y control de accesos.'], JSON_UNESCAPED_UNICODE),
        json_encode([['label' => 'Fabricación', 'value' => 'OnFire Protect · Guayaquil'], ['label' => 'Normativa', 'value' => 'Criterio NFPA 101']], JSON_UNESCAPED_UNICODE),
        json_encode(['Gradas de evacuación', 'Cuartos eléctricos y técnicos'], JSON_UNESCAPED_UNICODE),
        0,
        0,
        'Bajo cotización'
    ]
];

$insProdStmt = $pdo->prepare(
    'INSERT IGNORE INTO products
     (id, slug, sku, name, brand, category, category_name, type, price, stock, thumbnail, gallery_json, datasheet_url, short_desc, description, features_json, specs_json, applications_json, featured, in_stock, availability)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
);
foreach ($flagshipQuoteProducts as $fp) {
    $insProdStmt->execute($fp);
}

// 2b. Migrar productos existentes que aún usen ilustraciones SVG o logos de marca genéricos hacia fotos reales de producto
$realProductImageMap = [
    'detnov-dod-220' => [
        'thumb' => 'assets/images/products/detnov-dod-220.jpg',
        'gallery' => ['assets/images/products/detnov-dod-220.jpg'],
    ],
    'detnov-cad-150-1-mini' => [
        'thumb' => 'assets/images/products/detnov-cad-150-mini.jpg',
        'gallery' => ['assets/images/products/detnov-cad-150-mini.jpg'],
    ],
    'detnov-cad-150-2' => [
        'thumb' => 'assets/images/products/detnov-cad-150-2.jpg',
        'gallery' => ['assets/images/products/detnov-cad-150-2.jpg'],
    ],
    'detnov-pcd-100' => [
        'thumb' => 'assets/images/products/detnov-pcd-100.jpg',
        'gallery' => ['assets/images/products/detnov-pcd-100.jpg'],
    ],
    'detnov-sgd-010' => [
        'thumb' => 'assets/images/products/detnov-sfd-230.jpg',
        'gallery' => ['assets/images/products/detnov-sfd-230.jpg', 'assets/images/products/detnov-scd-210.jpg'],
    ],
    'dspa-5-1' => [
        'thumb' => 'assets/images/products/dspa-5-1.png',
        'gallery' => ['assets/images/products/dspa-5-1.png'],
    ],
    'dspa-11-1' => [
        'thumb' => 'assets/images/products/dspa-11-1.jpg',
        'gallery' => ['assets/images/products/dspa-11-1.jpg'],
    ],
    'detnov-mad-401' => [
        'thumb' => 'assets/images/products/detnov-mad-401.jpg',
        'gallery' => ['assets/images/products/detnov-mad-401.jpg'],
    ],
    'detnov-dtd-210' => [
        'thumb' => 'assets/images/products/detnov-dtd-210.jpg',
        'gallery' => ['assets/images/products/detnov-dtd-210.jpg'],
    ],
    'detnov-mad-450' => [
        'thumb' => 'assets/images/products/detnov-scd-600-wvs-r.png',
        'gallery' => ['assets/images/products/detnov-scd-600-wvs-r.png', 'assets/images/products/detnov-mad-600-cs.png'],
    ],
    'bosch-avenar-2000' => [
        'thumb' => 'assets/images/products/bosch-avenar-panel.jpg',
        'gallery' => ['assets/images/products/bosch-avenar-panel.jpg', 'assets/images/products/bosch-avenar-kit.jpg'],
    ],
    'jade-bird-jbf-control' => [
        'thumb' => 'assets/images/products/jade-bird-2loop.webp',
        'gallery' => ['assets/images/products/jade-bird-2loop.webp'],
    ],
    'securiton-asd-535' => [
        'thumb' => 'assets/images/products/securiton-asd-535.png',
        'gallery' => ['assets/images/products/securiton-asd-535.png'],
    ],
    'chemori-agente-limpio-fm200' => [
        'thumb' => 'assets/images/products/chemori-fm200.webp',
        'gallery' => ['assets/images/products/chemori-fm200.webp'],
    ],
];
$updProdImgStmt = $pdo->prepare(
    "UPDATE products
     SET thumbnail = ?, gallery_json = ?
     WHERE id = ?
       AND (thumbnail LIKE 'assets/images/prod-%.svg' OR thumbnail LIKE 'assets/images/brands/%.png' OR thumbnail = '')"
);
foreach ($realProductImageMap as $pid => $imgCfg) {
    $updProdImgStmt->execute([
        $imgCfg['thumb'],
        json_encode($imgCfg['gallery'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        $pid
    ]);
}

$prodStmt = $pdo->query('SELECT * FROM products ORDER BY featured DESC, created_at DESC');
$products = array_map('formatProductRow', $prodStmt->fetchAll());

// 3. Capacitaciones públicas (sincronizar oferta real, temario Bosch AVENAR e Ing. Paúl Chávez)
$legacyTrainingIds = ['cap-paneles-detnov', 'cap-supresion-dspa', 'cap-criterios-edificaciones'];
$legacyPlaceholders = implode(',', array_fill(0, count($legacyTrainingIds), '?'));
$checkLegacyStmt = $pdo->prepare("SELECT COUNT(*) FROM trainings WHERE id IN ($legacyPlaceholders)");
$checkLegacyStmt->execute($legacyTrainingIds);
if ((int)$checkLegacyStmt->fetchColumn() > 0) {
    $delLegacyStmt = $pdo->prepare("DELETE FROM trainings WHERE id IN ($legacyPlaceholders)");
    $delLegacyStmt->execute($legacyTrainingIds);
}

$realTrainings = [
    [
        'cap-bosch-avenar',
        'Certificación Oficial de Fábrica Bosch — Paneles AVENAR 2000–8000',
        'Formación Técnica',
        'Presencial (Centro Autorizado Bosch · Guayaquil)',
        'Próxima convocatoria · Horarios flexibles',
        'Formación 100% práctica (Empresas e integradores)',
        'Certificación de fábrica',
        'Ing. Paúl Chávez',
        'Ingenieros de proyectos, técnicos integradores y equipos empresariales de seguridad electrónica.',
        json_encode([
            'Conceptos de Modularidad y LSN (Local Security Network).',
            'Instalación y arquitectura de paneles Bosch AVENAR 2000–8000.',
            'Manejo de software RPS (Remote Programming Software) y Herramienta de Diseño.',
            'Servicios en la nube y configuración de redes de nodos.'
        ], JSON_UNESCAPED_UNICODE),
        402.50,
        25,
        0,
        'Inscripciones abiertas',
        'open'
    ],
    [
        'cap-jade-bird-webinar',
        'Webinar en Vivo Jade Bird — Sistemas de Detección y Alarma',
        'Formación Técnica',
        'Virtual en vivo (Streaming interactivo)',
        'Próxima edición · Registro abierto',
        'Sesión en vivo + Preguntas',
        'Webinar técnico',
        'Ing. Paúl Chávez',
        'Integradores, técnicos instaladores y profesionales de seguridad electrónica en Ecuador.',
        json_encode([
            'Arquitectura direccionable y portafolio oficial de fábrica Jade Bird.',
            'Criterios de selección de centrales, sensores y módulos en obra comercial.',
            'Compatibilidad normativa y recomendaciones prácticas de instalación.',
            'Resolución de dudas técnicas en vivo con el representante en Ecuador.'
        ], JSON_UNESCAPED_UNICODE),
        0.00,
        50,
        0,
        'Inscripciones abiertas',
        'open'
    ],
    [
        'cap-multimarca-nfpa',
        'Capacitación Técnica Multimarcas y Normativa NFPA 72 / 2001 / 101',
        'Formación Técnica',
        'Presencial (Guayaquil) y Virtual en vivo',
        'Próxima cohorte · Inscripción abierta',
        'Horario por confirmar al registrar',
        'Programa técnico',
        'Ing. Paúl Chávez & Equipo Técnico OnFire Protect',
        'Proyectistas, integradores de seguridad electrónica, contratistas eléctricos y personal de mantenimiento.',
        json_encode([
            'Criterios de diseño de detección y alarma según NFPA 72 y EN 54.',
            'Detección temprana por aspiración Securiton y arquitecturas Jade Bird / Detnov / Simplex.',
            'Zonificación, notificación de evacuación (NFPA 101) y reducción de falsas alarmas.',
            'Buenas prácticas de instalación, pruebas periódicas y bitácora operativa.'
        ], JSON_UNESCAPED_UNICODE),
        0.00,
        25,
        0,
        'Inscripciones abiertas',
        'open'
    ],
    [
        'cap-webinar-extincion',
        'Webinar Técnico: Extinción Automática (FM-200, FK 5-1-12, CO₂) y Sistemas Focalizados',
        'Formación Técnica',
        'Virtual en vivo (Streaming interactivo)',
        'Próxima edición · Registro previo',
        'Sesión en vivo + Preguntas',
        'Webinar técnico',
        'Ing. Paúl Chávez & Equipo Técnico OnFire Protect',
        'Jefes de seguridad industrial, diseñadores eléctricos, arquitectos y administradores de infraestructura crítica.',
        json_encode([
            'Diferencias operativas entre FM-200, FK 5-1-12, CO₂ automático y aerosol DSPA.',
            'Criterios de protección en centros de datos, tableros eléctricos y maquinaria.',
            'Integración con paneles de detección para disparo automático supervisado.',
            'Requisitos clave de norma NFPA 2001 y seguridad de ocupantes.'
        ], JSON_UNESCAPED_UNICODE),
        0.00,
        50,
        0,
        'Inscripciones abiertas',
        'open'
    ]
];

$insTrStmt = $pdo->prepare(
    'INSERT IGNORE INTO trainings (id, title, category, modality, date_label, time_label, duration, instructor, target_audience, topics_json, price, capacity, enrolled, status, status_type)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
);
foreach ($realTrainings as $rt) {
    $insTrStmt->execute($rt);
}

// Actualizar temario exacto Bosch AVENAR e instructores reales si quedaron de la versión anterior
$updBoschStmt = $pdo->prepare(
    'UPDATE trainings SET date_label = ?, time_label = ?, instructor = ?, topics_json = ? WHERE id = ? AND instructor = ?'
);
$updBoschStmt->execute([
    'Próxima convocatoria · Horarios flexibles',
    'Formación 100% práctica (Empresas e integradores)',
    'Ing. Paúl Chávez',
    $realTrainings[0][9],
    'cap-bosch-avenar',
    'Certificador Autorizado Bosch — OnFire Protect'
]);

$updInstStmt = $pdo->prepare('UPDATE trainings SET instructor = ? WHERE id = ? AND instructor = ?');
$updInstStmt->execute(['Ing. Paúl Chávez & Equipo Técnico OnFire Protect', 'cap-multimarca-nfpa', 'Equipo de Ingeniería OnFire Protect']);
$updInstStmt->execute(['Ing. Paúl Chávez & Equipo Técnico OnFire Protect', 'cap-webinar-extincion', 'Especialistas en Protección Contra Incendios OnFire Protect']);

$trStmt = $pdo->query('SELECT * FROM trainings ORDER BY FIELD(id, "cap-bosch-avenar", "cap-jade-bird-webinar", "cap-multimarca-nfpa", "cap-webinar-extincion"), created_at DESC');
$trainings = array_map('formatTrainingRow', $trStmt->fetchAll());

$response = [
    'success' => true,
    'backend' => 'hostinger-php-mysql',
    'csrfToken' => onfireCsrfToken(),
    'user' => $user,
    'authProviders' => [
        'googleClientId' => getGooglePublicClientId()
    ],
    'googleSuite' => getGooglePublicSettings(),
    'config' => $siteConfig,
    'products' => $products,
    'trainings' => $trainings,
    'myTrainings' => [],
    'orders' => [],
    'quotes' => [],
    'customers' => [],
    'users' => [],
    'leads' => [],
    'messages' => [],
    'media' => [],
    'activity' => []
];

if ($user) {
    $isAdmin = ($user['role'] ?? '') === 'ADMIN';

    if ($isAdmin) {
        $adminEmail = strtolower(trim((string)($user['email'] ?? '')));
        if ($adminEmail !== '') {
            $myTrStmt = $pdo->prepare(
                'SELECT tr.id AS reg_id, tr.created_at AS reg_date, tr.company AS reg_company, tr.job_role AS reg_role, t.*
                 FROM training_registrations tr
                 LEFT JOIN trainings t ON t.id = tr.training_id
                 WHERE LOWER(tr.email) = ?
                 ORDER BY tr.created_at DESC'
            );
            $myTrStmt->execute([$adminEmail]);
            foreach ($myTrStmt->fetchAll() as $trRow) {
                $formatted = !empty($trRow['title']) ? formatTrainingRow($trRow) : ['id' => $trRow['training_id'], 'title' => 'Capacitación OnFire', 'date' => '', 'time' => '', 'modality' => 'Guayaquil', 'duration' => ''];
                $formatted['registeredAt'] = date('d/m/Y H:i', strtotime((string)$trRow['reg_date']));
                $response['myTrainings'][] = $formatted;
            }
        }
        onfireEnsureCrmTrackingColumns($pdo);

        $ordRows = $pdo->query('SELECT * FROM orders ORDER BY id DESC')->fetchAll();
        $response['orders'] = array_map('formatOrderRow', $ordRows);

        $quoteRows = $pdo->query('SELECT * FROM quotes ORDER BY id DESC')->fetchAll();
        $response['quotes'] = array_map('formatQuoteRow', $quoteRows);

        hubspotSafeRun(static function () use ($pdo) {
            hubspotPullContactsToDb($pdo, 100, 1);
        });

        $custRows = $pdo->query('SELECT * FROM customers ORDER BY created_at DESC')->fetchAll();
        $response['customers'] = array_map('formatCustomerRow', $custRows);

        $userRows = $pdo->query('SELECT id, name, email, role, role_title, company, phone, avatar, status, last_login FROM users ORDER BY created_at DESC')->fetchAll();
        $response['users'] = array_map('formatUserRow', $userRows);

        // Sincronización idempotente de leads históricos desde mensajes comerciales, capacitaciones y HubSpot
        try {
            $syncMsgLeads = $pdo->query(
                'SELECT name, company, email, phone, reason, topic, message, source, status, created_at
                 FROM leads_messages
                 WHERE kind = "message"
                   AND reason IN ("Compras", "Cotizaciones", "Capacitaciones", "Consulta Comercial")
                   AND NOT EXISTS (
                     SELECT 1 FROM leads_messages lm2
                     WHERE lm2.kind = "lead" AND LOWER(lm2.email) = LOWER(leads_messages.email)
                   )
                 ORDER BY created_at DESC LIMIT 50'
            )->fetchAll();
            if ($syncMsgLeads) {
                $insLm = $pdo->prepare(
                    'INSERT INTO leads_messages (id, kind, reason, name, company, email, phone, topic, message, source, status, unread, created_at)
                     VALUES (?, "lead", ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)'
                );
                foreach ($syncMsgLeads as $sml) {
                    $topicStr = trim((string)($sml['topic'] ?: $sml['reason']));
                    $insLm->execute([
                        'LED-' . random_int(100, 9999),
                        $sml['reason'],
                        $sml['name'],
                        $sml['company'],
                        $sml['email'],
                        $sml['phone'],
                        $topicStr,
                        $sml['message'],
                        $sml['source'] ?: 'Formulario de Contacto',
                        $sml['status'] ?: 'Nuevo',
                        $sml['created_at']
                    ]);
                }
            }

            $syncTrLeads = $pdo->query(
                'SELECT tr.first_name, tr.last_name, tr.company, tr.job_role, tr.email, tr.phone, tr.created_at, COALESCE(t.title, tr.training_id) AS training_title
                 FROM training_registrations tr
                 LEFT JOIN trainings t ON t.id = tr.training_id
                 WHERE NOT EXISTS (
                   SELECT 1 FROM leads_messages lm2
                   WHERE lm2.kind = "lead" AND LOWER(lm2.email) = LOWER(tr.email)
                 )
                 ORDER BY tr.created_at DESC LIMIT 50'
            )->fetchAll();
            if ($syncTrLeads) {
                $insTr = $pdo->prepare(
                    'INSERT INTO leads_messages (id, kind, reason, name, company, email, phone, topic, message, source, status, unread, created_at)
                     VALUES (?, "lead", "Capacitaciones", ?, ?, ?, ?, ?, ?, "Academia / Capacitaciones", "Nuevo", 0, ?)'
                );
                foreach ($syncTrLeads as $stl) {
                    $insTr->execute([
                        'LED-' . random_int(100, 9999),
                        trim($stl['first_name'] . ' ' . $stl['last_name']),
                        $stl['company'] ?: 'Particular',
                        $stl['email'],
                        $stl['phone'],
                        'Inscripción: ' . $stl['training_title'],
                        'Cargo: ' . ($stl['job_role'] ?: 'Participante'),
                        $stl['created_at']
                    ]);
                }
            }
        } catch (Throwable $syncErr) {
            // No bloquear bootstrap ante errores menores de sincronización histórica
        }

        $lmStmt = $pdo->query('SELECT * FROM leads_messages ORDER BY created_at DESC');
        foreach ($lmStmt->fetchAll() as $row) {
            $assignedTo = trim((string)($row['assigned_to'] ?? '')) ?: 'Por asignar';
            $followUpAt = onfireFormatDatetimeLocal($row['follow_up_at'] ?? null);
            $followUpNote = (string)($row['follow_up_note'] ?? '');
            $followUpDone = (bool)($row['follow_up_done'] ?? 0);

            if ($row['kind'] === 'lead') {
                $response['leads'][] = [
                    'id' => $row['id'],
                    'date' => date('d/m/Y', strtotime($row['created_at'])),
                    'name' => $row['name'],
                    'company' => $row['company'],
                    'email' => $row['email'],
                    'phone' => $row['phone'],
                    'topic' => $row['topic'] ?: $row['message'],
                    'source' => $row['source'],
                    'status' => $row['status'],
                    'assignedTo' => $assignedTo,
                    'followUpAt' => $followUpAt,
                    'followUpNote' => $followUpNote,
                    'followUpDone' => $followUpDone
                ];
            } else {
                $response['messages'][] = [
                    'id' => $row['id'],
                    'from' => $row['name'],
                    'company' => $row['company'],
                    'email' => $row['email'],
                    'phone' => $row['phone'],
                    'reason' => $row['reason'],
                    'subject' => $row['topic'] ?: $row['reason'],
                    'message' => $row['message'],
                    'source' => $row['source'],
                    'status' => $row['status'] ?: ((int)$row['unread'] ? 'Nuevo' : 'Leído'),
                    'date' => date('d/m/Y H:i', strtotime($row['created_at'])),
                    'unread' => (bool)$row['unread'],
                    'assignedTo' => $assignedTo,
                    'followUpAt' => $followUpAt,
                    'followUpNote' => $followUpNote,
                    'followUpDone' => $followUpDone
                ];
            }
        }

        $mediaRows = $pdo->query('SELECT * FROM media_files ORDER BY created_at DESC')->fetchAll();
        $response['media'] = array_map(static function ($m) {
            $kb = max(1, round(((int)$m['file_size']) / 1024, 1));
            return [
                'id' => $m['id'],
                'name' => $m['original_name'],
                'fileName' => $m['file_name'],
                'type' => strtoupper(pathinfo($m['file_name'], PATHINFO_EXTENSION)),
                'mime' => $m['mime_type'],
                'size' => $kb . ' KB',
                'path' => $m['file_url'],
                'folder' => $m['folder'],
                'createdAt' => $m['created_at']
            ];
        }, $mediaRows);

        $actRows = $pdo->query('SELECT * FROM activity_logs ORDER BY created_at DESC LIMIT 50')->fetchAll();
        $response['activity'] = array_map(static function ($a) {
            return [
                'id' => $a['id'],
                'admin' => $a['admin_name'],
                'action' => $a['action_text'],
                'ip' => $a['ip_address'],
                'date' => date('d/m/Y H:i', strtotime($a['created_at']))
            ];
        }, $actRows);
    } else {
        // Cliente autenticado: solo sus propios pedidos y cotizaciones
        $email = strtolower(trim((string)($user['email'] ?? '')));
        $ordStmt = $pdo->prepare('SELECT * FROM orders WHERE LOWER(customer_email) = ? ORDER BY id DESC');
        $ordStmt->execute([$email]);
        $response['orders'] = array_map('formatOrderRow', $ordStmt->fetchAll());

        $quoteStmt = $pdo->prepare('SELECT * FROM quotes WHERE LOWER(email) = ? ORDER BY id DESC');
        $quoteStmt->execute([$email]);
        $response['quotes'] = array_map('formatQuoteRow', $quoteStmt->fetchAll());

        $myTrStmt = $pdo->prepare(
            'SELECT tr.id AS reg_id, tr.created_at AS reg_date, tr.company AS reg_company, tr.job_role AS reg_role, t.*
             FROM training_registrations tr
             LEFT JOIN trainings t ON t.id = tr.training_id
             WHERE LOWER(tr.email) = ?
             ORDER BY tr.created_at DESC'
        );
        $myTrStmt->execute([$email]);
        foreach ($myTrStmt->fetchAll() as $trRow) {
            $formatted = !empty($trRow['title']) ? formatTrainingRow($trRow) : ['id' => $trRow['training_id'], 'title' => 'Capacitación OnFire', 'date' => '', 'time' => '', 'modality' => 'Guayaquil', 'duration' => ''];
            $formatted['registeredAt'] = date('d/m/Y H:i', strtotime((string)$trRow['reg_date']));
            $response['myTrainings'][] = $formatted;
        }
    }
}

jsonResponse($response);
