/**
 * ONFIRE - GESTIÓN DE CLIENTES 360° (ADMIN)
 * Directorio de clientes corporativos, historial de compras, cotizaciones y perfiles de cuenta
 */

import { store } from '../store.js';
import { adminLayout, adminIcon } from './adminLayout.js';
import { toast } from '../components/toast.js';

export const adminCustomersView = {
  searchQuery: '',
  _skipNextSync: false,

  render() {
    const customers = store.getCustomers();

    const filtered = customers.filter(c => {
      if (!this.searchQuery) return true;
      const s = this.searchQuery.toLowerCase();
      return c.name.toLowerCase().includes(s) ||
        c.company.toLowerCase().includes(s) ||
        c.email.toLowerCase().includes(s) ||
        c.city.toLowerCase().includes(s);
    });

    const contentHtml = `
      <div class="space-y-6">
        
        <!-- Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Directorio de Clientes</h1>
              <span class="px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-100 text-neutral-600 border border-neutral-200/80 tabular-nums">
                ${customers.length} cuentas
              </span>
            </div>
            <p class="text-xs text-neutral-500">Visión 360° de empresas compradoras, instaladores certificados y clientes finales.</p>
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button id="btn-sync-customers-crm" class="px-3 py-2 rounded-xl bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-200 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 shadow-xs whitespace-nowrap" title="Sincronizar contactos en tiempo real con HubSpot CRM">
              ${adminIcon('refresh', 'w-3.5 h-3.5 text-neutral-500')}
              <span>Sincronizar CRM</span>
            </button>
            <button id="btn-export-customers" class="px-3 py-2 rounded-xl bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-200 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 shadow-xs whitespace-nowrap">
              ${adminIcon('download', 'w-3.5 h-3.5 text-neutral-500')}
              <span>Exportar</span>
            </button>
            <button id="btn-new-customer" class="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-xs shadow-sm whitespace-nowrap">
              + Nuevo Cliente
            </button>
          </div>
        </div>

        <!-- Search Bar -->
        <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs flex items-center justify-between gap-3 text-xs">
          <div class="w-full sm:w-80 relative">
            <input type="text" id="customers-search-input" value="${this.searchQuery}" placeholder="Buscar por cliente, empresa, ciudad..." class="w-full pl-9 pr-4 py-2 rounded-xl bg-[#f4f5f7] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
            <svg class="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
          <span class="text-neutral-500 text-[11px] hidden sm:block">Total acumulado: $${customers.reduce((a,c) => a + (c.totalSpent||0), 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD</span>
        </div>

        <!-- Table -->
        <div class="bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-[#f8fafc] text-neutral-500 uppercase text-[10px] font-bold tracking-wider border-b border-neutral-200">
                <tr>
                  <th class="px-3.5 py-3">Cliente / Contacto</th>
                  <th class="px-3.5 py-3">Empresa</th>
                  <th class="px-3.5 py-3 hidden xl:table-cell">Ciudad</th>
                  <th class="px-3.5 py-3">Pedidos</th>
                  <th class="px-3.5 py-3">Facturado</th>
                  <th class="px-3.5 py-3 hidden xl:table-cell">Cotiz.</th>
                  <th class="px-3.5 py-3 hidden lg:table-cell">Tipo</th>
                  <th class="px-3.5 py-3 text-right">Ficha 360°</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-100">
                ${filtered.map(c => `
                  <tr class="hover:bg-[#f8fafc] transition-colors">
                    <td class="px-3.5 py-3">
                      <div class="flex items-center gap-2.5">
                        <div class="w-8 h-8 rounded-lg bg-[#f4f5f7] border border-neutral-200 flex items-center justify-center font-bold text-neutral-700 text-xs shrink-0">
                          ${c.name.split(' ').map(n=>n[0]).join('').slice(0,2)}
                        </div>
                        <div class="min-w-0">
                          <span class="font-bold text-neutral-900 block">${c.name}</span>
                          <span class="text-[10px] text-neutral-500 block truncate max-w-[180px]">${c.email}</span>
                        </div>
                      </div>
                    </td>
                    <td class="px-3.5 py-3">
                      <span class="font-semibold text-neutral-800 block">${c.company}</span>
                      <span class="text-[10px] text-neutral-500 xl:hidden block">${c.city || 'Guayaquil'} · ${c.quotesCount || 0} cotiz.</span>
                    </td>
                    <td class="px-3.5 py-3 text-neutral-600 hidden xl:table-cell">
                      ${c.city}
                    </td>
                    <td class="px-3.5 py-3 font-mono font-bold text-neutral-800">
                      ${c.ordersCount || 0}
                    </td>
                    <td class="px-3.5 py-3 font-mono font-black text-emerald-600 whitespace-nowrap">
                      $${(c.totalSpent || 0).toFixed(2)}
                    </td>
                    <td class="px-3.5 py-3 font-mono text-neutral-600 hidden xl:table-cell">
                      ${c.quotesCount || 0}
                    </td>
                    <td class="px-3.5 py-3 hidden lg:table-cell">
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#f4f5f7] text-neutral-700 border border-neutral-200 whitespace-nowrap">
                        ${c.type || 'Cliente'}
                      </span>
                    </td>
                    <td class="px-3.5 py-3 text-right whitespace-nowrap">
                      <button data-customer-view="${c.id}" class="px-2.5 py-1 rounded-lg bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-700 hover:text-white font-semibold text-[11px] transition-colors whitespace-nowrap">
                        Ver perfil ↗
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Customer Modal Backdrop -->
        <div id="customer-modal-backdrop" class="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 hidden">
          <div id="customer-modal-content" class="w-full max-w-lg rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto text-neutral-900">
            <!-- Modal loaded dynamically -->
          </div>
        </div>

      </div>
    `;

    return adminLayout.render(contentHtml, 'clientes');
  },

  mount() {
    adminLayout.mount();

    const shouldAutoSync = store.isBackendMode && !this._skipNextSync;
    this._skipNextSync = false;
    if (shouldAutoSync) {
      store.syncCustomersFromBackend().then(() => {
        const modalHidden = document.getElementById('customer-modal-backdrop')?.classList.contains('hidden');
        const searching = document.activeElement && document.activeElement.id === 'customers-search-input';
        if (window.location.hash.startsWith('#/admin/clientes') && modalHidden && !searching) {
          this.reload(true);
        }
      });
    }

    // Manual real-time CRM sync
    const syncBtn = document.getElementById('btn-sync-customers-crm');
    if (syncBtn) {
      syncBtn.addEventListener('click', async () => {
        syncBtn.disabled = true;
        const origHtml = syncBtn.innerHTML;
        syncBtn.innerHTML = `${adminIcon('refresh', 'w-3.5 h-3.5 text-neutral-500 animate-spin')}<span>Sincronizando...</span>`;
        if (store.isBackendMode) {
          await store.syncCustomersFromBackend();
        }
        toast.show({ title: "CRM actualizado", message: "Contactos sincronizados en tiempo real con HubSpot y MySQL.", type: "success" });
        this.reload(true);
        syncBtn.disabled = false;
        syncBtn.innerHTML = origHtml;
      });
    }

    // Search
    const search = document.getElementById('customers-search-input');
    if (search) {
      search.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        this.reload(true);
      });
    }

    // Customer View Modal
    document.querySelectorAll('[data-customer-view]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-customer-view');
        const customers = store.getCustomers();
        const found = customers.find(c => c.id === id);
        if (found) this.openCustomerModal(found);
      });
    });

    // New Customer modal (replaces native prompt)
    const newBtn = document.getElementById('btn-new-customer');
    if (newBtn) {
      newBtn.addEventListener('click', () => this.openNewCustomerModal());
      const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
      if (urlParams.get('action') === 'new') {
        window.history.replaceState(null, '', '#/admin/clientes');
        setTimeout(() => newBtn.click(), 50);
      }
    }

    // Export contacts
    const expBtn = document.getElementById('btn-export-customers');
    if (expBtn) {
      expBtn.addEventListener('click', () => {
        const list = store.getCustomers();
        store.downloadCsv(
          'clientes-onfire.csv',
          ['ID', 'Nombre', 'Empresa', 'Email', 'Teléfono', 'Ciudad', 'Pedidos', 'Total Facturado'],
          list.map(c => [c.id, c.name, c.company, c.email, c.phone, c.city, c.ordersCount || 0, c.totalSpent || 0])
        );
        toast.show({ title: "Contactos exportados", message: "Archivo clientes-onfire.csv descargado.", type: "success" });
      });
    }
  },

  openNewCustomerModal() {
    const backdrop = document.getElementById('customer-modal-backdrop');
    const container = document.getElementById('customer-modal-content');
    if (!backdrop || !container) return;

    container.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
        <div>
          <span class="text-blue-600 font-mono font-bold text-[10px] uppercase">Directorio + HubSpot Sync</span>
          <h3 class="text-base font-bold text-neutral-900">Registrar Nuevo Cliente</h3>
        </div>
        <button id="nc-close" type="button" class="text-neutral-400 hover:text-neutral-900">✕</button>
      </div>
      <form id="new-customer-admin-form" class="space-y-3 text-xs">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Nombre Completo *</label>
            <input type="text" id="nc-name" required placeholder="Ej. Ing. Javier Torres" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Empresa / Institución</label>
            <input type="text" id="nc-company" placeholder="Ej. Ingeniería & Proyectos S.A." class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Correo Electrónico *</label>
            <input type="email" id="nc-email" required placeholder="correo@empresa.ec" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Teléfono / WhatsApp</label>
            <input type="tel" id="nc-phone" placeholder="0998765432" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Ciudad</label>
            <input type="text" id="nc-city" value="Guayaquil" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none" />
          </div>
          <div>
            <label class="block font-semibold text-neutral-700 mb-1">Tipo de Cuenta</label>
            <select id="nc-type" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 focus:bg-white focus:border-red-500 outline-none">
              <option value="Cliente Corporativo">Cliente Corporativo</option>
              <option value="Integrador">Integrador</option>
              <option value="Cliente Online">Cliente Online</option>
              <option value="Prospecto">Prospecto / Lead</option>
            </select>
          </div>
        </div>
        <div class="pt-3 border-t border-neutral-100 flex justify-end gap-2">
          <button id="nc-cancel" type="button" class="px-4 py-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 font-semibold">Cancelar</button>
          <button type="submit" class="px-5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold shadow-sm">Guardar y Sincronizar</button>
        </div>
      </form>
    `;

    backdrop.classList.remove('hidden');
    document.getElementById('nc-close')?.addEventListener('click', () => backdrop.classList.add('hidden'));
    document.getElementById('nc-cancel')?.addEventListener('click', () => backdrop.classList.add('hidden'));

    document.getElementById('new-customer-admin-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('nc-name').value.trim();
      const company = document.getElementById('nc-company').value.trim() || 'Particular';
      const email = document.getElementById('nc-email').value.trim().toLowerCase();
      const phone = document.getElementById('nc-phone').value.trim();
      const city = document.getElementById('nc-city').value.trim() || 'Guayaquil';
      const type = document.getElementById('nc-type').value;

      store.saveCustomer({
        id: 'CLI-' + Math.floor(100 + Math.random() * 900),
        name,
        company,
        email,
        phone,
        city,
        address: '',
        status: 'Activo',
        type,
        ordersCount: 0,
        totalSpent: 0,
        lastOrder: '-',
        quotesCount: 0,
        trainingsCount: 0,
        notes: 'Cliente registrado desde consola administrativa.'
      });
      backdrop.classList.add('hidden');
      toast.show({ title: 'Cliente agregado', message: `Se registró y envió a HubSpot CRM la cuenta de ${name}.`, type: 'success' });
      this.reload(true);
    });
  },

  openCustomerModal(c) {
    const backdrop = document.getElementById('customer-modal-backdrop');
    const container = document.getElementById('customer-modal-content');
    if (!backdrop || !container) return;

    container.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
        <div>
          <span class="text-blue-600 font-mono font-bold text-xs">ID: ${c.id}</span>
          <h3 class="text-base font-bold text-neutral-900">${c.name}</h3>
        </div>
        <button id="modal-cust-close" class="text-neutral-400 hover:text-neutral-900">✕</button>
      </div>

      <div class="p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 grid grid-cols-2 gap-3 text-xs">
        <div>
          <span class="text-neutral-400 block">Empresa:</span>
          <span class="text-neutral-900 font-bold">${c.company}</span>
        </div>
        <div>
          <span class="text-neutral-400 block">Ciudad:</span>
          <span class="text-neutral-900 font-semibold">${c.city}</span>
        </div>
        <div>
          <span class="text-neutral-400 block">Email:</span>
          <span class="text-neutral-900 font-semibold">${c.email}</span>
        </div>
        <div>
          <span class="text-neutral-400 block">Teléfono:</span>
          <span class="text-neutral-900 font-semibold">${c.phone}</span>
        </div>
      </div>

      <!-- Financial Summary -->
      <div class="grid grid-cols-3 gap-2 text-center text-xs">
        <div class="p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200">
          <span class="text-neutral-500 text-[10px] block">Pedidos</span>
          <span class="text-base font-bold text-neutral-900 tabular-nums">${c.ordersCount || 0}</span>
        </div>
        <div class="p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200">
          <span class="text-neutral-500 text-[10px] block">Cotizaciones</span>
          <span class="text-base font-bold text-neutral-900 tabular-nums">${c.quotesCount || 0}</span>
        </div>
        <div class="p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200">
          <span class="text-neutral-500 text-[10px] block">Total Invertido</span>
          <span class="text-base font-bold text-neutral-900 tabular-nums">$${(c.totalSpent || 0).toFixed(2)}</span>
        </div>
      </div>

      <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 text-xs">
        <span class="text-neutral-500 font-bold block mb-1">Notas Comerciales:</span>
        <p class="text-neutral-700 leading-relaxed">${c.notes || 'Sin observaciones registradas.'}</p>
      </div>

      <div class="pt-3 border-t border-neutral-100 flex items-center justify-between">
        <a href="https://wa.me/${c.phone.replace(/[^0-9]/g, '')}?text=Hola%20${encodeURIComponent(c.name)},%20te%20saludamos%20de%20OnFire%20Guayaquil" target="_blank" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-1.5">
          ${adminIcon('chat', 'w-3.5 h-3.5')}
          <span>Abrir WhatsApp</span>
        </a>
        <button id="modal-cust-done" class="px-4 py-1.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-800 text-xs font-semibold">
          Cerrar
        </button>
      </div>
    `;

    backdrop.classList.remove('hidden');

    const closeBtn = document.getElementById('modal-cust-close');
    const doneBtn = document.getElementById('modal-cust-done');
    if (closeBtn) closeBtn.addEventListener('click', () => backdrop.classList.add('hidden'));
    if (doneBtn) doneBtn.addEventListener('click', () => backdrop.classList.add('hidden'));
  },

  reload(skipSync = false) {
    this._skipNextSync = skipSync;
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = this.render();
      this.mount();
    }
  }
};
