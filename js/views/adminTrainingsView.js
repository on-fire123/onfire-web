/**
 * ONFIRE - GESTIÓN DE CAPACITACIONES TÉCNICAS (ADMIN)
 * Administración de cursos y jornadas, inscritos reales y edición
 */

import { store } from '../store.js';
import { adminLayout, adminIcon } from './adminLayout.js';
import { toast } from '../components/toast.js';

export const adminTrainingsView = {
  render() {
    const trainings = store.getTrainings();

    const contentHtml = `
      <div class="space-y-6">
        
        <!-- Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Capacitaciones y Certificaciones</h1>
              <span class="px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-100 text-neutral-600 border border-neutral-200/80">
                Academia OnFire
              </span>
            </div>
            <p class="text-xs text-neutral-500">Jornadas técnicas presenciales en Guayaquil y talleres online para ingenieros e instaladores.</p>
          </div>

          <div class="flex items-center gap-2">
            <button id="btn-new-training" class="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-xs shadow-sm">
              + Nueva Jornada
            </button>
          </div>
        </div>

        <!-- Trainings Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${trainings.map(t => {
            const enrolledCount = Number(t.enrolled) || 0;
            const capacityCount = Number(t.capacity) || 25;
            const priceLabel = Number(t.price) > 0 ? `$${Number(t.price).toFixed(2)} USD` : (t.cost || 'Gratuito');
            return `
              <div class="rounded-2xl bg-white border border-neutral-200/80 p-5 space-y-4 shadow-xs flex flex-col justify-between">
                <div class="space-y-3">
                  <div class="flex items-center justify-between">
                    <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#f4f5f7] text-neutral-700 border border-neutral-200">
                      ${store.escapeHtml(t.modality || 'Presencial Guayaquil')}
                    </span>
                    <span class="text-xs font-mono font-bold text-emerald-600">${store.escapeHtml(priceLabel)}</span>
                  </div>

                  <h3 class="text-sm font-bold text-neutral-900 leading-snug">${store.escapeHtml(t.title)}</h3>
                  <p class="text-xs text-neutral-500 line-clamp-2">${store.escapeHtml(t.summary || t.description || t.targetAudience || 'Formación técnica especializada para profesionales.')}</p>
                </div>

                <div class="pt-3 border-t border-neutral-100 space-y-2 text-xs">
                  <div class="flex justify-between text-neutral-500">
                    <span>Fecha:</span>
                    <span class="text-neutral-900 font-medium">${store.escapeHtml(t.date || 'Próxima convocatoria')}</span>
                  </div>
                  <div class="flex justify-between text-neutral-500">
                    <span>Cupos Ocupados:</span>
                    <span class="text-neutral-900 font-mono font-bold">${enrolledCount} / ${capacityCount} participantes</span>
                  </div>
                  <div class="flex items-center gap-2 pt-2">
                    <button data-view-attendees="${store.escapeHtml(t.id)}" class="flex-1 py-1.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-800 hover:text-white text-xs font-semibold transition-colors">
                      Ver Inscritos (${enrolledCount})
                    </button>
                    <button data-edit-training="${store.escapeHtml(t.id)}" class="p-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700" title="Editar">
                      ${adminIcon('edit', 'w-3.5 h-3.5')}
                    </button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Training Modal Backdrop -->
        <div id="training-modal-backdrop" class="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 hidden">
          <div id="training-modal-content" class="w-full max-w-lg rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto text-neutral-900">
            <!-- Modal Content -->
          </div>
        </div>

      </div>
    `;

    return adminLayout.render(contentHtml, 'capacitaciones');
  },

  mount() {
    adminLayout.mount();

    // View attendees
    document.querySelectorAll('[data-view-attendees]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-view-attendees');
        this.openAttendeesModal(id);
      });
    });

    // Edit training
    document.querySelectorAll('[data-edit-training]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-edit-training');
        const tr = store.getTrainings().find(item => item.id === id);
        if (!tr) return;
        const newTitle = prompt('Título de la capacitación:', tr.title);
        if (newTitle === null) return;
        const newDate = prompt('Fecha / Convocatoria:', tr.date || 'Próximamente');
        if (newDate === null) return;
        store.saveTraining({ ...tr, title: newTitle.trim() || tr.title, date: newDate.trim() || tr.date });
        toast.show({ title: "Capacitación actualizada", message: "Los cambios fueron guardados.", type: "success" });
        this.reload();
      });
    });

    // New Training
    const newBtn = document.getElementById('btn-new-training');
    if (newBtn) {
      newBtn.addEventListener('click', () => {
        const title = prompt("Título del curso o taller:", "Certificación Técnica en Detección Analógica Detnov CAD-150");
        if (title) {
          const newT = {
            id: 'cap-' + Date.now(),
            title: title,
            date: "15 de Noviembre, 2026",
            modality: "Presencial Guayaquil",
            price: 0,
            capacity: 25,
            enrolled: 0,
            status: "Inscripciones Abiertas",
            statusType: "open",
            targetAudience: "Ingenieros e integradores de sistemas."
          };
          store.saveTraining(newT);
          toast.show({ title: "Capacitación creada", message: `Se agendó '${title}'.`, type: "success" });
          this.reload();
        }
      });
      const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
      if (urlParams.get('action') === 'new') {
        window.history.replaceState(null, '', '#/admin/capacitaciones');
        setTimeout(() => newBtn.click(), 50);
      }
    }
  },

  async openAttendeesModal(trainingId) {
    const backdrop = document.getElementById('training-modal-backdrop');
    const container = document.getElementById('training-modal-content');
    if (!backdrop || !container) return;

    let attendees = [];
    if (store.isBackendMode) {
      try {
        attendees = await store.getTrainingRegistrations(trainingId);
      } catch (err) {
        attendees = [];
      }
    }

    container.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
        <div>
          <span class="text-amber-600 font-mono text-[10px] font-bold">Listado Oficial de Asistentes</span>
          <h3 class="text-sm font-bold text-neutral-900">Inscripciones Registradas (${attendees.length})</h3>
        </div>
        <button id="modal-train-close" class="text-neutral-400 hover:text-neutral-900">✕</button>
      </div>

      <div class="space-y-2 max-h-60 overflow-y-auto text-xs">
        ${attendees.length > 0 ? attendees.map(a => `
          <div class="p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 flex items-center justify-between gap-2">
            <div>
              <span class="font-bold text-neutral-900 block">${store.escapeHtml(a.name)}</span>
              <span class="text-[10px] text-neutral-500">${store.escapeHtml(a.company)} · ${store.escapeHtml(a.email)} · ${store.escapeHtml(a.phone)}</span>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex-shrink-0">
              Confirmado
            </span>
          </div>
        `).join('') : `
          <div class="p-8 rounded-xl bg-[#f8fafc] border border-dashed border-neutral-200 text-center text-neutral-400">
            No hay participantes inscritos en esta jornada todavía.
          </div>
        `}
      </div>

      <div class="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs">
        <button id="btn-export-attendees" class="px-3 py-1.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 font-semibold inline-flex items-center gap-1.5">
          ${adminIcon('download', 'w-3.5 h-3.5')}
          <span>Exportar Asistencia (CSV)</span>
        </button>
        <button id="modal-train-done" class="px-4 py-1.5 rounded-xl bg-red-600 text-white font-bold">
          Cerrar
        </button>
      </div>
    `;

    backdrop.classList.remove('hidden');

    const closeBtn = document.getElementById('modal-train-close');
    const doneBtn = document.getElementById('modal-train-done');
    const expBtn = document.getElementById('btn-export-attendees');

    if (closeBtn) closeBtn.addEventListener('click', () => backdrop.classList.add('hidden'));
    if (doneBtn) doneBtn.addEventListener('click', () => backdrop.classList.add('hidden'));
    if (expBtn) expBtn.addEventListener('click', () => {
      store.downloadCsv(
        `asistentes-${trainingId}.csv`,
        ['Nombre', 'Empresa', 'Cargo', 'Email', 'Teléfono', 'Fecha'],
        attendees.map(a => [a.name, a.company, a.role || '', a.email, a.phone, a.date])
      );
      toast.show({ title: "Asistencia descargada", message: "Archivo CSV exportado correctamente.", type: "success" });
    });
  },

  reload() {
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = this.render();
      this.mount();
    }
  }
};
