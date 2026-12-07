/**
 * ONFIRE - VISTA DE CAPACITACIONES Y WEBINARS (/capacitaciones)
 * Recorrido 3 completo con arquitectura limpia Obsidian / Blanco / Slate
 */

import { ONFIRE_DATA } from '../data.js';
import { store } from '../store.js';
import { modals } from '../components/modals.js';

function getMergedTrainings() {
  const dynamic = store.getTrainings();
  const baseList = (Array.isArray(dynamic) && dynamic.length > 0) ? dynamic : ONFIRE_DATA.trainings;
  return baseList.map(tr => {
    const localMatch = ONFIRE_DATA.trainings.find(x => x.id === tr.id) || {};
    return {
      ...localMatch,
      ...tr,
      summary: tr.summary || localMatch.summary || '',
      topics: (Array.isArray(tr.topics) && tr.topics.length > 0) ? tr.topics : (localMatch.topics || []),
      cost: tr.cost || localMatch.cost || (Number(tr.price) > 0 ? `$${Number(tr.price).toFixed(2)} USD` : '')
    };
  });
}

export const trainingsView = {
  render() {
    const trainings = getMergedTrainings();

    return `
      <div>
        <!-- Full-Width Clean Obsidian Header -->
        <section class="bg-[#07090e] text-white pt-32 sm:pt-36 pb-16 relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(249,115,22,0.12),transparent)] pointer-events-none"></div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-3xl">
              Conocimiento que fortalece la prevención
            </h1>
            <p class="text-sm text-neutral-400 leading-relaxed max-w-2xl">
              Impartimos jornadas técnicas, certificaciones oficiales y webinars especializados para capacitar a proyectistas, instaladores, ingenieros y responsables de seguridad en Ecuador.
            </p>
          </div>
        </section>

        <!-- Clean Cool-Gray Trainings Grid -->
        <section class="bg-[#eef1f6] text-neutral-900 py-16 sm:py-20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-neutral-300/70">
              <h2 class="text-xl font-extrabold text-neutral-900 tracking-tight">Actividades Programadas</h2>
              <span class="text-xs text-neutral-500 font-medium">Modalidades presencial en Guayaquil y virtual en vivo</span>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
              ${trainings.map(tr => `
                <div class="rounded-2xl bg-white border border-neutral-200/80 hover:border-neutral-300 shadow-xs hover:shadow-md transition-all p-6 sm:p-7 flex flex-col justify-between space-y-6">
                  
                  <div class="space-y-4">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                        tr.statusType === 'open'
                          ? 'bg-red-50 text-red-600'
                          : 'bg-neutral-100 text-neutral-500'
                      }">
                        ${tr.status}
                      </span>
                      <span class="text-xs text-neutral-400 font-semibold">${tr.duration}</span>
                    </div>

                    <h3 class="text-lg font-extrabold text-neutral-900 leading-snug">${tr.title}</h3>

                    <div class="p-3.5 rounded-xl bg-[#f5f7fa] border border-neutral-200/70 text-xs space-y-1.5 text-neutral-700">
                      <div><strong class="text-neutral-900">Fecha:</strong> ${store.escapeHtml(tr.date)}</div>
                      <div><strong class="text-neutral-900">Horario:</strong> ${store.escapeHtml(tr.time)}</div>
                      <div><strong class="text-neutral-900">Modalidad:</strong> ${store.escapeHtml(tr.modality)}</div>
                      ${(tr.instructor || tr.speaker) ? `<div><strong class="text-neutral-900">Instructor:</strong> ${store.escapeHtml(tr.instructor || tr.speaker)}</div>` : ''}
                      ${tr.cost ? `<div><strong class="text-neutral-900">Inversión:</strong> ${store.escapeHtml(tr.cost)}</div>` : ''}
                    </div>

                    <p class="text-xs text-neutral-600 leading-relaxed">${tr.summary}</p>

                    <div class="space-y-2 pt-1">
                      <h4 class="text-[11px] font-bold uppercase tracking-widest text-neutral-400">Temario clave</h4>
                      <ul class="space-y-1.5 text-xs text-neutral-700">
                        ${tr.topics.map(topic => `
                          <li class="flex items-start gap-2">
                            <span class="text-red-500 text-sm leading-none mt-0.5">•</span>
                            <span class="leading-snug">${topic}</span>
                          </li>
                        `).join('')}
                      </ul>
                    </div>

                    <div class="pt-1 text-[11px] text-neutral-500">
                      <strong class="text-neutral-700">Dirigido a:</strong> ${tr.targetAudience}
                    </div>
                  </div>

                  <div class="pt-4 border-t border-neutral-100 space-y-2.5">
                    ${tr.statusType === 'open' ? `
                      <button class="register-training-btn w-full py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2" data-id="${tr.id}">
                        <span>Inscribirme en esta actividad</span>
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                      </button>
                    ` : `
                      <button class="w-full py-3 px-4 rounded-xl bg-neutral-100 text-neutral-400 font-bold text-xs cursor-not-allowed text-center" disabled>
                        Próximamente
                      </button>
                    `}
                    ${tr.formUrl ? `
                      <a href="${store.safeUrl(tr.formUrl, '#')}" target="_blank" rel="noopener noreferrer" class="w-full py-2.5 px-4 rounded-xl bg-[#f8fafc] hover:bg-neutral-100 border border-neutral-200 text-neutral-800 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5">
                        <span>Formulario oficial en Google Forms</span>
                        <span>↗</span>
                      </a>
                    ` : ''}
                    ${tr.videoUrl ? `
                      <a href="${store.safeUrl(tr.videoUrl, '#')}" target="_blank" rel="noopener noreferrer" class="w-full py-2.5 px-4 rounded-xl bg-[#f8fafc] hover:bg-neutral-100 border border-neutral-200 text-neutral-800 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5">
                        <span>Ver resumen Curso AVENAR en YouTube</span>
                        <span>↗</span>
                      </a>
                    ` : ''}
                  </div>

                </div>
              `).join('')}
            </div>

            ${Array.isArray(ONFIRE_DATA.testimonials) && ONFIRE_DATA.testimonials.length > 0 ? `
              <div class="pt-6 space-y-4">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-bold uppercase tracking-widest text-red-600">Respaldo de Participantes</span>
                  <span class="text-[11px] text-neutral-500">Experiencia real en campo</span>
                </div>
                <div class="grid grid-cols-1 gap-4">
                  ${ONFIRE_DATA.testimonials.map(tm => `
                    <blockquote class="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-3">
                      <p class="text-xs sm:text-sm text-neutral-700 leading-relaxed italic">
                        "${store.escapeHtml(tm.quote)}"
                      </p>
                      <footer class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-neutral-100 text-xs">
                        <div>
                          <strong class="text-neutral-900 font-bold">${store.escapeHtml(tm.author)}</strong>
                          <span class="text-neutral-500"> · ${store.escapeHtml(tm.role)}</span>
                        </div>
                        <span class="text-[11px] font-semibold text-neutral-500">${store.escapeHtml(tm.context)}</span>
                      </footer>
                    </blockquote>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        </section>

        <!-- Obsidian Corporate Banner -->
        <section class="bg-[#07090e] text-white py-16">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div class="space-y-1 text-center sm:text-left">
              <h3 class="text-xl font-extrabold text-white">¿Requieres una capacitación in-company para tu empresa?</h3>
              <p class="text-xs sm:text-sm text-neutral-400 max-w-xl">
                Diseñamos sesiones técnicas privadas para brigadas industriales, integradores de sistemas y equipos de mantenimiento en Guayaquil.
              </p>
            </div>
            <a href="#/contacto" class="px-7 py-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-white font-bold text-xs transition-colors border border-white/10 flex-shrink-0">
              Coordinar capacitación privada
            </a>
          </div>
        </section>
      </div>
    `;
  },

  mount() {
    const trainings = getMergedTrainings();
    document.querySelectorAll('.register-training-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const tr = trainings.find(t => t.id === id);
        if (tr) modals.openTrainingModal(tr);
      });
    });
  }
};
