/**
 * ONFIRE - VISTAS COMPLEMENTARIAS DEL PANEL ADMINISTRATIVO (Modo Claro SaaS)
 * Interfaces para Leads, Mensajes, Blog/Contenido, Medios, SEO, Reportes, Usuarios y Registro de Actividad.
 */

import { store } from '../store.js';
import { adminLayout, adminIcon, renderNotifyEmailField, bindNotifyEmailField, buildAssignmentToast } from './adminLayout.js';
import { toast } from '../components/toast.js';

// ==========================================
// 1. LEADS Y CONTACTOS
// ==========================================
export const adminLeadsView = {
  searchQuery: '',
  statusFilter: 'all',

  render() {
    const storeLeads = store.getLeads();
    const rawLeads = store.isBackendMode
      ? storeLeads
      : (storeLeads && storeLeads.length ? storeLeads : [
          { id: "LED-101", date: "21/10/2026", name: "Ing. Xavier Morales", company: "Almacenes De Prati", email: "xmorales@deprati.com.ec", phone: "0994567890", topic: "Revisión de lazo analógico CAD-150", source: "Formulario de Contacto", status: "Nuevo" },
          { id: "LED-102", date: "20/10/2026", name: "Arq. Mónica Cevallos", company: "Inmobiliaria Samborondón", email: "mcevallos@isamborondon.ec", phone: "0981234567", topic: "Asesoría para edificio de 14 pisos", source: "Botón WhatsApp Hero", status: "Contactado" },
          { id: "LED-103", date: "19/10/2026", name: "Carlos Quintana", company: "Industrias Lácteas Toni", email: "cquintana@toni.ec", phone: "0993456781", topic: "Detección por aspiración para cámaras frías", source: "Página de Soluciones", status: "En Proceso" }
        ]);

    const currentUser = store.getCurrentUser();
    const myName = (currentUser?.name || '').trim().toLowerCase();
    const s = this.searchQuery.trim().toLowerCase();
    const leads = rawLeads.filter(l => {
      if (this.statusFilter === 'mine') {
        if (!myName || (l.assignedTo || '').trim().toLowerCase() !== myName) return false;
      } else if (this.statusFilter === 'reminder') {
        if (!l.followUpAt || l.followUpDone) return false;
      } else if (this.statusFilter !== 'all' && (l.status || 'Nuevo') !== this.statusFilter) {
        return false;
      }
      if (!s) return true;
      return (l.name || '').toLowerCase().includes(s) ||
        (l.company || '').toLowerCase().includes(s) ||
        (l.email || '').toLowerCase().includes(s) ||
        (l.assignedTo || '').toLowerCase().includes(s) ||
        (l.topic || '').toLowerCase().includes(s);
    });

    const leadStatuses = ['Nuevo', 'Contactado', 'En Proceso', 'Convertido', 'Descartado'];
    const reminderCount = rawLeads.filter(l => l.followUpAt && !l.followUpDone).length;
    const myLeadsCount = myName ? rawLeads.filter(l => (l.assignedTo || '').trim().toLowerCase() === myName).length : 0;
    const filterTabs = [
      { id: 'all', label: `Todos (${rawLeads.length})` },
      ...(myName ? [{ id: 'mine', label: `👤 Mis asignados (${myLeadsCount})` }] : []),
      { id: 'Nuevo', label: `Nuevos (${rawLeads.filter(l => (l.status || 'Nuevo') === 'Nuevo').length})` },
      { id: 'Contactado', label: `Contactados (${rawLeads.filter(l => l.status === 'Contactado').length})` },
      { id: 'En Proceso', label: `En Proceso (${rawLeads.filter(l => l.status === 'En Proceso').length})` },
      { id: 'Convertido', label: `Convertidos (${rawLeads.filter(l => l.status === 'Convertido').length})` },
      { id: 'reminder', label: `🔔 Seguimientos (${reminderCount})` }
    ];

    const contentHtml = `
      <div class="space-y-6">
        <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Leads &amp; Contactos Comerciales</h1>
              <span class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-neutral-100 text-neutral-600 border border-neutral-200/80 tabular-nums shrink-0">
                ${rawLeads.length}
              </span>
            </div>
            <p class="text-xs text-neutral-500 mt-0.5">Prospectos captados desde formularios web, capacitaciones y registro manual (sincronizados con HubSpot).</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <input type="text" id="leads-search-input" value="${store.escapeHtml(this.searchQuery)}" placeholder="Buscar lead, empresa, correo..." class="px-3 py-2 rounded-xl bg-white border border-neutral-200 text-xs text-neutral-900 focus:border-red-500 outline-none w-full sm:w-52" />
            <button id="btn-export-leads" class="px-3 py-2 rounded-xl bg-white border border-neutral-200 text-neutral-700 text-xs font-semibold hover:bg-neutral-100 shadow-xs inline-flex items-center gap-1.5 whitespace-nowrap">
              ${adminIcon('download', 'w-3.5 h-3.5 text-neutral-500')}
              <span>Exportar Leads</span>
            </button>
            <button id="btn-new-lead" class="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-xs shadow-sm whitespace-nowrap">
              + Nuevo Lead
            </button>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-neutral-200/80 w-fit max-w-full text-xs shadow-xs">
          ${filterTabs.map(t => `
            <button data-lead-filter="${t.id}" class="px-3 py-1.5 rounded-xl font-bold transition-all whitespace-nowrap ${this.statusFilter === t.id ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:text-neutral-900'}">${t.label}</button>
          `).join('')}
        </div>

        <div class="bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-[#f8fafc] text-neutral-500 uppercase text-[10px] font-bold tracking-wider border-b border-neutral-200">
                <tr>
                  <th class="px-3.5 py-3">Fecha</th>
                  <th class="px-3.5 py-3">Nombre / Contacto</th>
                  <th class="px-3.5 py-3 hidden xl:table-cell">Empresa</th>
                  <th class="px-3.5 py-3">Interés Técnico</th>
                  <th class="px-3.5 py-3 hidden 2xl:table-cell">Origen</th>
                  <th class="px-3.5 py-3">Estado</th>
                  <th class="px-3.5 py-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-100">
                ${leads.length > 0 ? leads.map(l => {
                  const owner = l.assignedTo || 'Por asignar';
                  const hasRem = Boolean(l.followUpAt && !l.followUpDone);
                  const isOverdue = hasRem && Date.parse(l.followUpAt) < Date.now();
                  const remLabel = hasRem ? new Date(l.followUpAt).toLocaleString('es-EC', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
                  return `
                  <tr class="hover:bg-[#f8fafc] transition-colors">
                    <td class="px-3.5 py-3 text-neutral-500 font-mono whitespace-nowrap">${store.escapeHtml(l.date)}</td>
                    <td class="px-3.5 py-3">
                      <span class="font-bold text-neutral-900 block">${store.escapeHtml(l.name)}</span>
                      <span class="text-[10px] text-neutral-500 block truncate max-w-[190px]">${store.escapeHtml(l.email)}</span>
                      ${l.company ? `<span class="text-[10px] font-semibold text-neutral-600 xl:hidden block">${store.escapeHtml(l.company)}</span>` : ''}
                    </td>
                    <td class="px-3.5 py-3 text-neutral-800 font-semibold hidden xl:table-cell">${store.escapeHtml(l.company || 'Particular')}</td>
                    <td class="px-3.5 py-3 text-neutral-600 max-w-[210px]" title="${store.escapeHtml(l.topic)}">
                      <span class="block truncate">${store.escapeHtml(l.topic)}</span>
                      <div class="flex flex-wrap items-center gap-1 mt-1">
                        <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold ${owner === 'Por asignar' ? 'bg-amber-50 text-amber-700' : 'bg-neutral-100 text-neutral-700'}">👤 ${store.escapeHtml(owner)}</span>
                        ${hasRem ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold ${isOverdue ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'}">🔔 ${store.escapeHtml(remLabel)}</span>` : ''}
                      </div>
                    </td>
                    <td class="px-3.5 py-3 text-neutral-500 text-[11px] hidden 2xl:table-cell">${store.escapeHtml(l.source)}</td>
                    <td class="px-3.5 py-3">
                      <select data-lead-status="${store.escapeHtml(l.id)}" class="px-2 py-1 rounded-lg bg-[#f4f5f7] border border-neutral-200 text-[11px] font-semibold text-neutral-800 focus:border-red-500 outline-none">
                        ${leadStatuses.map(st => `<option value="${st}" ${l.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                      </select>
                    </td>
                    <td class="px-3.5 py-3 text-right whitespace-nowrap">
                      <div class="inline-flex items-center gap-1">
                        <button data-lead-followup="${store.escapeHtml(l.id)}" class="px-2 py-1.5 rounded-lg ${hasRem ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-[#f4f5f7] text-neutral-600'} hover:bg-neutral-900 hover:text-white font-semibold text-[11px] inline-flex items-center gap-1 transition-colors" title="Asignar responsable y programar recordatorio">
                          <span>🔔</span>
                          <span class="hidden 2xl:inline">Seguimiento</span>
                        </button>
                        ${l.phone ? `
                          <a href="https://wa.me/${String(l.phone || '').replace(/[^0-9]/g, '')}?text=Hola%20${encodeURIComponent(l.name || '')},%20te%20saludamos%20de%20OnFire%20Guayaquil" target="_blank" class="px-2 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white font-bold text-[11px] inline-flex items-center gap-1 transition-colors" title="Escribir por WhatsApp">
                            ${adminIcon('chat', 'w-3.5 h-3.5')}
                          </a>
                        ` : ''}
                        <button data-lead-delete="${store.escapeHtml(l.id)}" class="p-1.5 rounded-lg bg-[#f4f5f7] hover:bg-red-50 text-neutral-500 hover:text-red-600 transition-colors" title="Eliminar lead">
                          ${adminIcon('trash', 'w-3.5 h-3.5')}
                        </button>
                      </div>
                    </td>
                  </tr>
                `;
                }).join('') : `
                  <tr>
                    <td colspan="7" class="px-4 py-10 text-center text-neutral-400">No hay leads registrados todavía.</td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
        </div>

        <div id="lead-modal-backdrop" class="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 hidden">
          <div id="lead-modal-content" class="w-full max-w-lg rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 space-y-4 text-neutral-900"></div>
        </div>
      </div>
    `;

    return adminLayout.render(contentHtml, 'leads');
  },
  mount() {
    adminLayout.mount();

    const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
    if (urlParams.get('mine') === '1') {
      window.history.replaceState(null, '', '#/admin/leads');
      this.statusFilter = 'mine';
      const app = document.getElementById('app');
      if (app) { app.innerHTML = this.render(); this.mount(); return; }
    }

    const searchInput = document.getElementById('leads-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        const app = document.getElementById('app');
        if (app) { app.innerHTML = this.render(); this.mount(); document.getElementById('leads-search-input')?.focus(); }
      });
    }

    document.querySelectorAll('[data-lead-filter]').forEach(tab => {
      tab.addEventListener('click', () => {
        this.statusFilter = tab.getAttribute('data-lead-filter') || 'all';
        const app = document.getElementById('app');
        if (app) { app.innerHTML = this.render(); this.mount(); }
      });
    });

    const newLeadBtn = document.getElementById('btn-new-lead');
    if (newLeadBtn) {
      newLeadBtn.addEventListener('click', () => this.openNewLeadModal());
      const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
      if (urlParams.get('action') === 'new') {
        window.history.replaceState(null, '', '#/admin/leads');
        setTimeout(() => newLeadBtn.click(), 50);
      }
    }

    document.querySelectorAll('[data-lead-status]').forEach(sel => {
      sel.addEventListener('change', async () => {
        const id = sel.getAttribute('data-lead-status');
        try {
          await store.updateLeadMessage(id, { status: sel.value, unread: false });
          toast.show({ title: "Lead actualizado", message: `Estado cambiado a '${sel.value}'.`, type: "success" });
          const app = document.getElementById('app');
          if (app) { app.innerHTML = this.render(); this.mount(); }
        } catch (err) {
          toast.show({ title: "Error", message: err.message, type: "error" });
        }
      });
    });

    document.querySelectorAll('[data-lead-followup]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-lead-followup');
        const found = store.getLeads().find(item => item.id === id) || [
          { id: "LED-101", date: "21/10/2026", name: "Ing. Xavier Morales", company: "Almacenes De Prati", email: "xmorales@deprati.com.ec", phone: "0994567890", topic: "Revisión de lazo analógico CAD-150", source: "Formulario de Contacto", status: "Nuevo" },
          { id: "LED-102", date: "20/10/2026", name: "Arq. Mónica Cevallos", company: "Inmobiliaria Samborondón", email: "mcevallos@isamborondon.ec", phone: "0981234567", topic: "Asesoría para edificio de 14 pisos", source: "Botón WhatsApp Hero", status: "Contactado" },
          { id: "LED-103", date: "19/10/2026", name: "Carlos Quintana", company: "Industrias Lácteas Toni", email: "cquintana@toni.ec", phone: "0993456781", topic: "Detección por aspiración para cámaras frías", source: "Página de Soluciones", status: "En Proceso" }
        ].find(item => item.id === id);
        if (found) this.openLeadFollowUpModal(found);
      });
    });

    document.querySelectorAll('[data-lead-delete]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-lead-delete');
        if (!id || !confirm('¿Eliminar este prospecto del listado?')) return;
        try {
          await store.deleteLeadMessage(id);
          toast.show({ title: "Lead eliminado", message: "Registro retirado correctamente.", type: "info" });
          const app = document.getElementById('app');
          if (app) { app.innerHTML = this.render(); this.mount(); }
        } catch (err) {
          toast.show({ title: "Error", message: err.message, type: "error" });
        }
      });
    });

    const btn = document.getElementById('btn-export-leads');
    if (btn) btn.addEventListener('click', () => {
      const list = store.getLeads();
      store.downloadCsv(
        'leads-onfire.csv',
        ['ID', 'Fecha', 'Nombre', 'Empresa', 'Email', 'Teléfono', 'Interés', 'Origen', 'Estado'],
        list.map(l => [l.id, l.date, l.name, l.company, l.email, l.phone, l.topic, l.source, l.status])
      );
      toast.show({ title: "Leads exportados", message: "Descarga leads-onfire.csv generada con éxito.", type: "success" });
    });
  },

  openNewLeadModal() {
    const backdrop = document.getElementById('lead-modal-backdrop');
    const content = document.getElementById('lead-modal-content');
    if (!backdrop || !content) return;

    content.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
        <h3 class="text-sm font-black text-neutral-900">Registrar Nuevo Lead Comercial</h3>
        <button id="lead-m-close" class="text-neutral-400 hover:text-neutral-900 p-1">✕</button>
      </div>
      <form id="lead-new-form" class="space-y-3 text-xs">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Nombre completo *</label>
            <input type="text" id="lf-name" required placeholder="Ej. Ing. Luis Mendoza" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200" />
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Empresa / Organización</label>
            <input type="text" id="lf-company" placeholder="Ej. Constructora Pacífico" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200" />
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Correo electrónico *</label>
            <input type="email" id="lf-email" required placeholder="contacto@empresa.ec" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200" />
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Teléfono / WhatsApp</label>
            <input type="tel" id="lf-phone" placeholder="0991234567" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200" />
          </div>
        </div>
        <div>
          <label class="block font-semibold text-neutral-700 mb-1">Interés técnico / Proyecto *</label>
          <input type="text" id="lf-topic" required placeholder="Ej. Sistema detección direccionable 48 puntos" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200" />
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Origen del prospecto</label>
            <select id="lf-source" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200">
              <option value="Registro Manual Admin">Registro Manual Admin</option>
              <option value="WhatsApp Corporativo">WhatsApp Corporativo</option>
              <option value="Llamada Entrante">Llamada Entrante</option>
              <option value="Feria / Visita Técnica">Feria / Visita Técnica</option>
            </select>
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Responsable Asignado</label>
            <select id="lf-assigned" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200">
              <option value="Por asignar">Por asignar</option>
              ${store.getTeamAssignees().map(name => `<option value="${store.escapeHtml(name)}">${store.escapeHtml(name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Recordatorio (Fecha y hora)</label>
            <input type="datetime-local" id="lf-followup-at" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200" />
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Nota del recordatorio</label>
            <input type="text" id="lf-followup-note" placeholder="Ej. Llamar para agendar visita" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200" />
          </div>
        </div>
        ${renderNotifyEmailField('lf', 'Por asignar')}
        <div class="pt-3 border-t border-neutral-100 flex justify-end gap-2">
          <button type="button" id="lead-m-cancel" class="px-4 py-2 rounded-xl bg-[#f4f5f7] text-neutral-700 font-semibold">Cancelar</button>
          <button type="submit" id="lead-m-submit" class="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-bold transition-colors">Guardar Lead &amp; HubSpot</button>
        </div>
      </form>
    `;

    backdrop.classList.remove('hidden');
    bindNotifyEmailField('lf', 'lf-assigned');
    document.getElementById('lead-m-close')?.addEventListener('click', () => backdrop.classList.add('hidden'));
    document.getElementById('lead-m-cancel')?.addEventListener('click', () => backdrop.classList.add('hidden'));

    document.getElementById('lead-new-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('lead-m-submit');
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Guardando...'; }
      try {
        const res = await store.createLead({
          name: document.getElementById('lf-name').value.trim(),
          company: document.getElementById('lf-company').value.trim(),
          email: document.getElementById('lf-email').value.trim(),
          phone: document.getElementById('lf-phone').value.trim(),
          topic: document.getElementById('lf-topic').value.trim(),
          reason: 'Cotizaciones',
          source: document.getElementById('lf-source').value,
          assignedTo: document.getElementById('lf-assigned')?.value || 'Por asignar',
          notifyEmail: document.getElementById('lf-notify-email')?.value.trim() || '',
          followUpAt: document.getElementById('lf-followup-at')?.value || '',
          followUpNote: document.getElementById('lf-followup-note')?.value.trim() || ''
        });
        backdrop.classList.add('hidden');
        toast.show({
          title: "Lead guardado",
          message: buildAssignmentToast("Prospecto registrado y sincronizado con HubSpot CRM.", res),
          type: "success"
        });
        const app = document.getElementById('app');
        if (app) { app.innerHTML = this.render(); this.mount(); }
      } catch (err) {
        toast.show({ title: "Error de validación", message: err.message || 'No se pudo registrar el lead.', type: "error" });
      } finally {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Guardar Lead & HubSpot'; }
      }
    });
  },

  openLeadFollowUpModal(lead) {
    const backdrop = document.getElementById('lead-modal-backdrop');
    const content = document.getElementById('lead-modal-content');
    if (!backdrop || !content) return;

    const assignees = [...new Set([...store.getTeamAssignees(), ...(lead.assignedTo && lead.assignedTo !== 'Por asignar' ? [lead.assignedTo] : [])])];

    content.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
        <div>
          <span class="text-[10px] font-mono font-bold text-red-600 uppercase">${store.escapeHtml(lead.id)} · Seguimiento Comercial</span>
          <h3 class="text-sm font-black text-neutral-900">${store.escapeHtml(lead.name)}</h3>
        </div>
        <button id="lf-fu-close" class="text-neutral-400 hover:text-neutral-900 p-1">✕</button>
      </div>
      <form id="lead-followup-form" class="space-y-3 text-xs">
        <div>
          <label class="block font-semibold text-neutral-700 mb-1">Responsable Asignado</label>
          <select id="lfu-assigned" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 font-semibold">
            <option value="Por asignar" ${(!lead.assignedTo || lead.assignedTo === 'Por asignar') ? 'selected' : ''}>Por asignar</option>
            ${assignees.map(name => `<option value="${store.escapeHtml(name)}" ${lead.assignedTo === name ? 'selected' : ''}>${store.escapeHtml(name)}</option>`).join('')}
          </select>
        </div>
        ${renderNotifyEmailField('lfu', lead.assignedTo || 'Por asignar')}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Fecha y hora del recordatorio</label>
            <input type="datetime-local" id="lfu-at" value="${store.escapeHtml(lead.followUpAt || '')}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200" />
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Acción / Nota</label>
            <input type="text" id="lfu-note" value="${store.escapeHtml(lead.followUpNote || '')}" placeholder="Ej. Enviar propuesta o llamar" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200" />
          </div>
        </div>
        <label class="flex items-center gap-2 p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 cursor-pointer font-semibold text-neutral-700">
          <input type="checkbox" id="lfu-done" ${lead.followUpDone ? 'checked' : ''} class="rounded border-neutral-300 text-emerald-600 focus:ring-0" />
          <span>Marcar seguimiento como completado</span>
        </label>
        <div class="pt-3 border-t border-neutral-100 flex justify-end gap-2">
          <button type="button" id="lf-fu-cancel" class="px-4 py-2 rounded-xl bg-[#f4f5f7] text-neutral-700 font-semibold">Cancelar</button>
          <button type="submit" class="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-bold transition-colors">Guardar Asignación</button>
        </div>
      </form>
    `;

    backdrop.classList.remove('hidden');
    bindNotifyEmailField('lfu', 'lfu-assigned');
    document.getElementById('lf-fu-close')?.addEventListener('click', () => backdrop.classList.add('hidden'));
    document.getElementById('lf-fu-cancel')?.addEventListener('click', () => backdrop.classList.add('hidden'));

    document.getElementById('lead-followup-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        const notifyEmail = document.getElementById('lfu-notify-email')?.value.trim() || '';
        const res = await store.updateLeadMessage(lead.id, {
          assignedTo: document.getElementById('lfu-assigned')?.value || 'Por asignar',
          notifyEmail,
          sendNotifyEmail: Boolean(notifyEmail),
          followUpAt: document.getElementById('lfu-at')?.value || '',
          followUpNote: document.getElementById('lfu-note')?.value.trim() || '',
          followUpDone: Boolean(document.getElementById('lfu-done')?.checked),
          unread: false
        });
        backdrop.classList.add('hidden');
        toast.show({
          title: "Seguimiento guardado",
          message: buildAssignmentToast("Responsable y recordatorio actualizados.", res),
          type: "success"
        });
        const app = document.getElementById('app');
        if (app) { app.innerHTML = this.render(); this.mount(); }
      } catch (err) {
        toast.show({ title: "Error", message: err.message || "No se pudo guardar.", type: "error" });
      }
    });
  }
};

// ==========================================
// 2. MENSAJES Y BUZÓN (INTERACTIVO)
// ==========================================
export const adminMessagesView = {
  filterMode: 'all',
  searchQuery: '',

  render() {
    const storeMsgs = store.getMessages();
    const rawMsgs = store.isBackendMode
      ? storeMsgs
      : (storeMsgs && storeMsgs.length ? storeMsgs : [
          { id: "MSG-01", from: "Ing. Pablo Rivas", company: "Constructora Rivas", email: "pablo.rivas@constructora.ec", phone: "0994567890", reason: "Compras", subject: "Disponibilidad de centrales Detnov CAD-150-1-MINI", message: "Estimados, requerimos confirmar stock y precio por volumen para 4 centrales CAD-150-1-MINI en Guayaquil.", status: "Nuevo", date: "Hoy, 10:45 AM", unread: true },
          { id: "MSG-02", from: "Lcda. Sonia Hurtado", company: "Hospital del Día Sur", email: "shurtado@hospital.gob.ec", phone: "0987654321", reason: "Soporte", subject: "Certificados de homologación para hospital en Guayaquil", message: "Necesitamos fichas técnicas y certificados EN 54 para auditoría bomberil.", status: "Respondido", date: "Ayer, 16:20 PM", unread: false }
        ]);

    const currentUser = store.getCurrentUser();
    const myName = (currentUser?.name || '').trim().toLowerCase();
    const unreadCount = rawMsgs.filter(m => m.unread).length;
    const myMsgsCount = myName ? rawMsgs.filter(m => (m.assignedTo || '').trim().toLowerCase() === myName).length : 0;
    const remMsgsCount = rawMsgs.filter(m => m.followUpAt && !m.followUpDone).length;
    const s = this.searchQuery.trim().toLowerCase();
    const msgs = rawMsgs.filter(m => {
      if (this.filterMode === 'unread' && !m.unread) return false;
      if (this.filterMode === 'attended' && m.unread) return false;
      if (this.filterMode === 'mine' && (!myName || (m.assignedTo || '').trim().toLowerCase() !== myName)) return false;
      if (this.filterMode === 'reminder' && (!m.followUpAt || m.followUpDone)) return false;
      if (!s) return true;
      return (m.from || '').toLowerCase().includes(s) ||
        (m.email || '').toLowerCase().includes(s) ||
        (m.company || '').toLowerCase().includes(s) ||
        (m.assignedTo || '').toLowerCase().includes(s) ||
        (m.subject || '').toLowerCase().includes(s) ||
        (m.message || '').toLowerCase().includes(s);
    });

    const contentHtml = `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Buzón de Mensajes</h1>
              <span class="px-2 py-0.5 rounded-md text-[11px] font-bold ${unreadCount > 0 ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-neutral-100 text-neutral-600 border border-neutral-200/80'}">
                ${unreadCount} sin leer
              </span>
            </div>
            <p class="text-xs text-neutral-500">Haz clic en cualquier consulta recibida desde Contacto para leerla completa, responder o convertirla en cotización.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <input type="text" id="msgs-search-input" value="${store.escapeHtml(this.searchQuery)}" placeholder="Buscar remitente, correo o tema..." class="px-3 py-2 rounded-xl bg-white border border-neutral-200 text-xs text-neutral-900 focus:border-red-500 outline-none w-56" />
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-neutral-200/80 w-fit max-w-full text-xs shadow-xs">
          ${[
            { id: 'all', label: `Todos (${rawMsgs.length})` },
            ...(myName ? [{ id: 'mine', label: `👤 Mis asignados (${myMsgsCount})` }] : []),
            { id: 'unread', label: `Sin leer (${unreadCount})` },
            { id: 'attended', label: `Atendidos (${rawMsgs.length - unreadCount})` },
            { id: 'reminder', label: `🔔 Seguimientos (${remMsgsCount})` }
          ].map(t => `
            <button data-msg-filter="${t.id}" class="px-3 py-1.5 rounded-xl font-bold transition-all whitespace-nowrap ${this.filterMode === t.id ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:text-neutral-900'}">${t.label}</button>
          `).join('')}
        </div>

        <div class="space-y-3">
          ${msgs.length > 0 ? msgs.map(m => `
            <div data-open-msg="${store.escapeHtml(m.id)}" class="p-4 rounded-2xl bg-white border ${m.unread ? 'border-red-300' : 'border-neutral-200/80'} flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all hover:border-red-400 hover:shadow-md cursor-pointer shadow-xs">
              <div class="flex items-start gap-3 min-w-0">
                <span class="mt-1.5 w-2.5 h-2.5 rounded-full flex-shrink-0 ${m.unread ? 'bg-red-500 animate-pulse' : 'bg-neutral-300'}"></span>
                <div class="min-w-0">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="font-bold text-neutral-900 text-xs">${store.escapeHtml(m.from)}</span>
                    <span class="text-[10px] text-neutral-500">(${store.escapeHtml(m.email)})</span>
                    ${m.company ? `<span class="text-[10px] px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600 font-medium">${store.escapeHtml(m.company)}</span>` : ''}
                    <span class="text-[10px] px-2 py-0.5 rounded-full font-bold ${m.unread ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}">${store.escapeHtml(m.status || (m.unread ? 'Nuevo' : 'Leído'))}</span>
                    ${m.assignedTo && m.assignedTo !== 'Por asignar' ? `<span class="text-[10px] px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-700 font-semibold">👤 ${store.escapeHtml(m.assignedTo)}</span>` : ''}
                    ${m.followUpAt && !m.followUpDone ? `<span class="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold">🔔 ${store.escapeHtml(new Date(m.followUpAt).toLocaleString('es-EC', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }))}</span>` : ''}
                  </div>
                  <p class="text-xs text-neutral-800 font-semibold mt-1">${store.escapeHtml(m.subject || m.reason)}</p>
                  ${m.message ? `<p class="text-[11px] text-neutral-500 line-clamp-1 mt-0.5">${store.escapeHtml(m.message)}</p>` : ''}
                </div>
              </div>

              <div class="flex items-center gap-2 flex-shrink-0">
                <span class="text-[11px] text-neutral-400 font-mono">${store.escapeHtml(m.date)}</span>
                <span class="px-2.5 py-1 rounded-lg bg-[#f4f5f7] text-neutral-700 font-semibold text-[11px]">Abrir ↗</span>
              </div>
            </div>
          `).join('') : `
            <div class="p-10 rounded-2xl bg-white border border-neutral-200/80 text-center text-xs text-neutral-400 shadow-xs">
              No hay mensajes que coincidan con el filtro seleccionado.
            </div>
          `}
        </div>

        <div id="msg-modal-backdrop" class="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 hidden">
          <div id="msg-modal-content" class="w-full max-w-xl rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto text-neutral-900"></div>
        </div>
      </div>
    `;

    return adminLayout.render(contentHtml, 'mensajes');
  },

  mount() {
    adminLayout.mount();

    const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
    if (urlParams.get('mine') === '1') {
      window.history.replaceState(null, '', '#/admin/mensajes');
      this.filterMode = 'mine';
      this.reload();
      return;
    }

    const searchInput = document.getElementById('msgs-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        this.reload();
        document.getElementById('msgs-search-input')?.focus();
      });
    }

    document.querySelectorAll('[data-msg-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.filterMode = btn.getAttribute('data-msg-filter');
        this.reload();
      });
    });

    document.querySelectorAll('[data-open-msg]').forEach(card => {
      card.addEventListener('click', async () => {
        const id = card.getAttribute('data-open-msg');
        const list = store.getMessages();
        const fallbackList = list.length ? list : [
          { id: "MSG-01", from: "Ing. Pablo Rivas", company: "Constructora Rivas", email: "pablo.rivas@constructora.ec", phone: "0994567890", reason: "Compras", subject: "Disponibilidad de centrales Detnov CAD-150-1-MINI", message: "Estimados, requerimos confirmar stock y precio por volumen para 4 centrales CAD-150-1-MINI en Guayaquil.", status: "Nuevo", date: "Hoy, 10:45 AM", unread: true },
          { id: "MSG-02", from: "Lcda. Sonia Hurtado", company: "Hospital del Día Sur", email: "shurtado@hospital.gob.ec", phone: "0987654321", reason: "Soporte", subject: "Certificados de homologación para hospital en Guayaquil", message: "Necesitamos fichas técnicas y certificados EN 54 para auditoría bomberil.", status: "Respondido", date: "Ayer, 16:20 PM", unread: false }
        ];
        const found = fallbackList.find(item => item.id === id);
        if (!found) return;
        if (found.unread) {
          try {
            await store.updateLeadMessage(found.id, { unread: false, status: found.status === 'Nuevo' ? 'Leído' : found.status });
            found.unread = false;
            if (found.status === 'Nuevo') found.status = 'Leído';
          } catch (_) {}
        }
        this.openMessageModal(found);
      });
    });
  },

  openMessageModal(m) {
    const backdrop = document.getElementById('msg-modal-backdrop');
    const container = document.getElementById('msg-modal-content');
    if (!backdrop || !container) return;

    const cleanPhone = String(m.phone || '').replace(/[^0-9]/g, '');
    const waHref = cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Hola ${m.from}, recibimos tu mensaje sobre "${m.subject || m.reason}" en OnFire Ecuador.`)}`
      : `https://wa.me/593989921290`;

    container.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
        <div>
          <span class="text-red-600 font-mono font-bold text-[10px] uppercase">${store.escapeHtml(m.id)} · ${store.escapeHtml(m.reason || m.subject || 'Contacto Web')}</span>
          <h3 class="text-base font-bold text-neutral-900">${store.escapeHtml(m.from)}</h3>
        </div>
        <button id="msg-modal-close" type="button" class="text-neutral-400 hover:text-neutral-900">✕</button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-xs">
        <div><span class="text-neutral-400 block">Correo Electrónico:</span><span class="font-semibold text-neutral-900 break-all">${store.escapeHtml(m.email)}</span></div>
        <div><span class="text-neutral-400 block">Teléfono / WhatsApp:</span><span class="font-semibold text-neutral-900">${store.escapeHtml(m.phone || 'No especificado')}</span></div>
        <div><span class="text-neutral-400 block">Empresa:</span><span class="font-semibold text-neutral-900">${store.escapeHtml(m.company || 'Particular')}</span></div>
        <div><span class="text-neutral-400 block">Fecha de envío:</span><span class="font-semibold text-neutral-900">${store.escapeHtml(m.date)}</span></div>
      </div>

      <div class="space-y-1.5 text-xs">
        <span class="font-bold text-neutral-900 block">Mensaje Completo:</span>
        <div class="p-4 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-800 whitespace-pre-wrap leading-relaxed">${store.escapeHtml(m.message || m.subject || 'Sin contenido adicional.')}</div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-xs">
        <div>
          <label class="block font-bold text-neutral-700 mb-1">Estado de Atención</label>
          <select id="msg-status-select" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-200 font-semibold text-neutral-900">
            ${['Nuevo', 'Leído', 'Respondido', 'En Proceso', 'Convertido', 'Archivado'].map(st => `<option value="${st}" ${(m.status || 'Leído') === st ? 'selected' : ''}>${st}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block font-bold text-neutral-700 mb-1">Responsable Asignado</label>
          <select id="msg-assigned-select" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-200 font-semibold text-neutral-900">
            <option value="Por asignar" ${(!m.assignedTo || m.assignedTo === 'Por asignar') ? 'selected' : ''}>Por asignar</option>
            ${[...new Set([...store.getTeamAssignees(), ...(m.assignedTo && m.assignedTo !== 'Por asignar' ? [m.assignedTo] : [])])].map(name => `<option value="${store.escapeHtml(name)}" ${m.assignedTo === name ? 'selected' : ''}>${store.escapeHtml(name)}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block font-bold text-neutral-700 mb-1">🔔 Recordatorio (Fecha y hora)</label>
          <input type="datetime-local" id="msg-followup-at" value="${store.escapeHtml(m.followUpAt || '')}" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-900" />
        </div>
        <div>
          <label class="block font-bold text-neutral-700 mb-1">Nota del recordatorio</label>
          <input type="text" id="msg-followup-note" value="${store.escapeHtml(m.followUpNote || '')}" placeholder="Ej. Llamar al cliente" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-900" />
        </div>
        <div class="sm:col-span-2">
          ${renderNotifyEmailField('msg', m.assignedTo || 'Por asignar')}
        </div>
        <div class="sm:col-span-2 flex items-center justify-between pt-1">
          <label class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-neutral-700 cursor-pointer">
            <input type="checkbox" id="msg-followup-done" ${m.followUpDone ? 'checked' : ''} class="rounded border-neutral-300 text-emerald-600 focus:ring-0" />
            <span>Seguimiento completado</span>
          </label>
          <button id="msg-save-tracking" type="button" class="px-3.5 py-1.5 rounded-lg bg-neutral-900 hover:bg-red-600 text-white font-bold text-xs transition-colors">
            Guardar Asignación y Recordatorio
          </button>
        </div>
      </div>

      <!-- Inline Direct SMTP Reply Composer -->
      <div id="msg-reply-box" class="hidden p-3.5 rounded-xl bg-red-50/40 border border-red-200/80 space-y-2.5 text-xs">
        <div class="flex items-center justify-between">
          <span class="font-bold text-neutral-900">✉️ Responder desde OnFire (SMTP)</span>
          <button type="button" id="msg-reply-cancel" class="text-[11px] font-semibold text-neutral-500 hover:text-neutral-900">Cancelar</button>
        </div>
        <input type="text" id="msg-reply-subject" value="${store.escapeHtml('Re: ' + (m.subject || m.reason || 'Consulta OnFire Protect'))}" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-900 font-semibold" />
        <textarea id="msg-reply-body" rows="4" placeholder="Escribe tu respuesta técnica o comercial para ${store.escapeHtml(m.from)}..." class="w-full px-3 py-2 rounded-lg bg-white border border-neutral-200 text-neutral-900"></textarea>
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] text-neutral-500">Se enviará desde soporte@onfireprotect.com y quedará guardado en el mensaje.</span>
          <button type="button" id="msg-send-reply-btn" class="px-4 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs shrink-0">
            Enviar Respuesta →
          </button>
        </div>
      </div>

      <div class="pt-3 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="flex flex-wrap items-center gap-2">
          <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold inline-flex items-center gap-1.5">
            ${adminIcon('chat', 'w-3.5 h-3.5')}<span>WhatsApp</span>
          </a>
          <button id="msg-toggle-reply-btn" type="button" class="px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-semibold">
            ✉️ Responder por Correo
          </button>
          <a href="mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent('Re: ' + (m.subject || 'Consulta OnFire Protect'))}" class="px-2.5 py-1.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 font-medium text-[11px]" title="Abrir en aplicación local">
            App externa ↗
          </a>
          <button id="msg-convert-quote" type="button" class="px-3 py-1.5 rounded-xl bg-orange-50 hover:bg-orange-600 text-orange-700 hover:text-white border border-orange-200 font-bold transition-colors">
            + Pasar a Cotización
          </button>
        </div>
        <button id="msg-delete-btn" type="button" class="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-600 text-red-600 hover:text-white font-semibold transition-colors">
          Eliminar
        </button>
      </div>
    `;

    backdrop.classList.remove('hidden');
    bindNotifyEmailField('msg', 'msg-assigned-select');
    document.getElementById('msg-toggle-reply-btn')?.addEventListener('click', () => {
      document.getElementById('msg-reply-box')?.classList.toggle('hidden');
      document.getElementById('msg-reply-body')?.focus();
    });
    document.getElementById('msg-reply-cancel')?.addEventListener('click', () => {
      document.getElementById('msg-reply-box')?.classList.add('hidden');
    });
    document.getElementById('msg-send-reply-btn')?.addEventListener('click', async () => {
      const sub = document.getElementById('msg-reply-subject')?.value.trim() || '';
      const bod = document.getElementById('msg-reply-body')?.value.trim() || '';
      if (!sub || bod.length < 3) {
        toast.show({ title: "Campos requeridos", message: "Escribe el asunto y el mensaje de respuesta.", type: "error" });
        return;
      }
      const sendBtn = document.getElementById('msg-send-reply-btn');
      if (sendBtn) { sendBtn.disabled = true; sendBtn.textContent = 'Enviando...'; }
      try {
        const res = await store.replyLeadMessage(m.id, sub, bod);
        backdrop.classList.add('hidden');
        toast.show({
          title: "Correo enviado",
          message: `Respuesta enviada a ${res?.replyMail?.email || m.email} y mensaje marcado como Respondido.`,
          type: "success"
        });
        this.reload();
      } catch (err) {
        toast.show({ title: "Error al enviar", message: err.message || "No se pudo enviar el correo.", type: "error" });
      } finally {
        if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = 'Enviar Respuesta →'; }
      }
    });
    document.getElementById('msg-modal-close')?.addEventListener('click', () => {
      backdrop.classList.add('hidden');
      this.reload();
    });

    document.getElementById('msg-status-select')?.addEventListener('change', async (e) => {
      try {
        await store.updateLeadMessage(m.id, { status: e.target.value, unread: false });
        toast.show({ title: "Mensaje actualizado", message: `Marcado como '${e.target.value}'.`, type: "success" });
      } catch (err) {
        toast.show({ title: "Error", message: err.message, type: "error" });
      }
    });

    document.getElementById('msg-save-tracking')?.addEventListener('click', async () => {
      try {
        const notifyEmail = document.getElementById('msg-notify-email')?.value.trim() || '';
        const res = await store.updateLeadMessage(m.id, {
          status: document.getElementById('msg-status-select')?.value || m.status || 'Leído',
          assignedTo: document.getElementById('msg-assigned-select')?.value || 'Por asignar',
          notifyEmail,
          sendNotifyEmail: Boolean(notifyEmail),
          followUpAt: document.getElementById('msg-followup-at')?.value || '',
          followUpNote: document.getElementById('msg-followup-note')?.value.trim() || '',
          followUpDone: Boolean(document.getElementById('msg-followup-done')?.checked),
          unread: false
        });
        backdrop.classList.add('hidden');
        toast.show({
          title: "Seguimiento guardado",
          message: buildAssignmentToast("Responsable y recordatorio actualizados.", res),
          type: "success"
        });
        this.reload();
      } catch (err) {
        toast.show({ title: "Error", message: err.message || "No se pudo guardar.", type: "error" });
      }
    });

    document.getElementById('msg-convert-quote')?.addEventListener('click', async () => {
      const code = 'COT-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
      store.addQuote({
        code,
        date: new Date().toLocaleDateString('es-EC') + ' 10:00',
        company: m.company || m.from,
        client: m.from,
        contact: m.from,
        email: m.email,
        phone: m.phone || '',
        city: 'Guayaquil',
        requestType: m.reason || 'Proyecto',
        solution: (m.subject || 'Consulta web').slice(0, 80),
        description: m.message || m.subject || 'Convertido desde Buzón de Mensajes.',
        estimatedValue: 0,
        assignedTo: document.getElementById('msg-assigned-select')?.value || m.assignedTo || 'Por asignar',
        status: 'Nueva Solicitud',
        stage: 'nueva',
        notes: [{ author: 'Admin', text: `Convertido desde mensaje ${m.id}`, date: new Date().toLocaleDateString('es-EC') }]
      });
      await store.updateLeadMessage(m.id, { status: 'Convertido', unread: false });
      backdrop.classList.add('hidden');
      toast.show({ title: "Convertido a Cotización", message: `Se creó #${code} en el Pipeline Kanban y HubSpot.`, type: "success" });
      window.location.hash = '#/admin/cotizaciones';
    });

    document.getElementById('msg-delete-btn')?.addEventListener('click', async () => {
      if (!confirm('¿Eliminar permanentemente este mensaje?')) return;
      try {
        await store.deleteLeadMessage(m.id);
        backdrop.classList.add('hidden');
        toast.show({ title: "Mensaje eliminado", message: "El registro fue retirado del buzón.", type: "info" });
        this.reload();
      } catch (err) {
        toast.show({ title: "Error", message: err.message, type: "error" });
      }
    });
  },

  reload() {
    const app = document.getElementById('app');
    if (app) { app.innerHTML = this.render(); this.mount(); }
  }
};

