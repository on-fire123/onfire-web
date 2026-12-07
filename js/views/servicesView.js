/**
 * ONFIRE - VISTA DE SERVICIOS (/servicios)
 * Pilares de servicio con arquitectura limpia Obsidian / Blanco / Slate
 */

import { ONFIRE_DATA } from '../data.js';

export const servicesView = {
  render() {
    const services = ONFIRE_DATA.services;
    const srvIcons = [
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg>`
    ];

    return `
      <div>
        <!-- Full-Width Obsidian Header -->
        <section class="bg-[#07090e] text-white pt-32 sm:pt-36 pb-16 relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(239,68,68,0.12),transparent)] pointer-events-none"></div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span class="text-xs font-bold uppercase tracking-widest text-red-500 block mb-2">Capacidad Técnica &amp; Soporte</span>
            <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Servicios Especializados
            </h1>
            <p class="text-sm text-neutral-400 mt-3 max-w-2xl leading-relaxed">
              Respaldamos a proyectistas, instaladores y organizaciones con acompañamiento profesional en cada fase de implementación y mantenimiento.
            </p>
          </div>
        </section>

        <!-- Clean Cool-Gray Services Grid -->
        <section class="bg-[#eef1f6] text-neutral-900 py-16 sm:py-20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              ${services.map((srv, idx) => `
                <div class="p-8 rounded-2xl bg-white border border-neutral-200/80 hover:border-neutral-300 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-6">
                  <div class="space-y-4">
                    <div class="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                      ${srvIcons[idx % srvIcons.length]}
                    </div>
                    <div>
                      <h3 class="text-xl font-extrabold text-neutral-900 mb-2">${srv.title}</h3>
                      <p class="text-sm text-neutral-600 leading-relaxed">${srv.description}</p>
                    </div>

                    <div class="space-y-2.5 pt-2">
                      <h4 class="text-[11px] font-bold uppercase tracking-widest text-neutral-400">Alcance del servicio</h4>
                      <ul class="space-y-2 text-xs text-neutral-700">
                        ${srv.scope.map(item => `
                          <li class="flex items-start gap-2.5 bg-[#f5f7fa] p-3 rounded-xl border border-neutral-200/60">
                            <span class="text-emerald-600 font-bold mt-0.5">✓</span>
                            <span class="leading-relaxed">${item}</span>
                          </li>
                        `).join('')}
                      </ul>
                    </div>
                  </div>

                  <div class="pt-4 border-t border-neutral-100 flex items-center justify-between">
                    <a href="#/contacto" class="text-xs font-bold text-neutral-900 hover:text-red-600 transition-colors flex items-center gap-1.5">
                      <span>Solicitar información</span>
                      <span>→</span>
                    </a>
                    <a href="#/cotizacion" class="px-4 py-2 rounded-full bg-neutral-900 hover:bg-red-600 text-white font-bold text-xs transition-colors">
                      Cotizar servicio
                    </a>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- Obsidian Assistance Strip -->
        <section class="bg-[#07090e] text-white py-16">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div class="text-center sm:text-left">
              <h3 class="text-lg font-extrabold text-white">¿Tienes dudas sobre el cumplimiento de una normativa?</h3>
              <p class="text-xs sm:text-sm text-neutral-400 mt-1">Conversa con nuestro equipo para definir el estándar técnico apropiado para tu edificación.</p>
            </div>
            <a href="#/contacto" class="px-7 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-950/40 transition-all flex-shrink-0">
              Contactar al equipo técnico
            </a>
          </div>
        </section>
      </div>
    `;
  },

  mount() {}
};
