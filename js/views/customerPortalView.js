/**
 * ONFIRE - PORTAL DE CLIENTE (/cuenta)
 * Diseño Light SaaS pulcro consistente con la plataforma OnFire
 */

import { store } from '../store.js';
import { authValidators } from '../authValidation.js';
import { toast } from '../components/toast.js';
import { openPrintableDocument } from './adminLayout.js';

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
      : (user.role === 'ADMIN'
          ? allOrders
          : allOrders.filter(o => o.customer && o.customer.email && o.customer.email.toLowerCase() === user.email.toLowerCase()));

    const myQuotes = store.isBackendMode
      ? allQuotes
      : (user.role === 'ADMIN'
          ? allQuotes
          : allQuotes.filter(q => q.email && q.email.toLowerCase() === user.email.toLowerCase()));

    const myTrainings = store.getMyTrainings(user.email);

    return `
      <div class="min-h-screen bg-[#eef1f6] text-neutral-900">
        <!-- Top Portal Header Bar -->
        <header class="bg-white border-b border-neutral-200/80 sticky top-0 z-30 shadow-xs">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <div class="flex items-center gap-4">
              <a href="#/" class="flex items-center gap-2.5 group">
                <img src="assets/images/logo-emblem.png" alt="OnFire Protect" class="w-9 h-9 object-contain shrink-0" />
                <div class="flex flex-col">
                  <span class="text-base font-black text-neutral-900 tracking-tight leading-none">ON <span class="text-red-600">FIRE</span></span>
                  <span class="text-[8px] uppercase tracking-[0.24em] font-bold text-neutral-500 mt-0.5">PROTECT</span>
                </div>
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
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div class="p-6 sm:p-8 rounded-3xl bg-white border border-neutral-200/80 shadow-xs space-y-5">
            <h3 class="text-lg font-black text-neutral-900 border-b border-neutral-100 pb-3">Información de Perfil</h3>
            <form id="client-profile-form" class="space-y-4" novalidate>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="prof-name" class="block text-xs font-semibold text-neutral-700 mb-1">Nombre Completo *</label>
                  <input type="text" id="prof-name" maxlength="100" value="${store.escapeHtml(user.name)}" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
                  <p id="err-prof-name" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
                <div>
                  <label for="prof-company" class="block text-xs font-semibold text-neutral-700 mb-1">Empresa</label>
                  <input type="text" id="prof-company" maxlength="120" value="${store.escapeHtml(user.company || '')}" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
                  <p id="err-prof-company" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-neutral-700 mb-1">Correo electrónico</label>
                  <input type="email" disabled value="${store.escapeHtml(user.email)}" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-neutral-100 border border-neutral-200 text-neutral-500 cursor-not-allowed" />
                </div>
                <div>
                  <label for="prof-phone" class="block text-xs font-semibold text-neutral-700 mb-1">Teléfono</label>
                  <input type="tel" id="prof-phone" maxlength="20" value="${store.escapeHtml(user.phone || '')}" placeholder="0991234567" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
                  <p id="err-prof-phone" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
              </div>

              <div class="pt-2">
                <button type="submit" id="save-profile-btn" class="px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-sm cursor-pointer">
                  Guardar cambios de perfil
                </button>
              </div>
            </form>
          </div>

          <div class="p-6 sm:p-8 rounded-3xl bg-white border border-neutral-200/80 shadow-xs space-y-5">
            <h3 class="text-lg font-black text-neutral-900 border-b border-neutral-100 pb-3">Seguridad de la Cuenta</h3>
            <form id="client-password-form" class="space-y-4" novalidate>
              <div>
                <label for="pwd-current" class="block text-xs font-semibold text-neutral-700 mb-1">Contraseña actual *</label>
                <input type="password" id="pwd-current" maxlength="128" placeholder="••••••••" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
                <p id="err-pwd-current" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="pwd-new" class="block text-xs font-semibold text-neutral-700 mb-1">Nueva contraseña *</label>
                  <input type="password" id="pwd-new" maxlength="72" placeholder="Mín. 8 caracteres seguros" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
                  <p id="err-pwd-new" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
                <div>
                  <label for="pwd-confirm" class="block text-xs font-semibold text-neutral-700 mb-1">Confirmar nueva *</label>
                  <input type="password" id="pwd-confirm" maxlength="72" placeholder="Repite nueva contraseña" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
                  <p id="err-pwd-confirm" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
              </div>
              <p class="text-[11px] text-neutral-500">Debe incluir 8+ caracteres, mayúscula, minúscula y número, sin espacios ni tus datos personales.</p>
              <div class="pt-1">
                <button type="submit" id="save-password-btn" class="px-6 py-2.5 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-bold text-xs shadow-sm transition-colors cursor-pointer">
                  Actualizar contraseña
                </button>
              </div>
            </form>
          </div>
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

    // Profile form with validation
    const profForm = document.getElementById('client-profile-form');
    if (profForm) {
      profForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('prof-name');
        const compInput = document.getElementById('prof-company');
        const phoneInput = document.getElementById('prof-phone');

        const rName = authValidators.validatePersonName(nameInput?.value, 'Nombre completo');
        const rComp = authValidators.validateCompany(compInput?.value);
        const rPhone = (phoneInput?.value || '').trim() ? authValidators.validatePhone(phoneInput?.value) : { valid: true, value: '', message: '' };

        const showProfErr = (elId, msg) => {
          const el = document.getElementById(elId);
          if (el) {
            el.textContent = msg;
            el.classList.toggle('hidden', !msg);
          }
        };
        showProfErr('err-prof-name', rName.valid ? '' : rName.message);
        showProfErr('err-prof-company', rComp.valid ? '' : rComp.message);
        showProfErr('err-prof-phone', rPhone.valid ? '' : rPhone.message);

        if (!rName.valid || !rComp.valid || !rPhone.valid) return;

        try {
          await store.updateProfile({ name: rName.value, company: rComp.value || 'Particular', phone: rPhone.value });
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

    // Password change form
    const pwdForm = document.getElementById('client-password-form');
    if (pwdForm) {
      pwdForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const curEl = document.getElementById('pwd-current');
        const newEl = document.getElementById('pwd-new');
        const confEl = document.getElementById('pwd-confirm');
        const showPwdErr = (id, msg) => {
          const el = document.getElementById(id);
          if (el) {
            el.textContent = msg;
            el.classList.toggle('hidden', !msg);
          }
        };

        const cur = curEl?.value || '';
        const nxt = newEl?.value || '';
        const cnf = confEl?.value || '';
        const parts = String(user.name || '').split(/\s+/);
        const evalRes = authValidators.evaluatePassword(nxt, { firstName: parts[0] || '', lastName: parts[1] || '', email: user.email });

        showPwdErr('err-pwd-current', cur ? '' : 'Ingresa tu contraseña actual.');
        showPwdErr('err-pwd-new', evalRes.valid ? '' : evalRes.message);
        showPwdErr('err-pwd-confirm', cnf === nxt ? '' : 'Las nuevas contraseñas no coinciden.');

        if (!cur || !evalRes.valid || cnf !== nxt) return;

        const saveBtn = document.getElementById('save-password-btn');
        if (saveBtn) saveBtn.disabled = true;
        try {
          const res = await store.changePassword(cur, nxt, cnf);
          if (res.success) {
            pwdForm.reset();
            toast.show({ title: 'Contraseña actualizada', message: res.message, type: 'success' });
          } else {
            if (res.field === 'currentPassword') showPwdErr('err-pwd-current', res.message);
            else if (res.field === 'newPassword') showPwdErr('err-pwd-new', res.message);
            else if (res.field === 'confirmPassword') showPwdErr('err-pwd-confirm', res.message);
            toast.show({ title: 'No se actualizó', message: res.message, type: 'error' });
          }
        } finally {
          if (saveBtn) saveBtn.disabled = false;
        }
      });
    }

    // Order detail modal (replaces native browser alert)
    document.querySelectorAll('.view-order-detail-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const orderNum = btn.getAttribute('data-order');
        const order = store.getOrders().find(o => o.orderNumber === orderNum);
        if (!order) return;
        const existing = document.getElementById('client-order-detail-modal');
        if (existing) existing.remove();
        const modal = document.createElement('div');
        modal.id = 'client-order-detail-modal';
        modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-sm';
        modal.innerHTML = `
          <div class="w-full max-w-lg rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 space-y-4 text-neutral-900 text-xs">
            <div class="flex items-start justify-between border-b border-neutral-100 pb-3">
              <div>
                <span class="font-mono font-bold text-red-600">Pedido #${store.escapeHtml(order.orderNumber)}</span>
                <h4 class="text-base font-black text-neutral-900 mt-0.5">Detalle de Compra</h4>
              </div>
              <button type="button" id="close-order-detail-modal" class="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 cursor-pointer">✕</button>
            </div>
            <div class="space-y-2 max-h-48 overflow-y-auto">
              ${(order.items || []).map(i => `
                <div class="flex justify-between py-1.5 border-b border-neutral-100">
                  <span class="font-semibold text-neutral-800">${i.quantity} × ${store.escapeHtml(i.name)}</span>
                  <span class="font-bold text-neutral-900">$${((Number(i.price) || 0) * (Number(i.quantity) || 1)).toFixed(2)} USD</span>
                </div>
              `).join('')}
            </div>
            <div class="p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-1.5">
              <div class="flex justify-between"><span class="text-neutral-500">Fecha:</span><span class="font-semibold">${store.escapeHtml(order.date)}</span></div>
              <div class="flex justify-between"><span class="text-neutral-500">Estado:</span><span class="font-semibold">${store.escapeHtml(order.status)}</span></div>
              ${order.trackingCode ? `<div class="flex justify-between"><span class="text-neutral-500">Guía / Courier:</span><span class="font-semibold text-emerald-700">${store.escapeHtml(order.trackingCode)}</span></div>` : ''}
              <div class="flex justify-between"><span class="text-neutral-500">Entrega:</span><span class="font-semibold">${store.escapeHtml((order.shipping?.address || '') + ', ' + (order.shipping?.city || ''))}</span></div>
              <div class="flex justify-between border-t border-neutral-200 pt-1.5 font-extrabold text-sm"><span>Total:</span><span class="text-red-600">$${(Number(order.total) || 0).toFixed(2)} USD</span></div>
            </div>
            <div class="pt-1 flex justify-end">
              <button type="button" id="client-order-print-btn" class="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs cursor-pointer">
                🖨️ Imprimir / Guardar PDF
              </button>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
        document.getElementById('close-order-detail-modal')?.addEventListener('click', () => modal.remove());
        document.getElementById('client-order-print-btn')?.addEventListener('click', () => {
          const custName = `${order.customer?.firstName || ''} ${order.customer?.lastName || ''}`.trim() || 'Cliente';
          const ok = openPrintableDocument({
            title: `Pedido #${order.orderNumber}`,
            subtitle: `Fecha: ${order.date || ''}`,
            docBadge: `Estado: ${order.status}`,
            clientTitle: 'Cliente',
            clientLines: [
              custName,
              order.customer?.company ? `Empresa: ${order.customer.company}` : '',
              order.customer?.email || ''
            ],
            metaRows: [
              { label: 'Método', value: order.paymentMethod || 'Transferencia' },
              { label: 'Entrega', value: `${order.shipping?.address || ''}, ${order.shipping?.city || ''}` },
              order.trackingCode ? { label: 'Guía / Courier', value: order.trackingCode } : null
            ],
            items: (order.items || []).map(i => ({
              name: i.name,
              qty: Number(i.quantity || 1),
              unit: Number(i.price || 0),
              total: Number(i.price || 0) * Number(i.quantity || 1)
            })),
            totals: [
              { label: 'Subtotal', value: `$${Number(order.subtotal || 0).toFixed(2)} USD` },
              { label: 'IVA 15%', value: `$${Number(order.taxes || 0).toFixed(2)} USD` },
              { label: 'Total', value: `$${Number(order.total || 0).toFixed(2)} USD` }
            ]
          });
          if (!ok) toast.show({ title: "Ventana bloqueada", message: "Permite ventanas emergentes para imprimir el comprobante.", type: "info" });
        });
        modal.addEventListener('click', (ev) => { if (ev.target === modal) modal.remove(); });
      });
    });
  }
};