// ==========================================
// 3. BLOG / CONTENIDO TÉCNICO
// ==========================================
export const adminContentView = {
  render() {
    const articles = store.getArticles();

    const contentHtml = `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Artículos Técnicos &amp; Blog</h1>
            <p class="text-xs text-neutral-500">Publicaciones de ingeniería contra incendios visibles en la portada web.</p>
          </div>
          <button id="btn-new-article" class="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-xs shadow-sm whitespace-nowrap self-start sm:self-auto">
            + Redactar Artículo
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          ${articles.map(a => `
            <div class="p-5 rounded-2xl bg-white border border-neutral-200/80 space-y-3 shadow-xs flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-2 mb-1">
                  <span class="text-[10px] font-bold text-red-600 uppercase tracking-wider">${store.escapeHtml(a.category)}</span>
                  <div class="flex items-center gap-1">
                    <button data-edit-art="${store.escapeHtml(a.id)}" class="p-1 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700" title="Editar artículo">${adminIcon('edit', 'w-3 h-3')}</button>
                    <button data-del-art="${store.escapeHtml(a.id)}" class="p-1 rounded-lg bg-[#f4f5f7] hover:bg-red-50 text-neutral-500 hover:text-red-600" title="Eliminar artículo">${adminIcon('trash', 'w-3 h-3')}</button>
                  </div>
                </div>
                <h3 class="text-sm font-bold text-neutral-900 leading-snug">${store.escapeHtml(a.title)}</h3>
                <p class="text-xs text-neutral-500 line-clamp-2 mt-1">${store.escapeHtml(String(a.summary || a.content || '').replace(/\*\*/g, ''))}</p>
              </div>
              <div class="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
                <span>${store.escapeHtml(a.date || 'Publicado')}</span>
                <span class="text-neutral-600 font-mono">${store.escapeHtml(a.readTime || a.reads || 'Publicado')}</span>
              </div>
            </div>
          `).join('')}
        </div>

        <div id="art-modal-backdrop" class="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 hidden">
          <div id="art-modal-content" class="w-full max-w-lg rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 space-y-4 text-neutral-900"></div>
        </div>
      </div>
    `;

    return adminLayout.render(contentHtml, 'contenido');
  },
  mount() {
    adminLayout.mount();
    const btn = document.getElementById('btn-new-article');
    if (btn) {
      btn.addEventListener('click', () => this.openArticleModal(null));
      const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
      if (urlParams.get('action') === 'new') {
        window.history.replaceState(null, '', '#/admin/contenido');
        setTimeout(() => btn.click(), 50);
      }
    }

    document.querySelectorAll('[data-edit-art]').forEach(eb => {
      eb.addEventListener('click', () => {
        const found = store.getArticles().find(a => a.id === eb.getAttribute('data-edit-art'));
        if (found) this.openArticleModal(found);
      });
    });

    document.querySelectorAll('[data-del-art]').forEach(db => {
      db.addEventListener('click', () => {
        if (!confirm('¿Eliminar este artículo técnico?')) return;
        store.deleteArticle(db.getAttribute('data-del-art'));
        toast.show({ title: "Artículo eliminado", message: "La publicación fue retirada.", type: "info" });
        this.reload();
      });
    });
  },

  openArticleModal(art = null) {
    const backdrop = document.getElementById('art-modal-backdrop');
    const container = document.getElementById('art-modal-content');
    if (!backdrop || !container) return;

    container.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
        <h3 class="text-base font-bold text-neutral-900">${art ? 'Editar Artículo' : 'Redactar Artículo Técnico'}</h3>
        <button id="art-close" type="button" class="text-neutral-400 hover:text-neutral-900">✕</button>
      </div>
      <form id="art-admin-form" class="space-y-3 text-xs">
        <div>
          <label class="block font-semibold text-neutral-700 mb-1">Título *</label>
          <input type="text" id="art-title" required value="${store.escapeHtml(art?.title || '')}" placeholder="Ej. Guía de diseño de lazos direccionables EN 54" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Categoría</label>
            <input type="text" id="art-cat" value="${store.escapeHtml(art?.category || 'Ingeniería & Normativa')}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Tiempo de lectura</label>
            <input type="text" id="art-read" value="${store.escapeHtml(art?.readTime || '5 min lectura')}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
          </div>
        </div>
        <div>
          <label class="block font-semibold text-neutral-700 mb-1">Contenido / Resumen Técnico *</label>
          <textarea id="art-body" rows="4" required class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none">${store.escapeHtml(art?.content || art?.summary || '')}</textarea>
        </div>
        <div class="pt-3 border-t border-neutral-100 flex justify-end gap-2">
          <button id="art-cancel" type="button" class="px-4 py-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 font-semibold">Cancelar</button>
          <button type="submit" class="px-5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold shadow-sm">Guardar Artículo</button>
        </div>
      </form>
    `;
    backdrop.classList.remove('hidden');
    document.getElementById('art-close')?.addEventListener('click', () => backdrop.classList.add('hidden'));
    document.getElementById('art-cancel')?.addEventListener('click', () => backdrop.classList.add('hidden'));

    document.getElementById('art-admin-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('art-title').value.trim();
      store.saveArticle({
        ...(art || {}),
        title,
        category: document.getElementById('art-cat').value.trim() || 'Ingeniería & Normativa',
        readTime: document.getElementById('art-read').value.trim() || '5 min lectura',
        content: document.getElementById('art-body').value.trim()
      });
      backdrop.classList.add('hidden');
      toast.show({ title: art ? "Artículo actualizado" : "Artículo publicado", message: `'${title}' guardado correctamente.`, type: "success" });
      this.reload();
    });
  },

  reload() {
    const app = document.getElementById('app');
    if (app) { app.innerHTML = this.render(); this.mount(); }
  }
};

// ==========================================
// 4. BIBLIOTECA DE MEDIOS Y ARCHIVOS
// ==========================================
export const adminMediaView = {
  render() {
    const mediaFiles = store.getMedia();

    const contentHtml = `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Biblioteca de Medios</h1>
            <p class="text-xs text-neutral-500">Sube imágenes reales (JPG, PNG, WEBP, SVG) o fichas PDF al servidor en Hostinger.</p>
          </div>
          <div>
            <input type="file" id="media-upload-input" class="hidden" accept=".jpg,.jpeg,.png,.webp,.svg,.pdf" />
            <button id="btn-upload-media" class="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-semibold text-xs shadow-xs inline-flex items-center gap-1.5 transition-colors">
              ${adminIcon('upload', 'w-3.5 h-3.5')}
              <span>Subir Archivo Real</span>
            </button>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-4">
          ${mediaFiles.map(m => {
            const isPdf = (m.type || '').toUpperCase() === 'PDF' || (m.path || '').toLowerCase().endsWith('.pdf');
            return `
              <div class="p-3 rounded-2xl bg-white border border-neutral-200/80 flex flex-col items-center text-center space-y-2 hover:border-neutral-300 transition-colors group shadow-xs">
                <div class="w-20 h-20 rounded-xl bg-[#f4f5f7] p-2 flex items-center justify-center overflow-hidden">
                  ${isPdf
                    ? `<span class="text-2xl font-black text-red-600">PDF</span>`
                    : `<img src="${store.safeUrl(m.path, 'assets/images/products/detnov-dod-220.jpg')}" alt="${store.escapeHtml(m.name)}" class="w-16 h-16 object-contain group-hover:scale-110 transition-transform" />`
                  }
                </div>
                <div class="w-full">
                  <span class="font-mono text-[11px] text-neutral-900 font-medium block truncate" title="${store.escapeHtml(m.name)}">${store.escapeHtml(m.name)}</span>
                  <span class="text-[10px] text-neutral-500">${store.escapeHtml(m.size || '')} · ${store.escapeHtml(m.folder || 'media')}</span>
                </div>
                <div class="flex items-center gap-1 pt-1">
                  <button data-copy-media="${store.escapeHtml(m.path)}" class="px-2 py-1 rounded-lg bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-700 hover:text-white text-[10px] font-semibold transition-colors">
                    Copiar ruta
                  </button>
                  ${m.id && m.folder !== 'assets' ? `
                    <button data-delete-media="${store.escapeHtml(m.id)}" class="px-2 py-1 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white text-[10px] font-semibold transition-colors" title="Eliminar">
                      ✕
                    </button>
                  ` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    return adminLayout.render(contentHtml, 'medios');
  },
  mount() {
    adminLayout.mount();
    const btn = document.getElementById('btn-upload-media');
    const fileInput = document.getElementById('media-upload-input');

    if (btn && fileInput) {
      btn.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        btn.disabled = true;
        btn.textContent = 'Subiendo...';
        try {
          const res = await store.uploadFile(file, 'media');
          if (res && res.success) {
            toast.show({
              title: "Archivo subido",
              message: `${file.name} guardado en ${res.url}`,
              type: "success"
            });
            const app = document.getElementById('app');
            if (app) {
              app.innerHTML = this.render();
              this.mount();
            }
          }
        } catch (err) {
          toast.show({ title: "Error al subir", message: err.message, type: "error" });
        } finally {
          btn.disabled = false;
          btn.innerHTML = `${adminIcon('upload', 'w-3.5 h-3.5')}<span>Subir Archivo Real</span>`;
        }
      });
    }

    document.querySelectorAll('[data-copy-media]').forEach(copyBtn => {
      copyBtn.addEventListener('click', () => {
        const path = copyBtn.getAttribute('data-copy-media');
        if (navigator.clipboard && path) {
          navigator.clipboard.writeText(path);
        }
        toast.show({ title: "Ruta copiada", message: path, type: "info" });
      });
    });

    document.querySelectorAll('[data-delete-media]').forEach(delBtn => {
      delBtn.addEventListener('click', async () => {
        const id = delBtn.getAttribute('data-delete-media');
        if (!id || !confirm('¿Eliminar este archivo del servidor?')) return;
        try {
          await store.deleteMedia(id);
          toast.show({ title: "Archivo eliminado", message: "El archivo fue retirado del servidor.", type: "info" });
          const app = document.getElementById('app');
          if (app) {
            app.innerHTML = this.render();
            this.mount();
          }
        } catch (err) {
          toast.show({ title: "Error", message: err.message, type: "error" });
        }
      });
    });
  }
};

// ==========================================
// 5. SEO Y METADATOS
// ==========================================
export const adminSeoView = {
  render() {
    const config = store.getSiteConfig();
    const seo = config.seo || {
      title: "OnFire | Sistemas Contra Incendios y Detección en Guayaquil, Ecuador",
      description: "Protección y sistemas contra incendios en Guayaquil, Ecuador. Equipos certificados Detnov, Securiton, DSPA, asesoría técnica y capacitaciones para empresas.",
      keywords: "sistemas contra incendios Guayaquil, detectores Detnov Ecuador, centrales direccionables, supresion DSPA, NFPA 72 Ecuador"
    };

    const contentHtml = `
      <div class="space-y-6 max-w-3xl">
        <div>
          <h1 class="text-xl sm:text-2xl font-black text-neutral-900">SEO &amp; Posicionamiento en Google</h1>
          <p class="text-xs text-neutral-500">Optimización de palabras clave para búsquedas orgánicas en Guayaquil y Ecuador.</p>
        </div>

        <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 space-y-4 shadow-xs">
          <div class="space-y-3 text-xs">
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título SEO Principal (Title Tag)</label>
              <input type="text" id="seo-title" value="${store.escapeHtml(seo.title)}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:outline-none focus:border-red-500" />
              <span class="text-[10px] text-neutral-500">60 - 70 caracteres recomendados</span>
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Meta Descripción (Snippet Google)</label>
              <textarea id="seo-desc" rows="3" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:outline-none focus:border-red-500">${store.escapeHtml(seo.description)}</textarea>
              <span class="text-[10px] text-neutral-500">150 - 160 caracteres recomendados</span>
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Palabras Clave Principales (Keywords)</label>
              <input type="text" id="seo-keywords" value="${store.escapeHtml(seo.keywords)}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:outline-none focus:border-red-500" />
            </div>
          </div>

          <!-- Google SERP Card Preview -->
          <div class="p-4 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-1">
            <span class="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block mb-1">Vista Previa en Google Ecuador</span>
            <div class="text-[11px] text-neutral-500 flex items-center gap-1.5">
              <span>${window.location.origin && window.location.origin !== 'null' ? window.location.origin : 'https://onfireprotect.com'}</span>
            </div>
            <h4 id="seo-preview-title" class="text-sm font-semibold text-blue-700">
              ${store.escapeHtml(seo.title)}
            </h4>
            <p id="seo-preview-desc" class="text-xs text-neutral-600 line-clamp-2">
              ${store.escapeHtml(seo.description)}
            </p>
          </div>

          <!-- Technical SEO & Indexability Status -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-[11px]">
            <a href="sitemap.xml" target="_blank" class="p-3 rounded-xl bg-[#f8fafc] hover:bg-neutral-100 border border-neutral-200 transition-colors">
              <span class="font-bold text-neutral-900 block">Sitemap XML Dinámico ↗</span>
              <span class="text-neutral-500">Rutas y catálogo Live DB</span>
            </a>
            <a href="robots.txt" target="_blank" class="p-3 rounded-xl bg-[#f8fafc] hover:bg-neutral-100 border border-neutral-200 transition-colors">
              <span class="font-bold text-neutral-900 block">Robots.txt ↗</span>
              <span class="text-neutral-500">Indexación Googlebot</span>
            </a>
            <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200">
              <span class="font-bold text-neutral-900 block">OpenGraph + Schema.org</span>
              <span class="text-emerald-600 font-semibold">Activo en HTML</span>
            </div>
          </div>

          <div class="pt-2">
            <button id="btn-save-seo" class="px-5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-xs shadow-sm">
              Guardar Metadatos SEO
            </button>
          </div>
        </div>
      </div>
    `;

    return adminLayout.render(contentHtml, 'seo');
  },
  mount() {
    adminLayout.mount();
    const titleInput = document.getElementById('seo-title');
    const descInput = document.getElementById('seo-desc');
    const kwInput = document.getElementById('seo-keywords');
    const prevTitle = document.getElementById('seo-preview-title');
    const prevDesc = document.getElementById('seo-preview-desc');

    if (titleInput && prevTitle) {
      titleInput.addEventListener('input', () => { prevTitle.textContent = titleInput.value; });
    }
    if (descInput && prevDesc) {
      descInput.addEventListener('input', () => { prevDesc.textContent = descInput.value; });
    }

    const btn = document.getElementById('btn-save-seo');
    if (btn) btn.addEventListener('click', () => {
      const cfg = JSON.parse(JSON.stringify(store.getSiteConfig()));
      cfg.seo = {
        title: titleInput ? titleInput.value.trim() : '',
        description: descInput ? descInput.value.trim() : '',
        keywords: kwInput ? kwInput.value.trim() : ''
      };
      store.saveSiteConfig(cfg);
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && cfg.seo.description) metaDesc.setAttribute('content', cfg.seo.description);
      toast.show({ title: "SEO guardado", message: "Metadatos guardados en la configuración del sitio.", type: "success" });
    });
  }
};

// ==========================================
// 6. REPORTES Y MÉTRICAS (DINÁMICOS DESDE BD)
// ==========================================
export const adminReportsView = {
  render() {
    const orders = store.getOrders();
    const quotes = store.getQuotes();
    const products = store.getProducts();

    const validOrders = orders.filter(o => o.status !== 'Cancelado');
    const totalRevenue = validOrders.reduce((acc, o) => acc + (Number(o.total) || 0), 0);
    const avgTicket = validOrders.length > 0 ? totalRevenue / validOrders.length : 0;

    const wonCount = quotes.filter(q => q.stage === 'ganada').length;
    const approvalRate = quotes.length > 0 ? Math.round((wonCount / quotes.length) * 1000) / 10 : 0;

    // Agregar ventas reales por producto desde pedidos reales
    const salesByProduct = {};
    validOrders.forEach(o => {
      (o.items || []).forEach(it => {
        const key = it.name || it.id;
        if (!salesByProduct[key]) salesByProduct[key] = { name: it.name, sold: 0, total: 0 };
        const qty = Number(it.quantity) || 1;
        salesByProduct[key].sold += qty;
        salesByProduct[key].total += qty * (Number(it.price) || 0);
      });
    });

    const topProducts = Object.values(salesByProduct).sort((a, b) => b.total - a.total).slice(0, 5);
    const maxProdTotal = topProducts.length > 0 ? Math.max(...topProducts.map(p => p.total), 1) : 1;

    // Marca predominante por pedidos reales o catálogo actual
    const brandCounts = {};
    products.forEach(p => {
      brandCounts[p.brand] = (brandCounts[p.brand] || 0) + 1;
    });
    const topBrandEntry = Object.entries(brandCounts).sort((a, b) => b[1] - a[1])[0] || ['Detnov', 0];
    const topBrandPct = products.length > 0 ? Math.round((topBrandEntry[1] / products.length) * 100) : 0;

    const contentHtml = `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Reportes &amp; Desempeño Comercial</h1>
            <p class="text-xs text-neutral-500">Métricas reales consolidadas de ventas, cotizaciones aprobadas y rotación de equipamiento.</p>
          </div>
          <button id="btn-export-reports" class="px-3.5 py-2 rounded-xl bg-white hover:bg-neutral-100 border border-neutral-200 text-neutral-700 text-xs font-semibold shadow-xs inline-flex items-center gap-1.5 w-fit">
            ${adminIcon('download', 'w-3.5 h-3.5 text-neutral-500')}
            <span>Exportar Resumen CSV</span>
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold block">Ticket Promedio por Pedido</span>
            <span class="text-2xl font-black text-neutral-900 tabular-nums mt-1 block">$${avgTicket.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD</span>
            <span class="text-[10px] text-neutral-500 mt-1 block">Basado en ${validOrders.length} pedidos válidos</span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold block">Tasa de Aprobación de Cotizaciones</span>
            <span class="text-2xl font-black text-neutral-900 tabular-nums mt-1 block">${approvalRate}%</span>
            <span class="text-[10px] text-neutral-500 mt-1 block">${wonCount} ganadas de ${quotes.length} solicitudes</span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold block">Marca Principal en Catálogo</span>
            <span class="text-2xl font-black text-neutral-900 tabular-nums mt-1 block">${store.escapeHtml(topBrandEntry[0])} (${topBrandPct}%)</span>
            <span class="text-[10px] text-neutral-500 mt-1 block">${products.length} equipos activos</span>
          </div>
        </div>

        <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 space-y-4 shadow-xs">
          <h3 class="text-sm font-bold text-neutral-900">Equipos con Mayor Facturación</h3>
          ${topProducts.length > 0 ? `
            <div class="space-y-3 text-xs">
              ${topProducts.map(item => {
                const pct = Math.max(8, Math.round((item.total / maxProdTotal) * 100));
                return `
                  <div class="space-y-1">
                    <div class="flex justify-between text-xs">
                      <span class="text-neutral-900 font-medium">${store.escapeHtml(item.name)} (${item.sold} un.)</span>
                      <span class="font-mono font-bold text-neutral-700">$${item.total.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD</span>
                    </div>
                    <div class="w-full h-2 rounded-full bg-[#eef1f6] overflow-hidden">
                      <div class="h-full bg-gradient-to-r from-red-600 to-orange-500 rounded-full" style="width: ${pct}%"></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `
            <div class="p-8 rounded-xl bg-[#f8fafc] border border-dashed border-neutral-200 text-center text-xs text-neutral-400">
              Aún no hay ventas completadas para generar el ranking de equipos.
            </div>
          `}
        </div>
      </div>
    `;

    return adminLayout.render(contentHtml, 'reportes');
  },
  mount() {
    adminLayout.mount();
    const expBtn = document.getElementById('btn-export-reports');
    if (expBtn) expBtn.addEventListener('click', () => {
      const orders = store.getOrders().filter(o => o.status !== 'Cancelado');
      const quotes = store.getQuotes();
      const totalRev = orders.reduce((acc, o) => acc + (Number(o.total) || 0), 0);
      const wonCount = quotes.filter(q => q.stage === 'ganada').length;
      store.downloadCsv(
        'reporte-comercial-onfire.csv',
        ['Indicador', 'Valor', 'Detalle'],
        [
          ['Pedidos Validos', orders.length, 'Ordenes activas o entregadas'],
          ['Facturacion Total USD', totalRev.toFixed(2), 'Incluye IVA e importes de envio'],
          ['Cotizaciones Totales', quotes.length, `${wonCount} aprobadas`],
          ['Productos Catalogo', store.getProducts().length, 'Equipos activos']
        ]
      );
      toast.show({ title: "Reporte exportado", message: "Archivo reporte-comercial-onfire.csv generado.", type: "success" });
    });
  }
};

// ==========================================
// 7. GESTIÓN DE USUARIOS (REAL MYSQL)
// ==========================================
export const adminUsersView = {
  render() {
    const users = store.getUsers();

    const contentHtml = `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Usuarios y Permisos</h1>
            <p class="text-xs text-neutral-500">Control de acceso al panel administrativo y cuentas de clientes registradas.</p>
          </div>
          <button id="btn-new-user" class="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-xs shadow-sm whitespace-nowrap self-start sm:self-auto">
            + Nuevo Usuario
          </button>
        </div>

        <div class="bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-[#f8fafc] text-neutral-500 uppercase text-[10px] font-bold tracking-wider border-b border-neutral-200">
                <tr>
                  <th class="px-3.5 py-3">Nombre</th>
                  <th class="px-3.5 py-3">Correo Electrónico</th>
                  <th class="px-3.5 py-3">Rol de Acceso</th>
                  <th class="px-3.5 py-3 hidden xl:table-cell">Empresa</th>
                  <th class="px-3.5 py-3">Estado</th>
                  <th class="px-3.5 py-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-100">
                ${users.map(u => `
                  <tr class="hover:bg-[#f8fafc] transition-colors">
                    <td class="px-3.5 py-3">
                      <span class="font-bold text-neutral-900 block">${store.escapeHtml(u.name)}</span>
                      <span class="text-[10px] text-neutral-500 xl:hidden block">${store.escapeHtml(u.company || 'OnFire')}</span>
                    </td>
                    <td class="px-3.5 py-3 text-neutral-600 font-mono text-[11px]">${store.escapeHtml(u.email)}</td>
                    <td class="px-3.5 py-3">
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap inline-block ${u.role === 'ADMIN' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-blue-50 text-blue-700 border border-blue-200'}">
                        ${store.escapeHtml(u.role)} · ${store.escapeHtml(u.roleTitle || u.role)}
                      </span>
                    </td>
                    <td class="px-3.5 py-3 text-neutral-600 hidden xl:table-cell">${store.escapeHtml(u.company || 'OnFire')}</td>
                    <td class="px-3.5 py-3">
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap ${u.status === 'Inactivo' ? 'bg-neutral-100 text-neutral-500 border border-neutral-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}">
                        ${store.escapeHtml(u.status || 'Activo')}
                      </span>
                    </td>
                    <td class="px-3.5 py-3 text-right whitespace-nowrap">
                      <button data-toggle-user="${store.escapeHtml(u.id)}" data-next-status="${u.status === 'Inactivo' ? 'Activo' : 'Inactivo'}" class="px-2.5 py-1 rounded-lg bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-700 hover:text-white text-[11px] font-semibold transition-colors">
                        ${u.status === 'Inactivo' ? 'Activar' : 'Desactivar'}
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
        <div id="user-modal-backdrop" class="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 hidden">
          <div id="user-modal-content" class="w-full max-w-md rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 space-y-4 text-neutral-900"></div>
        </div>
      </div>
    `;

    return adminLayout.render(contentHtml, 'usuarios');
  },
  mount() {
    adminLayout.mount();
    const btn = document.getElementById('btn-new-user');
    if (btn) {
      btn.addEventListener('click', () => this.openNewUserModal());
      const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
      if (urlParams.get('action') === 'new') {
        window.history.replaceState(null, '', '#/admin/usuarios');
        setTimeout(() => btn.click(), 50);
      }
    }

    document.querySelectorAll('[data-toggle-user]').forEach(toggleBtn => {
      toggleBtn.addEventListener('click', async () => {
        const id = toggleBtn.getAttribute('data-toggle-user');
        const nextStatus = toggleBtn.getAttribute('data-next-status');
        try {
          await store.toggleUserStatus(id, nextStatus);
          toast.show({ title: "Estado actualizado", message: `Usuario marcado como ${nextStatus}.`, type: "info" });
          const app = document.getElementById('app');
          if (app) { app.innerHTML = this.render(); this.mount(); }
        } catch (err) {
          toast.show({ title: "No permitido", message: err.message, type: "error" });
        }
      });
    });
  },

  openNewUserModal() {
    const backdrop = document.getElementById('user-modal-backdrop');
    const container = document.getElementById('user-modal-content');
    if (!backdrop || !container) return;

    container.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
        <h3 class="text-base font-bold text-neutral-900">Nuevo Usuario / Acceso</h3>
        <button id="nu-close" type="button" class="text-neutral-400 hover:text-neutral-900">✕</button>
      </div>
      <form id="new-user-admin-form" class="space-y-3 text-xs">
        <div>
          <label class="block font-semibold text-neutral-700 mb-1">Nombre Completo *</label>
          <input type="text" id="nu-name" required placeholder="Ej. Ing. Operaciones OnFire" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
        </div>
        <div>
          <label class="block font-semibold text-neutral-700 mb-1">Correo Electrónico *</label>
          <input type="email" id="nu-email" required placeholder="operaciones@onfireprotect.com" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Rol de Acceso</label>
            <select id="nu-role" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none">
              <option value="ADMIN">ADMIN (Consola)</option>
              <option value="CLIENTE">CLIENTE (Portal)</option>
            </select>
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Empresa</label>
            <input type="text" id="nu-company" value="OnFire" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
          </div>
        </div>
        <div>
          <label class="block font-semibold text-neutral-700 mb-1">Contraseña Inicial *</label>
          <input type="text" id="nu-pwd" required placeholder="Mín. 8 chars, mayúscula, minúscula y número" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
        </div>
        <div class="pt-3 border-t border-neutral-100 flex justify-end gap-2">
          <button id="nu-cancel" type="button" class="px-4 py-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 font-semibold">Cancelar</button>
          <button type="submit" class="px-5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold shadow-sm">Crear Usuario</button>
        </div>
      </form>
    `;
    backdrop.classList.remove('hidden');
    document.getElementById('nu-close')?.addEventListener('click', () => backdrop.classList.add('hidden'));
    document.getElementById('nu-cancel')?.addEventListener('click', () => backdrop.classList.add('hidden'));

    document.getElementById('new-user-admin-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('nu-name').value.trim();
      const email = document.getElementById('nu-email').value.trim();
      const role = document.getElementById('nu-role').value;
      const company = document.getElementById('nu-company').value.trim() || 'OnFire';
      const password = document.getElementById('nu-pwd').value;
      try {
        const res = await store.createUser({ name, email, role, company, password });
        backdrop.classList.add('hidden');
        const mailInfo = res?.welcomeMail?.sent ? ` Correo de bienvenida enviado a ${email}.` : '';
        toast.show({ title: "Usuario creado", message: `Acceso habilitado para ${email}.${mailInfo}`, type: "success" });
        const app = document.getElementById('app');
        if (app) { app.innerHTML = this.render(); this.mount(); }
      } catch (err) {
        toast.show({ title: "Error", message: err.message || "No se pudo crear el usuario.", type: "error" });
      }
    });
  }
};

// ==========================================
// 8. REGISTRO DE ACTIVIDAD (AUDIT TRAIL)
// ==========================================
export const adminActivityView = {
  render() {
    const activity = store.getActivity();

    const contentHtml = `
      <div class="space-y-6">
        <div>
          <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Registro de Actividad &amp; Auditoría</h1>
          <p class="text-xs text-neutral-500">Trazabilidad de cambios realizados por administradores y acciones del sistema.</p>
        </div>

        <div class="bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-[#f8fafc] text-neutral-500 uppercase text-[10px] font-bold tracking-wider border-b border-neutral-200">
                <tr>
                  <th class="px-4 py-3.5">Fecha y Hora</th>
                  <th class="px-4 py-3.5">Usuario / Responsable</th>
                  <th class="px-4 py-3.5">Acción Realizada</th>
                  <th class="px-4 py-3.5">IP Origen</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-100">
                ${activity.map(a => `
                  <tr class="hover:bg-[#f8fafc] transition-colors">
                    <td class="px-4 py-3 text-neutral-500 font-mono text-[11px]">${a.date}</td>
                    <td class="px-4 py-3 font-bold text-neutral-900">${a.admin}</td>
                    <td class="px-4 py-3 text-neutral-700">${a.action}</td>
                    <td class="px-4 py-3 text-neutral-400 font-mono text-[11px]">${a.ip || '190.152.14.88'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    return adminLayout.render(contentHtml, 'actividad');
  },
  mount() {
    adminLayout.mount();
  }
};
