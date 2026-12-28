/**
 * ONFIRE - SISTEMA DE MODALES Y DRAWERS INTERACTIVOS (Light / Slate Design)
 * Incluye: Ficha Técnica Oficial, Registro a Capacitación, Drawer de Carrito (con IVA 15%) y Búsqueda Rápida
 */

import { ONFIRE_DATA } from '../data.js';
import { store } from '../store.js';
import { cartStore } from '../cart.js';
import { authValidators } from '../authValidation.js';
import { toast } from './toast.js';

export const modals = {
  // Convierte logo o imagen del producto a JPEG RGB incrustable en PDF (/DCTDecode)
  rasterizeImageForPdf(src, boxW = 320, boxH = 260, bgColor = '#f4f5f7', fallbackType = 'none') {
    return new Promise((resolve) => {
      const drawFallbackLogo = () => {
        try {
          const c = document.createElement('canvas');
          c.width = 160;
          c.height = 160;
          const ctx = c.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, 160, 160);
          // Escudo/circulo exterior estilo emblema OnFire
          ctx.lineWidth = 10;
          ctx.strokeStyle = '#111827';
          ctx.beginPath();
          ctx.arc(80, 82, 56, Math.PI * 0.72, Math.PI * 1.72);
          ctx.stroke();
          // Llama principal roja/naranja
          ctx.fillStyle = '#dc2626';
          ctx.beginPath();
          ctx.moveTo(46, 86);
          ctx.quadraticCurveTo(64, 48, 114, 22);
          ctx.quadraticCurveTo(106, 56, 82, 74);
          ctx.quadraticCurveTo(104, 74, 114, 62);
          ctx.quadraticCurveTo(110, 96, 84, 108);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath();
          ctx.moveTo(84, 108);
          ctx.quadraticCurveTo(116, 104, 128, 70);
          ctx.quadraticCurveTo(130, 118, 92, 134);
          ctx.quadraticCurveTo(62, 140, 64, 116);
          ctx.closePath();
          ctx.fill();
          const dataUrl = c.toDataURL('image/jpeg', 0.92);
          const bin = atob(dataUrl.split(',')[1]);
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          resolve({ bytes, width: c.width, height: c.height });
        } catch (e) {
          resolve(null);
        }
      };

      if (!src) {
        if (fallbackType === 'logo') return drawFallbackLogo();
        return resolve(null);
      }

      const img = new Image();
      img.crossOrigin = 'anonymous';
      const timer = setTimeout(() => {
        if (fallbackType === 'logo') drawFallbackLogo();
        else resolve(null);
      }, 2500);

      img.onload = () => {
        clearTimeout(timer);
        try {
          const canvas = document.createElement('canvas');
          canvas.width = boxW;
          canvas.height = boxH;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = bgColor;
          ctx.fillRect(0, 0, boxW, boxH);

          const natW = img.naturalWidth || img.width || boxW;
          const natH = img.naturalHeight || img.height || boxH;
          const pad = fallbackType === 'logo' ? 4 : 20;
          const availW = boxW - pad * 2;
          const availH = boxH - pad * 2;
          const scale = Math.min(availW / natW, availH / natH);
          const drawW = natW * scale;
          const drawH = natH * scale;
          const dx = (boxW - drawW) / 2;
          const dy = (boxH - drawH) / 2;

          ctx.drawImage(img, dx, dy, drawW, drawH);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
          const bin = atob(dataUrl.split(',')[1]);
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          resolve({ bytes, width: boxW, height: boxH });
        } catch (err) {
          if (fallbackType === 'logo') drawFallbackLogo();
          else resolve(null);
        }
      };

      img.onerror = () => {
        clearTimeout(timer);
        if (fallbackType === 'logo') drawFallbackLogo();
        else resolve(null);
      };

      img.src = src;
    });
  },

  // Generador PDF 1.4 estilo hoja técnica industrial (Bosch / Detnov / Siemens) con logo y foto
  async buildTechSheetPdfBlob(product) {
    const cleanText = (val) => String(val || '')
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'")
      .replace(/[—–]/g, '-')
      .replace(/✓/g, '-')
      .replace(/\s+/g, ' ')
      .trim();

    const toWinAnsiBytes = (str) => {
      const s = cleanText(str);
      const out = [];
      for (let i = 0; i < s.length; i++) {
        const code = s.charCodeAt(i);
        if (code === 0x2022) { out.push(0x95); continue; }
        if (code === 0x20AC) { out.push(0x80); continue; }
        if (code >= 0x20 && code <= 0x7E) {
          if (code === 0x28 || code === 0x29 || code === 0x5C) out.push(0x5C);
          out.push(code);
        } else if (code >= 0xA0 && code <= 0xFF) {
          out.push(code);
        } else {
          out.push(0x2D);
        }
      }
      return out;
    };

    const strToAsciiBytes = (str) => {
      const bytes = new Uint8Array(str.length);
      for (let i = 0; i < str.length; i++) bytes[i] = str.charCodeAt(i) & 0xFF;
      return bytes;
    };

    const concatBytes = (arrays) => {
      const total = arrays.reduce((sum, a) => sum + a.length, 0);
      const res = new Uint8Array(total);
      let pos = 0;
      for (const a of arrays) {
        res.set(a, pos);
        pos += a.length;
      }
      return res;
    };

    const wrapText = (text, maxChars) => {
      const words = cleanText(text).split(' ').filter(Boolean);
      const lines = [];
      let line = '';
      for (const w of words) {
        if (!line) {
          line = w;
        } else if ((line.length + 1 + w.length) <= maxChars) {
          line += ' ' + w;
        } else {
          lines.push(line);
          line = w;
        }
      }
      if (line) lines.push(line);
      return lines.length ? lines : [''];
    };

    // Rasterizar logo OnFire e imagen del equipo en paralelo
    const [logoImg, prodImg] = await Promise.all([
      this.rasterizeImageForPdf('assets/images/logo-emblem.png', 160, 160, '#ffffff', 'logo'),
      this.rasterizeImageForPdf(product.thumbnail || 'assets/images/products/detnov-dod-220.jpg', 340, 260, '#f4f5f7', 'none')
    ]);

    const pagesCmds = [];
    let cmds = [];
    let y = 785;

    const pushPdfText = (x, posY, text, font = 'F1', size = 10, rgb = [0.09, 0.11, 0.14]) => {
      const textBytes = toWinAnsiBytes(text);
      const prefix = `BT /${font} ${size} Tf ${rgb[0]} ${rgb[1]} ${rgb[2]} rg 1 0 0 1 ${x} ${posY.toFixed(1)} Tm (`;
      const suffix = `) Tj ET\n`;
      const b = new Uint8Array(prefix.length + textBytes.length + suffix.length);
      for (let i = 0; i < prefix.length; i++) b[i] = prefix.charCodeAt(i);
      for (let i = 0; i < textBytes.length; i++) b[prefix.length + i] = textBytes[i];
      for (let i = 0; i < suffix.length; i++) b[prefix.length + textBytes.length + i] = suffix.charCodeAt(i);
      cmds.push(b);
    };

    const pushAsciiCmd = (s) => cmds.push(strToAsciiBytes(s));

    const skuCode = (product.id || 'ONFIRE').toUpperCase();

    const startPage = (isFirst = false) => {
      cmds = [];
      // Barra superior corporativa roja Bosch/OnFire
      pushAsciiCmd('0.86 0.15 0.15 rg 36 814 523 3.5 re f\n');

      // Logo gráfico a la izquierda + Nombre de empresa
      if (logoImg) {
        pushAsciiCmd(`q 30 0 0 30 36 774 cm /ImLogo Do Q\n`);
      }
      const brandTextX = logoImg ? 73 : 36;
      pushPdfText(brandTextX, 791, 'ON', 'F2', 13, [0.05, 0.07, 0.10]);
      pushPdfText(brandTextX + 21, 791, 'FIRE', 'F2', 13, [0.86, 0.15, 0.15]);
      pushPdfText(brandTextX, 779, 'PROTECT  |  SISTEMAS CONTRA INCENDIOS', 'F1', 7.2, [0.42, 0.46, 0.52]);

      // Bloque derecho estructurado estilo hoja técnica europea (Bosch/Detnov)
      pushAsciiCmd('0.96 0.97 0.98 rg 388 773 171 33 re f\n');
      pushAsciiCmd('0.86 0.88 0.91 RG 0.6 w 388 773 171 33 re S\n');
      pushPdfText(396, 794, 'FICHA T\u00c9CNICA OFICIAL', 'F2', 8, [0.06, 0.08, 0.11]);
      pushPdfText(396, 781, `REF: ${skuCode}`, 'F2', 8.5, [0.86, 0.15, 0.15]);

      // Línea base del encabezado
      pushAsciiCmd('0.84 0.87 0.90 RG 0.8 w 36 765 m 559 765 l S\n');
      y = isFirst ? 746 : 744;
    };

    const ensureSpace = (needed) => {
      if (y - needed < 66) {
        pagesCmds.push(cmds);
        startPage(false);
      }
    };

    const drawSectionHeader = (label) => {
      ensureSpace(32);
      pushAsciiCmd(`0.86 0.15 0.15 rg 36 ${(y - 1).toFixed(1)} 3 10 re f\n`);
      pushPdfText(44, y, label, 'F2', 9.5, [0.05, 0.07, 0.10]);
      y -= 7;
      pushAsciiCmd(`0.85 0.88 0.91 RG 0.7 w 36 ${y.toFixed(1)} m 559 ${y.toFixed(1)} l S\n`);
      y -= 14;
    };

    startPage(true);

    // ZONA OVERVIEW: Imagen del equipo a la izquierda + Título/Descripción a la derecha
    const imgBoxW = 148;
    const imgBoxH = 116;
    const heroTopY = y + 8;

    if (prodImg) {
      pushAsciiCmd(`0.96 0.965 0.975 rg 36 ${(heroTopY - imgBoxH).toFixed(1)} ${imgBoxW} ${imgBoxH} re f\n`);
      pushAsciiCmd(`0.86 0.88 0.91 RG 0.6 w 36 ${(heroTopY - imgBoxH).toFixed(1)} ${imgBoxW} ${imgBoxH} re S\n`);
      pushAsciiCmd(`q ${(imgBoxW - 12)} 0 0 ${(imgBoxH - 12)} 42 ${(heroTopY - imgBoxH + 6).toFixed(1)} cm /ImProd Do Q\n`);
    }

    const infoX = prodImg ? 200 : 36;
    const titleMaxChars = prodImg ? 42 : 60;
    const descMaxChars = prodImg ? 64 : 94;

    let rightY = y;
    pushPdfText(infoX, rightY, `${(product.brand || 'OnFire').toUpperCase()}  |  ${product.categoryName || product.category || ''}`, 'F2', 8.5, [0.86, 0.15, 0.15]);
    rightY -= 18;

    const titleLines = wrapText(product.name || '', titleMaxChars);
    for (const tl of titleLines) {
      pushPdfText(infoX, rightY, tl, 'F2', 14.5, [0.05, 0.07, 0.10]);
      rightY -= 18;
    }
    rightY -= 2;

    const desc = product.description || product.shortDescription || '';
    if (desc) {
      const descLines = wrapText(desc, descMaxChars);
      for (const dl of descLines) {
        pushPdfText(infoX, rightY, dl, 'F1', 8.8, [0.28, 0.32, 0.38]);
        rightY -= 12.2;
      }
    }

    // Franja exclusivamente técnica (fabricante + normativa/aprobaciones)
    rightY -= 6;
    const certSpec = (product.specifications || []).find(s => /norma|aprobaci|certific/i.test(s.label || ''));
    const techSummary = certSpec
      ? `Fabricante: ${product.brand || 'OnFire'}   |   ${certSpec.label}: ${certSpec.value}`
      : `Fabricante: ${product.brand || 'OnFire'}   |   L\u00ednea: ${product.categoryName || product.category || ''}`;
    const boxW = prodImg ? (559 - infoX) : 523;
    const summaryLines = wrapText(techSummary, 66);
    const boxH = summaryLines.length * 11 + 8;
    pushAsciiCmd(`0.95 0.96 0.98 rg ${infoX} ${(rightY - boxH + 12).toFixed(1)} ${boxW} ${boxH.toFixed(1)} re f\n`);
    pushAsciiCmd(`0.86 0.88 0.91 RG 0.5 w ${infoX} ${(rightY - boxH + 12).toFixed(1)} ${boxW} ${boxH.toFixed(1)} re S\n`);
    for (const sl of summaryLines) {
      pushPdfText(infoX + 8, rightY, sl, 'F2', 7.8, [0.15, 0.20, 0.28]);
      rightY -= 11;
    }
    rightY -= 6;

    y = Math.min(heroTopY - imgBoxH - 22, rightY - 10);

    // ZONA 2: CARACTERÍSTICAS PRINCIPALES (Grid modular de 2 columnas estilo Bosch/Siemens)
    const features = product.features || [];
    if (features.length > 0) {
      drawSectionHeader('CARACTER\u00cdSTICAS PRINCIPALES');
      for (let i = 0; i < features.length; i += 2) {
        const leftLines = wrapText(features[i], 43);
        const rightLines = features[i + 1] ? wrapText(features[i + 1], 43) : [];
        const blockLines = Math.max(leftLines.length, rightLines.length);
        const blockH = blockLines * 11.5 + 5;
        ensureSpace(blockH);

        // Cuadrito rojo indicador en columna izquierda
        pushAsciiCmd(`0.86 0.15 0.15 rg 38 ${(y + 1.5).toFixed(1)} 3.5 3.5 re f\n`);
        let ly = y;
        for (const ll of leftLines) {
          pushPdfText(47, ly, ll, 'F1', 8.5, [0.20, 0.24, 0.30]);
          ly -= 11.5;
        }

        if (rightLines.length > 0) {
          pushAsciiCmd(`0.86 0.15 0.15 rg 304 ${(y + 1.5).toFixed(1)} 3.5 3.5 re f\n`);
          let ry = y;
          for (const rl of rightLines) {
            pushPdfText(313, ry, rl, 'F1', 8.5, [0.20, 0.24, 0.30]);
            ry -= 11.5;
          }
        }
        y -= blockH;
      }
      y -= 10;
    }

    // ZONA 3: ESPECIFICACIONES TÉCNICAS CERTIFICADAS (Tabla de alta legibilidad con cabecera oscura)
    const specifications = product.specifications || [];
    if (specifications.length > 0) {
      drawSectionHeader('ESPECIFICACIONES T\u00c9CNICAS CERTIFICADAS');

      // Cabecera de tabla
      ensureSpace(36);
      pushAsciiCmd(`0.07 0.09 0.13 rg 36 ${(y - 6).toFixed(1)} 523 18 re f\n`);
      pushPdfText(44, y, 'PAR\u00c1METRO', 'F2', 8, [1, 1, 1]);
      pushPdfText(224, y, 'ESPECIFICACI\u00d3N', 'F2', 8, [1, 1, 1]);
      y -= 20;

      specifications.forEach((spec, idx) => {
        const labelLines = wrapText(spec.label || '', 30);
        const valLines = wrapText(spec.value || '', 58);
        const rowLines = Math.max(labelLines.length, valLines.length);
        const rowH = rowLines * 12 + 7;
        ensureSpace(rowH + 4);

        if (idx % 2 === 0) {
          pushAsciiCmd(`0.965 0.97 0.98 rg 36 ${(y - rowH + 9).toFixed(1)} 523 ${rowH.toFixed(1)} re f\n`);
        }
        let rowY = y;
        for (let r = 0; r < rowLines; r++) {
          if (labelLines[r]) pushPdfText(44, rowY, labelLines[r], 'F2', 8.3, [0.32, 0.37, 0.44]);
          if (valLines[r]) pushPdfText(224, rowY, valLines[r], 'F1', 8.5, [0.06, 0.08, 0.12]);
          rowY -= 12;
        }
        y -= rowH;
        pushAsciiCmd(`0.89 0.91 0.94 RG 0.4 w 36 ${(y + 9).toFixed(1)} m 559 ${(y + 9).toFixed(1)} l S\n`);
      });
      y -= 10;
    }

    // ZONA 4: APLICACIONES RECOMENDADAS
    const applications = product.applications || [];
    if (applications.length > 0) {
      drawSectionHeader('APLICACIONES RECOMENDADAS');
      for (const app of applications) {
        const aLines = wrapText(app, 88);
        ensureSpace(aLines.length * 12 + 4);
        pushAsciiCmd(`0.07 0.09 0.13 rg 38 ${(y + 1.5).toFixed(1)} 3 3 re f\n`);
        for (const al of aLines) {
          pushPdfText(47, y, al, 'F1', 8.5, [0.20, 0.24, 0.30]);
          y -= 12;
        }
      }
    }

    pagesCmds.push(cmds);

    // Pie de página corporativo en todas las hojas
    const totalPages = pagesCmds.length;
    const finalizedStreams = pagesCmds.map((pageArr, pIdx) => {
      const fCmds = [...pageArr];
      fCmds.push(strToAsciiBytes('0.86 0.88 0.91 RG 0.6 w 36 48 m 559 48 l S\n'));
      const leftFooter = `OnFire Protect Ecuador  |  ${ONFIRE_DATA.company.location}  |  ${ONFIRE_DATA.company.email}  |  ${ONFIRE_DATA.company.phone}`;
      const rightFooter = `P\u00e1g. ${pIdx + 1} de ${totalPages}`;
      const buildFooterText = (x, py, txt, f, sz) => {
        const tb = toWinAnsiBytes(txt);
        const pre = `BT /${f} ${sz} Tf 0.45 0.48 0.54 rg 1 0 0 1 ${x} ${py} Tm (`;
        const suf = `) Tj ET\n`;
        const b = new Uint8Array(pre.length + tb.length + suf.length);
        for (let i = 0; i < pre.length; i++) b[i] = pre.charCodeAt(i);
        for (let i = 0; i < tb.length; i++) b[pre.length + i] = tb[i];
        for (let i = 0; i < suf.length; i++) b[pre.length + tb.length + i] = suf.charCodeAt(i);
        return b;
      };
      fCmds.push(buildFooterText(36, 35, leftFooter, 'F1', 7.3));
      fCmds.push(buildFooterText(522, 35, rightFooter, 'F1', 7.3));
      return concatBytes(fCmds);
    });

    // Ensamblado de objetos PDF 1.4
    // 1 Catalog, 2 Pages, 3 Helvetica, 4 Helvetica-Bold, optional 5 ImLogo, optional 6 ImProd, then Pages+Contents
    const objects = [];
    objects.push(strToAsciiBytes(`1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`));

    let nextObj = 5;
    let logoObjNum = null;
    let prodObjNum = null;
    if (logoImg) { logoObjNum = nextObj++; }
    if (prodImg) { prodObjNum = nextObj++; }

    const pageObjNums = [];
    for (let i = 0; i < finalizedStreams.length; i++) {
      pageObjNums.push(nextObj);
      nextObj += 2;
    }

    objects.push(strToAsciiBytes(`2 0 obj\n<< /Type /Pages /Kids [${pageObjNums.map(n => `${n} 0 R`).join(' ')}] /Count ${pageObjNums.length} >>\nendobj\n`));
    objects.push(strToAsciiBytes(`3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n`));
    objects.push(strToAsciiBytes(`4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n`));

    if (logoImg) {
      objects.push(concatBytes([
        strToAsciiBytes(`${logoObjNum} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${logoImg.width} /Height ${logoImg.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${logoImg.bytes.length} >>\nstream\n`),
        logoImg.bytes,
        strToAsciiBytes(`\nendstream\nendobj\n`)
      ]));
    }
    if (prodImg) {
      objects.push(concatBytes([
        strToAsciiBytes(`${prodObjNum} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${prodImg.width} /Height ${prodImg.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${prodImg.bytes.length} >>\nstream\n`),
        prodImg.bytes,
        strToAsciiBytes(`\nendstream\nendobj\n`)
      ]));
    }

    const xObjectEntries = [];
    if (logoObjNum) xObjectEntries.push(`/ImLogo ${logoObjNum} 0 R`);
    if (prodObjNum) xObjectEntries.push(`/ImProd ${prodObjNum} 0 R`);
    const xObjectDict = xObjectEntries.length ? `/XObject << ${xObjectEntries.join(' ')} >>` : '';

    for (let i = 0; i < finalizedStreams.length; i++) {
      const pNum = pageObjNums[i];
      const cNum = pNum + 1;
      const streamBytes = finalizedStreams[i];
      objects.push(strToAsciiBytes(`${pNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> ${xObjectDict} >> /Contents ${cNum} 0 R >>\nendobj\n`));
      objects.push(concatBytes([
        strToAsciiBytes(`${cNum} 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n`),
        streamBytes,
        strToAsciiBytes(`endstream\nendobj\n`)
      ]));
    }

    const header = strToAsciiBytes('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    const chunks = [header];
    const offsets = [0];
    let byteOffset = header.length;

    for (const objBytes of objects) {
      offsets.push(byteOffset);
      chunks.push(objBytes);
      byteOffset += objBytes.length;
    }

    const xrefStart = byteOffset;
    let xref = `xref\n0 ${offsets.length}\n0000000000 65535 f \n`;
    for (let i = 1; i < offsets.length; i++) {
      xref += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
    }
    xref += `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
    chunks.push(strToAsciiBytes(xref));

    return new Blob(chunks, { type: 'application/pdf' });
  },

  async downloadTechSheetPdf(product) {
    if (!product) return;
    if (product.datasheetUrl && (product.datasheetUrl.startsWith('uploads/') || product.datasheetUrl.startsWith('http'))) {
      const a = document.createElement('a');
      a.href = product.datasheetUrl;
      a.download = `Ficha-Tecnica-${(product.id || 'onfire').toUpperCase()}.pdf`;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }

    const blob = await this.buildTechSheetPdfBlob(product);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Ficha-Tecnica-${(product.id || 'onfire').toUpperCase()}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);

    toast.show({
      title: 'Ficha técnica descargada',
      message: `Se descargó Ficha-Tecnica-${(product.id || 'onfire').toUpperCase()}.pdf`,
      type: 'success'
    });
  },

  // 1. FICHA TÉCNICA MODAL
  openTechSheet(product) {
    if (!product) return;
    const modalId = 'modal-tech-sheet';
    let container = document.getElementById(modalId);
    if (!container) {
      container = document.createElement('div');
      container.id = modalId;
      document.body.appendChild(container);
    }

    const features = product.features || [];
    const specifications = product.specifications || [];
    const applications = product.applications || [];

    container.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-neutral-950/60 backdrop-blur-sm transition-opacity duration-300';
    container.innerHTML = `
      <div class="relative w-full max-w-3xl max-h-[90vh] bg-white border border-neutral-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200 text-neutral-900">
        <!-- Sheet Header Bar -->
        <div id="tech-sheet-modal-bar" class="p-4 sm:px-6 bg-white border-b border-neutral-200 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-red-50 text-red-600 border border-red-200 flex items-center justify-center font-black">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
            </div>
            <div>
              <h3 class="text-sm sm:text-base font-bold text-neutral-900">Ficha Técnica Oficial · ${store.escapeHtml(product.brand)}</h3>
              <p class="text-[11px] text-neutral-500">Documento técnico de especificaciones · OnFire Guayaquil</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" id="tech-sheet-download-btn" class="px-3.5 py-1.5 rounded-lg bg-neutral-900 hover:bg-red-600 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
              <span>Descargar PDF</span>
            </button>
            <button type="button" id="tech-sheet-print-btn" class="px-3 py-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-xs font-semibold text-neutral-700 hover:text-neutral-900 border border-neutral-200 flex items-center gap-1.5 transition-colors cursor-pointer">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4H7v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
              <span>Imprimir</span>
            </button>
            <button type="button" id="tech-sheet-close-btn" class="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
        </div>

        <!-- Sheet Content Body -->
        <div id="printable-tech-sheet" class="p-6 sm:p-8 overflow-y-auto space-y-5 text-neutral-700 text-xs sm:text-sm bg-white border-t-[3px] border-red-600">
          <div class="flex items-start justify-between pb-4 border-b border-neutral-200 gap-4">
            <div class="flex items-center gap-3">
              <img src="assets/images/logo-emblem.png" alt="OnFire Protect" class="w-9 h-9 object-contain shrink-0" />
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-lg font-black text-neutral-950 tracking-tight">ON <span class="text-red-600">FIRE</span></span>
                  <span class="text-[9px] uppercase font-bold tracking-[0.2em] text-neutral-500">PROTECT</span>
                </div>
                <p class="text-[11px] text-neutral-500">Sistemas Contra Incendios · Guayaquil, Ecuador</p>
              </div>
            </div>
            <div class="px-3 py-2 rounded-lg bg-[#f8fafc] border border-neutral-200 text-right shrink-0">
              <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block">Ficha Técnica Oficial</span>
              <span class="text-xs font-mono font-bold text-red-600 block">${store.escapeHtml((product.id || '').toUpperCase())}</span>
            </div>
          </div>

          <div class="print-hero-row grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div class="md:col-span-1 flex justify-center bg-[#f4f5f7] p-6 rounded-xl border border-neutral-200">
              <img src="${store.safeUrl(product.thumbnail, 'assets/images/products/detnov-dod-220.jpg')}" alt="${store.escapeHtml(product.name)}" class="max-h-40 w-auto object-contain" />
            </div>
            <div class="md:col-span-2 space-y-2.5">
              <div class="flex items-center gap-2 text-xs">
                <span class="font-bold text-red-600 uppercase">${store.escapeHtml(product.brand)}</span>
                <span class="text-neutral-300">|</span>
                <span class="text-neutral-500 font-medium">${store.escapeHtml(product.categoryName || product.category)}</span>
              </div>
              <h2 class="text-lg sm:text-xl font-black text-neutral-950 leading-tight">${store.escapeHtml(product.name)}</h2>
              <p class="text-neutral-600 text-xs sm:text-sm leading-relaxed">${store.escapeHtml(product.description)}</p>
            </div>
          </div>

          ${features.length > 0 ? `
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-neutral-900 pb-1.5 mb-3 border-b border-neutral-200 flex items-center gap-2">
                <span class="w-1 h-3.5 bg-red-600 inline-block"></span>
                Características Principales
              </h4>
              <ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
                ${features.map(f => `
                  <li class="flex items-start gap-2.5 py-0.5">
                    <span class="w-1.5 h-1.5 bg-red-600 mt-1.5 shrink-0 inline-block"></span>
                    <span class="text-neutral-700 leading-snug">${store.escapeHtml(f)}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : ''}

          ${specifications.length > 0 ? `
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-neutral-900 pb-1.5 mb-3 border-b border-neutral-200 flex items-center gap-2">
                <span class="w-1 h-3.5 bg-red-600 inline-block"></span>
                Especificaciones Técnicas Certificadas
              </h4>
              <div class="overflow-x-auto rounded-lg border border-neutral-200 bg-white">
                <table class="w-full text-left text-xs">
                  <thead>
                    <tr class="bg-neutral-950 text-white">
                      <th class="py-2 px-4 font-semibold uppercase tracking-wider text-[11px] w-1/3">Parámetro</th>
                      <th class="py-2 px-4 font-semibold uppercase tracking-wider text-[11px]">Especificación</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${specifications.map((spec, i) => `
                      <tr class="${i % 2 === 0 ? 'bg-[#f8fafc]' : 'bg-white'} border-b border-neutral-100 last:border-0">
                        <td class="py-2.5 px-4 font-semibold text-neutral-500">${store.escapeHtml(spec.label)}</td>
                        <td class="py-2.5 px-4 text-neutral-900 font-medium">${store.escapeHtml(spec.value)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          ` : ''}

          ${applications.length > 0 ? `
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-neutral-900 pb-1.5 mb-2.5 border-b border-neutral-200 flex items-center gap-2">
                <span class="w-1 h-3.5 bg-neutral-900 inline-block"></span>
                Aplicaciones Recomendadas
              </h4>
              <ul class="space-y-1.5 text-xs text-neutral-700">
                ${applications.map(app => `
                  <li class="flex items-start gap-2.5">
                    <span class="w-1.5 h-1.5 bg-neutral-800 mt-1.5 shrink-0 inline-block"></span>
                    <span>${store.escapeHtml(app)}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : ''}

          <div class="pt-4 border-t border-neutral-200 flex flex-col sm:flex-row items-start sm:items-center justify-between text-[11px] text-neutral-500 gap-2">
            <span>OnFire Protect Ecuador · ${store.escapeHtml(ONFIRE_DATA.company.location)}</span>
            <span>${store.escapeHtml(ONFIRE_DATA.company.email)} · ${store.escapeHtml(ONFIRE_DATA.company.phone)}</span>
          </div>
        </div>
      </div>
    `;

    document.getElementById('tech-sheet-close-btn').addEventListener('click', () => {
      container.remove();
    });
    container.addEventListener('click', (e) => {
      if (e.target === container) container.remove();
    });

    document.getElementById('tech-sheet-download-btn').addEventListener('click', () => {
      this.downloadTechSheetPdf(product);
    });

    document.getElementById('tech-sheet-print-btn').addEventListener('click', () => {
      window.print();
    });
  },

  // 2. MODAL DE INSCRIPCIÓN A CAPACITACIÓN
  openTrainingModal(training) {
    if (!training) return;
    const modalId = 'modal-training-reg';
    let container = document.getElementById(modalId);
    if (!container) {
      container = document.createElement('div');
      container.id = modalId;
      document.body.appendChild(container);
    }

    container.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-neutral-950/60 backdrop-blur-sm transition-opacity duration-300';
    container.innerHTML = `
      <div class="relative w-full max-w-lg max-h-[90vh] bg-white border border-neutral-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200 text-neutral-900">
        <!-- Header -->
        <div class="p-5 bg-white border-b border-neutral-200 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 border border-orange-200 flex items-center justify-center">
              <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 14.86L4.2 13.6 2 14.8V19c0 2.21 4.48 4 10 4s10-1.79 10-4v-4.2l-2.2-1.2-7.8 4.26z"/></svg>
            </div>
            <div>
              <h3 class="text-base font-bold text-neutral-900">Inscripción a Capacitación</h3>
              <p class="text-xs text-neutral-500">OnFire Capacitaciones y Webinars Técnicos</p>
            </div>
          </div>
          <button id="training-modal-close" class="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        <div id="training-modal-content" class="p-6 overflow-y-auto space-y-4">
          <div class="p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-1.5">
            <span class="text-[10px] font-bold uppercase tracking-wider text-orange-700 px-2 py-0.5 rounded bg-orange-50 border border-orange-200 inline-block">
              ${store.escapeHtml(training.status)}
            </span>
            <h4 class="text-sm font-bold text-neutral-900 leading-snug">${store.escapeHtml(training.title)}</h4>
            <div class="flex flex-wrap items-center gap-3 text-xs text-neutral-500 pt-1">
              <span>📅 ${store.escapeHtml(training.date)}</span>
              <span>⏰ ${store.escapeHtml(training.time)}</span>
              <span>📍 ${store.escapeHtml(training.modality)}</span>
              ${(training.instructor || training.speaker) ? `<span>👨‍🏫 ${store.escapeHtml(training.instructor || training.speaker)}</span>` : ''}
            </div>
          </div>

          ${training.formUrl ? `
            <a href="${store.safeUrl(training.formUrl, '#')}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-red-50/70 hover:bg-red-50 border border-red-200/80 text-xs text-red-700 font-semibold transition-colors">
              <span>También puedes registrarte en el formulario oficial de Google Forms</span>
              <span>↗</span>
            </a>
          ` : ''}

          <form id="training-reg-form" class="space-y-3.5" novalidate>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Nombre *</label>
                <input type="text" name="firstName" maxlength="60" required placeholder="Ej. Carlos" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
                <p data-tr-err="firstName" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
              </div>
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Apellido *</label>
                <input type="text" name="lastName" maxlength="60" required placeholder="Ej. Morales" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
                <p data-tr-err="lastName" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Empresa / Institución</label>
                <input type="text" name="company" maxlength="120" placeholder="Ej. ElectroSeguridad Cía. Ltda." class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
                <p data-tr-err="company" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
              </div>
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Cargo *</label>
                <input type="text" name="role" maxlength="80" required placeholder="Ej. Ingeniero de Proyectos" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
                <p data-tr-err="role" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Correo Electrónico *</label>
                <input type="email" name="email" maxlength="190" required placeholder="carlos@empresa.ec" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
                <p data-tr-err="email" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
              </div>
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Teléfono / WhatsApp *</label>
                <input type="tel" name="phone" maxlength="20" required placeholder="0987654321" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
                <p data-tr-err="phone" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-neutral-700 mb-1">¿Tiene experiencia previa con sistemas de detección y alarma contra incendios? *</label>
              <select name="experience" required class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500">
                <option value="Sí">Sí, trabajo con sistemas contra incendios</option>
                <option value="Poca">Poca experiencia / estoy iniciando</option>
                <option value="No">No tengo experiencia previa</option>
              </select>
            </div>

            <div class="pt-2">
              <button type="submit" class="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-md shadow-red-600/20 flex items-center justify-center gap-2 transition-all">
                <span>Registrar inscripción</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </button>
              <p class="text-[10px] text-center text-neutral-400 mt-2">
                Recibirás la confirmación y detalles de acceso en tu correo electrónico.
              </p>
            </div>
          </form>
        </div>
      </div>
    `;

    const closeBtn = document.getElementById('training-modal-close');
    closeBtn.addEventListener('click', () => container.remove());
    container.addEventListener('click', (e) => {
      if (e.target === container) container.remove();
    });

    const form = document.getElementById('training-reg-form');
    const trSubmitBtn = form.querySelector('button[type="submit"]');
    const originalTrBtnHtml = trSubmitBtn ? trSubmitBtn.innerHTML : 'Registrar inscripción';
    const setTrErr = (name, msg = '') => {
      const inp = form.querySelector(`[name="${name}"]`);
      const err = form.querySelector(`[data-tr-err="${name}"]`);
      if (inp) {
        inp.classList.remove('border-neutral-200', 'border-red-500');
        inp.classList.add(msg ? 'border-red-500' : 'border-neutral-200');
      }
      if (err) {
        err.textContent = msg;
        err.classList.toggle('hidden', !msg);
      }
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(form);

      const rFirst = authValidators.validatePersonName(formData.get('firstName'), 'Nombre');
      const rLast = authValidators.validatePersonName(formData.get('lastName'), 'Apellido');
      const rCompany = authValidators.validateCompany(formData.get('company'));
      const rRole = authValidators.validateRequiredText(formData.get('role'), 'tu cargo o especialidad', 2, 80);
      const rEmail = authValidators.validateEmail(formData.get('email'), { allowDisposable: false });
      const rPhone = authValidators.validatePhone(formData.get('phone'));

      const pairs = [['firstName', rFirst], ['lastName', rLast], ['company', rCompany], ['role', rRole], ['email', rEmail], ['phone', rPhone]];
      let firstBad = null;
      pairs.forEach(([k, res]) => {
        setTrErr(k, res.valid ? '' : res.message);
        if (!res.valid && !firstBad) firstBad = k;
      });
      if (firstBad) {
        form.querySelector(`[name="${firstBad}"]`)?.focus();
        return;
      }

      const regCode = 'INS-2026-' + Math.floor(1000 + Math.random() * 9000);
      const exp = String(formData.get('experience') || '').trim();
      const combinedRole = exp ? `${rRole.value} (Exp: ${exp})`.slice(0, 120) : rRole.value.slice(0, 120);

      const leadData = {
        code: regCode,
        trainingId: training.id,
        trainingTitle: training.title,
        firstName: rFirst.value,
        lastName: rLast.value,
        company: rCompany.value || 'Particular',
        role: combinedRole,
        experience: exp,
        email: rEmail.value,
        phone: rPhone.value,
        dateSubmitted: new Date().toISOString()
      };

      if (trSubmitBtn) {
        trSubmitBtn.disabled = true;
        trSubmitBtn.textContent = 'Registrando cupo...';
      }

      if (window.store && typeof window.store.registerTraining === 'function') {
        try {
          const regRes = await window.store.registerTraining(leadData);
          if (regRes && regRes.success === false) {
            if (regRes.field) setTrErr(regRes.field, regRes.message || regRes.error);
            toast.show({
              title: 'No se pudo inscribir',
              message: regRes.message || regRes.error || 'Verifica los datos ingresados.',
              type: 'error'
            });
            if (trSubmitBtn) {
              trSubmitBtn.disabled = false;
              trSubmitBtn.innerHTML = originalTrBtnHtml;
            }
            return;
          }
        } catch (err) {
          toast.show({
            title: 'No se pudo inscribir',
            message: err.message || 'Ocurrió un problema al registrar tu cupo.',
            type: 'error'
          });
          if (trSubmitBtn) {
            trSubmitBtn.disabled = false;
            trSubmitBtn.innerHTML = originalTrBtnHtml;
          }
          return;
        }
      }

      const content = document.getElementById('training-modal-content');
      content.innerHTML = `
        <div class="text-center py-6 space-y-4">
          <div class="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto">
            <svg class="w-8 h-8 fill-none stroke-current" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <div>
            <span class="text-xs font-mono font-bold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              Inscripción #${regCode}
            </span>
            <h3 class="text-xl font-black text-neutral-900 mt-3">¡Inscripción Registrada!</h3>
            <p class="text-xs text-neutral-600 max-w-sm mx-auto mt-1 leading-relaxed">
              Gracias por registrarte, <strong>${store.escapeHtml(leadData.firstName)} ${store.escapeHtml(leadData.lastName)}</strong>. Hemos reservado tu cupo para la capacitación técnica de OnFire.
            </p>
          </div>

          <div class="p-4 rounded-xl bg-[#f8fafc] border border-neutral-200 text-left text-xs space-y-2 max-w-md mx-auto">
            <div class="flex justify-between border-b border-neutral-200 pb-2">
              <span class="text-neutral-500">Actividad:</span>
              <span class="text-neutral-900 font-semibold text-right">${store.escapeHtml(training.title)}</span>
            </div>
            <div class="flex justify-between border-b border-neutral-200 pb-2">
              <span class="text-neutral-500">Fecha y Hora:</span>
              <span class="text-neutral-800">${store.escapeHtml(training.date)} · ${store.escapeHtml(training.time)}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-neutral-500">Modalidad:</span>
              <span class="text-neutral-800">${store.escapeHtml(training.modality)}</span>
            </div>
          </div>

          <div class="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
            <button id="training-done-btn" class="px-5 py-2.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-800 font-semibold text-xs transition-colors">
              Cerrar ventana
            </button>
            <a href="https://wa.me/${ONFIRE_DATA.company.phoneClean}?text=${encodeURIComponent(`Hola OnFire, me acabo de registrar a la capacitación "${training.title}" con el código ${regCode}.`)}" target="_blank" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5">
              <span>Confirmar por WhatsApp</span>
            </a>
          </div>
        </div>
      `;

      document.getElementById('training-done-btn').addEventListener('click', () => container.remove());
      toast.show({
        title: 'Inscripción Confirmada',
        message: `Tu cupo para "${training.title}" está reservado exitosamente.`,
        type: 'success'
      });
    });
  },

  // 3. QUICK CART SIDE DRAWER (Light / Slate Design + IVA 15%)
  openCartDrawer() {
    const drawerId = 'cart-quick-drawer';
    let container = document.getElementById(drawerId);
    if (!container) {
      container = document.createElement('div');
      container.id = drawerId;
      document.body.appendChild(container);
    }

    const state = cartStore.getState();
    const items = state.items;

    container.className = 'fixed inset-0 z-50 flex justify-end bg-neutral-950/50 backdrop-blur-sm transition-opacity duration-300';
    container.innerHTML = `
      <div class="relative w-full max-w-md h-full bg-[#eef1f6] border-l border-neutral-200 shadow-2xl flex flex-col transform transition-transform duration-300 ease-out translate-x-0 text-neutral-900">
        <!-- Drawer Header -->
        <div class="p-4 sm:p-5 bg-white border-b border-neutral-200 flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-red-50 text-red-600 border border-red-200 flex items-center justify-center">
              <svg class="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
            </div>
            <div>
              <h3 class="text-sm font-black text-neutral-900">Carrito de Compra</h3>
              <p class="text-[11px] text-neutral-500">${state.count} ${state.count === 1 ? 'producto' : 'productos'} seleccionados</p>
            </div>
          </div>
          <button id="cart-drawer-close" class="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        <!-- Items List -->
        <div class="flex-1 overflow-y-auto p-4 space-y-3">
          ${items.length === 0 ? `
            <div class="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div class="w-16 h-16 rounded-2xl bg-white border border-neutral-200 flex items-center justify-center text-neutral-400 shadow-xs">
                <svg class="w-8 h-8 fill-none stroke-current" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              </div>
              <p class="text-sm font-bold text-neutral-900">Tu carrito está vacío</p>
              <p class="text-xs text-neutral-500 max-w-xs">Explora nuestro catálogo de equipos y tecnología contra incendios con compra directa.</p>
              <a href="#/productos" id="drawer-browse-btn" class="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition-colors shadow-sm">
                Ver Catálogo de Productos
              </a>
            </div>
          ` : items.map(item => `
            <div class="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
              <div class="w-16 h-16 rounded-xl bg-[#f4f5f7] p-1.5 flex items-center justify-center flex-shrink-0">
                <img src="${store.safeUrl(item.thumbnail, 'assets/images/products/detnov-dod-220.jpg')}" alt="${store.escapeHtml(item.name)}" class="w-full h-full object-contain" />
              </div>
              <div class="flex-1 min-w-0">
                <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">${store.escapeHtml(item.brand)}</span>
                <h4 class="text-xs font-bold text-neutral-900 truncate">${store.escapeHtml(item.name)}</h4>
                <div class="text-xs text-red-600 font-extrabold mt-0.5">$${Number(item.price).toFixed(2)} USD</div>
                <div class="flex items-center gap-2 mt-2">
                  <div class="flex items-center border border-neutral-200 rounded-lg overflow-hidden bg-[#f8fafc]">
                    <button class="drawer-qty-dec px-2.5 py-0.5 text-xs text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/60 font-bold" data-id="${store.escapeHtml(item.id)}">-</button>
                    <span class="px-2.5 py-0.5 text-xs text-neutral-900 font-bold">${item.quantity}</span>
                    <button class="drawer-qty-inc px-2.5 py-0.5 text-xs text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/60 font-bold" data-id="${store.escapeHtml(item.id)}">+</button>
                  </div>
                  <button class="drawer-remove-item text-[11px] font-medium text-neutral-400 hover:text-red-600 transition-colors ml-auto" data-id="${store.escapeHtml(item.id)}">
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Drawer Footer Summary -->
        ${items.length > 0 ? `
          <div class="p-4 sm:p-5 bg-white border-t border-neutral-200 space-y-3.5">
            <div class="space-y-1.5 text-xs">
              <div class="flex justify-between text-neutral-500">
                <span>Subtotal:</span>
                <span class="text-neutral-900 font-semibold">$${state.subtotal.toFixed(2)} USD</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Entrega estimada:</span>
                <span class="text-emerald-600 font-semibold">${state.shipping === 0 ? 'Gratis' : '$' + state.shipping.toFixed(2) + ' USD'}</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>IVA (15% Ecuador):</span>
                <span class="text-neutral-900 font-semibold">$${state.taxes.toFixed(2)} USD</span>
              </div>
              <div class="flex justify-between text-sm font-bold text-neutral-900 pt-2.5 border-t border-neutral-100">
                <span>Total estimado:</span>
                <span class="text-red-600 text-base font-black">$${state.total.toFixed(2)} USD</span>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2.5 pt-1">
              <a href="#/carrito" id="drawer-view-cart-btn" class="py-2.5 px-3 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-800 font-bold text-xs text-center border border-neutral-200 transition-colors">
                Ver Carrito
              </a>
              <a href="#/checkout" id="drawer-checkout-btn" class="py-2.5 px-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs text-center shadow-md shadow-red-600/20 transition-all">
                Finalizar Compra
              </a>
            </div>
          </div>
        ` : ''}
      </div>
    `;

    const closeBtn = document.getElementById('cart-drawer-close');
    closeBtn.addEventListener('click', () => container.remove());
    container.addEventListener('click', (e) => {
      if (e.target === container) container.remove();
    });

    container.querySelectorAll('.drawer-qty-dec').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const itm = items.find(i => i.id === id);
        if (itm) {
          cartStore.updateQuantity(id, itm.quantity - 1);
          this.openCartDrawer();
        }
      });
    });

    container.querySelectorAll('.drawer-qty-inc').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const itm = items.find(i => i.id === id);
        if (itm) {
          cartStore.updateQuantity(id, itm.quantity + 1);
          this.openCartDrawer();
        }
      });
    });

    container.querySelectorAll('.drawer-remove-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        cartStore.removeItem(id);
        this.openCartDrawer();
      });
    });

    const viewCartBtn = document.getElementById('drawer-view-cart-btn');
    if (viewCartBtn) viewCartBtn.addEventListener('click', () => container.remove());

    const checkoutBtn = document.getElementById('drawer-checkout-btn');
    if (checkoutBtn) checkoutBtn.addEventListener('click', () => container.remove());

    const browseBtn = document.getElementById('drawer-browse-btn');
    if (browseBtn) browseBtn.addEventListener('click', () => container.remove());
  },

  // 4. MODAL DE BÚSQUEDA RÁPIDA (Light Design + Catálogo en vivo)
  openSearchModal(initialQuery = '') {
    const modalId = 'modal-quick-search';
    let container = document.getElementById(modalId);
    if (!container) {
      container = document.createElement('div');
      container.id = modalId;
      document.body.appendChild(container);
    }

    container.className = 'fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-neutral-950/60 backdrop-blur-sm transition-opacity duration-300';
    container.innerHTML = `
      <div class="relative w-full max-w-xl bg-white border border-neutral-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200 text-neutral-900">
        <div class="p-4 bg-[#f8fafc] border-b border-neutral-200 flex items-center gap-3">
          <svg class="w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          <input type="text" id="quick-search-input" value="${store.escapeHtml(initialQuery)}" placeholder="Buscar por modelo, marca o norma (Bosch, Jade Bird, DOD-220, DSPA, EN 54)..." autofocus class="flex-1 bg-transparent text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none" />
          <button id="quick-search-close" class="text-neutral-500 hover:text-neutral-900 p-1 rounded-lg hover:bg-neutral-200/70 text-xs font-semibold px-2">ESC</button>
        </div>

        <div id="quick-search-results" class="max-h-96 overflow-y-auto p-3 space-y-2 text-xs">
          <p class="text-neutral-400 text-center py-6">Escribe al menos 2 caracteres para buscar en el catálogo y soluciones...</p>
        </div>
      </div>
    `;

    const input = document.getElementById('quick-search-input');
    const resultsContainer = document.getElementById('quick-search-results');
    const closeBtn = document.getElementById('quick-search-close');

    closeBtn.addEventListener('click', () => container.remove());
    container.addEventListener('click', (e) => {
      if (e.target === container) container.remove();
    });

    const handleSearch = () => {
      const query = input.value.trim().toLowerCase();
      if (query.length < 2) {
        resultsContainer.innerHTML = `<p class="text-neutral-400 text-center py-6">Escribe al menos 2 caracteres para buscar en el catálogo y soluciones...</p>`;
        return;
      }

      const products = store.getProducts();
      const matchedProducts = products.filter(p =>
        (p.name || '').toLowerCase().includes(query) ||
        (p.brand || '').toLowerCase().includes(query) ||
        (p.categoryName || p.category || '').toLowerCase().includes(query) ||
        (p.compatibleWith || '').toLowerCase().includes(query) ||
        (p.shortDescription || p.shortDesc || p.description || '').toLowerCase().includes(query) ||
        (Array.isArray(p.specifications) && p.specifications.some(s => String(s.value || '').toLowerCase().includes(query)))
      );

      const matchedSolutions = ONFIRE_DATA.solutions.filter(s =>
        s.title.toLowerCase().includes(query) ||
        s.summary.toLowerCase().includes(query)
      );

      if (matchedProducts.length === 0 && matchedSolutions.length === 0) {
        resultsContainer.innerHTML = `<p class="text-neutral-400 text-center py-6">No se encontraron resultados para "${store.escapeHtml(query)}". Intenta con "Detnov", "DSPA", "humo" o "central".</p>`;
        return;
      }

      resultsContainer.innerHTML = `
        ${matchedProducts.length > 0 ? `
          <div class="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-neutral-400">Productos (${matchedProducts.length})</div>
          ${matchedProducts.map(p => `
            <a href="#/producto/${store.escapeHtml(p.id)}" class="quick-search-item flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#f8fafc] transition-colors">
              <img src="${store.safeUrl(p.thumbnail, 'assets/images/products/detnov-dod-220.jpg')}" alt="${store.escapeHtml(p.name)}" class="w-10 h-10 object-contain p-1 rounded-lg bg-[#f4f5f7] border border-neutral-200" />
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2">
                  <span class="text-[10px] font-bold text-red-600">${store.escapeHtml(p.brand)}</span>
                  <span class="text-[10px] text-neutral-400">${store.escapeHtml(p.categoryName || p.category)}</span>
                </div>
                <div class="text-xs font-bold text-neutral-900 truncate">${store.escapeHtml(p.name)}</div>
              </div>
              <div class="text-right">
                <span class="text-xs font-bold ${p.price ? 'text-neutral-900' : 'text-orange-600'}">
                  ${p.price ? '$' + Number(p.price).toFixed(2) : 'Cotización'}
                </span>
              </div>
            </a>
          `).join('')}
        ` : ''}

        ${matchedSolutions.length > 0 ? `
          <div class="px-2 pt-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-neutral-400">Soluciones Especializadas (${matchedSolutions.length})</div>
          ${matchedSolutions.map(s => `
            <a href="#/soluciones" class="quick-search-item flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#f8fafc] transition-colors">
              <div class="w-10 h-10 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center text-red-600 font-bold">
                ⚡
              </div>
              <div class="flex-1 min-w-0">
                <div class="text-xs font-bold text-neutral-900 truncate">${store.escapeHtml(s.title)}</div>
                <div class="text-[11px] text-neutral-500 truncate">${store.escapeHtml(s.tagline)}</div>
              </div>
            </a>
          `).join('')}
        ` : ''}
      `;

      resultsContainer.querySelectorAll('.quick-search-item').forEach(link => {
        link.addEventListener('click', () => container.remove());
      });
    };

    input.addEventListener('input', handleSearch);
    if (initialQuery && initialQuery.trim().length >= 2) {
      handleSearch();
    }
    input.focus();
  },

  openInfoModal({ title, badge = 'Información Oficial', body = '' }) {
    const modalId = 'modal-legal-info';
    let container = document.getElementById(modalId);
    if (!container) {
      container = document.createElement('div');
      container.id = modalId;
      document.body.appendChild(container);
    }

    container.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-neutral-950/60 backdrop-blur-sm';
    container.innerHTML = `
      <div class="relative w-full max-w-md bg-white border border-neutral-200 rounded-2xl shadow-2xl overflow-hidden text-neutral-900">
        <div class="p-5 border-b border-neutral-200 flex items-center justify-between gap-3">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-widest text-red-600 block">${store.escapeHtml(badge)}</span>
            <h3 class="text-base font-extrabold text-neutral-900 mt-0.5">${store.escapeHtml(title)}</h3>
          </div>
          <button type="button" id="info-modal-close" class="w-9 h-9 rounded-lg flex items-center justify-center text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors" aria-label="Cerrar">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        <div class="p-6 space-y-4">
          <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">${store.escapeHtml(body)}</p>
          <div class="pt-2 flex justify-end">
            <button type="button" id="info-modal-ok" class="px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-bold text-xs transition-colors">
              Entendido
            </button>
          </div>
        </div>
      </div>
    `;

    const closeModal = () => container.remove();
    document.getElementById('info-modal-close')?.addEventListener('click', closeModal);
    document.getElementById('info-modal-ok')?.addEventListener('click', closeModal);
    container.addEventListener('click', (e) => {
      if (e.target === container) closeModal();
    });
  },

  // 5. COMPARADOR TÉCNICO LADO A LADO (Hasta 3 equipos)
  openProductComparatorModal(products = [], onRemove = null) {
    if (!Array.isArray(products) || products.length === 0) return;
    const modalId = 'product-comparator-modal';
    let container = document.getElementById(modalId);
    if (!container) {
      container = document.createElement('div');
      container.id = modalId;
      document.body.appendChild(container);
    }

    const specLabels = [];
    products.forEach(p => {
      (p.specifications || []).forEach(s => {
        if (s && s.label && !specLabels.includes(s.label)) {
          specLabels.push(s.label);
        }
      });
    });

    container.className = 'fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-neutral-950/65 backdrop-blur-sm';
    container.innerHTML = `
      <div class="relative w-full max-w-5xl max-h-[90vh] bg-white border border-neutral-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-neutral-900">
        <div class="px-5 py-4 bg-[#07090e] text-white flex items-center justify-between gap-3">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-widest text-orange-400">Ingeniería OnFire</span>
            <h3 class="text-base sm:text-lg font-extrabold">Comparativa Técnica de Equipos (${products.length}/3)</h3>
          </div>
          <button type="button" id="cmp-modal-close" class="w-9 h-9 rounded-lg flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer" aria-label="Cerrar">✕</button>
        </div>

        <div class="flex-1 overflow-auto p-4 sm:p-6">
          <div class="min-w-[640px]">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="border-b border-neutral-200 align-top">
                  <th class="w-40 py-3 pr-4 text-[11px] font-bold uppercase tracking-wider text-neutral-400">Equipo</th>
                  ${products.map(p => `
                    <th class="py-3 px-3 w-1/3">
                      <div class="p-3 rounded-xl bg-[#f4f5f7] border border-neutral-200/80 space-y-2.5">
                        <div class="flex items-center justify-between gap-2">
                          <span class="text-[10px] font-bold uppercase text-neutral-500">${store.escapeHtml(p.brand)}</span>
                          <button type="button" class="cmp-remove-btn text-[10px] font-semibold text-neutral-400 hover:text-red-600 cursor-pointer" data-cmp-id="${p.id}">Quitar ✕</button>
                        </div>
                        <div class="h-24 flex items-center justify-center bg-white rounded-lg p-2">
                          <img src="${store.safeUrl(p.thumbnail, 'assets/images/products/detnov-dod-220.jpg')}" alt="${store.escapeHtml(p.name)}" class="max-h-20 w-auto object-contain" />
                        </div>
                        <a href="#/producto/${p.id}" class="cmp-link font-extrabold text-sm text-neutral-900 hover:text-red-600 block leading-snug">${store.escapeHtml(p.name)}</a>
                      </div>
                    </th>
                  `).join('')}
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-100">
                <tr>
                  <td class="py-3 pr-4 font-bold text-neutral-500">Categoría</td>
                  ${products.map(p => `<td class="py-3 px-3 font-medium text-neutral-800">${store.escapeHtml(p.categoryName || p.category)}</td>`).join('')}
                </tr>
                <tr>
                  <td class="py-3 pr-4 font-bold text-neutral-500">Modalidad / Precio</td>
                  ${products.map(p => `
                    <td class="py-3 px-3 font-extrabold ${p.type === 'direct_sale' ? 'text-neutral-950' : 'text-orange-600'}">
                      ${p.type === 'direct_sale' && p.price != null ? `$${Number(p.price).toFixed(2)} USD` : 'Bajo cotización técnica'}
                    </td>
                  `).join('')}
                </tr>
                <tr>
                  <td class="py-3 pr-4 font-bold text-neutral-500">Disponibilidad</td>
                  ${products.map(p => `<td class="py-3 px-3 text-neutral-700">${store.escapeHtml(p.availability || ((p.stock > 0 || p.inStock) ? 'Disponible' : 'Bajo pedido'))}</td>`).join('')}
                </tr>
                <tr>
                  <td class="py-3 pr-4 font-bold text-neutral-500 align-top">Resumen Técnico</td>
                  ${products.map(p => `<td class="py-3 px-3 text-neutral-600 leading-relaxed align-top">${store.escapeHtml(p.shortDescription || p.shortDesc || p.description || '—')}</td>`).join('')}
                </tr>
                ${specLabels.slice(0, 6).map(lbl => `
                  <tr>
                    <td class="py-2.5 pr-4 font-bold text-neutral-500 align-top">${store.escapeHtml(lbl)}</td>
                    ${products.map(p => {
                      const found = (p.specifications || []).find(s => s && s.label === lbl);
                      return `<td class="py-2.5 px-3 text-neutral-700 align-top">${found ? store.escapeHtml(found.value) : '—'}</td>`;
                    }).join('')}
                  </tr>
                `).join('')}
                <tr>
                  <td class="py-3 pr-4 font-bold text-neutral-500 align-top">Características Clave</td>
                  ${products.map(p => `
                    <td class="py-3 px-3 align-top">
                      <ul class="space-y-1 text-[11px] text-neutral-600">
                        ${(p.features || []).slice(0, 4).map(f => `<li>• ${store.escapeHtml(f)}</li>`).join('') || '<li>—</li>'}
                      </ul>
                    </td>
                  `).join('')}
                </tr>
                <tr>
                  <td class="py-4 pr-4 font-bold text-neutral-500">Acción</td>
                  ${products.map(p => `
                    <td class="py-4 px-3">
                      <div class="flex flex-col gap-2">
                        ${p.type === 'direct_sale' ? `
                          <button type="button" class="cmp-add-cart py-2 px-3 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-bold text-[11px] transition-colors cursor-pointer" data-id="${p.id}">Agregar al carrito</button>
                        ` : `
                          <a href="#/cotizacion?producto=${p.id}" class="cmp-link py-2 px-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-[11px] text-center">Solicitar cotización →</a>
                        `}
                        <a href="#/producto/${p.id}" class="cmp-link py-1.5 px-3 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 font-semibold text-[11px] text-center">Ver ficha completa</a>
                      </div>
                    </td>
                  `).join('')}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    const close = () => container.remove();
    document.getElementById('cmp-modal-close')?.addEventListener('click', close);
    container.addEventListener('click', (e) => { if (e.target === container) close(); });
    container.querySelectorAll('.cmp-link').forEach(a => a.addEventListener('click', close));

    container.querySelectorAll('.cmp-remove-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-cmp-id');
        const remaining = products.filter(p => p.id !== id);
        if (typeof onRemove === 'function') onRemove(id);
        if (remaining.length === 0) {
          close();
        } else {
          this.openProductComparatorModal(remaining, onRemove);
        }
      });
    });

    container.querySelectorAll('.cmp-add-cart').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const prod = products.find(p => p.id === id);
        if (prod) {
          cartStore.addItem(prod, 1);
          close();
          this.openCartDrawer();
        }
      });
    });
  }
};
