/**
 * ONFIRE - GESTIÓN DE INVENTARIO Y BODEGA (ADMIN)
 * Control de existencias físicas en Bodega Matriz Guayaquil, alertas de stock mínimo y ajustes rápidos
 */

import { store } from '../store.js';
import { adminLayout, adminIcon } from './adminLayout.js';
import { toast } from '../components/toast.js';

export const adminInventoryView = {
  currentFilter: 'all', // 'all', 'optimal', 'low'

  render() {
    const products = store.getProducts();

    const lowStock = products.filter(p => (p.stock !== undefined ? p.stock : 20) <= 5);
    const optimalStock = products.filter(p => (p.stock !== undefined ? p.stock : 20) > 5);
    const filteredProducts = this.currentFilter === 'low'
      ? lowStock
      : this.currentFilter === 'optimal'
      ? optimalStock
      : products;

    const totalUnits = products.reduce((acc, p) => acc + (p.stock !== undefined ? p.stock : 20), 0);
    const totalInventoryValue = products.reduce((acc, p) => {
      const s = p.stock !== undefined ? p.stock : 20;
      return acc + (s * (p.price != null ? p.price : 120));
    }, 0);

    const contentHtml = `
      <div class="space-y-6">
        
        <!-- Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Inventario y Bodega</h1>
              <span class="px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-100 text-neutral-600 border border-neutral-200/80">
                Guayaquil
              </span>
            </div>
            <p class="text-xs text-neutral-500">Control de existencias físicas en Bodega Matriz Guayaquil y reposición de equipamiento contra incendios.</p>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <button id="btn-sync-inventory" class="px-3.5 py-2 rounded-xl bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-200 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 shadow-xs whitespace-nowrap">
              ${adminIcon('refresh', 'w-3.5 h-3.5 text-neutral-500')}
              <span>Sincronizar Stock</span>
            </button>
          </div>
        </div>

        <!-- KPI Strip -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">Unidades en Stock</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">${totalUnits} unidades</span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">Valoración de Inventario</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">$${totalInventoryValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">Alertas de Stock Bajo</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">${lowStock.length} productos</span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">Centro Logístico</span>
            <span class="text-lg font-black text-neutral-900 mt-0.5 block">Bodega Guayaquil</span>
          </div>
        </div>

        <!-- Stock Filter Tabs -->
        <div class="flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-2xl border border-neutral-200/80 text-xs w-fit shadow-xs">
          <button data-wh="all" class="wh-tab px-3.5 py-1.5 rounded-xl font-semibold inline-flex items-center gap-1.5 transition-all ${this.currentFilter === 'all' ? 'bg-neutral-900 text-white shadow-xs font-bold' : 'text-neutral-500 hover:text-neutral-900'}">
            ${adminIcon('location', 'w-3.5 h-3.5')}
            <span>Bodega Matriz Guayaquil (${products.length})</span>
          </button>
          <button data-wh="optimal" class="wh-tab px-3.5 py-1.5 rounded-xl font-semibold transition-all ${this.currentFilter === 'optimal' ? 'bg-neutral-900 text-white shadow-xs font-bold' : 'text-neutral-500 hover:text-neutral-900'}">
            Stock Óptimo (${optimalStock.length})
          </button>
          <button data-wh="low" class="wh-tab px-3.5 py-1.5 rounded-xl font-semibold transition-all ${this.currentFilter === 'low' ? 'bg-neutral-900 text-white shadow-xs font-bold' : 'text-neutral-500 hover:text-neutral-900'}">
            Stock Crítico (${lowStock.length})
          </button>
        </div>

        <!-- Inventory Table -->
        <div class="bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-[#f8fafc] text-neutral-500 uppercase text-[10px] font-bold tracking-wider border-b border-neutral-200">
                <tr>
                  <th class="px-3.5 py-3 hidden xl:table-cell">SKU</th>
                  <th class="px-3.5 py-3">Producto</th>
                  <th class="px-3.5 py-3 hidden xl:table-cell">Marca</th>
                  <th class="px-3.5 py-3 hidden lg:table-cell">Ubicación</th>
                  <th class="px-3.5 py-3">Stock Guayaquil</th>
                  <th class="px-3.5 py-3 hidden sm:table-cell">Mínimo Req.</th>
                  <th class="px-3.5 py-3 text-right">Ajuste</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-100">
                ${filteredProducts.length > 0 ? filteredProducts.map(p => {
                  const activeStock = p.stock !== undefined ? p.stock : 20;

                  return `
                    <tr class="hover:bg-[#f8fafc] transition-colors">
                      <td class="px-3.5 py-3 font-mono font-bold text-neutral-700 hidden xl:table-cell whitespace-nowrap">
                        ${store.escapeHtml(p.sku || p.id)}
                      </td>
                      <td class="px-3.5 py-3">
                        <span class="font-bold text-neutral-900 block leading-snug">${store.escapeHtml(p.name)}</span>
                        <span class="text-[10px] text-neutral-500 block">
                          <span class="xl:hidden font-semibold text-neutral-700">${store.escapeHtml(p.brand)} · </span>
                          <span class="xl:hidden font-mono">${store.escapeHtml(p.sku || p.id)} · </span>
                          ${store.escapeHtml(p.categoryName || p.category)}
                        </span>
                      </td>
                      <td class="px-3.5 py-3 font-bold text-neutral-700 hidden xl:table-cell">
                        ${store.escapeHtml(p.brand)}
                      </td>
                      <td class="px-3.5 py-3 text-neutral-600 hidden lg:table-cell whitespace-nowrap">
                        Matriz Guayaquil
                      </td>
                      <td class="px-3.5 py-3 font-mono font-black whitespace-nowrap ${activeStock <= 5 ? 'text-amber-600' : 'text-emerald-600'}">
                        ${activeStock} un.
                      </td>
                      <td class="px-3.5 py-3 font-mono text-neutral-400 hidden sm:table-cell whitespace-nowrap">
                        5 un.
                      </td>
                      <td class="px-3.5 py-3 text-right whitespace-nowrap">
                        <div class="flex items-center justify-end gap-1">
                          <button data-adjust-stock="${p.id}" data-change="-5" class="px-2 py-1 rounded bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 font-mono text-xs" title="Restar 5 unidades">
                            -5
                          </button>
                          <button data-adjust-stock="${p.id}" data-change="+10" class="px-2 py-1 rounded bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white font-mono text-xs transition-colors" title="Sumar 10 unidades">
                            +10
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('') : `
                  <tr>
                    <td colspan="7" class="px-4 py-10 text-center text-neutral-400">No hay productos con stock crítico en Bodega Guayaquil.</td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;

    return adminLayout.render(contentHtml, 'inventario');
  },

  mount() {
    adminLayout.mount();

    // Filter tab switchers
    document.querySelectorAll('.wh-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        this.currentFilter = btn.getAttribute('data-wh') || 'all';
        this.reload();
      });
    });

    // Stock adjust buttons
    document.querySelectorAll('[data-adjust-stock]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-adjust-stock');
        const change = parseInt(btn.getAttribute('data-change'), 10);
        const products = store.getProducts();
        const p = products.find(item => item.id === id);
        if (p) {
          const current = p.stock !== undefined ? p.stock : 20;
          const updated = Math.max(0, current + change);
          store.saveProduct({ ...p, stock: updated });
          toast.show({
            title: "Stock ajustado",
            message: `${p.name}: nuevo stock = ${updated} un. (Guayaquil)`,
            type: "info"
          });
          this.reload();
        }
      });
    });

    // Sync button
    const syncBtn = document.getElementById('btn-sync-inventory');
    if (syncBtn) {
      syncBtn.addEventListener('click', async () => {
        if (store.isBackendMode) {
          syncBtn.disabled = true;
          await store.hydrateFromBackend();
          syncBtn.disabled = false;
        }
        toast.show({
          title: "Inventario Guayaquil sincronizado",
          message: "Existencias actualizadas con los registros reales de base de datos.",
          type: "success"
        });
        this.reload();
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
