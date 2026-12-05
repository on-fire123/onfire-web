/**
 * ONFIRE - RESUMEN EJECUTIVO / DASHBOARD PRINCIPAL (/admin)
 * Diseño SaaS Claro (tarjetas blancas sobre fondo Slate) manteniendo Sidebar oscuro
 */

import { store } from '../store.js';
import { adminLayout, adminIcon } from './adminLayout.js';

export const adminDashboardView = {
  selectedPeriod: '30d',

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

    const isDemoLocal = !store.isBackendMode;
    const chartBars = isDemoLocal
      ? [
          { label: "Sem 1", val: 65, amount: "$2,450" },
          { label: "Sem 2", val: 40, amount: "$1,620" },
          { label: "Sem 3", val: 85, amount: "$3,890" },
          { label: "Sem 4", val: 95, amount: "$4,280" },
          { label: "Sem 5", val: 55, amount: "$2,100" },
          { label: "Sem 6", val: 75, amount: "$3,340" },
          { label: "Sem 7", val: 90, amount: "$4,150" }
        ]
      : orders.slice(0, 7).reverse().map((o, i) => ({
          label: `#${o.orderNumber.replace('ONF-', '')}`,
          val: Math.max(18, Math.min(100, Math.round(((Number(o.total) || 0) / Math.max(totalSales, 1)) * 100))),
          amount: `$${(Number(o.total) || 0).toFixed(0)}`
        }));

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
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          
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
              <div class="h-56 flex flex-col items-center justify-center text-center text-xs text-neutral-400 bg-[#f8fafc] rounded-xl border border-dashed border-neutral-200">
                <span class="w-10 h-10 rounded-xl bg-neutral-100 border border-neutral-200/70 text-neutral-500 flex items-center justify-center mb-2.5">${adminIcon('reports', 'w-5 h-5')}</span>
                <p class="font-semibold text-neutral-600">Aún no hay ventas registradas</p>
                <p class="text-[11px] text-neutral-400 mt-0.5">El gráfico se actualizará automáticamente con los pedidos reales.</p>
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
                    <tr class="hover:bg-[#f8fafc] transition-colors">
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
  }
};
