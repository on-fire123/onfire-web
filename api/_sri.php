<?php
/**
 * ONFIRE ECUADOR - FACTURACIÓN ELECTRÓNICA SRI (ECUADOR)
 * Clave de acceso (49 dígitos con Módulo 11), XML Factura v1.1.0 y verificación SOAP/WSDL SRI.
 */

declare(strict_types=1);

function sriConfigPath(): string
{
    return __DIR__ . '/../config/sri.php';
}

function getSriConfig(): array
{
    $defaults = [
        'environment' => '1', // '1' = Pruebas (celcer.sri.gob.ec), '2' = Producción (cel.sri.gob.ec)
        'establishment' => '001',
        'emissionPoint' => '001',
        'accountingRequired' => 'SI',
        'signatureProvider' => 'Security Data',
        'signatureExpiry' => '2028',
        'lastCheckAt' => null
    ];

    $path = sriConfigPath();
    if (file_exists($path)) {
        $loaded = require $path;
        if (is_array($loaded)) {
            return array_merge($defaults, $loaded);
        }
    }

    return $defaults;
}

function saveSriConfig(array $cfg): bool
{
    $current = getSriConfig();
    $merged = array_merge($current, $cfg);
    $content = "<?php\n/**\n * Configuración privada de Facturación Electrónica SRI (no subir a Git).\n */\n\nreturn " . var_export($merged, true) . ";\n";
    return file_put_contents(sriConfigPath(), $content, LOCK_EX) !== false;
}

function sriWsdlEndpoints(string $env): array
{
    $host = $env === '2' ? 'cel.sri.gob.ec' : 'celcer.sri.gob.ec';
    return [
        'host' => $host,
        'reception' => "https://$host/comprobantes-electronicos-ws/RecepcionComprobantesOffline?wsdl",
        'authorization' => "https://$host/comprobantes-electronicos-ws/AutorizacionComprobantesOffline?wsdl"
    ];
}

function sriCheckWebServices(string $env = '1'): array
{
    $urls = sriWsdlEndpoints($env);
    if (!function_exists('curl_init')) {
        return ['ok' => false, 'status' => 0, 'latencyMs' => 0, 'endpoint' => $urls['reception'], 'error' => 'cURL no disponible'];
    }

    $ch = curl_init($urls['reception']);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 8,
        CURLOPT_SSL_VERIFYPEER => true
    ]);

    $start = microtime(true);
    $raw = curl_exec($ch);
    $latencyMs = (int)round((microtime(true) - $start) * 1000);
    $status = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $err = curl_error($ch);
    curl_close($ch);

    $ok = ($raw !== false && $status >= 200 && $status < 400 && stripos((string)$raw, 'RecepcionComprobantesOffline') !== false);
    return [
        'ok' => $ok,
        'status' => $status,
        'latencyMs' => $latencyMs,
        'endpoint' => $urls['reception'],
        'error' => $ok ? null : ($err ?: ('Respuesta HTTP ' . $status . ' del SRI'))
    ];
}

function sriModulo11(string $digits48): string
{
    $factor = 2;
    $sum = 0;
    for ($i = strlen($digits48) - 1; $i >= 0; $i--) {
        $sum += ((int)$digits48[$i]) * $factor;
        $factor = $factor === 7 ? 2 : ($factor + 1);
    }
    $check = 11 - ($sum % 11);
    if ($check === 11) {
        return '0';
    }
    if ($check === 10) {
        return '1';
    }
    return (string)$check;
}

function sriNormalizeRuc(string $ruc): string
{
    $digits = preg_replace('/[^0-9]/', '', $ruc) ?: '';
    return str_pad(substr($digits !== '' ? $digits : '0992345678001', 0, 13), 13, '0', STR_PAD_RIGHT);
}

function sriOrderSequential(array $order): string
{
    $numDigits = preg_replace('/[^0-9]/', '', (string)($order['orderNumber'] ?? '1')) ?: '1';
    return str_pad(substr($numDigits, -9), 9, '0', STR_PAD_LEFT);
}

function sriGenerateAccessKey(array $order, array $company, array $sriCfg): string
{
    $dateStr = date('dmY');
    if (!empty($order['date']) && preg_match('/(\d{2})\/(\d{2})\/(\d{4})/', (string)$order['date'], $m)) {
        $dateStr = $m[1] . $m[2] . $m[3];
    }

    $docType = '01'; // 01 = Factura
    $ruc = sriNormalizeRuc((string)($company['ruc'] ?? '0992345678001'));
    $env = ($sriCfg['environment'] ?? '1') === '2' ? '2' : '1';
    $estab = str_pad(preg_replace('/[^0-9]/', '', (string)($sriCfg['establishment'] ?? '001')) ?: '001', 3, '0', STR_PAD_LEFT);
    $pto = str_pad(preg_replace('/[^0-9]/', '', (string)($sriCfg['emissionPoint'] ?? '001')) ?: '001', 3, '0', STR_PAD_LEFT);
    $seq = sriOrderSequential($order);
    $numericCode = str_pad((string)abs(crc32((string)($order['orderNumber'] ?? 'ONF')) % 100000000), 8, '0', STR_PAD_LEFT);
    $emissionType = '1'; // 1 = Emisión normal

    $base48 = $dateStr . $docType . $ruc . $env . $estab . $pto . $seq . $numericCode . $emissionType;
    return $base48 . sriModulo11($base48);
}

