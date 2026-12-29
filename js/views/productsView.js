/**
 * ONFIRE - VISTA DE CATÁLOGO / TIENDA (/productos)
 * Encabezado Obsidian armonizado + barra lateral fija de filtros (desktop) + cajón colapsable (móvil/tablet)
 */

import { ONFIRE_DATA } from '../data.js';
import { store } from '../store.js';
import { cartStore, quoteListStore, compareStore } from '../cart.js';
import { toast } from '../components/toast.js';
import { modals } from '../components/modals.js';

export const productsView = {
  state: {
    category: 'all',
    brand: 'all',
    type: 'all', // direct_sale, quote, all
    search: '',
    sortBy: 'featured' // featured, price_asc, price_desc, name
  },
  mobileFiltersOpen: false,

  render(params = {}) {
    if (params.cat) {
      this.state.category = params.cat;
    }

    const allProducts = store.getProducts();
    const categories = ONFIRE_DATA.categories;
    const brandNames = Array.from(new Set(allProducts.map(p => p.brand).filter(Boolean))).sort();

    const countByCategory = (catId) => allProducts.filter(p => p.category === catId).length;
    const countByType = (t) => t === 'all' ? allProducts.length : allProducts.filter(p => p.type === t).length;
    const activeFiltersCount =
      (this.state.category !== 'all' ? 1 : 0) +
      (this.state.brand !== 'all' ? 1 : 0) +
      (this.state.type !== 'all' ? 1 : 0) +
      (this.state.search ? 1 : 0);

    const mobileStickyTop = (store.getSiteConfig()?.banner?.enabled) ? 'top-[90px]' : 'top-[62px]';

    return `
      <div>
        <!-- Compact Obsidian Page Header (armonizado con Soluciones/Servicios) -->
        <section class="bg-[#07090e] text-white pt-28 sm:pt-32 pb-10 sm:pb-12 relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(239,68,68,0.12),transparent)] pointer-events-none"></div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-red-500 block mb-2">Catálogo Especializado</span>
              <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Productos OnFire
              </h1>
              <p class="text-sm text-neutral-400 mt-2.5 max-w-2xl leading-relaxed">
                Equipos y dispositivos certificados para detección, alarma y extinción contra incendios. Compra directa con despacho inmediato o cotización técnica para proyectos.
              </p>
            </div>
            <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-400 shrink-0">
              <span class="inline-flex items-center gap-1.5 text-neutral-200 font-medium">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                Guayaquil 24–48h
              </span>
              <span class="text-neutral-600">·</span>
              <span>Facturación comercial</span>
            </div>
          </div>
        </section>
        <div id="catalog-floating-dock" class="fixed bottom-4 left-4 right-20 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-[calc(100%-3rem)] max-w-2xl z-40 flex flex-col gap-2.5 pointer-events-none">
          <div id="compare-bar" class="hidden pointer-events-auto"></div>
          <div id="quote-list-bar" class="hidden pointer-events-auto"></div>
        </div>

        <!-- Mobile & Tablet Compact Filter Toolbar (< lg) -->
        <section class="lg:hidden bg-white text-neutral-900 border-b border-neutral-200/80 sticky ${mobileStickyTop} z-20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 py-3 space-y-3">
            <div class="flex items-center gap-2">
              <div class="relative flex-1 min-w-0">
                <input type="text" id="mobile-catalog-search" value="${store.escapeHtml(this.state.search)}" placeholder="Buscar equipo o modelo..." class="w-full text-xs pl-8 pr-3 py-2 rounded-xl bg-[#f5f7fa] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                <svg class="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              </div>
              <button type="button" id="mobile-filters-toggle" class="px-3 py-2 rounded-xl bg-[#f5f7fa] hover:bg-neutral-100 border border-neutral-200 text-neutral-800 text-xs font-semibold inline-flex items-center gap-1.5 shrink-0">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>
                <span>Filtros</span>
                <span id="mobile-filters-count" class="${activeFiltersCount > 0 ? 'inline-flex' : 'hidden'} items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-red-600 text-white text-[10px] font-bold">${activeFiltersCount}</span>
              </button>
              <select id="mobile-catalog-sort" class="text-xs py-2 px-2.5 rounded-xl bg-[#f5f7fa] border border-neutral-200 text-neutral-800 font-medium max-w-[130px]">
                <option value="featured" ${this.state.sortBy === 'featured' ? 'selected' : ''}>Destacados</option>
                <option value="price_asc" ${this.state.sortBy === 'price_asc' ? 'selected' : ''}>Menor precio</option>
                <option value="price_desc" ${this.state.sortBy === 'price_desc' ? 'selected' : ''}>Mayor precio</option>
                <option value="name" ${this.state.sortBy === 'name' ? 'selected' : ''}>Nombre (A-Z)</option>
              </select>
            </div>

            <!-- Collapsible Mobile Filters Drawer -->
            <div id="mobile-filters-drawer" class="${this.mobileFiltersOpen ? 'block' : 'hidden'} pt-3 border-t border-neutral-100 space-y-3 text-xs">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label class="block text-[11px] font-semibold text-neutral-500 mb-1">Categoría</label>
                  <select id="mobile-cat-select" class="w-full py-2 px-3 rounded-xl bg-[#f5f7fa] border border-neutral-200 text-neutral-800 font-medium">
                    <option value="all">Todas las categorías (${allProducts.length})</option>
                    ${categories.map(c => `<option value="${c.id}" ${this.state.category === c.id ? 'selected' : ''}>${c.name} (${countByCategory(c.id)})</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label class="block text-[11px] font-semibold text-neutral-500 mb-1">Marca</label>
                  <select id="mobile-brand-select" class="w-full py-2 px-3 rounded-xl bg-[#f5f7fa] border border-neutral-200 text-neutral-800 font-medium">
                    <option value="all">Todas las marcas</option>
                    ${brandNames.map(b => `<option value="${store.escapeHtml(b)}" ${this.state.brand.toLowerCase() === b.toLowerCase() ? 'selected' : ''}>${store.escapeHtml(b)}</option>`).join('')}
                  </select>
                </div>
              </div>
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-1.5">
                  <button type="button" data-type="all" class="type-filter-btn px-3 py-1.5 rounded-full ${this.state.type === 'all' ? 'bg-neutral-900 text-white font-semibold' : 'bg-[#f4f5f7] text-neutral-700'}">Todos</button>
                  <button type="button" data-type="direct_sale" class="type-filter-btn px-3 py-1.5 rounded-full ${this.state.type === 'direct_sale' ? 'bg-emerald-600 text-white font-semibold' : 'bg-[#f4f5f7] text-neutral-700'}">Compra directa</button>
                  <button type="button" data-type="quote" class="type-filter-btn px-3 py-1.5 rounded-full ${this.state.type === 'quote' ? 'bg-neutral-900 text-white font-semibold' : 'bg-[#f4f5f7] text-neutral-700'}">Bajo cotización</button>
                </div>
                <button type="button" class="catalog-clear-all text-[11px] font-semibold text-red-600 hover:underline ${activeFiltersCount > 0 ? '' : 'hidden'}">
                  Limpiar filtros
                </button>
              </div>
            </div>
          </div>
        </section>
        <div id="catalog-floating-dock" class="fixed bottom-4 left-4 right-20 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-[calc(100%-3rem)] max-w-2xl z-40 flex flex-col gap-2.5 pointer-events-none">
          <div id="compare-bar" class="hidden pointer-events-auto"></div>
          <div id="quote-list-bar" class="hidden pointer-events-auto"></div>
        </div>

        <!-- Main Workspace (#eef1f6 Soft Slate): Sticky Left Sidebar + Clean Product Grid -->
        <section class="bg-[#eef1f6] text-neutral-900 py-8 sm:py-10 min-h-[60vh]">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">

              <!-- Left Sticky Faceted Sidebar (Desktop lg+) -->
              <aside class="hidden lg:block lg:col-span-3 lg:sticky lg:top-28 space-y-4">
                <div class="bg-white rounded-2xl border border-neutral-200/80 p-4 shadow-xs space-y-4">

                  <!-- Search -->
                  <div>
                    <label for="catalog-search-input" class="block text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                      Buscar equipo
                    </label>
                    <div class="relative">
                      <input type="text" id="catalog-search-input" value="${store.escapeHtml(this.state.search)}" placeholder="Modelo, sensor, central..." class="w-full text-xs pl-9 pr-8 py-2 rounded-xl bg-[#f5f7fa] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500 transition-colors" />
                      <svg class="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                      <button type="button" id="clear-search-btn" class="${this.state.search ? '' : 'hidden'} absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-900 text-xs">✕</button>
                    </div>
                  </div>

                  <!-- Modalidad Comercial -->
                  <div class="pt-3.5 border-t border-neutral-100 space-y-1.5">
                    <span class="block text-[11px] font-bold uppercase tracking-wider text-neutral-400">Modalidad</span>
                    <div class="space-y-1 text-xs">
                      <button type="button" data-type="all" class="type-filter-btn w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl transition-colors ${this.state.type === 'all' ? 'bg-neutral-900 text-white font-semibold' : 'text-neutral-700 hover:bg-[#f5f7fa]'}">
                        <span>Todos los equipos</span>
                        <span class="font-mono text-[11px] opacity-70">${countByType('all')}</span>
                      </button>
                      <button type="button" data-type="direct_sale" class="type-filter-btn w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl transition-colors ${this.state.type === 'direct_sale' ? 'bg-emerald-600 text-white font-semibold' : 'text-neutral-700 hover:bg-[#f5f7fa]'}">
                        <span>Compra directa</span>
                        <span class="font-mono text-[11px] opacity-70">${countByType('direct_sale')}</span>
                      </button>
                      <button type="button" data-type="quote" class="type-filter-btn w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl transition-colors ${this.state.type === 'quote' ? 'bg-neutral-900 text-white font-semibold' : 'text-neutral-700 hover:bg-[#f5f7fa]'}">
                        <span>Bajo cotización</span>
                        <span class="font-mono text-[11px] opacity-70">${countByType('quote')}</span>
                      </button>
                    </div>
                  </div>

                  <!-- Categorías -->
                  <div class="pt-3.5 border-t border-neutral-100 space-y-1.5">
                    <span class="block text-[11px] font-bold uppercase tracking-wider text-neutral-400">Categorías</span>
                    <div class="space-y-0.5 text-xs">
                      <button type="button" data-cat="all" class="cat-sidebar-btn w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left transition-colors ${this.state.category === 'all' ? 'text-red-600 font-bold bg-red-50/70' : 'text-neutral-700 hover:bg-[#f5f7fa]'}">
                        <span>Todas</span>
                        <span class="font-mono text-[11px] text-neutral-400">${allProducts.length}</span>
                      </button>
                      ${categories.map(c => `
                        <button type="button" data-cat="${c.id}" class="cat-sidebar-btn w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left transition-colors ${this.state.category === c.id ? 'text-red-600 font-bold bg-red-50/70' : 'text-neutral-700 hover:bg-[#f5f7fa]'}">
                          <span class="truncate pr-2">${c.name}</span>
                          <span class="font-mono text-[11px] text-neutral-400">${countByCategory(c.id)}</span>
                        </button>
                      `).join('')}
                    </div>
                  </div>

                  <!-- Marca -->
                  <div class="pt-3.5 border-t border-neutral-100 space-y-1.5">
                    <label for="catalog-brand-select" class="block text-[11px] font-bold uppercase tracking-wider text-neutral-400">Marca</label>
                    <select id="catalog-brand-select" class="w-full text-xs py-2 px-3 rounded-xl bg-[#f5f7fa] border border-neutral-200 text-neutral-800 font-medium focus:outline-none focus:bg-white focus:border-red-500">
                      <option value="all">Todas las marcas</option>
                      ${brandNames.map(b => `
                        <option value="${store.escapeHtml(b)}" ${this.state.brand.toLowerCase() === b.toLowerCase() ? 'selected' : ''}>${store.escapeHtml(b)}</option>
                      `).join('')}
                    </select>
                  </div>

                  <div id="sidebar-reset-wrap" class="${activeFiltersCount > 0 ? 'pt-3 border-t border-neutral-100' : 'hidden'}">
                    <button type="button" class="catalog-clear-all w-full py-2 px-3 rounded-xl bg-[#f5f7fa] hover:bg-neutral-200 text-neutral-700 text-xs font-semibold transition-colors">
                      Restablecer filtros
                    </button>
                  </div>
                </div>
              </aside>

              <!-- Right Product Column (9 cols desktop / full width mobile) -->
              <div class="lg:col-span-9 space-y-4">
                ${Array.isArray(ONFIRE_DATA.kits) && ONFIRE_DATA.kits.length > 0 ? `
                  <div class="bg-white rounded-2xl border border-neutral-200/80 p-4 sm:p-5 shadow-xs space-y-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span class="text-[10px] font-bold uppercase tracking-widest text-red-600 block">Kits de Referencia por Escenario</span>
                        <h2 class="text-sm sm:text-base font-extrabold text-neutral-900">Soluciones pre-armadas según tu instalación</h2>
                      </div>
                      <span class="text-[11px] text-neutral-500">Agrega o cotiza en 1 clic</span>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                      ${ONFIRE_DATA.kits.map(kit => {
                        const kitPrice = kit.type === 'direct_sale' && Array.isArray(kit.items)
                          ? kit.items.reduce((sum, entry) => {
                              const p = allProducts.find(pr => pr.id === entry.id);
                              return sum + (p && p.price ? Number(p.price) * entry.qty : 0);
                            }, 0)
                          : null;
                        return `
                          <div class="rounded-xl bg-[#f8fafc] border border-neutral-200/80 p-3.5 flex flex-col justify-between gap-3">
                            <div class="space-y-1">
                              <div class="flex flex-wrap items-center justify-between gap-1.5">
                                <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white border border-neutral-200 text-neutral-700 whitespace-nowrap">${store.escapeHtml(kit.badge)}</span>
                                ${kitPrice ? `<span class="text-xs font-extrabold text-neutral-900 tabular-nums whitespace-nowrap">$${kitPrice.toFixed(2)} USD</span>` : ''}
                              </div>
                              <h3 class="text-xs font-extrabold text-neutral-900 leading-snug pt-1">${store.escapeHtml(kit.title)}</h3>
                              <p class="text-[11px] text-neutral-500 leading-snug">${store.escapeHtml(kit.subtitle)}</p>
                            </div>
                            ${kit.type === 'direct_sale' ? `
                              <button type="button" class="add-kit-cart-btn w-full py-2 px-3 rounded-lg bg-neutral-900 hover:bg-red-600 text-white text-[11px] font-bold transition-colors cursor-pointer" data-kit-id="${kit.id}">
                                Agregar kit al carrito
                              </button>
                            ` : `
                              <a href="#/cotizacion?kit=${kit.id}" class="block w-full py-2 px-3 rounded-lg bg-white hover:bg-neutral-900 border border-neutral-300 text-neutral-900 hover:text-white text-[11px] font-bold text-center transition-colors">
                                Cotizar este kit →
                              </a>
                            `}
                          </div>
                        `;
                      }).join('')}
                    </div>
                  </div>
                ` : ''}

                <!-- Clean Counter & Sort Bar -->
                <div class="bg-white rounded-2xl border border-neutral-200/80 px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3 shadow-xs text-xs">
                  <div id="catalog-counter" class="text-neutral-600 font-medium">
                    <!-- Loaded dynamically -->
                  </div>
                  <div class="hidden lg:flex items-center gap-2">
                    <label for="catalog-sort-select" class="text-neutral-400">Ordenar:</label>
                    <select id="catalog-sort-select" class="text-xs py-1.5 px-3 rounded-xl bg-[#f5f7fa] border border-neutral-200 text-neutral-800 font-semibold focus:outline-none focus:border-red-500">
                      <option value="featured" ${this.state.sortBy === 'featured' ? 'selected' : ''}>Destacados</option>
                      <option value="price_asc" ${this.state.sortBy === 'price_asc' ? 'selected' : ''}>Precio: menor a mayor</option>
                      <option value="price_desc" ${this.state.sortBy === 'price_desc' ? 'selected' : ''}>Precio: mayor a menor</option>
                      <option value="name" ${this.state.sortBy === 'name' ? 'selected' : ''}>Nombre (A-Z)</option>
                    </select>
                  </div>
                </div>

                <!-- Calm Responsive Product Grid -->
                <div id="catalog-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  <!-- Populated by renderGrid() -->
                </div>
              </div>

            </div>
          </div>
        </section>
        <div id="catalog-floating-dock" class="fixed bottom-4 left-4 right-20 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-[calc(100%-3rem)] max-w-2xl z-40 flex flex-col gap-2.5 pointer-events-none">
          <div id="compare-bar" class="hidden pointer-events-auto"></div>
          <div id="quote-list-bar" class="hidden pointer-events-auto"></div>
        </div>
      </div>
    `;
  },

  getFilteredProducts() {
    let list = [...store.getProducts()];

    if (this.state.search) {
      const q = this.state.search.toLowerCase();
      list = list.filter(p =>
        (p.name || '').toLowerCase().includes(q) ||
        (p.brand || '').toLowerCase().includes(q) ||
        (p.categoryName || '').toLowerCase().includes(q) ||
        (p.shortDescription || '').toLowerCase().includes(q)
      );
    }

    if (this.state.category !== 'all') {
      list = list.filter(p => p.category === this.state.category);
    }

    if (this.state.brand !== 'all') {
      list = list.filter(p => (p.brand || '').toLowerCase() === this.state.brand.toLowerCase());
    }

    if (this.state.type !== 'all') {
      list = list.filter(p => p.type === this.state.type);
    }

    if (this.state.sortBy === 'price_asc') {
      list.sort((a, b) => (a.price || 999999) - (b.price || 999999));
    } else if (this.state.sortBy === 'price_desc') {
      list.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (this.state.sortBy === 'name') {
      list.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    } else {
      list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return list;
  },

  syncFilterControls() {
    const activeFiltersCount =
      (this.state.category !== 'all' ? 1 : 0) +
      (this.state.brand !== 'all' ? 1 : 0) +
      (this.state.type !== 'all' ? 1 : 0) +
      (this.state.search ? 1 : 0);

    const mobileCount = document.getElementById('mobile-filters-count');
    if (mobileCount) {
      mobileCount.textContent = String(activeFiltersCount);
      mobileCount.classList.toggle('hidden', activeFiltersCount === 0);
      mobileCount.classList.toggle('inline-flex', activeFiltersCount > 0);
    }

    const sidebarReset = document.getElementById('sidebar-reset-wrap');
    if (sidebarReset) {
      sidebarReset.classList.toggle('hidden', activeFiltersCount === 0);
    }

    const clearSearchBtn = document.getElementById('clear-search-btn');
    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle('hidden', !this.state.search);
    }

    document.querySelectorAll('.cat-sidebar-btn').forEach(btn => {
      const cat = btn.getAttribute('data-cat');
      const isActive = this.state.category === cat;
      btn.className = `cat-sidebar-btn w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left transition-colors ${
        isActive ? 'text-red-600 font-bold bg-red-50/70' : 'text-neutral-700 hover:bg-[#f5f7fa]'
      }`;
    });

    document.querySelectorAll('.type-filter-btn').forEach(btn => {
      const val = btn.getAttribute('data-type');
      const isActive = this.state.type === val;
      if (btn.closest('aside')) {
        let activeCls = 'bg-neutral-900 text-white font-semibold';
        if (val === 'direct_sale') activeCls = 'bg-emerald-600 text-white font-semibold';
        btn.className = `type-filter-btn w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl transition-colors ${
          isActive ? activeCls : 'text-neutral-700 hover:bg-[#f5f7fa]'
        }`;
      } else {
        let activeCls = 'bg-neutral-900 text-white font-semibold';
        if (val === 'direct_sale') activeCls = 'bg-emerald-600 text-white font-semibold';
        btn.className = `type-filter-btn px-3 py-1.5 rounded-full ${
          isActive ? activeCls : 'bg-[#f4f5f7] text-neutral-700'
        }`;
      }
    });

    document.querySelectorAll('.catalog-clear-all').forEach(btn => {
      if (!btn.closest('#sidebar-reset-wrap')) {
        btn.classList.toggle('hidden', activeFiltersCount === 0);
      }
    });
  },

  renderGrid() {
    const grid = document.getElementById('catalog-grid');
    const counter = document.getElementById('catalog-counter');
    if (!grid) return;

    this.syncFilterControls();

    const filtered = this.getFilteredProducts();
    const total = store.getProducts().length;

    if (counter) {
      counter.innerHTML = `Mostrando <strong class="text-neutral-900">${filtered.length}</strong> de <strong class="text-neutral-900">${total}</strong> productos`;
    }

    if (filtered.length === 0) {
      grid.className = 'col-span-full';
      grid.innerHTML = `
        <div class="text-center py-14 p-8 rounded-2xl bg-white border border-neutral-200/80 space-y-4 max-w-md mx-auto shadow-xs">
          <div class="w-12 h-12 rounded-2xl bg-[#f4f5f7] flex items-center justify-center text-neutral-500 mx-auto">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>
          <h3 class="text-base font-bold text-neutral-900">No encontramos productos con estos filtros</h3>
          <p class="text-xs text-neutral-500">Prueba ajustando la búsqueda o restableciendo la categoría y marca.</p>
          <button id="reset-filters-btn" class="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition-colors">
            Restablecer filtros
          </button>
        </div>
      `;

      const resetBtn = document.getElementById('reset-filters-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => this.resetAllFilters());
      }
      return;
    }

    grid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5';
    grid.innerHTML = filtered.map(p => {
      const isAvailable = p.stock > 0 || p.inStock === true || p.availability === 'Disponible';
      const stockLabel = p.availability || (isAvailable ? 'Disponible' : 'Bajo pedido');
      const safeName = store.escapeHtml(p.name);
      const safeBrand = store.escapeHtml(p.brand);
      const safeDesc = store.escapeHtml(p.shortDescription || '');
      const safeStock = store.escapeHtml(stockLabel);

      const inQuoteList = p.type === 'quote' && quoteListStore.hasItem(p.id);
      const inCompare = compareStore.hasItem(p.id);

    return `
      <div class="group bg-white rounded-2xl p-4 sm:p-5 border border-neutral-200/80 hover:border-neutral-300 shadow-xs hover:shadow-lg hover:shadow-neutral-900/[0.05] transition-all duration-200 flex flex-col justify-between">
        <div>
          <!-- Clean Image Stage (sin etiquetas encima) -->
          <a href="#/producto/${p.id}" class="block rounded-xl bg-[#f4f5f7] aspect-[4/3] p-5 flex items-center justify-center overflow-hidden transition-colors duration-300 group-hover:bg-[#eceef2]">
            <img src="${store.safeUrl(p.thumbnail, 'assets/images/products/detnov-dod-220.jpg')}" alt="${safeName}" loading="lazy" class="max-h-32 w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105" />
          </a>

          <!-- Calm 4-Signal Hierarchy (sin estrellas falsas) -->
          <div class="pt-4 space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-medium text-neutral-500">${safeBrand}</span>
              <span class="text-[11px] font-semibold ${isAvailable ? 'text-emerald-600' : 'text-neutral-500'} inline-flex items-center gap-1.5">
                <span class="w-1.5 h-1.5 rounded-full ${isAvailable ? 'bg-emerald-500' : 'bg-neutral-400'}"></span>
                ${safeStock}
              </span>
            </div>

            <h3 class="text-[15px] font-bold text-neutral-900 group-hover:text-red-600 transition-colors leading-snug line-clamp-2 min-h-[2.5rem]">
              <a href="#/producto/${p.id}">${safeName}</a>
            </h3>

            ${safeDesc ? `
              <p class="text-xs text-neutral-500 leading-relaxed line-clamp-1">
                ${safeDesc}
              </p>
            ` : ''}

            <div class="pt-2 flex items-baseline justify-between gap-2">
              ${p.type === 'direct_sale' && p.price != null ? `
                <span class="text-lg font-extrabold text-neutral-950 tabular-nums">$${Number(p.price).toFixed(2)} <span class="text-[11px] font-medium text-neutral-400">USD</span></span>
              ` : `
                <span class="text-xs font-bold text-neutral-700">Bajo cotización</span>
              `}
              <div class="flex items-center gap-2 shrink-0">
                <button type="button" data-compare-id="${p.id}" class="toggle-compare-btn px-2 py-0.5 rounded-md border text-[10px] font-bold transition-colors cursor-pointer ${inCompare ? 'bg-neutral-900 border-neutral-900 text-white' : 'bg-white border-neutral-200 text-neutral-500 hover:text-neutral-900 hover:border-neutral-400'}" title="Comparar hasta 3 equipos">
                  ${inCompare ? '✓ Comparar' : '⚖ Comparar'}
                </button>
                <a href="#/producto/${p.id}" class="text-xs font-semibold text-neutral-400 hover:text-neutral-900 transition-colors">
                  Ver ficha →
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- 1 Clear Primary CTA -->
        <div class="pt-3.5">
          ${p.type === 'direct_sale' ? `
            <button type="button" class="add-to-cart-quick w-full py-2.5 px-4 rounded-xl bg-neutral-100 hover:bg-red-600 group-hover:bg-neutral-900 group-hover:hover:bg-red-600 text-neutral-900 group-hover:text-white font-bold text-xs transition-all duration-200 cursor-pointer" data-id="${p.id}">
              Agregar al carrito
            </button>
          ` : `
            <div class="flex items-center gap-2">
              <a href="#/cotizacion?producto=${p.id}" class="flex-1 py-2.5 px-3 rounded-xl bg-neutral-100 hover:bg-neutral-900 text-neutral-800 hover:text-white font-bold text-xs text-center transition-all duration-200">
                Cotizar
              </a>
              <button type="button" data-quote-id="${p.id}" class="toggle-quote-list-btn shrink-0 py-2.5 px-3 rounded-xl border text-xs font-bold transition-all duration-200 cursor-pointer ${inQuoteList ? 'bg-orange-500 border-orange-500 text-white' : 'bg-white border-neutral-200 text-neutral-700 hover:border-neutral-900 hover:text-neutral-900'}" title="Agregar varios equipos a una sola cotización">
                ${inQuoteList ? '✓ En lista' : '+ Lista'}
              </button>
            </div>
          `}
        </div>
      </div>
    `}).join('');

    grid.querySelectorAll('.add-to-cart-quick').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        const prod = store.getProductById(id) || ONFIRE_DATA.products.find(p => p.id === id);
        if (prod) {
          cartStore.addItem(prod, 1);
          modals.openCartDrawer();
          toast.show({
            title: 'Producto añadido',
            message: `${prod.name} se agregó a tu carrito.`,
            type: 'success'
          });
        }
      });
    });

    grid.querySelectorAll('.toggle-quote-list-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.getAttribute('data-quote-id');
        const prod = store.getProductById(id) || ONFIRE_DATA.products.find(p => p.id === id);
        if (!prod) return;
        quoteListStore.toggleItem(prod);
        this.renderGrid();
        this.renderQuoteListBar();
        this.renderCompareBar();
      });
    });

    grid.querySelectorAll('.toggle-compare-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.getAttribute('data-compare-id');
        const prod = store.getProductById(id) || ONFIRE_DATA.products.find(p => p.id === id);
        if (!prod) return;
        const res = compareStore.toggleItem(prod);
        if (res.maxReached) {
          toast.show({
            title: 'Máximo 3 equipos',
            message: 'Quita un equipo de la comparativa antes de agregar otro.',
            type: 'warning'
          });
          return;
        }
        this.renderGrid();
        this.renderCompareBar();
      });
    });
  },

  renderCompareBar() {
    const bar = document.getElementById('compare-bar');
    if (!bar) return;
    const items = compareStore.getItems();
    if (items.length === 0) {
      bar.className = 'hidden';
      bar.innerHTML = '';
      return;
    }

    bar.className = 'pointer-events-auto bg-white/95 backdrop-blur-md text-neutral-900 rounded-2xl border border-neutral-300 shadow-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3';
    bar.innerHTML = `
      <div class="flex items-center gap-2.5 min-w-0">
        <span class="w-7 h-7 rounded-lg bg-neutral-900 text-white text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums">${items.length}/3</span>
        <div class="min-w-0">
          <p class="text-xs font-bold text-neutral-900 truncate">Comparador técnico</p>
          <p class="text-[11px] text-neutral-500 truncate">${items.map(i => store.escapeHtml(i.name)).join(' · ')}</p>
        </div>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <button type="button" id="clear-compare-bar-btn" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer">
          Limpiar
        </button>
        <button type="button" id="open-compare-modal-btn" class="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-red-600 text-white text-xs font-bold transition-colors whitespace-nowrap cursor-pointer">
          Comparar equipos →
        </button>
      </div>
    `;

    document.getElementById('clear-compare-bar-btn')?.addEventListener('click', () => {
      compareStore.clear();
      this.renderCompareBar();
      this.renderGrid();
    });
    document.getElementById('open-compare-modal-btn')?.addEventListener('click', () => {
      modals.openProductComparatorModal(compareStore.getItems(), (removedId) => {
        compareStore.removeItem(removedId);
        this.renderCompareBar();
        this.renderGrid();
      });
    });
  },

  renderQuoteListBar() {
    const bar = document.getElementById('quote-list-bar');
    if (!bar) return;
    const items = quoteListStore.getItems();
    if (items.length === 0) {
      bar.className = 'hidden';
      bar.innerHTML = '';
      return;
    }

    bar.className = 'pointer-events-auto bg-[#0d0f13]/95 backdrop-blur-md text-white rounded-2xl border border-white/10 shadow-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3';
    bar.innerHTML = `
      <div class="flex items-center gap-3 min-w-0">
        <span class="w-7 h-7 rounded-lg bg-orange-500 text-white text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums">${items.length}</span>
        <div class="min-w-0">
          <p class="text-xs font-bold text-white truncate">Lista de cotización técnica</p>
          <p class="text-[11px] text-neutral-400 truncate">${items.map(i => store.escapeHtml(i.name)).join(' · ')}</p>
        </div>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <button type="button" id="clear-quote-list-bar-btn" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer">
          Limpiar
        </button>
        <a href="#/cotizacion?quotelist=1" class="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors whitespace-nowrap">
          Enviar lista a Cotización →
        </a>
      </div>
    `;

    const clearBtn = document.getElementById('clear-quote-list-bar-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        quoteListStore.clear();
        this.renderQuoteListBar();
        this.renderCompareBar();
        this.renderGrid();
      });
    }
  },

  resetAllFilters() {
    this.state = { category: 'all', brand: 'all', type: 'all', search: '', sortBy: 'featured' };
    const deskSearch = document.getElementById('catalog-search-input');
    const mobSearch = document.getElementById('mobile-catalog-search');
    const brandSel = document.getElementById('catalog-brand-select');
    const mobBrandSel = document.getElementById('mobile-brand-select');
    const mobCatSel = document.getElementById('mobile-cat-select');
    const sortSel = document.getElementById('catalog-sort-select');
    const mobSortSel = document.getElementById('mobile-catalog-sort');
    if (deskSearch) deskSearch.value = '';
    if (mobSearch) mobSearch.value = '';
    if (brandSel) brandSel.value = 'all';
    if (mobBrandSel) mobBrandSel.value = 'all';
    if (mobCatSel) mobCatSel.value = 'all';
    if (sortSel) sortSel.value = 'featured';
    if (mobSortSel) mobSortSel.value = 'featured';
    this.renderGrid();
  },

  updateUI() {
    this.renderGrid();
  },

  mount() {
    this.renderGrid();
    this.renderQuoteListBar();
    this.renderCompareBar();

    const searchInput = document.getElementById('catalog-search-input');
    const mobSearchInput = document.getElementById('mobile-catalog-search');
    const syncSearch = (val) => {
      this.state.search = val.trim();
      if (searchInput && searchInput.value !== val) searchInput.value = val;
      if (mobSearchInput && mobSearchInput.value !== val) mobSearchInput.value = val;
      this.renderGrid();
    };

    if (searchInput) searchInput.addEventListener('input', () => syncSearch(searchInput.value));
    if (mobSearchInput) mobSearchInput.addEventListener('input', () => syncSearch(mobSearchInput.value));

    const clearSearchBtn = document.getElementById('clear-search-btn');
    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', () => syncSearch(''));
    }

    // Sidebar Category buttons
    document.querySelectorAll('.cat-sidebar-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.state.category = btn.getAttribute('data-cat');
        const mobCat = document.getElementById('mobile-cat-select');
        if (mobCat) mobCat.value = this.state.category;
        this.renderGrid();
      });
    });

    // Mobile Category select
    const mobCatSel = document.getElementById('mobile-cat-select');
    if (mobCatSel) {
      mobCatSel.addEventListener('change', () => {
        this.state.category = mobCatSel.value;
        this.renderGrid();
      });
    }

    // Brand selects (Desktop & Mobile)
    const brandSel = document.getElementById('catalog-brand-select');
    const mobBrandSel = document.getElementById('mobile-brand-select');
    const syncBrand = (val) => {
      this.state.brand = val;
      if (brandSel) brandSel.value = val;
      if (mobBrandSel) mobBrandSel.value = val;
      this.renderGrid();
    };
    if (brandSel) brandSel.addEventListener('change', () => syncBrand(brandSel.value));
    if (mobBrandSel) mobBrandSel.addEventListener('change', () => syncBrand(mobBrandSel.value));

    // Sort selects (Desktop & Mobile)
    const sortSel = document.getElementById('catalog-sort-select');
    const mobSortSel = document.getElementById('mobile-catalog-sort');
    const syncSort = (val) => {
      this.state.sortBy = val;
      if (sortSel) sortSel.value = val;
      if (mobSortSel) mobSortSel.value = val;
      this.renderGrid();
    };
    if (sortSel) sortSel.addEventListener('change', () => syncSort(sortSel.value));
    if (mobSortSel) mobSortSel.addEventListener('change', () => syncSort(mobSortSel.value));

    // Modalidad buttons (Desktop & Mobile)
    document.querySelectorAll('.type-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.state.type = btn.getAttribute('data-type');
        this.renderGrid();
      });
    });

    // Mobile drawer toggle
    const mobToggle = document.getElementById('mobile-filters-toggle');
    const mobDrawer = document.getElementById('mobile-filters-drawer');
    if (mobToggle && mobDrawer) {
      mobToggle.addEventListener('click', () => {
        this.mobileFiltersOpen = !this.mobileFiltersOpen;
        mobDrawer.classList.toggle('hidden', !this.mobileFiltersOpen);
      });
    }

    // Reset all buttons
    document.querySelectorAll('.catalog-clear-all').forEach(btn => {
      btn.addEventListener('click', () => this.resetAllFilters());
    });

    // Reference Kits 1-click Add to Cart
    document.querySelectorAll('.add-kit-cart-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const kitId = btn.getAttribute('data-kit-id');
        const kit = (ONFIRE_DATA.kits || []).find(k => k.id === kitId);
        if (!kit || !Array.isArray(kit.items)) return;
        let added = 0;
        kit.items.forEach(entry => {
          const prod = store.getProductById(entry.id) || ONFIRE_DATA.products.find(p => p.id === entry.id);
          if (prod) {
            cartStore.addItem(prod, entry.qty || 1);
            added += entry.qty || 1;
          }
        });
        if (added > 0) {
          modals.openCartDrawer();
          toast.show({
            title: 'Kit agregado al carrito',
            message: `${kit.title} (${added} equipos) listo en tu carrito.`,
            type: 'success'
          });
        }
      });
    });
  }
};
