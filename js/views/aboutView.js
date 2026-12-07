/**
 * ONFIRE - VISTA QUIÉNES SOMOS (/nosotros)
 * Carta de presentación corporativa B2B con fotografía editorial real,
 * respaldo normativo, capacidades técnicas y alianzas de fabricantes.
 */

import { ONFIRE_DATA } from '../data.js';
import { store } from '../store.js';

export const aboutView = {
  render() {
    const company = { ...ONFIRE_DATA.company, ...(store.getSiteConfig()?.company || {}) };
    const companyLoc = company.location || ONFIRE_DATA.company.location;
    const companyHours = company.hours || ONFIRE_DATA.company.hours;
    const brands = ONFIRE_DATA.brands;

    const capabilities = [
      {
        num: '01',
        title: 'Detección y Alarma Certificada',
        desc: 'Vendedor oficial Jade Bird, certificadores autorizados Bosch AVENAR y equipos Securiton, Detnov, Simplex y Apollo.',
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>`
      },
      {
        num: '02',
        title: 'Extinción Limpia & Focalizada',
        desc: 'Sistemas automáticos FM-200, FK 5-1-12, CO₂ automático, supresión focalizada y generadores de aerosol DSPA.',
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`
      },
      {
        num: '03',
        title: 'Seguridad, BMS & Cortafuego',
        desc: 'Asesoría bajo normas NFPA 72, 2001 y 101, CCTV, control de accesos, integración BMS y fabricación de puertas cortafuego.',
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/></svg>`
      },
      {
        num: '04',
        title: 'Centro Autorizado Bosch',
        desc: 'Certificadores Bosch en Ecuador (AVENAR 2000–8000), programación, puesta en marcha y cursos multimarcas.',
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`
      }
    ];

    const values = [
      { num: '01', title: 'Seguridad', desc: 'La protección de vidas humanas y activos críticos rige cada selección técnica.' },
      { num: '02', title: 'Prevención', desc: 'Detección temprana y planificación para mitigar emergencias antes de escalar.' },
      { num: '03', title: 'Tecnología', desc: 'Fabricantes certificados bajo estándares internacionales EN 54 y NFPA.' },
      { num: '04', title: 'Servicio', desc: 'Soporte técnico ágil, transparente y atención directa desde Guayaquil.' },
      { num: '05', title: 'Confianza', desc: 'Especificaciones reales, trazabilidad documental y respaldo comprobado.' }
    ];

    return `
      <div>
        <!-- 1. Split Obsidian Corporate Hero with Architectural Photography -->
        <section class="bg-[#07090e] text-white pt-28 sm:pt-32 pb-14 sm:pb-18 relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(239,68,68,0.12),transparent)] pointer-events-none"></div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div class="lg:col-span-6 space-y-5">
                <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-red-500">
                  <span class="w-2 h-2 bg-red-600 inline-block"></span>
                  <span>OnFire Protect · Guayaquil, Ecuador</span>
                </div>
                <h1 class="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-[1.1]">
                  Tecnología que protege. Conocimiento que salva.
                </h1>
                <p class="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-xl">
                  Con más de una década de experiencia desde ${store.escapeHtml(companyLoc)}, somos certificadores autorizados Bosch y distribuidores oficiales de Jade Bird en Ecuador.
                </p>
                <div class="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a href="#/cotizacion" class="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm text-center shadow-lg shadow-red-950/30 transition-all">
                    Solicitar asesoría de proyecto
                  </a>
                  <a href="#/productos" class="px-6 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-neutral-200 hover:text-white border border-white/10 font-semibold text-xs sm:text-sm text-center transition-colors">
                    Explorar catálogo
                  </a>
                </div>
              </div>

              <div class="lg:col-span-6">
                <div class="rounded-2xl overflow-hidden border border-white/10 bg-[#0f131a] shadow-2xl">
                  <img src="assets/images/about-engineering.jpg" alt="Infraestructura técnica y almacenamiento de equipos OnFire Protect" class="w-full aspect-[16/10] object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 2. Grounded Corporate Proof Strip (facts only) -->
        <section class="bg-white text-neutral-900 border-b border-neutral-200/80">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 py-6 lg:py-0 lg:divide-x divide-neutral-200/80">
              <div class="lg:py-6 lg:pr-6">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block">Trayectoria Comprobada</span>
                <span class="text-lg sm:text-xl font-extrabold text-neutral-950 mt-1 block">+10 Años</span>
                <span class="text-xs text-neutral-500">Ingeniería y respaldo en Ecuador</span>
              </div>
              <div class="lg:py-6 lg:px-6">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block">Respaldo Oficial</span>
                <span class="text-lg sm:text-xl font-extrabold text-neutral-950 mt-1 block">Bosch &amp; Jade Bird</span>
                <span class="text-xs text-neutral-500">Certificadores y vendedor oficial</span>
              </div>
              <div class="lg:py-6 lg:px-6">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block">Estándares Internacionales</span>
                <span class="text-lg sm:text-xl font-extrabold text-neutral-950 mt-1 block">NFPA / EN 54</span>
                <span class="text-xs text-neutral-500">NFPA 72, 2001 y 101</span>
              </div>
              <div class="lg:py-6 lg:pl-6">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block">Oficina Guayaquil</span>
                <span class="text-lg sm:text-xl font-extrabold text-neutral-950 mt-1 block">C.C. San Antonio</span>
                <span class="text-xs text-neutral-500">Mucho Lote 2 · Local 29</span>
              </div>
            </div>
          </div>
        </section>

        <!-- 3. Narrative & Field Engineering Photography Split -->
        <section class="bg-white text-neutral-900 py-14 sm:py-20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

              <!-- Documentary Testing Photo (5 cols) -->
              <div class="lg:col-span-5 space-y-3">
                <div class="rounded-2xl overflow-hidden border border-neutral-200/80 shadow-sm bg-[#f5f7fa]">
                  <img src="assets/images/about-panel-testing.jpg" alt="Ingeniería y verificación técnica de centrales direccionables OnFire" loading="lazy" class="w-full aspect-[4/3] object-cover" />
                </div>
                <p class="text-xs text-neutral-500 leading-relaxed">
                  Soporte en selección de centrales direccionables, verificación de lazos y dimensionamiento de sistemas de supresión.
                </p>
              </div>

              <!-- Editorial Narrative (7 cols) -->
              <div class="lg:col-span-7 space-y-6">
                <div class="space-y-3">
                  <span class="text-xs font-bold uppercase tracking-widest text-red-600 block">Identidad Corporativa</span>
                  <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight">Quiénes somos</h2>
                  <p class="text-sm sm:text-[15px] text-neutral-600 leading-relaxed">
                    En OnFire Protect contamos con más de una década integrando equipamiento contra incendios, seguridad electrónica y asesoría normativa en Ecuador. Como centro de capacitación autorizado Bosch y vendedor oficial Jade Bird —liderado en formación técnica por el Ing. Paúl Chávez—, conectamos a integradores, contratistas y empresas con tecnología certificada y soporte directo.
                  </p>
                </div>

                <div class="p-6 sm:p-7 rounded-2xl bg-[#f5f7fa] border border-neutral-200/80 space-y-2.5">
                  <span class="text-xs font-bold uppercase tracking-widest text-orange-600 block">Metodología Técnica</span>
                  <h3 class="text-lg font-extrabold text-neutral-900">Nuestro enfoque</h3>
                  <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    Cada instalación exige criterio técnico bajo estándares NFPA 72, 2001 y 101 y EN 54. Por ello combinamos suministro multimarcas, programación de centrales AVENAR y direccionables, sistemas de extinción limpia (FM-200, FK 5-1-12, CO₂, DSPA), puertas cortafuego e integración con CCTV, accesos y BMS.
                  </p>
                </div>

                ${Array.isArray(ONFIRE_DATA.testimonials) && ONFIRE_DATA.testimonials[0] ? `
                  <blockquote class="p-5 sm:p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-2">
                    <p class="text-xs text-neutral-600 italic leading-relaxed">
                      "${store.escapeHtml(ONFIRE_DATA.testimonials[0].quote)}"
                    </p>
                    <footer class="text-[11px] text-neutral-500">
                      <strong class="text-neutral-900">${store.escapeHtml(ONFIRE_DATA.testimonials[0].author)}</strong> · ${store.escapeHtml(ONFIRE_DATA.testimonials[0].role)} (${store.escapeHtml(ONFIRE_DATA.testimonials[0].context)})
                    </footer>
                  </blockquote>
                ` : ''}
              </div>

            </div>
          </div>
        </section>

        <!-- 4. Qué hacemos (Soft Slate Surface) -->
        <section class="bg-[#eef1f6] text-neutral-900 py-14 sm:py-20 border-y border-neutral-200/70">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div class="max-w-2xl space-y-2">
                <span class="text-xs font-bold uppercase tracking-widest text-red-600 block">Capacidades</span>
                <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight">Qué hacemos</h2>
                <p class="text-sm text-neutral-600">Concentramos nuestra operación en cuatro líneas de acción técnica y comercial:</p>
              </div>
              <a href="#/servicios" class="text-xs font-bold text-neutral-900 hover:text-red-600 transition-colors whitespace-nowrap">
                Ver servicios especializados →
              </a>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              ${capabilities.map(cap => `
                <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 space-y-3 shadow-xs">
                  <div class="flex items-center justify-between">
                    <div class="w-10 h-10 rounded-xl bg-red-50 text-red-600 border border-red-100 flex items-center justify-center">
                      ${cap.icon}
                    </div>
                    <span class="text-xs font-mono font-bold text-neutral-400">${cap.num}</span>
                  </div>
                  <h3 class="text-base font-bold text-neutral-900">${cap.title}</h3>
                  <p class="text-xs text-neutral-600 leading-relaxed">${cap.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- 5. Certified Brands + Corporate Values (White Surface) -->
        <section class="bg-white text-neutral-900 py-14 sm:py-20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">

            <!-- Partner Ecosystem Strip -->
            <div class="space-y-6">
              <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <span class="text-xs font-bold uppercase tracking-widest text-neutral-400 block">Respaldo Internacional</span>
                  <h2 class="text-xl sm:text-2xl font-extrabold text-neutral-950 mt-1">Marcas y tecnologías que representamos</h2>
                </div>
                <p class="text-xs text-neutral-500 max-w-md">
                  Trabajamos con fabricantes internacionales reconocidos en detección temprana, alarma direccionable y supresión automática.
                </p>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
                ${brands.map(b => `
                  <div class="rounded-xl bg-[#f8fafc] border border-neutral-200/70 px-4 py-4 flex flex-col items-center justify-center text-center min-h-[84px]">
                    ${b.logo ? `
                      <img src="${b.logo}" alt="${store.escapeHtml(b.name)}" loading="lazy" class="h-8 sm:h-9 max-w-[125px] w-auto object-contain" />
                    ` : `
                      <span class="text-sm font-black tracking-wider text-neutral-900 uppercase">${store.escapeHtml(b.name)}</span>
                    `}
                    <span class="text-[10px] font-medium text-neutral-400 uppercase tracking-wider mt-2 block">${store.escapeHtml(b.origin)}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Corporate Values Architectural Row -->
            <div class="space-y-6 pt-4 border-t border-neutral-100">
              <div class="max-w-xl space-y-1.5">
                <span class="text-xs font-bold uppercase tracking-widest text-red-600 block">Cultura Empresarial</span>
                <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight">Nuestros Valores</h2>
              </div>

              <div class="rounded-2xl border border-neutral-200/80 bg-[#fafbfc] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200/80">
                ${values.map(v => `
                  <div class="p-6 space-y-2">
                    <span class="text-xs font-mono font-bold text-red-600 block">${v.num}</span>
                    <h3 class="text-sm font-bold text-neutral-900">${v.title}</h3>
                    <p class="text-xs text-neutral-600 leading-relaxed">${v.desc}</p>
                  </div>
                `).join('')}
              </div>
            </div>

          </div>
        </section>

        <!-- 6. Location & Contact Callout (Obsidian) -->
        <section class="bg-[#07090e] text-white py-14 sm:py-16">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div class="space-y-1.5">
              <span class="text-xs font-semibold uppercase tracking-wider text-neutral-400 block">${store.escapeHtml(companyHours)}</span>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">¿Deseas conocer más sobre nuestras soluciones?</h3>
              <p class="text-xs sm:text-sm text-neutral-400">
                Visítanos en <strong class="text-neutral-200 font-semibold">${store.escapeHtml(companyLoc)}</strong> o coordina una asesoría directa con nuestro equipo.
              </p>
            </div>
            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a href="https://www.google.com/maps/search/?api=1&query=Av.+Costanera+C.C.+San+Antonio%2C+Guayaquil%2C+Ecuador" target="_blank" rel="noopener noreferrer" class="px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-neutral-200 hover:text-white border border-white/10 font-semibold text-xs text-center transition-colors">
                Ver en Google Maps
              </a>
              <a href="#/contacto" class="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs text-center shadow-lg shadow-red-950/40 transition-all">
                Ir a Contacto →
              </a>
            </div>
          </div>
        </section>
      </div>
    `;
  },

  mount() {}
};