function sriBuyerDocCode(string $type, string $id): string
{
    $cleanId = preg_replace('/[^0-9]/', '', $id) ?: '';
    if (stripos($type, 'ruc') !== false || strlen($cleanId) === 13) {
        return '04'; // RUC
    }
    if (stripos($type, 'cédula') !== false || stripos($type, 'cedula') !== false || strlen($cleanId) === 10) {
        return '05'; // Cédula
    }
    if ($cleanId === '9999999999999' || $cleanId === '') {
        return '07'; // Consumidor final
    }
    return '06'; // Pasaporte
}

function sriXmlEscape(string $value): string
{
    return htmlspecialchars($value, ENT_XML1 | ENT_COMPAT, 'UTF-8');
}

function sriBuildInvoiceXml(array $order, array $company, array $sriCfg): array
{
    $accessKey = sriGenerateAccessKey($order, $company, $sriCfg);
    $ruc = sriNormalizeRuc((string)($company['ruc'] ?? '0992345678001'));
    $env = ($sriCfg['environment'] ?? '1') === '2' ? '2' : '1';
    $estab = str_pad(preg_replace('/[^0-9]/', '', (string)($sriCfg['establishment'] ?? '001')) ?: '001', 3, '0', STR_PAD_LEFT);
    $pto = str_pad(preg_replace('/[^0-9]/', '', (string)($sriCfg['emissionPoint'] ?? '001')) ?: '001', 3, '0', STR_PAD_LEFT);
    $seq = sriOrderSequential($order);

    $legalName = (string)($company['legalName'] ?? ($company['name'] ?? 'OnFire Ecuador'));
    $tradeName = (string)($company['name'] ?? $legalName);
    $address = (string)($company['address'] ?? 'Guayaquil, Ecuador');

    $tax = $order['tax'] ?? [];
    $customer = $order['customer'] ?? [];
    $buyerId = trim((string)($tax['id'] ?? '9999999999999')) ?: '9999999999999';
    $buyerType = sriBuyerDocCode((string)($tax['type'] ?? ''), $buyerId);
    $buyerName = trim((string)($tax['name'] ?? '')) ?: trim((string)($customer['firstName'] ?? '') . ' ' . (string)($customer['lastName'] ?? '')) ?: 'CONSUMIDOR FINAL';
    $buyerEmail = (string)($customer['email'] ?? '');

    $issueDate = date('d/m/Y');
    if (!empty($order['date']) && preg_match('/(\d{2}\/\d{2}\/\d{4})/', (string)$order['date'], $m)) {
        $issueDate = $m[1];
    }

    $subtotal = round((float)($order['subtotal'] ?? 0), 2);
    $shippingCost = round((float)($order['shippingCost'] ?? 0), 2);
    $taxes = round((float)($order['taxes'] ?? ($subtotal * 0.15)), 2);
    $total = round((float)($order['total'] ?? ($subtotal + $shippingCost + $taxes)), 2);

    $detailsXml = '';
    foreach (($order['items'] ?? []) as $item) {
        $code = sriXmlEscape((string)($item['id'] ?? 'EQ-ONF'));
        $desc = sriXmlEscape((string)($item['name'] ?? 'Equipo contra incendios'));
        $qty = max(1, (int)($item['quantity'] ?? 1));
        $unitPrice = round((float)($item['price'] ?? 0), 2);
        $lineTotal = round($unitPrice * $qty, 2);
        $lineIva = round($lineTotal * 0.15, 2);
        $detailsXml .= "    <detalle>\n"
            . "      <codigoPrincipal>{$code}</codigoPrincipal>\n"
            . "      <descripcion>{$desc}</descripcion>\n"
            . "      <cantidad>" . number_format($qty, 2, '.', '') . "</cantidad>\n"
            . "      <precioUnitario>" . number_format($unitPrice, 2, '.', '') . "</precioUnitario>\n"
            . "      <descuento>0.00</descuento>\n"
            . "      <precioTotalSinImpuesto>" . number_format($lineTotal, 2, '.', '') . "</precioTotalSinImpuesto>\n"
            . "      <impuestos>\n"
            . "        <impuesto>\n"
            . "          <codigo>2</codigo>\n"
            . "          <codigoPorcentaje>4</codigoPorcentaje>\n"
            . "          <tarifa>15.00</tarifa>\n"
            . "          <baseImponible>" . number_format($lineTotal, 2, '.', '') . "</baseImponible>\n"
            . "          <valor>" . number_format($lineIva, 2, '.', '') . "</valor>\n"
            . "        </impuesto>\n"
            . "      </impuestos>\n"
            . "    </detalle>\n";
    }

    if ($shippingCost > 0) {
        $detailsXml .= "    <detalle>\n"
            . "      <codigoPrincipal>ENVIO-EC</codigoPrincipal>\n"
            . "      <descripcion>Costo de entrega logística</descripcion>\n"
            . "      <cantidad>1.00</cantidad>\n"
            . "      <precioUnitario>" . number_format($shippingCost, 2, '.', '') . "</precioUnitario>\n"
            . "      <descuento>0.00</descuento>\n"
            . "      <precioTotalSinImpuesto>" . number_format($shippingCost, 2, '.', '') . "</precioTotalSinImpuesto>\n"
            . "      <impuestos>\n"
            . "        <impuesto>\n"
            . "          <codigo>2</codigo>\n"
            . "          <codigoPorcentaje>0</codigoPorcentaje>\n"
            . "          <tarifa>0.00</tarifa>\n"
            . "          <baseImponible>" . number_format($shippingCost, 2, '.', '') . "</baseImponible>\n"
            . "          <valor>0.00</valor>\n"
            . "        </impuesto>\n"
            . "      </impuestos>\n"
            . "    </detalle>\n";
    }

    $totalSinImp = number_format($subtotal + $shippingCost, 2, '.', '');
    $subStr = number_format($subtotal, 2, '.', '');
    $shipStr = number_format($shippingCost, 2, '.', '');
    $ivaStr = number_format($taxes, 2, '.', '');
    $totStr = number_format($total, 2, '.', '');

    $xml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
        . "<factura id=\"comprobante\" version=\"1.1.0\">\n"
        . "  <infoTributaria>\n"
        . "    <ambiente>{$env}</ambiente>\n"
        . "    <tipoEmision>1</tipoEmision>\n"
        . "    <razonSocial>" . sriXmlEscape($legalName) . "</razonSocial>\n"
        . "    <nombreComercial>" . sriXmlEscape($tradeName) . "</nombreComercial>\n"
        . "    <ruc>{$ruc}</ruc>\n"
        . "    <claveAcceso>{$accessKey}</claveAcceso>\n"
        . "    <codDoc>01</codDoc>\n"
        . "    <estab>{$estab}</estab>\n"
        . "    <ptoEmi>{$pto}</ptoEmi>\n"
        . "    <secuencial>{$seq}</secuencial>\n"
        . "    <dirMatriz>" . sriXmlEscape($address) . "</dirMatriz>\n"
        . "  </infoTributaria>\n"
        . "  <infoFactura>\n"
        . "    <fechaEmision>{$issueDate}</fechaEmision>\n"
        . "    <dirEstablecimiento>" . sriXmlEscape($address) . "</dirEstablecimiento>\n"
        . "    <obligadoContabilidad>" . sriXmlEscape((string)($sriCfg['accountingRequired'] ?? 'SI')) . "</obligadoContabilidad>\n"
        . "    <tipoIdentificacionComprador>{$buyerType}</tipoIdentificacionComprador>\n"
        . "    <razonSocialComprador>" . sriXmlEscape($buyerName) . "</razonSocialComprador>\n"
        . "    <identificacionComprador>" . sriXmlEscape($buyerId) . "</identificacionComprador>\n"
        . "    <totalSinImpuestos>{$totalSinImp}</totalSinImpuestos>\n"
        . "    <totalDescuento>0.00</totalDescuento>\n"
        . "    <totalConImpuestos>\n"
        . "      <totalImpuesto>\n"
        . "        <codigo>2</codigo>\n"
        . "        <codigoPorcentaje>4</codigoPorcentaje>\n"
        . "        <baseImponible>{$subStr}</baseImponible>\n"
        . "        <valor>{$ivaStr}</valor>\n"
        . "      </totalImpuesto>\n"
        . ($shippingCost > 0 ? "      <totalImpuesto>\n        <codigo>2</codigo>\n        <codigoPorcentaje>0</codigoPorcentaje>\n        <baseImponible>{$shipStr}</baseImponible>\n        <valor>0.00</valor>\n      </totalImpuesto>\n" : '')
        . "    </totalConImpuestos>\n"
        . "    <propina>0.00</propina>\n"
        . "    <importeTotal>{$totStr}</importeTotal>\n"
        . "    <moneda>DOLAR</moneda>\n"
        . "    <pagos>\n"
        . "      <pago>\n"
        . "        <formaPago>20</formaPago>\n"
        . "        <total>{$totStr}</total>\n"
        . "      </pago>\n"
        . "    </pagos>\n"
        . "  </infoFactura>\n"
        . "  <detalles>\n"
        . $detailsXml
        . "  </detalles>\n"
        . "  <infoAdicional>\n"
        . "    <campoAdicional nombre=\"Pedido\">" . sriXmlEscape((string)($order['orderNumber'] ?? '')) . "</campoAdicional>\n"
        . ($buyerEmail !== '' ? "    <campoAdicional nombre=\"Email\">" . sriXmlEscape($buyerEmail) . "</campoAdicional>\n" : '')
        . "  </infoAdicional>\n"
        . "</factura>\n";

    return [
        'accessKey' => $accessKey,
        'sequential' => "$estab-$pto-$seq",
        'environmentLabel' => $env === '2' ? 'PRODUCCIÓN' : 'PRUEBAS',
        'xml' => $xml
    ];
}
