/**
 * ONFIRE - VISTA DE SOLUCIONES TÉCNICAS (/soluciones)
 * Enfoque de ingeniería y consultoría con contraste Obsidian / Blanco / Slate
 */

import { ONFIRE_DATA } from '../data.js';
import { whatsappWidget } from '../components/whatsapp.js';

export const solutionsView = {
  render() {
    const solutions = ONFIRE_DATA.solutions;

    return `
      <div>
        <!-- Full-Width Clean Obsidian Page Header -->
        <section class="bg-[#07090e] text-white pt-32 sm:pt-36 pb-16 sm:pb-20 relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(239,68,68,0.12),transparent)] pointer-events-none"></div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs text-neutral-300">
              <span class="w-2 h-2 rounded-full bg-red-500"></span>
              <span>Ingeniería Contra Incendios · Guayaquil, Ecuador</span>
            </div>
            <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-3xl">
              Soluciones de protección contra incendios para diferentes necesidades
            </h1>
            <p class="text-sm text-neutral-400 leading-relaxed max-w-2xl">
              Cada edificación, cuarto técnico o proceso productivo presenta cargas térmicas y riesgos particulares. Diseñamos e integramos soluciones tecnológicas adaptadas a requerimientos normativos NFPA y EN 54.
            </p>
            <div class="pt-2 flex flex-wrap items-center gap-3">
              <a href="#/cotizacion" class="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-950/40 transition-all">
                Solicitar cotización de proyecto
              </a>
              <button id="solutions-hero-advisor" class="px-6 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-neutral-200 hover:text-white font-semibold text-xs sm:text-sm border border-white/10 transition-colors">
                Hablar con un asesor técnico
              </button>
            </div>
          </div>
        </section>

        <!-- Alternating Clean White & Soft Slate Solution Blocks -->
        ${solutions.map((sol, index) => {
          const related = ONFIRE_DATA.products.filter(p => sol.relatedProducts && sol.relatedProducts.includes(p.id));
          const isAlt = index % 2 === 1;

          return `
            <section id="${sol.id}" class="${isAlt ? 'bg-[#eef1f6] border-y border-neutral-200/70' : 'bg-white'} text-neutral-900 py-16 sm:py-20">
              <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  
                  <!-- Left Details -->
                  <div class="lg:col-span-7 space-y-5">
                    <div class="flex items-center gap-3">
                      <span class="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-red-50 text-red-600">
                        SOLUCIÓN 0${index + 1}
                      </span>
                      <span class="text-xs font-medium text-neutral-500">${sol.tagline}</span>
                    </div>

                    <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                      ${sol.title}
                    </h2>

                    <p class="text-sm text-neutral-600 leading-relaxed">
                      ${sol.description}
                    </p>

                    <!-- Key Engineering Benefits -->
                    <div class="space-y-2.5 pt-2">
                      <h4 class="text-[11px] font-bold uppercase tracking-widest text-neutral-400">Ventajas Técnicas</h4>
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        ${sol.benefits.map(b => `
                          <div class="p-3.5 rounded-xl ${isAlt ? 'bg-white' : 'bg-[#f5f7fa]'} border border-neutral-200/80 flex items-start gap-2.5 text-neutral-700">
                            <span class="text-emerald-600 font-bold mt-0.5">✓</span>
                            <span class="leading-snug">${b}</span>
                          </div>
                        `).join('')}
                      </div>
                    </div>

                    <!-- Applications -->
                    <div class="pt-2">
                      <h4 class="text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-2.5">Aplicaciones Habituales</h4>
                      <div class="flex flex-wrap gap-2 text-xs">
                        ${sol.applications.map(app => `
                          <span class="px-3 py-1.5 rounded-full ${isAlt ? 'bg-white' : 'bg-[#f5f7fa]'} text-neutral-700 font-medium border border-neutral-200/80">${app}</span>
                        `).join('')}
                      </div>
                    </div>
                  </div>

                  <!-- Right Related Tech Card -->
                  <div class="lg:col-span-5">
                    <div class="p-6 rounded-2xl ${isAlt ? 'bg-white' : 'bg-[#f5f7fa]'} border border-neutral-200/80 shadow-xs space-y-4">
                      <div class="flex items-center justify-between">
                        <h4 class="text-xs font-bold uppercase tracking-widest text-red-600">Tecnología Vinculada</h4>
                        <span class="text-[11px] text-neutral-400 font-medium">Componentes clave</span>
                      </div>

                      <div class="space-y-2.5">
                        ${related.map(prod => `
                          <a href="#/producto/${prod.id}" class="flex items-center gap-3.5 p-3 rounded-xl bg-white hover:bg-neutral-50 border border-neutral-200/80 hover:border-neutral-300 transition-all group">
                            <img src="${prod.thumbnail}" alt="${prod.name}" class="w-12 h-12 object-contain rounded-lg bg-[#f4f5f7] p-1.5 flex-shrink-0" />
                            <div class="min-w-0 flex-1">
                              <span class="text-[10px] font-bold text-red-600 uppercase">${prod.brand}</span>
                              <h5 class="text-xs font-bold text-neutral-900 group-hover:text-red-600 transition-colors truncate">${prod.name}</h5>
                              <span class="text-[11px] text-neutral-500">${prod.type === 'direct_sale' && prod.price != null ? '$' + Number(prod.price).toFixed(2) + ' USD' : 'Bajo cotización'}</span>
                            </div>
                            <span class="text-neutral-400 group-hover:text-neutral-900 transition-colors">→</span>
                          </a>
                        `).join('')}
                      </div>

                      <div class="pt-3 border-t border-neutral-200/70 flex flex-col gap-2">
                        <a href="#/cotizacion?solucion=${sol.id}" class="w-full py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs text-center transition-colors">
                          Solicitar cotización para esta solución
                        </a>
                        <button class="sol-advisor-btn w-full py-2.5 px-4 rounded-xl bg-white hover:bg-neutral-100 text-neutral-800 font-semibold text-xs border border-neutral-200 transition-colors" data-sol="${sol.title}">
                          Hablar con un asesor
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </section>
          `;
        }).join('')}

        <!-- Bottom Assistance Callout (Obsidian) -->
        <section class="bg-[#07090e] text-white py-16 sm:py-20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div class="space-y-1.5 text-center sm:text-left">
              <h3 class="text-xl font-extrabold text-white">¿Tu proyecto requiere una evaluación a medida?</h3>
              <p class="text-xs sm:text-sm text-neutral-400 max-w-2xl">
                Coordinamos visitas técnicas en Guayaquil y revisión preliminar de especificaciones técnicas para integradores y empresas.
              </p>
            </div>
            <a href="#/cotizacion" class="px-8 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-950/40 transition-all flex-shrink-0">
              Iniciar solicitud de cotización
            </a>
          </div>
        </section>
      </div>
    `;
  },

  mount() {
    const heroAdv = document.getElementById('solutions-hero-advisor');
    if (heroAdv) {
      heroAdv.addEventListener('click', () => {
        whatsappWidget.openWithTopic('Necesito asesoría técnica', 'Hola, deseo asesoría técnica para un proyecto contra incendios.');
      });
    }

    document.querySelectorAll('.sol-advisor-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const title = btn.getAttribute('data-sol');
        whatsappWidget.openWithTopic('Solicitar cotización', `Hola, deseo cotizar la solución: ${title}.`);
      });
    });
  }
};
