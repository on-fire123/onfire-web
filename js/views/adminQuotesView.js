/**
 * ONFIRE - GESTIÓN DE COTIZACIONES Y PIPELINE KANBAN (ADMIN)
 * Tablero comercial interactivo, seguimiento de oportunidades y detalles con WhatsApp
 */

import { store } from '../store.js';
import { adminLayout, adminIcon, renderNotifyEmailField, bindNotifyEmailField, buildAssignmentToast, openPrintableDocument } from './adminLayout.js';
import { toast } from '../components/toast.js';

export const adminQuotesView = {
  viewMode: 'kanban', // 'kanban' o 'table'
  searchQuery: '',
  assigneeFilter: 'all',
  activeQuote: null,

  stages: [
    { id: 'nueva', label: '1. Nueva Solicitud', color: 'border-amber-200 bg-amber-50 text-amber-700' },
    { id: 'evaluacion', label: '2. Evaluación Técnica', color: 'border-blue-200 bg-blue-50 text-blue-700' },
    { id: 'propuesta', label: '3. Propuesta Enviada', color: 'border-orange-200 bg-orange-50 text-orange-700' },
    { id: 'negociacion', label: '4. En Negociación', color: 'border-purple-200 bg-purple-50 text-purple-700' },
    { id: 'ganada', label: '5. Ganada / Aprobada', color: 'border-emerald-200 bg-emerald-50 text-emerald-700' },
    { id: 'declinada', label: '6. Declinada', color: 'border-red-200 bg-red-50 text-red-700' }
  ],

  render() {
    const quotes = store.getQuotes();
    const teamList = store.getTeamAssignees();
    const currentUser = store.getCurrentUser();
    const myName = (currentUser?.name || '').trim();
    const isMineActive = Boolean(myName && this.assigneeFilter.toLowerCase() === myName.toLowerCase());
    const myCount = myName
      ? quotes.filter(q => (q.assignedTo || '').trim().toLowerCase() === myName.toLowerCase() && !['ganada', 'declinada'].includes(q.stage || '')).length
      : 0;

    const filtered = quotes.filter(q => {
      if (this.assigneeFilter === 'unassigned') {
        if ((q.assignedTo || 'Por asignar') !== 'Por asignar') return false;
      } else if (this.assigneeFilter !== 'all') {
        if ((q.assignedTo || 'Por asignar').trim().toLowerCase() !== this.assigneeFilter.trim().toLowerCase()) return false;
      }
      if (!this.searchQuery) return true;
      const s = this.searchQuery.toLowerCase();
      const clientName = q.client || q.contact || '';
      const reqText = q.description || q.solution || q.requirement || '';
      return q.code.toLowerCase().includes(s) ||
        (q.company && q.company.toLowerCase().includes(s)) ||
        clientName.toLowerCase().includes(s) ||
        (q.assignedTo && q.assignedTo.toLowerCase().includes(s)) ||
        reqText.toLowerCase().includes(s);
    });

    const totalValue = quotes.reduce((acc, q) => acc + (q.estimatedValue || 0), 0);
    const wonQuotesCount = quotes.filter(q => q.stage === 'ganada').length;
    const closedQuotesCount = quotes.filter(q => q.stage === 'ganada' || q.stage === 'declinada').length;
    const closeRate = closedQuotesCount > 0
      ? Math.round((wonQuotesCount / closedQuotesCount) * 1000) / 10
      : (quotes.length > 0 ? Math.round((wonQuotesCount / quotes.length) * 1000) / 10 : 0);

    const contentHtml = `
      <div class="space-y-6">
        
        <!-- Header & Action Row -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Pipeline de Cotizaciones</h1>
              <span class="px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-100 text-neutral-600 border border-neutral-200/80 tabular-nums">
                ${quotes.length} activas
              </span>
            </div>
            <p class="text-xs text-neutral-500">Embudo comercial para proyectos contra incendios y venta técnica en Guayaquil.</p>
          </div>

          <div class="flex items-center gap-2">
            <div class="flex items-center bg-white border border-neutral-200 p-1 rounded-xl text-xs shadow-xs">
              <button id="btn-view-kanban" class="px-3 py-1.5 rounded-lg font-semibold inline-flex items-center gap-1.5 transition-all ${this.viewMode === 'kanban' ? 'bg-neutral-900 text-white shadow-xs' : 'text-neutral-500 hover:text-neutral-900'}">
                ${adminIcon('dashboard', 'w-3.5 h-3.5')}
                <span>Kanban</span>
              </button>
              <button id="btn-view-table" class="px-3 py-1.5 rounded-lg font-semibold inline-flex items-center gap-1.5 transition-all ${this.viewMode === 'table' ? 'bg-neutral-900 text-white shadow-xs' : 'text-neutral-500 hover:text-neutral-900'}">
                ${adminIcon('quotes', 'w-3.5 h-3.5')}
                <span>Tabla</span>
              </button>
            </div>

            <button id="btn-new-quote" class="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0">
              <span>+ Nueva Cotización</span>
            </button>
          </div>
        </div>

        <!-- Summary KPI Strip -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">Pipeline Total Estimado</span>
            <span class="text-base xl:text-lg font-black text-neutral-900 tabular-nums mt-0.5 block whitespace-nowrap">$${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD</span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">Nuevas sin Atender</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">
              ${quotes.filter(q => q.stage === 'nueva').length} solicitudes
            </span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">En Negociación</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">
              ${quotes.filter(q => q.stage === 'negociacion').length} proyectos
            </span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">Tasa de Cierre</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">${closeRate}%</span>
          </div>
        </div>

        <!-- Filter / Search input -->
        <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
          <div class="flex flex-wrap items-center gap-2.5 flex-1 min-w-0">
            <div class="w-full sm:w-72 relative">
              <input type="text" id="quotes-search-input" value="${this.searchQuery}" placeholder="Buscar por código, empresa, contacto..." class="w-full pl-9 pr-4 py-2 rounded-xl bg-[#f4f5f7] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
              <svg class="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
            <select id="quotes-assignee-filter" class="px-3 py-2 rounded-xl bg-[#f4f5f7] border border-neutral-200 text-neutral-800 font-semibold text-xs focus:outline-none focus:bg-white focus:border-red-500">
              <option value="all" ${this.assigneeFilter === 'all' ? 'selected' : ''}>Todos los responsables</option>
              <option value="unassigned" ${this.assigneeFilter === 'unassigned' ? 'selected' : ''}>Sin asignar</option>
              ${teamList.map(name => `<option value="${store.escapeHtml(name)}" ${this.assigneeFilter === name ? 'selected' : ''}>${store.escapeHtml(name)}</option>`).join('')}
            </select>
            ${myName ? `
              <button type="button" id="quotes-mine-btn" class="px-3 py-2 rounded-xl font-bold text-xs transition-all whitespace-nowrap ${isMineActive ? 'bg-neutral-900 text-white shadow-xs' : 'bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 border border-neutral-200'}">
                👤 Mis asignados (${myCount})
              </button>
            ` : ''}
          </div>
          <span class="text-neutral-500 text-[11px] hidden lg:block">Haz clic para asignar responsable o programar seguimiento</span>
        </div>

        <!-- VIEW MODE CONTENT -->
        ${this.viewMode === 'kanban' ? this.renderKanbanView(filtered) : this.renderTableView(filtered)}

        <!-- Quote Detail / Edit Modal -->
        <div id="quote-modal-backdrop" class="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 hidden">
          <div id="quote-modal-content" class="w-full max-w-2xl rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto text-neutral-900">
            <!-- Modal loaded dynamically -->
          </div>
        </div>

      </div>
    `;

    return adminLayout.render(contentHtml, 'cotizaciones');
  },

  renderKanbanView(quotes) {
    return `
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6 gap-4 items-start pb-4">
        ${this.stages.map(st => {
          const stageQuotes = quotes.filter(q => (q.stage || 'nueva') === st.id);
          const stageTotal = stageQuotes.reduce((acc, q) => acc + (q.estimatedValue || 0), 0);

          return `
            <div class="rounded-2xl bg-[#f8fafc] border border-neutral-200/90 flex flex-col min-h-[460px]">
              
              <!-- Column Header -->
              <div class="p-3 border-b border-neutral-200/80 flex items-center justify-between bg-white rounded-t-2xl">
                <div>
                  <span class="text-xs font-bold text-neutral-900 block">${st.label}</span>
                  <span class="text-[10px] text-neutral-500 font-mono">$${stageTotal.toLocaleString('en-US')} USD</span>
                </div>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${st.color}">
                  ${stageQuotes.length}
                </span>
              </div>

              <!-- Cards Container -->
              <div class="p-2.5 space-y-2.5 flex-1 overflow-y-auto max-h-[600px]">
                ${stageQuotes.length === 0 ? `
                  <div class="py-10 text-center text-neutral-400 text-[11px] italic">
                    Sin cotizaciones
                  </div>
                ` : stageQuotes.map(q => {
                  const clientName = q.client || q.contact || 'Contacto Registrado';
                  const reqText = q.description || q.solution || q.requirement || 'Sistema de detección y extinción';
                  const phoneClean = (q.phone || '0987654321').replace(/[^0-9]/g, '');
                  const owner = q.assignedTo || 'Por asignar';
                  const hasPendingRem = Boolean(q.followUpAt && !q.followUpDone);
                  const isOverdueRem = hasPendingRem && Date.parse(q.followUpAt) < Date.now();
                  const remLabel = hasPendingRem ? new Date(q.followUpAt).toLocaleString('es-EC', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';

                  return `
                  <div data-quote-card="${q.code}" class="p-3 rounded-xl bg-white border border-neutral-200/80 hover:border-neutral-300 shadow-xs space-y-2.5 cursor-pointer hover:shadow-md transition-all group">
                    <div class="flex items-center justify-between text-[11px]">
                      <span class="font-mono font-bold text-orange-600">#${q.code}</span>
                      <span class="text-neutral-400 text-[10px]">${(q.date || '').split(' ')[0]}</span>
                    </div>

                    <div>
                      <h4 class="text-xs font-bold text-neutral-900 group-hover:text-red-600 transition-colors line-clamp-1">${q.company}</h4>
                      <p class="text-[10px] text-neutral-500 line-clamp-1">${clientName} · ${q.city || 'Guayaquil'}</p>
                    </div>

                    <div class="p-2 rounded-lg bg-[#f4f5f7] text-[10px] text-neutral-600 line-clamp-2">
                      ${reqText}
                    </div>

                    <div class="flex flex-wrap items-center gap-1.5 text-[10px]">
                      <span class="px-2 py-0.5 rounded-md font-semibold ${owner === 'Por asignar' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-neutral-100 text-neutral-700 border border-neutral-200'} truncate max-w-full">
                        👤 ${store.escapeHtml(owner)}
                      </span>
                      ${hasPendingRem ? `
                        <span class="px-2 py-0.5 rounded-md font-semibold ${isOverdueRem ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-blue-50 text-blue-700 border border-blue-200'}">
                          🔔 ${store.escapeHtml(remLabel)}
                        </span>
                      ` : ''}
                    </div>

                    <div class="flex items-center justify-between pt-2 border-t border-neutral-100 text-[11px]">
                      <span class="font-bold text-neutral-900 font-mono">$${(q.estimatedValue || 0).toLocaleString('en-US')}</span>
                      <div class="flex items-center gap-1">
                        <a href="https://wa.me/${phoneClean}?text=Hola%20${encodeURIComponent(clientName)},%20te%20saludamos%20de%20OnFire%20Guayaquil%20respecto%20a%20tu%20cotización%20${q.code}" target="_blank" onclick="event.stopPropagation();" class="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-colors" title="Contactar por WhatsApp">
                          ${adminIcon('chat', 'w-3.5 h-3.5')}
                        </a>
                        <button data-advance-quote="${q.code}" class="p-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-600 hover:text-white transition-colors" title="Avanzar etapa">
                          ${adminIcon('chevron-right', 'w-3.5 h-3.5')}
                        </button>
                      </div>
                    </div>
                  </div>
                  `;
                }).join('')}
              </div>

            </div>
          `;
        }).join('')}
      </div>
    `;
  },

  renderTableView(quotes) {
    return `
      <div class="bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-xs">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-[#f8fafc] text-neutral-500 uppercase text-[10px] font-bold tracking-wider border-b border-neutral-200">
              <tr>
                <th class="px-4 py-3.5">Código</th>
                <th class="px-4 py-3.5">Fecha</th>
                <th class="px-3.5 py-3">Empresa / Cliente</th>
                <th class="px-3.5 py-3 hidden xl:table-cell">Responsable</th>
                <th class="px-3.5 py-3">Seguimiento</th>
                <th class="px-3.5 py-3">Valor Estimado</th>
                <th class="px-3.5 py-3">Etapa Actual</th>
                <th class="px-3.5 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-neutral-100">
              ${quotes.map(q => {
                const owner = q.assignedTo || 'Por asignar';
                const hasRem = Boolean(q.followUpAt && !q.followUpDone);
                const remText = hasRem ? new Date(q.followUpAt).toLocaleString('es-EC', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
                return `
                <tr class="hover:bg-[#f8fafc] transition-colors">
                  <td class="px-3.5 py-3 font-mono font-bold text-orange-600 whitespace-nowrap">
                    #${q.code}
                  </td>
                  <td class="px-3.5 py-3 text-neutral-500 whitespace-nowrap">
                    ${q.date}
                  </td>
                  <td class="px-3.5 py-3">
                    <span class="font-bold text-neutral-900 block">${q.company}</span>
                    <span class="text-[10px] text-neutral-500 block">${q.client || q.contact || 'Contacto Registrado'} · ${q.city || 'Guayaquil'}</span>
                    <span class="text-[10px] font-semibold xl:hidden block ${owner === 'Por asignar' ? 'text-amber-700' : 'text-neutral-700'}">👤 ${store.escapeHtml(owner)}</span>
                  </td>
                  <td class="px-3.5 py-3 hidden xl:table-cell whitespace-nowrap">
                    <span class="px-2 py-0.5 rounded-md text-[10px] font-bold ${owner === 'Por asignar' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-neutral-100 text-neutral-700'}">${store.escapeHtml(owner)}</span>
                  </td>
                  <td class="px-3.5 py-3 text-[11px] whitespace-nowrap">
                    <span class="${hasRem ? (Date.parse(q.followUpAt) < Date.now() ? 'text-red-600 font-bold' : 'text-blue-600 font-semibold') : 'text-neutral-400'}">${hasRem ? '🔔 ' + store.escapeHtml(remText) : '—'}</span>
                  </td>
                  <td class="px-3.5 py-3 font-mono font-bold text-neutral-900 whitespace-nowrap">
                    $${(q.estimatedValue || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td class="px-3.5 py-3">
                    <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#f4f5f7] text-neutral-700 border border-neutral-200 whitespace-nowrap">
                      ${q.status}
                    </span>
                  </td>
                  <td class="px-3.5 py-3 text-right whitespace-nowrap">
                    <div class="flex items-center justify-end gap-1.5">
                      <button data-quote-card="${q.code}" class="p-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700" title="Asignar / Seguimiento / Detalles">
                        ${adminIcon('eye', 'w-3.5 h-3.5')}
                      </button>
                      <a href="https://wa.me/${(q.phone || '0987654321').replace(/[^0-9]/g, '')}?text=Hola%20${encodeURIComponent(q.client || q.contact || 'Cliente')},%20te%20saludamos%20de%20OnFire" target="_blank" class="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white" title="WhatsApp">
                        ${adminIcon('chat', 'w-3.5 h-3.5')}
                      </a>
                    </div>
                  </td>
                </tr>
              `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  mount() {
    adminLayout.mount();

    const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
    const currentUser = store.getCurrentUser();
    if (urlParams.get('mine') === '1') {
      window.history.replaceState(null, '', '#/admin/cotizaciones');
      if (currentUser && currentUser.name) {
        this.assigneeFilter = currentUser.name;
        this.reload();
        return;
      }
    }

    // Mode switchers
    const btnKanban = document.getElementById('btn-view-kanban');
    const btnTable = document.getElementById('btn-view-table');

    if (btnKanban) btnKanban.addEventListener('click', () => { this.viewMode = 'kanban'; this.reload(); });
    if (btnTable) btnTable.addEventListener('click', () => { this.viewMode = 'table'; this.reload(); });

    const assignSel = document.getElementById('quotes-assignee-filter');
    if (assignSel) {
      assignSel.addEventListener('change', (e) => {
        this.assigneeFilter = e.target.value;
        this.reload();
      });
    }

    const mineBtn = document.getElementById('quotes-mine-btn');
    if (mineBtn && currentUser?.name) {
      mineBtn.addEventListener('click', () => {
        const active = this.assigneeFilter.toLowerCase() === currentUser.name.toLowerCase();
        this.assigneeFilter = active ? 'all' : currentUser.name;
        this.reload();
      });
    }

    // Search input
    const searchInput = document.getElementById('quotes-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        this.reload();
      });
    }

    // Advance Stage button in Kanban cards
    document.querySelectorAll('[data-advance-quote]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const code = btn.getAttribute('data-advance-quote');
        this.advanceQuoteStage(code);
      });
    });

    // Card click -> Open Detail Modal
    document.querySelectorAll('[data-quote-card]').forEach(card => {
      card.addEventListener('click', () => {
        const code = card.getAttribute('data-quote-card');
        const quotes = store.getQuotes();
        const found = quotes.find(q => q.code === code);
        if (found) this.openQuoteModal(found);
      });
    });

    // New quote modal (replaces native prompt)
    const newBtn = document.getElementById('btn-new-quote');
    if (newBtn) {
      newBtn.addEventListener('click', () => this.openNewQuoteModal());
      const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
      if (urlParams.get('action') === 'new') {
        window.history.replaceState(null, '', '#/admin/cotizaciones');
        setTimeout(() => newBtn.click(), 50);
      }
    }
  },

  openNewQuoteModal() {
    const backdrop = document.getElementById('quote-modal-backdrop');
    const container = document.getElementById('quote-modal-content');
    if (!backdrop || !container) return;

    container.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
        <div>
          <span class="text-orange-600 font-mono font-bold text-[10px] uppercase">Pipeline CRM · HubSpot</span>
          <h3 class="text-base font-bold text-neutral-900">Nueva Cotización Manual</h3>
        </div>
        <button id="nq-close" type="button" class="text-neutral-400 hover:text-neutral-900">✕</button>
      </div>
      <form id="new-quote-admin-form" class="space-y-3 text-xs">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Empresa / Razón Social *</label>
            <input type="text" id="nq-company" required placeholder="Ej. Constructora Guayas S.A." class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Nombre de Contacto *</label>
            <input type="text" id="nq-client" required placeholder="Ej. Ing. Rodrigo Salazar" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Correo Electrónico *</label>
            <input type="email" id="nq-email" required placeholder="contacto@empresa.ec" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Teléfono / WhatsApp *</label>
            <input type="tel" id="nq-phone" required value="0991234567" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Ciudad</label>
            <input type="text" id="nq-city" value="Guayaquil" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Valor Estimado ($ USD)</label>
            <input type="number" step="0.01" id="nq-amount" value="2500" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Responsable Asignado</label>
            <select id="nq-assigned" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none">
              <option value="Por asignar">Por asignar</option>
              ${store.getTeamAssignees().map(name => `<option value="${store.escapeHtml(name)}">${store.escapeHtml(name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Recordatorio Seguimiento (Opcional)</label>
            <input type="datetime-local" id="nq-followup-at" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
          </div>
        </div>
        ${renderNotifyEmailField('nq', 'Por asignar')}
        <div>
          <label class="block font-semibold text-neutral-700 mb-1">Requerimiento Técnico *</label>
          <textarea id="nq-desc" rows="3" required placeholder="Detalle de equipos, lazos o solución contra incendios..." class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none"></textarea>
        </div>
        <div class="pt-3 border-t border-neutral-100 flex justify-end gap-2">
          <button id="nq-cancel" type="button" class="px-4 py-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 font-semibold">Cancelar</button>
          <button type="submit" class="px-5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold shadow-sm">Crear Cotización</button>
        </div>
      </form>
    `;

    backdrop.classList.remove('hidden');
    bindNotifyEmailField('nq', 'nq-assigned');
    document.getElementById('nq-close')?.addEventListener('click', () => backdrop.classList.add('hidden'));
    document.getElementById('nq-cancel')?.addEventListener('click', () => backdrop.classList.add('hidden'));

    document.getElementById('new-quote-admin-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const newCode = 'COT-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
      const company = document.getElementById('nq-company').value.trim();
      const client = document.getElementById('nq-client').value.trim();
      const email = document.getElementById('nq-email').value.trim().toLowerCase();
      const phone = document.getElementById('nq-phone').value.trim();
      const city = document.getElementById('nq-city').value.trim() || 'Guayaquil';
      const amount = parseFloat(document.getElementById('nq-amount').value) || 0;
      const assignedTo = document.getElementById('nq-assigned')?.value || 'Por asignar';
      const notifyEmail = document.getElementById('nq-notify-email')?.value.trim() || '';
      const followUpAt = document.getElementById('nq-followup-at')?.value || '';
      const description = document.getElementById('nq-desc').value.trim();

      const res = await store.addQuote({
        code: newCode,
        date: new Date().toLocaleDateString('es-EC') + ' 10:00',
        company,
        client,
        contact: client,
        email,
        phone,
        city,
        requestType: 'Proyecto',
        solution: description.slice(0, 80),
        description,
        estimatedValue: amount,
        assignedTo,
        notifyEmail,
        followUpAt,
        followUpNote: followUpAt ? 'Primer seguimiento programado' : '',
        followUpDone: false,
        status: 'Nueva Solicitud',
        stage: 'nueva',
        notes: [{ author: 'Admin', text: 'Registrado manualmente en el panel', date: new Date().toLocaleDateString('es-EC') }]
      });
      backdrop.classList.add('hidden');
      toast.show({
        title: 'Cotización creada',
        message: buildAssignmentToast(`Se registró #${newCode} y se sincronizó con HubSpot CRM.`, res),
        type: 'success'
      });
      this.reload();
    });
  },

  advanceQuoteStage(code) {
    const quotes = store.getQuotes();
    const q = quotes.find(item => item.code === code);
    if (!q) return;

    const currentIdx = this.stages.findIndex(st => st.id === (q.stage || 'nueva'));
    const nextIdx = (currentIdx + 1) % this.stages.length;
    const nextStage = this.stages[nextIdx];

    store.updateQuoteStatus(code, nextStage.label, nextStage.id);
    toast.show({
      title: "Etapa actualizada",
      message: `Cotización #${code} avanzada a '${nextStage.label}'.`,
      type: "info"
    });
    this.reload();
  },

  openQuoteModal(q) {
    const backdrop = document.getElementById('quote-modal-backdrop');
    const container = document.getElementById('quote-modal-content');
    if (!backdrop || !container) return;

    container.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
        <div>
          <span class="text-orange-600 font-mono font-bold text-xs">#${q.code}</span>
          <h3 class="text-base font-bold text-neutral-900">${q.company}</h3>
        </div>
        <button id="modal-quote-close" class="text-neutral-400 hover:text-neutral-900">✕</button>
      </div>

      <div class="grid grid-cols-2 gap-4 text-xs">
        <div>
          <span class="text-neutral-400 block">Contacto:</span>
          <span class="text-neutral-900 font-semibold">${q.client || q.contact || 'Contacto Registrado'}</span>
        </div>
        <div>
          <span class="text-neutral-400 block">Ciudad:</span>
          <span class="text-neutral-900 font-semibold">${q.city || 'Guayaquil'}</span>
        </div>
        <div>
          <span class="text-neutral-400 block">Correo:</span>
          <span class="text-neutral-900 font-semibold">${q.email}</span>
        </div>
        <div>
          <span class="text-neutral-400 block">Teléfono:</span>
          <span class="text-neutral-900 font-semibold">${q.phone}</span>
        </div>
        <div class="col-span-2">
          <span class="text-neutral-400 block mb-1">Requerimiento:</span>
          <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-700">
            ${q.description || q.solution || q.requirement || 'Sistema contra incendios'}
          </div>
          ${q.attachmentName ? `
            <div class="mt-2 flex items-center justify-between p-2.5 rounded-xl bg-white border border-neutral-200">
              <span class="text-[11px] text-neutral-700 font-medium truncate inline-flex items-center gap-1.5">${adminIcon('paperclip', 'w-3.5 h-3.5 text-neutral-500')} ${store.escapeHtml(q.attachmentName)}</span>
              ${q.attachmentUrl ? `<a href="${store.protectedMediaUrl(q.attachmentUrl)}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-bold text-red-600 hover:underline flex-shrink-0 ml-2">Descargar archivo ↗</a>` : '<span class="text-[10px] text-neutral-400">Adjunto local</span>'}
            </div>
          ` : ''}
        </div>
      </div>

      <!-- Stage, Assigned Responsible & Value -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-xs">
        <div>
          <label class="block font-bold text-neutral-700 mb-1">Etapa comercial</label>
          <select id="modal-stage-select" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-900 text-xs font-medium">
            ${this.stages.map(st => `
              <option value="${st.id}" ${q.stage === st.id ? 'selected' : ''}>${st.label}</option>
            `).join('')}
          </select>
        </div>
        <div>
          <label class="block font-bold text-neutral-700 mb-1">Responsable asignado</label>
          <select id="modal-assigned-select" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-900 text-xs font-medium">
            <option value="Por asignar" ${(!q.assignedTo || q.assignedTo === 'Por asignar') ? 'selected' : ''}>Por asignar</option>
            ${[...new Set([...store.getTeamAssignees(), ...(q.assignedTo && q.assignedTo !== 'Por asignar' ? [q.assignedTo] : [])])].map(name => `
              <option value="${store.escapeHtml(name)}" ${q.assignedTo === name ? 'selected' : ''}>${store.escapeHtml(name)}</option>
            `).join('')}
          </select>
        </div>
        <div>
          <label class="block font-bold text-neutral-700 mb-1">Valor Estimado ($)</label>
          <input type="number" step="0.01" id="modal-estimated-input" value="${Number(q.estimatedValue || 0)}" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-900 text-xs font-mono font-semibold" />
        </div>
        <div class="sm:col-span-3">
          ${renderNotifyEmailField('mq', q.assignedTo || 'Por asignar')}
        </div>
      </div>

      <!-- Follow-up Reminder -->
      <div class="p-3.5 rounded-xl bg-blue-50/40 border border-blue-200/80 space-y-2.5 text-xs">
        <div class="flex items-center justify-between gap-2">
          <span class="font-bold text-neutral-900">🔔 Programar Recordatorio de Seguimiento</span>
          <label class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-neutral-700 cursor-pointer">
            <input type="checkbox" id="modal-followup-done" ${q.followUpDone ? 'checked' : ''} class="rounded border-neutral-300 text-emerald-600 focus:ring-0" />
            <span>Seguimiento completado</span>
          </label>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label class="block text-[11px] font-semibold text-neutral-600 mb-1">Fecha y hora de contacto</label>
            <input type="datetime-local" id="modal-followup-at" value="${store.escapeHtml(q.followUpAt || '')}" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-900 text-xs" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-neutral-600 mb-1">Motivo / Acción</label>
            <input type="text" id="modal-followup-note" value="${store.escapeHtml(q.followUpNote || '')}" placeholder="Ej. Llamar para confirmar planos / propuesta" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-900 text-xs" />
          </div>
        </div>
      </div>

      <!-- Notes Timeline -->
      <div class="space-y-2 text-xs">
        <span class="font-bold text-neutral-900 block">Bitácora de Seguimiento &amp; Notas:</span>
        <div class="space-y-1.5 max-h-36 overflow-y-auto pr-1">
          ${(q.notes || []).map(n => `
            <div class="p-2.5 rounded-lg bg-[#f8fafc] border border-neutral-200 text-[11px]">
              <div class="flex justify-between text-neutral-400 text-[10px]">
                <strong class="text-neutral-700">${n.author}</strong>
                <span>${n.date}</span>
              </div>
              <p class="text-neutral-700 mt-1">${n.text}</p>
            </div>
          `).join('')}
        </div>

        <!-- Add note input -->
        <div class="flex gap-2 pt-2">
          <input type="text" id="modal-new-note" placeholder="Agregar nota de seguimiento..." class="flex-1 px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:outline-none focus:border-red-500" />
          <button id="modal-add-note-btn" class="px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-xs">
            Agregar
          </button>
        </div>
      </div>

      <div class="pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <button id="modal-quote-pdf-btn" type="button" class="px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-xs inline-flex items-center gap-1.5">
            <span>🖨️ Imprimir / PDF</span>
          </button>
          <a href="https://wa.me/${q.phone.replace(/[^0-9]/g, '')}?text=Hola%20${encodeURIComponent(q.contact || q.client || 'Cliente')},%20te%20escribimos%20de%20OnFire%20Guayaquil" target="_blank" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-1.5">
            ${adminIcon('chat', 'w-3.5 h-3.5')}
            <span>Conversar por WhatsApp</span>
          </a>
        </div>
        <button id="modal-save-quote-btn" class="px-4 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs">
          Guardar Cambios
        </button>
      </div>
    `;

    backdrop.classList.remove('hidden');
    bindNotifyEmailField('mq', 'modal-assigned-select');

    document.getElementById('modal-quote-pdf-btn')?.addEventListener('click', () => {
      const est = parseFloat(document.getElementById('modal-estimated-input')?.value) || Number(q.estimatedValue || 0);
      const assigned = document.getElementById('modal-assigned-select')?.value || q.assignedTo || 'Por asignar';
      const stSelect = document.getElementById('modal-stage-select');
      const stText = stSelect ? stSelect.options[stSelect.selectedIndex]?.text : (q.status || 'En evaluación');
      const ok = openPrintableDocument({
        title: `Cotización #${q.code}`,
        subtitle: `Fecha: ${q.date || new Date().toLocaleDateString('es-EC')}`,
        docBadge: stText,
        clientTitle: 'Datos del Solicitante',
        clientLines: [
          q.company || 'Particular',
          `Contacto: ${q.client || q.contact || 'Cliente'}`,
          q.email || '',
          q.phone ? `Tel: ${q.phone}` : '',
          q.city ? `Ciudad: ${q.city}` : ''
        ],
        metaRows: [
          { label: 'Tipo / Solución', value: q.requestType || q.solution || 'Proyecto' },
          { label: 'Responsable', value: assigned },
          { label: 'Estado', value: stText }
        ],
        notesHtml: `<strong>Requerimiento / Alcance Técnico:</strong><br><div style="margin-top:6px;">${store.escapeHtml(q.description || q.solution || q.requirement || 'Sistema contra incendios')}</div>`,
        totals: est > 0 ? [{ label: 'Valor Estimado (Ref.)', value: `$${est.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD` }] : []
      });
      if (!ok) toast.show({ title: "Ventana bloqueada", message: "Permite ventanas emergentes para imprimir la proforma.", type: "info" });
    });

    // Close listener
    const closeBtn = document.getElementById('modal-quote-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => backdrop.classList.add('hidden'));
    }

    // Save stage, assignee & reminder
    const stageSelect = document.getElementById('modal-stage-select');
    const assignedSelect = document.getElementById('modal-assigned-select');
    const estInput = document.getElementById('modal-estimated-input');
    const followAtInput = document.getElementById('modal-followup-at');
    const followNoteInput = document.getElementById('modal-followup-note');
    const followDoneChk = document.getElementById('modal-followup-done');
    const saveBtn = document.getElementById('modal-save-quote-btn');
    if (saveBtn && stageSelect) {
      saveBtn.addEventListener('click', async () => {
        const newStageId = stageSelect.value;
        const stageObj = this.stages.find(s => s.id === newStageId);
        const assignedTo = assignedSelect ? assignedSelect.value : (q.assignedTo || 'Por asignar');
        const notifyEmail = document.getElementById('mq-notify-email')?.value.trim() || '';
        const estimatedValue = estInput ? Math.max(0, parseFloat(estInput.value) || 0) : (q.estimatedValue || 0);
        const followUpAt = followAtInput ? followAtInput.value : '';
        const followUpNote = followNoteInput ? followNoteInput.value.trim() : '';
        const followUpDone = followDoneChk ? followDoneChk.checked : false;

        try {
          const res = await store.updateQuote(q.code, {
            status: stageObj ? stageObj.label : newStageId,
            stage: newStageId,
            assignedTo,
            notifyEmail,
            sendNotifyEmail: Boolean(notifyEmail),
            estimatedValue,
            followUpAt,
            followUpNote,
            followUpDone
          });
          backdrop.classList.add('hidden');
          toast.show({
            title: "Cotización actualizada",
            message: buildAssignmentToast(`#${q.code} guardada (${assignedTo}${followUpAt ? ' · seguimiento programado' : ''}).`, res),
            type: "success"
          });
          this.reload();
        } catch (err) {
          toast.show({ title: "Error", message: err.message || "No se pudieron guardar los cambios.", type: "error" });
        }
      });
    }

    // Add note
    const noteBtn = document.getElementById('modal-add-note-btn');
    const noteInput = document.getElementById('modal-new-note');
    if (noteBtn && noteInput) {
      noteBtn.addEventListener('click', () => {
        const text = noteInput.value.trim();
        if (text) {
          store.addQuoteNote(q.code, text);
          noteInput.value = '';
          toast.show({ title: "Nota agregada", message: "La nota se registró en la bitácora.", type: "info" });
          const updated = store.getQuotes().find(item => item.code === q.code);
          if (updated) this.openQuoteModal(updated);
        }
      });
    }
  },

  reload() {
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = this.render();
      this.mount();
    }
  }
};
