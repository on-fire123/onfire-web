/**
 * ONFIRE - VISTA QUIÉNES SOMOS (/nosotros)
 * Presentación corporativa limpia Obsidian / Blanco / Slate
 */

import { ONFIRE_DATA } from '../data.js';

export const aboutView = {
  render() {
    const values = [
      {
        title: "Seguridad",
        desc: "La protección de vidas humanas y activos críticos rige cada selección técnica.",
        num: "01"
      },
      {
        title: "Prevención",
        desc: "Detección temprana y planificación para mitigar emergencias antes de escalar.",
        num: "02"
      },
      {
        title: "Tecnología",
        desc: "Fabricantes certificados bajo estándares internacionales EN 54 y NFPA.",
        num: "03"
      },
      {
        title: "Servicio",
        desc: "Soporte técnico ágil, transparente y canales directos en Guayaquil.",
        num: "04"
      },
      {
        title: "Confianza",
        desc: "Especificaciones técnicas reales, respaldo comprobado y cumplimiento.",
        num: "05"
      }
    ];

    return `
      <div>
        <!-- Full-Width Clean Obsidian Header -->
        <section class="bg-[#07090e] text-white pt-32 sm:pt-36 pb-16 relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(239,68,68,0.12),transparent)] pointer-events-none"></div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs text-neutral-300">
              <span class="w-2 h-2 rounded-full bg-red-500"></span>
              <span>${ONFIRE_DATA.company.addressSummary} · Respaldo Comercial &amp; Técnico</span>
            </div>
            <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-4xl">
              Tecnología, conocimiento y soluciones para protección contra incendios
            </h1>
            <p class="text-sm text-neutral-400 leading-relaxed max-w-2xl">
              OnFire es una empresa ubicada en Av. Costanera C.C. San Antonio, Guayaquil, Ecuador, enfocada en acercar productos, soluciones y conocimiento relacionado con sistemas de protección contra incendios.
            </p>
          </div>
        </section>

        <!-- Corporate Pillars (White Surface) -->
        <section class="bg-white text-neutral-900 py-16 sm:py-20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="p-8 rounded-2xl bg-[#f5f7fa] border border-neutral-200/70 space-y-3">
              <span class="text-xs font-bold uppercase tracking-widest text-red-600">Identidad Corporativa</span>
              <h2 class="text-2xl font-extrabold text-neutral-900">Quiénes somos</h2>
              <p class="text-sm text-neutral-600 leading-relaxed">
                En OnFire articulamos la comercialización especializada de equipamiento contra incendios con el asesoramiento técnico que demandan proyectos modernos en Ecuador. Nuestro objetivo es que instaladores, integradores de seguridad electrónica, contratistas y administradores de inmuebles encuentren un canal confiable para suministros certificados y respaldo técnico continuo.
              </p>
            </div>

            <div class="p-8 rounded-2xl bg-[#f5f7fa] border border-neutral-200/70 space-y-3">
              <span class="text-xs font-bold uppercase tracking-widest text-orange-600">Metodología Técnica</span>
              <h2 class="text-2xl font-extrabold text-neutral-900">Nuestro enfoque</h2>
              <p class="text-sm text-neutral-600 leading-relaxed">
                Entendemos que un sistema contra incendios no es una simple compra de catálogo, sino una infraestructura crítica. Por ello, nuestro modelo combina la disponibilidad de productos para venta directa con servicios de cotización técnica personalizada para proyectos donde el dimensionamiento normativo, la zonificación y la compatibilidad de lazos son determinantes.
              </p>
            </div>
          </div>
        </section>

        <!-- Qué hacemos (Soft Slate Surface) -->
        <section class="bg-[#eef1f6] text-neutral-900 py-16 sm:py-20 border-y border-neutral-200/70">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div class="max-w-2xl space-y-2">
              <span class="text-xs font-bold uppercase tracking-widest text-red-600">Capacidades</span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-900">Qué hacemos</h2>
              <p class="text-sm text-neutral-600">Concentramos nuestra operación en cuatro líneas de acción técnica y comercial:</p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 space-y-2.5 shadow-xs">
                <span class="text-xs font-mono font-bold text-red-600">01</span>
                <h3 class="text-base font-bold text-neutral-900">Suministro de Equipos</h3>
                <p class="text-xs text-neutral-600 leading-relaxed">Detección óptica, paneles direccionables, sirenas y pulsadores certificados de marcas reconocidas.</p>
              </div>
              <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 space-y-2.5 shadow-xs">
                <span class="text-xs font-mono font-bold text-red-600">02</span>
                <h3 class="text-base font-bold text-neutral-900">Sistemas de Extinción</h3>
                <p class="text-xs text-neutral-600 leading-relaxed">Tecnología no presurizada de aerosol condensado DSPA para tableros eléctricos y cuartos críticos.</p>
              </div>
              <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 space-y-2.5 shadow-xs">
                <span class="text-xs font-mono font-bold text-red-600">03</span>
                <h3 class="text-base font-bold text-neutral-900">Asesoría de Proyectos</h3>
                <p class="text-xs text-neutral-600 leading-relaxed">Revisión preliminar de requerimientos para optimizar la compatibilidad técnica y costos de obra.</p>
              </div>
              <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 space-y-2.5 shadow-xs">
                <span class="text-xs font-mono font-bold text-red-600">04</span>
                <h3 class="text-base font-bold text-neutral-900">Transferencia Técnica</h3>
                <p class="text-xs text-neutral-600 leading-relaxed">Capacitaciones y webinars continuos sobre programación de centrales y criterios de prevención.</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Valores Corporativos (White Surface) -->
        <section class="bg-white text-neutral-900 py-16 sm:py-20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div class="text-center max-w-xl mx-auto space-y-2">
              <span class="text-xs font-bold uppercase tracking-widest text-red-600">Cultura Empresarial</span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-900">Nuestros Valores</h2>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              ${values.map(v => `
                <div class="p-6 rounded-2xl bg-[#f5f7fa] border border-neutral-200/70 space-y-2">
                  <span class="text-xs font-mono font-bold text-red-600 block">${v.num}</span>
                  <h3 class="text-sm font-bold text-neutral-900">${v.title}</h3>
                  <p class="text-xs text-neutral-600 leading-relaxed">${v.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- Contact Callout (Obsidian) -->
        <section class="bg-[#07090e] text-white py-16">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 class="text-lg font-extrabold text-white">¿Deseas conocer más sobre nuestras soluciones?</h3>
              <p class="text-xs sm:text-sm text-neutral-400 mt-1">Visita nuestra sección de contacto o coordina una comunicación directa vía WhatsApp.</p>
            </div>
            <a href="#/contacto" class="px-7 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-lg shadow-red-950/40 transition-all flex-shrink-0">
              Ir a Contacto →
            </a>
          </div>
        </section>
      </div>
    `;
  },

  mount() {}
};
