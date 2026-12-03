/**
 * ONFIRE - PORTAL DE CLIENTE (/cuenta)
 * Diseño Light SaaS pulcro consistente con la plataforma OnFire
 */

import { store } from '../store.js';
import { toast } from '../components/toast.js';

export const customerPortalView = {
  currentTab: 'resumen', // resumen, pedidos, cotizaciones, capacitaciones, perfil

  render(params = {}) {
    const user = store.getCurrentUser();

    if (!user) {
      return `
        <div class="min-h-screen bg-[#eef1f6] flex items-center justify-center px-4">
          <div class="max-w-md w-full p-8 rounded-3xl bg-white border border-neutral-200/80 shadow-sm text-center space-y-4">
            <div class="w-14 h-14 rounded-2xl bg-[#f8fafc] border border-neutral-200 flex items-center justify-center text-2xl mx-auto">
              🔒
            </div>
            <h2 class="text-xl font-black text-neutral-900">Debes iniciar sesión</h2>
            <p class="text-xs text-neutral-500">Accede con tu cuenta de cliente para visualizar tus pedidos y cotizaciones.</p>
            <a href="#/login?redirect=cuenta" class="inline-block px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition-colors">
              Iniciar sesión
            </a>
          </div>
        </div>
      `;
    }

    if (params.tab) {
      this.currentTab = params.tab;
    }

    const allOrders = store.getOrders();
    const allQuotes = store.getQuotes();
    const allTrainings = store.getTrainings();

    // En producción (backend), bootstrap.php ya filtra estrictamente por el usuario autenticado
    const myOrders = store.isBackendMode
      ? allOrders
      : allOrders.filter(o =>
          !o.customer || !o.customer.email || o.customer.email.toLowerCase().includes(user.email.split('@')[0]) || user.role === 'ADMIN' || allOrders.indexOf(o) < 3
        );

    const myQuotes = store.isBackendMode
      ? allQuotes
      : allQuotes.filter(q =>
          !q.email || q.email.toLowerCase().includes(user.email.split('@')[0]) || user.role === 'ADMIN' || allQuotes.indexOf(q) < 3
        );

    const myTrainings = store.isBackendMode
      ? []
      : allTrainings.slice(0, 2);

    return `
      <div class="min-h-screen bg-[#eef1f6] text-neutral-900">
        <!-- Top Portal Header Bar -->
        <header class="bg-white border-b border-neutral-200/80 sticky top-0 z-30 shadow-xs">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <div class="flex items-center gap-4">
              <a href="#/" class="flex items-center gap-2 group">
                <div class="w-8 h-8 rounded-xl bg-gradient-to-tr from-red-600 to-orange-500 flex items-center justify-center text-white shadow-sm">
                  <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2C8.5 6 6 8.5 6 12.5a6 6 0 0012 0C18 8.5 15.5 6 12 2zm0 16a3.5 3.5 0 01-3.5-3.5c0-1.8 1.4-3.3 3.5-5.5 2.1 2.2 3.5 3.7 3.5 5.5A3.5 3.5 0 0112 18z"/></svg>
                </div>
                <span class="text-lg font-black text-neutral-900 tracking-tight">ON<span class="text-red-600">FIRE</span></span>
              </a>
              <span class="hidden sm:inline-block text-xs text-neutral-300">|</span>
              <span class="hidden sm:inline-block text-xs font-bold text-neutral-500">Mi Cuenta</span>
            </div>

            <div class="flex items-center gap-2.5">
              <a href="#/productos" class="px-3.5 py-1.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200/70 text-neutral-700 font-semibold text-xs transition-colors">
                Ver tienda ↗
              </a>
              ${user.role === 'ADMIN' ? `
                <a href="#/admin" class="px-3.5 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 font-bold text-xs transition-colors">
                  🛡️ Panel Admin
                </a>
              ` : ''}
              <button id="client-logout-btn" class="px-3.5 py-1.5 rounded-xl bg-white hover:bg-neutral-100 border border-neutral-200 text-neutral-700 font-semibold text-xs transition-colors">
                Cerrar sesión
              </button>
            </div>
          </div>
        </header>

        <div class="py-8 sm:py-10 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

          <!-- Welcome White Card -->
          <div class="p-6 sm:p-8 rounded-3xl bg-white border border-neutral-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-tr from-red-600 to-orange-500 flex items-center justify-center text-white font-black text-xl shadow-md shadow-red-600/20">
                ${store.escapeHtml(user.avatar || 'US')}
              </div>
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <h1 class="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight">
                    Hola, ${store.escapeHtml(user.name)}
                  </h1>
                  <span class="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">
                    ${store.escapeHtml(user.roleTitle || 'Cliente')}
                  </span>
                </div>
                <p class="text-xs text-neutral-500 mt-1">
                  ${user.company ? store.escapeHtml(user.company) + ' · ' : ''}${store.escapeHtml(user.email)}
                </p>
              </div>
            </div>

            <div class="flex items-center gap-2.5">
              <a href="#/cotizacion" class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-sm transition-all">
                + Solicitar cotización
              </a>
            </div>
          </div>

          <!-- Navigation Tabs Pill Bar -->
          <div class="p-1.5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs flex items-center gap-1.5 overflow-x-auto text-xs whitespace-nowrap">
            <button class="client-tab-btn px-4 py-2.5 rounded-xl font-bold transition-all ${this.currentTab === 'resumen' ? 'bg-neutral-900 text-white shadow-sm' : 'text-neutral-600 hover:text-neutral-900 hover:bg-[#f4f5f7]'}" data-tab="resumen">
              📊 Resumen
            </button>
            <button class="client-tab-btn px-4 py-2.5 rounded-xl font-bold transition-all ${this.currentTab === 'pedidos' ? 'bg-neutral-900 text-white shadow-sm' : 'text-neutral-600 hover:text-neutral-900 hover:bg-[#f4f5f7]'}" data-tab="pedidos">
              🛒 Mis Pedidos (${myOrders.length})
            </button>
            <button class="client-tab-btn px-4 py-2.5 rounded-xl font-bold transition-all ${this.currentTab === 'cotizaciones' ? 'bg-neutral-900 text-white shadow-sm' : 'text-neutral-600 hover:text-neutral-900 hover:bg-[#f4f5f7]'}" data-tab="cotizaciones">
              📋 Mis Cotizaciones (${myQuotes.length})
            </button>
            <button class="client-tab-btn px-4 py-2.5 rounded-xl font-bold transition-all ${this.currentTab === 'capacitaciones' ? 'bg-neutral-900 text-white shadow-sm' : 'text-neutral-600 hover:text-neutral-900 hover:bg-[#f4f5f7]'}" data-tab="capacitaciones">
              🎓 Mis Capacitaciones (${myTrainings.length})
            </button>
            <button class="client-tab-btn px-4 py-2.5 rounded-xl font-bold transition-all ${this.currentTab === 'perfil' ? 'bg-neutral-900 text-white shadow-sm' : 'text-neutral-600 hover:text-neutral-900 hover:bg-[#f4f5f7]'}" data-tab="perfil">
              ⚙️ Mis Datos / Perfil
            </button>
          </div>

          <!-- Tab Contents -->
          <div id="client-tab-content">
            ${this.renderTabContent(this.currentTab, { user, myOrders, myQuotes, myTrainings })}
          </div>

        </div>
      </div>
    `;
  },

  renderTabContent(tab, data) {
    const { user, myOrders, myQuotes, myTrainings } = data;

    if (tab === 'pedidos') {
      return `
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-black text-neutral-900">Historial de Pedidos Realizados</h3>
            <a href="#/productos" class="text-xs font-bold text-red-600 hover:text-red-700">Ir a la tienda →</a>
          </div>

          <div class="rounded-2xl bg-white border border-neutral-200/80 overflow-hidden shadow-xs">
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead class="bg-[#f8fafc] text-neutral-500 uppercase tracking-wider text-[10px] font-bold border-b border-neutral-200">
                  <tr>
                    <th class="py-3.5 px-4">Pedido</th>
                    <th class="py-3.5 px-4">Fecha</th>
                    <th class="py-3.5 px-4">Productos</th>
                    <th class="py-3.5 px-4">Total</th>
                    <th class="py-3.5 px-4">Método</th>
                    <th class="py-3.5 px-4">Estado</th>
                    <th class="py-3.5 px-4 text-right">Acción</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-neutral-100">
                  ${myOrders.length > 0 ? myOrders.map(order => `
                    <tr class="hover:bg-[#f8fafc] transition-colors">
                      <td class="py-3 px-4 font-mono font-bold text-red-600">#${store.escapeHtml(order.orderNumber)}</td>
                      <td class="py-3 px-4 text-neutral-600">${store.escapeHtml(order.date)}</td>
                      <td class="py-3 px-4 text-neutral-800">
                        ${(order.items || []).map(i => `${i.quantity}x ${store.escapeHtml(i.name.split(' ').slice(0, 2).join(' '))}`).join(', ')}
                      </td>
                      <td class="py-3 px-4 font-bold text-neutral-900">$${(Number(order.total) || 0).toFixed(2)} USD</td>
                      <td class="py-3 px-4 text-neutral-500">${store.escapeHtml(order.paymentMethod)}</td>
                      <td class="py-3 px-4">
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          order.status === 'Entregado' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                          order.status === 'Enviado' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                          order.status === 'Preparando' ? 'bg-orange-50 text-orange-700 border border-orange-200' :
                          'bg-neutral-100 text-neutral-700'
                        }">
                          ${store.escapeHtml(order.status)}
                        </span>
                      </td>
                      <td class="py-3 px-4 text-right">
                        <button class="view-order-detail-btn px-3 py-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-800 hover:text-white font-semibold text-[11px] transition-colors" data-order="${store.escapeHtml(order.orderNumber)}">
                          Ver detalle
                        </button>
                      </td>
                    </tr>
                  `).join('') : `
                    <tr>
                      <td colspan="7" class="py-10 text-center text-neutral-400">
                        Aún no has realizado compras en línea. <a href="#/productos" class="text-red-600 font-bold hover:underline">Explorar catálogo →</a>
                      </td>
                    </tr>
                  `}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    }

    if (tab === 'cotizaciones') {
      return `
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-black text-neutral-900">Mis Solicitudes de Cotización</h3>
            <a href="#/cotizacion" class="text-xs font-bold text-red-600 hover:text-red-700">+ Nueva cotización</a>
          </div>

          ${myQuotes.length > 0 ? `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${myQuotes.map(q => `
                <div class="p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-3">
                  <div class="flex items-center justify-between">
                    <span class="font-mono text-xs font-bold text-orange-600">#${store.escapeHtml(q.code)}</span>
                    <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      q.status === 'Ganada' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                      q.status === 'Cotización enviada' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                      'bg-orange-50 text-orange-700 border border-orange-200'
                    }">
                      ${store.escapeHtml(q.status)}
                    </span>
                  </div>
                  <div>
                    <h4 class="text-sm font-bold text-neutral-900">${store.escapeHtml(q.solution || q.requestType)}</h4>
                    <p class="text-xs text-neutral-500 line-clamp-2 mt-1">${store.escapeHtml(q.description || '')}</p>
                  </div>
                  <div class="pt-2 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
                    <span>📅 ${store.escapeHtml(q.date)}</span>
                    <span class="text-neutral-700 font-semibold">${store.escapeHtml(q.assignedTo || 'Por asignar')}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `
            <div class="p-10 rounded-2xl bg-white border border-neutral-200/80 text-center text-xs text-neutral-400 shadow-xs">
              No tienes solicitudes de cotización registradas todavía.
            </div>
          `}
        </div>
      `;
    }

    if (tab === 'capacitaciones') {
      return `
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-black text-neutral-900">Capacitaciones y Webinars Registrados</h3>
            <a href="#/capacitaciones" class="text-xs font-bold text-red-600 hover:text-red-700">Ver calendario →</a>
          </div>
          ${myTrainings.length > 0 ? `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${myTrainings.map(tr => `
                <div class="p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-3">
                  <div class="flex items-center justify-between">
                    <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Cupo Confirmado
                    </span>
                    <span class="text-xs text-neutral-500">${store.escapeHtml(tr.duration)}</span>
                  </div>
                  <h4 class="text-sm font-bold text-neutral-900 leading-snug">${store.escapeHtml(tr.title)}</h4>
                  <div class="text-xs text-neutral-600 space-y-1">
                    <div>📅 ${store.escapeHtml(tr.date)} · ${store.escapeHtml(tr.time)}</div>
                    <div>📍 ${store.escapeHtml(tr.modality)}</div>
                  </div>
                  <div class="pt-2 border-t border-neutral-100 flex justify-between items-center text-xs">
                    <span class="text-neutral-400">OnFire Formación Técnica</span>
                    <a href="#/capacitaciones" class="text-red-600 hover:text-red-700 font-semibold">Ver temario →</a>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `
            <div class="p-10 rounded-2xl bg-white border border-neutral-200/80 text-center text-xs text-neutral-400 shadow-xs">
              Aún no te has inscrito en jornadas técnicas. <a href="#/capacitaciones" class="text-red-600 font-bold hover:underline">Explorar capacitaciones →</a>
            </div>
          `}
        </div>
      `;
    }

    if (tab === 'perfil') {
      return `
        <div class="max-w-2xl p-6 sm:p-8 rounded-3xl bg-white border border-neutral-200/80 shadow-xs space-y-5">
          <h3 class="text-lg font-black text-neutral-900 border-b border-neutral-100 pb-3">Información de Perfil</h3>
          <form id="client-profile-form" class="space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Nombre</label>
                <input type="text" id="prof-name" value="${store.escapeHtml(user.name)}" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Empresa</label>
                <input type="text" id="prof-company" value="${store.escapeHtml(user.company || '')}" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Correo electrónico</label>
                <input type="email" disabled value="${store.escapeHtml(user.email)}" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-neutral-100 border border-neutral-200 text-neutral-500 cursor-not-allowed" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Teléfono</label>
                <input type="tel" id="prof-phone" value="${store.escapeHtml(user.phone || '')}" placeholder="0991234567" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
              </div>
            </div>

            <div class="pt-2">
              <button type="submit" class="px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-sm">
                Guardar cambios de perfil
              </button>
            </div>
          </form>
        </div>
      `;
    }

    // Default: Resumen
    return `
      <div class="space-y-6">
        <!-- Metric Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs flex items-center justify-between">
            <div>
              <span class="text-[11px] font-bold text-neutral-400 block uppercase tracking-wider">Pedidos Realizados</span>
              <span class="text-2xl font-black text-neutral-900 mt-1 block">${myOrders.length}</span>
            </div>
            <div class="w-12 h-12 rounded-xl bg-red-50 text-red-600 border border-red-200/70 flex items-center justify-center text-xl">
              🛒
            </div>
          </div>

          <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs flex items-center justify-between">
            <div>
              <span class="text-[11px] font-bold text-neutral-400 block uppercase tracking-wider">Cotizaciones</span>
              <span class="text-2xl font-black text-neutral-900 mt-1 block">${myQuotes.length}</span>
            </div>
            <div class="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 border border-orange-200/70 flex items-center justify-center text-xl">
              📋
            </div>
          </div>

          <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs flex items-center justify-between">
            <div>
              <span class="text-[11px] font-bold text-neutral-400 block uppercase tracking-wider">Capacitaciones</span>
              <span class="text-2xl font-black text-neutral-900 mt-1 block">${myTrainings.length}</span>
            </div>
            <div class="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 border border-blue-200/70 flex items-center justify-center text-xl">
              🎓
            </div>
          </div>
        </div>

        <!-- Recent Activity Summary Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Recent Orders -->
          <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
            <div class="flex items-center justify-between pb-2 border-b border-neutral-100">
              <h4 class="text-sm font-bold text-neutral-900">Últimos Pedidos</h4>
              <button class="client-tab-btn text-xs font-bold text-red-600 hover:text-red-700" data-tab="pedidos">Ver todos →</button>
            </div>
            <div class="space-y-2.5">
              ${myOrders.length > 0 ? myOrders.slice(0, 3).map(o => `
                <div class="p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200/70 flex items-center justify-between text-xs">
                  <div>
                    <span class="font-bold text-neutral-900 block">#${store.escapeHtml(o.orderNumber)}</span>
                    <span class="text-neutral-500">${store.escapeHtml(o.date)} · $${(Number(o.total) || 0).toFixed(2)} USD</span>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white text-neutral-700 border border-neutral-200">
                    ${store.escapeHtml(o.status)}
                  </span>
                </div>
              `).join('') : `
                <div class="p-6 rounded-xl bg-[#f8fafc] border border-dashed border-neutral-200 text-center text-xs text-neutral-400">
                  No tienes pedidos realizados todavía.
                </div>
              `}
            </div>
          </div>

          <!-- Recent Quotes -->
          <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
            <div class="flex items-center justify-between pb-2 border-b border-neutral-100">
              <h4 class="text-sm font-bold text-neutral-900">Últimas Cotizaciones</h4>
              <button class="client-tab-btn text-xs font-bold text-orange-600 hover:text-orange-700" data-tab="cotizaciones">Ver todas →</button>
            </div>
            <div class="space-y-2.5">
              ${myQuotes.length > 0 ? myQuotes.slice(0, 3).map(q => `
                <div class="p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200/70 flex items-center justify-between text-xs">
                  <div>
                    <span class="font-bold text-neutral-900 block">#${store.escapeHtml(q.code)}</span>
                    <span class="text-neutral-500">${store.escapeHtml(q.solution || q.requestType)}</span>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-50 text-orange-700 border border-orange-200">
                    ${store.escapeHtml(q.status)}
                  </span>
                </div>
              `).join('') : `
                <div class="p-6 rounded-xl bg-[#f8fafc] border border-dashed border-neutral-200 text-center text-xs text-neutral-400">
                  No tienes solicitudes de cotización registradas.
                </div>
              `}
            </div>
          </div>
        </div>
      </div>
    `;
  },

  mount(params = {}) {
    const user = store.getCurrentUser();
    if (!user) return;

    // Tab buttons
    document.querySelectorAll('.client-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        this.currentTab = tab;
        const root = document.getElementById('view-content') || document.getElementById('app');
        if (root) {
          root.innerHTML = this.render();
          this.mount();
        }
      });
    });

    // Logout button
    const logoutBtn = document.getElementById('client-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        store.logout();
        toast.show({
          title: "Sesión cerrada",
          message: "Has salido de tu cuenta de OnFire.",
          type: "info"
        });
        window.location.hash = '#/';
      });
    }

    // Profile form
    const profForm = document.getElementById('client-profile-form');
    if (profForm) {
      profForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const newName = document.getElementById('prof-name').value.trim();
        const newCompany = document.getElementById('prof-company').value.trim();
        const newPhone = document.getElementById('prof-phone').value.trim();

        try {
          await store.updateProfile({ name: newName, company: newCompany, phone: newPhone });
          toast.show({
            title: "Perfil actualizado",
            message: "Tus datos personales se han guardado con éxito.",
            type: "success"
          });
        } catch (err) {
          toast.show({
            title: "Error al guardar",
            message: err.message || "No se pudo actualizar tu perfil.",
            type: "error"
          });
        }
      });
    }

    // Order detail button
    document.querySelectorAll('.view-order-detail-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const orderNum = btn.getAttribute('data-order');
        const order = store.getOrders().find(o => o.orderNumber === orderNum);
        if (order) {
          alert(`Detalle del Pedido #${order.orderNumber}\n\nFecha: ${order.date}\nEstado: ${order.status}\nMétodo de Pago: ${order.paymentMethod}\nTotal: $${order.total.toFixed(2)} USD\n\nDirección de Entrega:\n${order.shipping.address}, ${order.shipping.city}`);
        }
      });
    });
  }
};
