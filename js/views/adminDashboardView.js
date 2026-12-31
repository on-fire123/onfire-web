/**
 * ONFIRE - RESUMEN EJECUTIVO / DASHBOARD PRINCIPAL (/admin)
 * Diseño SaaS Claro (tarjetas blancas sobre fondo Slate) manteniendo Sidebar oscuro
 */

import { store } from '../store.js';
import { adminLayout, adminIcon } from './adminLayout.js';
import { toast } from '../components/toast.js';

export const adminDashboardView = {
  selectedPeriod: '30d',
  agendaTab: 'followups',

  render() {
    const user = store.getCurrentUser();
    const firstName = user && user.name ? user.name.split(' ')[0] : 'Administrador';
    const orders = store.getOrders();
    const quotes = store.getQuotes();
    const customers = store.getCustomers();
    const trainings = store.getTrainings();
    const leads = store.getLeads();
    const messages = store.getMessages();
    const activity = store.getActivity().slice(0, 5);
    const followUps = store.getUpcomingFollowUps();
    const myAssignments = store.getMyAssignments();

    const totalSales = orders
      .filter(o => o.status !== 'Cancelado')
      .reduce((acc, o) => acc + (Number(o.total) || 0), 0);
    const preparingOrders = orders.filter(o => o.status === 'Preparando' || o.status === 'Nuevo').length;
    const pendingQuotes = quotes.filter(q => q.status !== 'Ganada' && q.status !== 'Perdida').length;
    const totalEnrolled = trainings.reduce((acc, t) => acc + (Number(t.enrolled) || 0), 0);
    const totalLeadsCount = leads.length + messages.length;

    const stageNueva = quotes.filter(q => (q.stage || 'nueva') === 'nueva').length;
    const stageContactada = quotes.filter(q => q.stage === 'contactada').length;
    const stageEvaluacion = quotes.filter(q => q.stage === 'evaluacion').length;
    const stagePropuesta = quotes.filter(q => q.stage === 'propuesta' || q.stage === 'negociacion').length;
    const wonQuotes = quotes.filter(q => q.stage === 'ganada');
    const wonTotal = wonQuotes.reduce((acc, q) => acc + (Number(q.estimatedValue) || 0), 0);

    const parseOrderDateMs = (o) => {
      if (o.createdAt) {
        const t = Date.parse(o.createdAt);
        if (!Number.isNaN(t)) return t;
      }
      const raw = String(o.date || '').split(' ')[0];
      const parts = raw.split('/');
      if (parts.length === 3) {
        const [d, m, y] = parts.map(Number);
        if (d && m && y) return new Date(y, m - 1, d, 12, 0, 0).getTime();
      }
      return Date.now();
    };

    const periodDaysMap = { '7d': 7, '30d': 30, '3m': 90, '12m': 365 };
    const periodLabels = { '7d': '7 días', '30d': '30 días', '3m': '3 meses', '12m': '12 meses' };
    const daysWindow = periodDaysMap[this.selectedPeriod] || 30;
    const nowMs = Date.now();
    const cutoffMs = nowMs - daysWindow * 86400000;

    const isDemoLocal = !store.isBackendMode;
    let chartBars = [];
    if (isDemoLocal) {
      const demoSets = {
        '7d': [
          { label: "Lun", val: 45, amount: "$680" },
          { label: "Mar", val: 72, amount: "$1,150" },
          { label: "Mié", val: 38, amount: "$520" },
          { label: "Jue", val: 88, amount: "$1,640" },
          { label: "Vie", val: 95, amount: "$1,890" },
          { label: "Sáb", val: 52, amount: "$840" },
          { label: "Hoy", val: 68, amount: "$1,120" }
        ],
        '30d': [
          { label: "Sem 1", val: 65, amount: "$2,450" },
          { label: "Sem 2", val: 40, amount: "$1,620" },
          { label: "Sem 3", val: 85, amount: "$3,890" },
          { label: "Sem 4", val: 95, amount: "$4,280" }
        ],
        '3m': [
          { label: "Mes -2", val: 58, amount: "$8,420" },
          { label: "Mes -1", val: 76, amount: "$11,180" },
          { label: "Actual", val: 94, amount: "$14,290" }
        ],
        '12m': [
          { label: "T1", val: 52, amount: "$22,100" },
          { label: "T2", val: 68, amount: "$28,600" },
          { label: "T3", val: 81, amount: "$34,400" },
          { label: "T4", val: 96, amount: "$41,850" }
        ]
      };
      chartBars = demoSets[this.selectedPeriod] || demoSets['30d'];
    } else {
      const periodOrders = orders
        .filter(o => o.status !== 'Cancelado')
        .filter(o => parseOrderDateMs(o) >= cutoffMs);
      const maxBarTotal = Math.max(...periodOrders.map(o => Number(o.total) || 0), 1);
      chartBars = periodOrders.slice(0, 10).reverse().map(o => ({
        label: `#${String(o.orderNumber || '').replace('ONF-', '')}`,
        val: Math.max(18, Math.min(100, Math.round(((Number(o.total) || 0) / maxBarTotal) * 100))),
        amount: `$${(Number(o.total) || 0).toFixed(0)}`
      }));
    }

    const innerHtml = `
      <div class="space-y-8">
        
        <!-- Header & Top Highlight CTA -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-neutral-200/80">
          <div>
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span class="text-xs font-bold uppercase tracking-wider text-neutral-500">Panel de Control Activo</span>
            </div>
            <h1 class="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight mt-1">
              Buenos días, ${store.escapeHtml(firstName)}
            </h1>
            <p class="text-xs text-neutral-500 mt-0.5">
              Este es el estado operativo y comercial actual de OnFire Guayaquil.
            </p>
          </div>

          <!-- Highlight Action: EDITAR PÁGINA WEB -->
          <div class="flex items-center gap-3">
            <a href="#/admin/configuracion-web" class="px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-xs shadow-xs transition-colors inline-flex items-center gap-2">
              <span class="text-red-400">${adminIcon('blog', 'w-4 h-4')}</span>
              <span>Editar Página Web</span>
              <span class="px-1.5 py-0.5 rounded bg-white/10 text-neutral-300 text-[10px]">CMS</span>
            </a>
          </div>
        </div>

        <!-- 6 KPI CARDS -->
        <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5 sm:gap-4">
          
          <div class="p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-1">
            <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">Ventas</span>
            <div class="text-xl sm:text-2xl font-black text-neutral-900 tabular-nums">$${totalSales.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}</div>
            <span class="text-[11px] font-medium text-neutral-500 flex items-center gap-1">
              <span class="font-semibold text-neutral-700">${orders.length}</span> pedidos totales
            </span>
          </div>

          <div class="p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-1">
            <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">Pedidos</span>
            <div class="text-xl sm:text-2xl font-black text-neutral-900 tabular-nums">${orders.length}</div>
            <span class="text-[11px] text-neutral-500 font-medium">${preparingOrders} por despachar</span>
          </div>

          <div class="p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-1">
            <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">Cotizaciones</span>
            <div class="text-xl sm:text-2xl font-black text-neutral-900 tabular-nums">${pendingQuotes}</div>
            <span class="text-[11px] text-neutral-500 font-medium">Pipeline activo</span>
          </div>

          <div class="p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-1">
            <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">Consultas</span>
            <div class="text-xl sm:text-2xl font-black text-neutral-900 tabular-nums">${totalLeadsCount}</div>
            <span class="text-[11px] text-neutral-500 font-medium">Leads y mensajes</span>
          </div>

          <div class="p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-1">
            <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">Clientes</span>
            <div class="text-xl sm:text-2xl font-black text-neutral-900 tabular-nums">${customers.length}</div>
            <span class="text-[11px] text-neutral-500 font-medium">B2B &amp; Online</span>
          </div>

          <div class="p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-1">
            <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">Inscritos Curso</span>
            <div class="text-xl sm:text-2xl font-black text-neutral-900 tabular-nums">${totalEnrolled}</div>
            <span class="text-[11px] text-neutral-500 font-medium">${trainings.length} programas</span>
          </div>

        </div>

        <!-- VENTAS CHART & PIPELINE GRID -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <!-- Sales Graph Card (7 cols) -->
          <div class="lg:col-span-7 p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-neutral-100">
              <div>
                <h3 class="text-sm font-bold text-neutral-900">Desempeño de Ventas Online &amp; Cotizaciones</h3>
                <p class="text-[11px] text-neutral-500">Ingresos consolidados en dólares (USD)</p>
              </div>
              <div class="flex items-center gap-1 bg-[#f4f5f7] p-1 rounded-xl border border-neutral-200 text-[11px]">
                <button class="dash-chart-btn px-2.5 py-1 rounded-lg ${this.selectedPeriod === '7d' ? 'bg-white text-neutral-900 font-bold shadow-xs' : 'text-neutral-500 hover:text-neutral-900'}" data-period="7d">7 días</button>
                <button class="dash-chart-btn px-2.5 py-1 rounded-lg ${this.selectedPeriod === '30d' ? 'bg-white text-neutral-900 font-bold shadow-xs' : 'text-neutral-500 hover:text-neutral-900'}" data-period="30d">30 días</button>
                <button class="dash-chart-btn px-2.5 py-1 rounded-lg ${this.selectedPeriod === '3m' ? 'bg-white text-neutral-900 font-bold shadow-xs' : 'text-neutral-500 hover:text-neutral-900'}" data-period="3m">3 meses</button>
                <button class="dash-chart-btn px-2.5 py-1 rounded-lg ${this.selectedPeriod === '12m' ? 'bg-white text-neutral-900 font-bold shadow-xs' : 'text-neutral-500 hover:text-neutral-900'}" data-period="12m">12 meses</button>
              </div>
            </div>

            ${chartBars.length > 0 ? `
              <div class="h-56 flex items-end justify-between gap-2 pt-6 px-2">
                ${chartBars.map(bar => `
                  <div class="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                    <span class="text-[9px] font-bold text-neutral-500 opacity-0 group-hover:opacity-100 transition-opacity">${bar.amount}</span>
                    <div class="w-full max-w-[32px] rounded-t-xl bg-gradient-to-t from-red-600 to-orange-500 hover:brightness-110 transition-all duration-300" style="height: ${bar.val}%"></div>
                    <span class="text-[10px] text-neutral-500 font-semibold">${bar.label}</span>
                  </div>
                `).join('')}
              </div>
            ` : `
              <div class="h-56 flex flex-col items-center justify-center text-center text-xs text-neutral-400 bg-[#f8fafc] rounded-xl border border-dashed border-neutral-200 px-4">
                <span class="w-10 h-10 rounded-xl bg-neutral-100 border border-neutral-200/70 text-neutral-500 flex items-center justify-center mb-2.5">${adminIcon('reports', 'w-5 h-5')}</span>
                <p class="font-semibold text-neutral-600">Sin pedidos en los últimos ${periodLabels[this.selectedPeriod] || '30 días'}</p>
                <p class="text-[11px] text-neutral-400 mt-0.5">Prueba otro rango (3 meses o 12 meses) o registra nuevas ventas.</p>
              </div>
            `}
          </div>

          <!-- Pipeline Summary Card (5 cols) -->
          <div class="lg:col-span-5 p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
            <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
              <div>
                <h3 class="text-sm font-bold text-neutral-900">Pipeline de Cotizaciones</h3>
                <p class="text-[11px] text-neutral-500">Embudo comercial de proyectos</p>
              </div>
              <a href="#/admin/cotizaciones" class="text-xs font-bold text-red-600 hover:text-red-700">Ver Kanban →</a>
            </div>

            <div class="space-y-2.5 text-xs">
              <div class="flex items-center justify-between p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200/70">
                <span class="flex items-center gap-2 text-neutral-700 font-medium">
                  <span class="w-2 h-2 rounded-full bg-blue-500"></span> Nuevas solicitudes
                </span>
                <span class="font-bold text-neutral-900">${stageNueva}</span>
              </div>

              <div class="flex items-center justify-between p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200/70">
                <span class="flex items-center gap-2 text-neutral-700 font-medium">
                  <span class="w-2 h-2 rounded-full bg-cyan-500"></span> Contactadas
                </span>
                <span class="font-bold text-neutral-900">${stageContactada}</span>
              </div>

              <div class="flex items-center justify-between p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200/70">
                <span class="flex items-center gap-2 text-neutral-700 font-medium">
                  <span class="w-2 h-2 rounded-full bg-orange-500"></span> En evaluación técnica
                </span>
                <span class="font-bold text-neutral-900">${stageEvaluacion}</span>
              </div>

              <div class="flex items-center justify-between p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200/70">
                <span class="flex items-center gap-2 text-neutral-700 font-medium">
                  <span class="w-2 h-2 rounded-full bg-purple-500"></span> Cotización enviada / Negociación
                </span>
                <span class="font-bold text-neutral-900">${stagePropuesta}</span>
              </div>

              <div class="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80">
                <span class="flex items-center gap-2 text-emerald-800 font-medium">
                  <span class="w-2 h-2 rounded-full bg-emerald-500"></span> Ganadas / Aprobadas
                </span>
                <span class="font-bold text-emerald-700">${wonQuotes.length} ($${wonTotal.toLocaleString('en-US', { minimumFractionDigits: 0 })})</span>
              </div>
            </div>
          </div>

        </div>

        <!-- PEDIDOS RECIENTES & ACTIVIDAD AUDITADA -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <!-- Recent Orders Table (8 cols) -->
          <div class="lg:col-span-8 p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
            <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
              <h3 class="text-sm font-bold text-neutral-900">Pedidos Recientes</h3>
              <a href="#/admin/pedidos" class="text-xs font-bold text-neutral-500 hover:text-neutral-900">Ver todos los pedidos →</a>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead class="text-[10px] uppercase font-bold text-neutral-400 border-b border-neutral-200">
                  <tr>
                    <th class="py-2.5 px-3">Pedido</th>
                    <th class="py-2.5 px-3">Cliente</th>
                    <th class="py-2.5 px-3">Fecha</th>
                    <th class="py-2.5 px-3">Total</th>
                    <th class="py-2.5 px-3">Método</th>
                    <th class="py-2.5 px-3">Estado</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-neutral-100">
                  ${orders.length > 0 ? orders.slice(0, 5).map(o => `
                    <tr data-dash-order="${store.escapeHtml(o.orderNumber)}" class="hover:bg-[#f8fafc] transition-colors cursor-pointer" title="Ver detalle del pedido #${store.escapeHtml(o.orderNumber)}">
                      <td class="py-3 px-3 font-mono font-bold text-red-600">#${o.orderNumber}</td>
                      <td class="py-3 px-3 font-semibold text-neutral-900">${o.customer.firstName} ${o.customer.lastName}</td>
                      <td class="py-3 px-3 text-neutral-500">${o.date.split(' ')[0]}</td>
                      <td class="py-3 px-3 font-bold text-neutral-900">$${o.total.toFixed(2)}</td>
                      <td class="py-3 px-3 text-neutral-500">${o.paymentMethod.split('/')[0]}</td>
                      <td class="py-3 px-3">
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          o.status === 'Entregado' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                          o.status === 'Enviado' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                          o.status === 'Preparando' ? 'bg-orange-50 text-orange-700 border border-orange-200' :
                          'bg-neutral-100 text-neutral-700'
                        }">
                          ${o.status}
                        </span>
                      </td>
                    </tr>
                  `).join('') : `
                    <tr>
                      <td colspan="6" class="py-8 text-center text-neutral-400">No hay pedidos registrados todavía.</td>
                    </tr>
                  `}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Recent Activity Log (4 cols) -->
          <div class="lg:col-span-4 p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
            <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
              <h3 class="text-sm font-bold text-neutral-900">Actividad Reciente</h3>
              <a href="#/admin/actividad" class="text-xs font-bold text-neutral-500 hover:text-neutral-900">Auditoría →</a>
            </div>

            <div class="space-y-2.5">
              ${activity.map(act => `
                <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200/70 space-y-1 text-xs">
                  <div class="flex items-center justify-between text-[10px]">
                    <span class="font-bold text-red-600">${act.admin}</span>
                    <span class="text-neutral-400">${act.date}</span>
                  </div>
                  <p class="text-neutral-700 leading-snug">${act.action}</p>
                </div>
              `).join('')}
            </div>
          </div>

        </div>

        <!-- AGENDA DE SEGUIMIENTOS & RECORDATORIOS -->
        <!-- AGENDA DE SEGUIMIENTOS & MIS ASIGNADOS -->
        <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-neutral-100">
            <div>
              <h3 class="text-sm font-bold text-neutral-900">Agenda de Seguimientos y Mis Asignaciones</h3>
              <p class="text-[11px] text-neutral-500">Recordatorios programados y solicitudes activas asignadas a ${store.escapeHtml(user?.name || 'tu usuario')}.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              ${followUps.length > 0 ? `
                <button type="button" id="btn-send-due-reminders" class="px-2.5 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white border border-blue-200 text-[11px] font-bold transition-colors whitespace-nowrap">
                  ✉️ Enviar recordatorios vencidos
                </button>
              ` : ''}
              <div class="flex flex-wrap items-center gap-1.5 bg-[#f4f5f7] p-1 rounded-xl border border-neutral-200/80 text-[11px]">
                <button type="button" data-agenda-tab="followups" class="px-2.5 py-1 rounded-lg font-bold transition-all ${this.agendaTab === 'followups' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-500 hover:text-neutral-900'}">
                  🔔 Recordatorios (${followUps.length})
                </button>
                <button type="button" data-agenda-tab="mine" class="px-2.5 py-1 rounded-lg font-bold transition-all ${this.agendaTab === 'mine' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-500 hover:text-neutral-900'}">
                  👤 Mis asignados (${myAssignments.length})
                </button>
              </div>
            </div>
          </div>

          ${this.agendaTab === 'mine' ? `
            ${myAssignments.length > 0 ? `
              <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                ${myAssignments.slice(0, 6).map(a => `
                  <a href="${a.href}" class="p-3.5 rounded-xl bg-[#f8fafc] hover:bg-white border border-neutral-200/80 hover:border-red-300 flex flex-col justify-between gap-2 text-xs transition-all">
                    <div class="space-y-1">
                      <div class="flex items-center justify-between gap-2">
                        <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-white border border-neutral-200 text-neutral-700">${store.escapeHtml(a.kind)} · ${store.escapeHtml(a.refId)}</span>
                        <span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-neutral-100 text-neutral-700">${store.escapeHtml(a.status || 'Activo')}</span>
                      </div>
                      <span class="font-bold text-neutral-900 block truncate">${store.escapeHtml(a.title)}</span>
                      <span class="text-[11px] text-neutral-500 block truncate">${store.escapeHtml(a.contact || '')}</span>
                    </div>
                    <div class="flex items-center justify-between pt-2 border-t border-neutral-200/70 text-[10px]">
                      <span class="text-neutral-500">${a.followUpAt ? '🔔 ' + store.escapeHtml(new Date(a.followUpAt).toLocaleString('es-EC', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })) : 'Sin recordatorio programado'}</span>
                      <span class="font-bold text-red-600">Abrir →</span>
                    </div>
                  </a>
                `).join('')}
              </div>
            ` : `
              <div class="p-4 rounded-xl bg-[#f8fafc] border border-dashed border-neutral-200 text-center text-xs text-neutral-400">
                No tienes cotizaciones, leads ni mensajes activos asignados a "${store.escapeHtml(user?.name || 'tu usuario')}" por ahora.
              </div>
            `}
          ` : followUps.length > 0 ? `
            <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
              ${followUps.slice(0, 6).map(f => `
                <div class="p-3.5 rounded-xl bg-[#f8fafc] border ${f.isOverdue ? 'border-red-200' : 'border-neutral-200/80'} flex flex-col justify-between gap-2.5 text-xs">
                  <div class="space-y-1">
                    <div class="flex items-center justify-between gap-2">
                      <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-white border border-neutral-200 text-neutral-700">${store.escapeHtml(f.kind)} · ${store.escapeHtml(f.refId)}</span>
                      <span class="text-[10px] font-bold ${f.isOverdue ? 'text-red-600' : 'text-blue-600'}">${f.isOverdue ? 'Vencido · ' : '🔔 '}${store.escapeHtml(new Date(f.followUpAt).toLocaleString('es-EC', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }))}</span>
                    </div>
                    <a href="${f.href}" class="font-bold text-neutral-900 hover:text-red-600 block truncate">${store.escapeHtml(f.title)}</a>
                    <span class="text-[11px] text-neutral-500 block truncate">${store.escapeHtml(f.contact || '')}${f.followUpNote ? ' — ' + store.escapeHtml(f.followUpNote) : ''}</span>
                  </div>
                  <div class="flex items-center justify-between pt-2 border-t border-neutral-200/70">
                    <span class="text-[10px] font-semibold text-neutral-700 truncate">👤 ${store.escapeHtml(f.assignedTo)}</span>
                    <button type="button" data-complete-followup="${store.escapeHtml(f.kind)}|${store.escapeHtml(f.refId)}" class="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white text-[10px] font-bold transition-colors whitespace-nowrap">
                      ✓ Hecho
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `
            <div class="p-4 rounded-xl bg-[#f8fafc] border border-dashed border-neutral-200 text-center text-xs text-neutral-400">
              No hay recordatorios pendientes. Programa uno desde cualquier tarjeta de Cotizaciones, Leads o Mensajes.
            </div>
          `}
        </div>

        <!-- QUICK ACTION SHORTCUTS (Figma Action Tiles) -->
        <div class="p-5 sm:p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-3.5">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold uppercase tracking-wider text-neutral-400">Acciones Frecuentes</span>
            <span class="text-[11px] text-neutral-400 hidden sm:inline">Acceso rápido operativo</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <a href="#/admin/configuracion-web" class="group p-3.5 rounded-xl bg-white hover:bg-[#f8fafc] border border-neutral-200 hover:border-neutral-300 text-neutral-900 transition-all flex items-center gap-3">
              <div class="w-9 h-9 rounded-lg bg-red-50 border border-red-100 text-red-600 flex items-center justify-center shrink-0">
                ${adminIcon('web', 'w-4 h-4')}
              </div>
              <div class="min-w-0">
                <span class="text-xs font-semibold block truncate group-hover:text-red-600 transition-colors">Editar Página Web</span>
                <span class="text-[11px] text-neutral-500 block truncate">Editor CMS visual</span>
              </div>
            </a>
            <a href="#/admin/productos?action=new" class="group p-3.5 rounded-xl bg-white hover:bg-[#f8fafc] border border-neutral-200 hover:border-neutral-300 text-neutral-900 transition-all flex items-center gap-3">
              <div class="w-9 h-9 rounded-lg bg-neutral-100 border border-neutral-200/70 text-neutral-700 flex items-center justify-center shrink-0">
                ${adminIcon('products', 'w-4 h-4')}
              </div>
              <div class="min-w-0">
                <span class="text-xs font-semibold block truncate">Agregar Producto</span>
                <span class="text-[11px] text-neutral-500 block truncate">Catálogo tienda</span>
              </div>
            </a>
            <a href="#/admin/cotizaciones" class="group p-3.5 rounded-xl bg-white hover:bg-[#f8fafc] border border-neutral-200 hover:border-neutral-300 text-neutral-900 transition-all flex items-center gap-3">
              <div class="w-9 h-9 rounded-lg bg-neutral-100 border border-neutral-200/70 text-neutral-700 flex items-center justify-center shrink-0">
                ${adminIcon('quotes', 'w-4 h-4')}
              </div>
              <div class="min-w-0">
                <span class="text-xs font-semibold block truncate">Cotizaciones</span>
                <span class="text-[11px] text-neutral-500 block truncate">Pipeline de ventas</span>
              </div>
            </a>
            <a href="#/admin/capacitaciones?action=new" class="group p-3.5 rounded-xl bg-white hover:bg-[#f8fafc] border border-neutral-200 hover:border-neutral-300 text-neutral-900 transition-all flex items-center gap-3">
              <div class="w-9 h-9 rounded-lg bg-neutral-100 border border-neutral-200/70 text-neutral-700 flex items-center justify-center shrink-0">
                ${adminIcon('trainings', 'w-4 h-4')}
              </div>
              <div class="min-w-0">
                <span class="text-xs font-semibold block truncate">Crear Capacitación</span>
                <span class="text-[11px] text-neutral-500 block truncate">Cursos técnicos</span>
              </div>
            </a>
            <a href="#/admin/pedidos" class="group p-3.5 rounded-xl bg-white hover:bg-[#f8fafc] border border-neutral-200 hover:border-neutral-300 text-neutral-900 transition-all flex items-center gap-3">
              <div class="w-9 h-9 rounded-lg bg-neutral-100 border border-neutral-200/70 text-neutral-700 flex items-center justify-center shrink-0">
                ${adminIcon('orders', 'w-4 h-4')}
              </div>
              <div class="min-w-0">
                <span class="text-xs font-semibold block truncate">Ver Pedidos</span>
                <span class="text-[11px] text-neutral-500 block truncate">Despacho y SRI</span>
              </div>
            </a>
          </div>
        </div>

      </div>
    `;

    return adminLayout.render(innerHtml, 'dashboard');
  },

  mount() {
    adminLayout.mount();

    document.querySelectorAll('.dash-chart-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const period = btn.getAttribute('data-period');
        this.selectedPeriod = period;
        const main = document.getElementById('view-content') || document.getElementById('app');
        if (main) {
          main.innerHTML = this.render();
          this.mount();
        }
      });
    });

    document.querySelectorAll('[data-dash-order]').forEach(row => {
      row.addEventListener('click', () => {
        const ord = row.getAttribute('data-dash-order');
        if (ord) window.location.hash = `#/admin/pedidos?order=${encodeURIComponent(ord)}`;
      });
    });

    document.querySelectorAll('[data-agenda-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.agendaTab = btn.getAttribute('data-agenda-tab') || 'followups';
        const main = document.getElementById('view-content') || document.getElementById('app');
        if (main) {
          main.innerHTML = this.render();
          this.mount();
        }
      });
    });

    const sendRemBtn = document.getElementById('btn-send-due-reminders');
    if (sendRemBtn) {
      sendRemBtn.addEventListener('click', async () => {
        sendRemBtn.disabled = true;
        sendRemBtn.textContent = 'Enviando...';
        try {
          const res = await store.sendDueFollowUpReminders();
          toast.show({
            title: "Recordatorios verificados",
            message: res.demo
              ? "Disponible en servidor PHP para envío SMTP automático (también automatizable con Hostinger Cron)."
              : `Se revisaron ${res.checked || 0} recordatorios vencidos/próximos y se enviaron ${res.sent || 0} correo(s).`,
            type: res.sent > 0 ? "success" : "info"
          });
        } catch (err) {
          toast.show({ title: "Error", message: err.message || "No se pudieron enviar recordatorios.", type: "error" });
        } finally {
          sendRemBtn.disabled = false;
          sendRemBtn.textContent = '✉️ Enviar recordatorios vencidos';
        }
      });
    }

    document.querySelectorAll('[data-complete-followup]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const [kind, refId] = String(btn.getAttribute('data-complete-followup') || '').split('|');
        if (!refId) return;
        try {
          if (kind === 'Cotización') {
            await store.updateQuote(refId, { followUpDone: true });
          } else {
            await store.updateLeadMessage(refId, { followUpDone: true, unread: false });
          }
          const main = document.getElementById('view-content') || document.getElementById('app');
          if (main) {
            main.innerHTML = this.render();
            this.mount();
          }
        } catch (err) {
          console.error(err);
        }
      });
    });
  }
};
