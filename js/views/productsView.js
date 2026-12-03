/**
 * ONFIRE - VISTA DE CATÁLOGO / TIENDA (/productos)
 * Filtrado dinámico por categoría, marca, modalidad comercial y ordenamiento
 */

import { ONFIRE_DATA } from '../data.js';
import { store } from '../store.js';
import { cartStore } from '../cart.js';
import { toast } from '../components/toast.js';

export const productsView = {
  state: {
    category: 'all',
    brand: 'all',
    type: 'all', // direct_sale, quote, all
    search: '',
    sortBy: 'featured' // featured, price_asc, price_desc, name
  },

  render(params = {}) {
    // Read category from query if provided
    if (params.cat) {
      this.state.category = params.cat;
    }

    const categories = ONFIRE_DATA.categories;
    const brands = ONFIRE_DATA.brands;

    return `
      <div>
        <!-- Full-Width Clean Obsidian Page Header -->
        <section class="bg-[#07090e] text-white pt-32 sm:pt-36 pb-14 sm:pb-16 relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(239,68,68,0.12),transparent)] pointer-events-none"></div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span class="text-xs font-bold uppercase tracking-widest text-red-500 block mb-2">Catálogo Especializado</span>
            <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Productos OnFire
            </h1>
            <p class="text-sm text-neutral-400 mt-3 max-w-2xl leading-relaxed">
              Equipos y dispositivos certificados para detección, alarma y extinción contra incendios. Compra directa con despacho inmediato o cotización técnica para proyectos.
            </p>
          </div>
        </section>

        <!-- Clean White Filter & Search Bar -->
        <section class="bg-white text-neutral-900 border-b border-neutral-200/80 py-6">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-center">
              
              <!-- Live Search Bar -->
              <div class="md:col-span-5 relative">
                <input type="text" id="catalog-search-input" value="${this.state.search}" placeholder="Buscar por modelo, sensor, central, sirena..." class="w-full text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-xl bg-[#f5f7fa] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500 transition-colors" />
                <svg class="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                ${this.state.search ? `
                  <button id="clear-search-btn" class="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-900 text-xs">✕</button>
                ` : ''}
              </div>

              <!-- Category Dropdown -->
              <div class="md:col-span-3">
                <select id="catalog-cat-select" class="w-full text-xs py-2.5 px-3 rounded-xl bg-[#f5f7fa] border border-neutral-200 text-neutral-800 font-medium focus:outline-none focus:bg-white focus:border-red-500">
                  <option value="all">Todas las categorías</option>
                  ${categories.map(c => `
                    <option value="${c.id}" ${this.state.category === c.id ? 'selected' : ''}>${c.name}</option>
                  `).join('')}
                </select>
              </div>

              <!-- Brand Filter -->
              <div class="md:col-span-2">
                <select id="catalog-brand-select" class="w-full text-xs py-2.5 px-3 rounded-xl bg-[#f5f7fa] border border-neutral-200 text-neutral-800 font-medium focus:outline-none focus:bg-white focus:border-red-500">
                  <option value="all">Todas las marcas</option>
                  ${brands.map(b => `
                    <option value="${b.name}" ${this.state.brand === b.name ? 'selected' : ''}>${b.name}</option>
                  `).join('')}
                </select>
              </div>

              <!-- Sort Select -->
              <div class="md:col-span-2">
                <select id="catalog-sort-select" class="w-full text-xs py-2.5 px-3 rounded-xl bg-[#f5f7fa] border border-neutral-200 text-neutral-800 font-medium focus:outline-none focus:bg-white focus:border-red-500">
                  <option value="featured" ${this.state.sortBy === 'featured' ? 'selected' : ''}>Destacados</option>
                  <option value="price_asc" ${this.state.sortBy === 'price_asc' ? 'selected' : ''}>Precio: menor a mayor</option>
                  <option value="price_desc" ${this.state.sortBy === 'price_desc' ? 'selected' : ''}>Precio: mayor a menor</option>
                  <option value="name" ${this.state.sortBy === 'name' ? 'selected' : ''}>Nombre (A-Z)</option>
                </select>
              </div>

            </div>

            <!-- Quick Filter Pills -->
            <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-neutral-100 text-xs">
              <div class="flex items-center gap-1.5">
                <span class="text-neutral-400 font-semibold mr-1">Modalidad:</span>
                <button data-type="all" class="type-filter-btn px-3.5 py-1.5 rounded-full ${this.state.type === 'all' ? 'bg-neutral-900 text-white font-bold' : 'text-neutral-600 hover:bg-neutral-100'} transition-colors">
                  Todos
                </button>
                <button data-type="direct_sale" class="type-filter-btn px-3.5 py-1.5 rounded-full ${this.state.type === 'direct_sale' ? 'bg-emerald-600 text-white font-bold' : 'text-neutral-600 hover:bg-neutral-100'} transition-colors">
                  Compra directa
                </button>
                <button data-type="quote" class="type-filter-btn px-3.5 py-1.5 rounded-full ${this.state.type === 'quote' ? 'bg-neutral-900 text-white font-bold' : 'text-neutral-600 hover:bg-neutral-100'} transition-colors">
                  Bajo cotización
                </button>
              </div>

              <div id="catalog-counter" class="text-neutral-500 font-medium">
                <!-- Loaded dynamically -->
              </div>
            </div>
          </div>
        </section>

        <!-- Clean Cool-Gray Grid Surface -->
        <section class="bg-[#eef1f6] py-14 sm:py-16 min-h-[50vh]">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div id="catalog-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <!-- Populated by getFilteredProducts() -->
            </div>
          </div>
        </section>
      </div>
    `;
  },

  getFilteredProducts() {
    let list = [...store.getProducts()];

    // Search filter
    if (this.state.search) {
      const q = this.state.search.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (this.state.category !== 'all') {
      list = list.filter(p => p.category === this.state.category);
    }

    // Brand filter
    if (this.state.brand !== 'all') {
      list = list.filter(p => p.brand.toLowerCase() === this.state.brand.toLowerCase());
    }

    // Commercial Type filter
    if (this.state.type !== 'all') {
      list = list.filter(p => p.type === this.state.type);
    }

    // Sorting
    if (this.state.sortBy === 'price_asc') {
      list.sort((a, b) => (a.price || 999999) - (b.price || 999999));
    } else if (this.state.sortBy === 'price_desc') {
      list.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (this.state.sortBy === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // featured first
      list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return list;
  },

  renderGrid() {
    const grid = document.getElementById('catalog-grid');
    const counter = document.getElementById('catalog-counter');
    if (!grid) return;

    const filtered = this.getFilteredProducts();

    if (counter) {
      counter.textContent = `Mostrando ${filtered.length} de ${store.getProducts().length} productos`;
    }

    if (filtered.length === 0) {
      grid.className = 'col-span-full';
      grid.innerHTML = `
        <div class="text-center py-16 p-8 rounded-3xl bg-white border border-neutral-200/80 space-y-4 max-w-md mx-auto shadow-xs">
          <div class="w-14 h-14 rounded-2xl bg-[#f4f5f7] flex items-center justify-center text-neutral-500 mx-auto">
            🔍
          </div>
          <h3 class="text-lg font-bold text-neutral-900">No encontramos productos con estos filtros</h3>
          <p class="text-xs text-neutral-500">Intenta modificando tu término de búsqueda o restableciendo los filtros de categoría y marca.</p>
          <button id="reset-filters-btn" class="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition-colors">
            Restablecer todos los filtros
          </button>
        </div>
      `;

      const resetBtn = document.getElementById('reset-filters-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          this.state = { category: 'all', brand: 'all', type: 'all', search: '', sortBy: 'featured' };
          window.location.hash = '#/productos';
          this.updateUI();
        });
      }
      return;
    }

    grid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6';
    grid.innerHTML = filtered.map(p => {
      const isAvailable = p.stock > 0 || p.inStock === true || p.availability === 'Disponible';
      const stockLabel = p.availability || (isAvailable ? 'Disponible' : 'Bajo pedido');

      return `
      <div class="group bg-white rounded-2xl p-4 border border-neutral-200/80 hover:border-neutral-300 shadow-xs hover:shadow-lg hover:shadow-neutral-900/[0.06] transition-all duration-200 flex flex-col justify-between">
        <div>
          <!-- Minimalist Image Stage -->
          <a href="#/producto/${p.id}" class="block rounded-xl bg-[#f4f5f7] aspect-[4/3] p-5 flex items-center justify-center overflow-hidden transition-colors duration-300 group-hover:bg-[#eceef2]">
            <img src="${p.thumbnail || 'assets/images/prod-dod-220.svg'}" alt="${p.name}" class="max-h-32 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-md" />
          </a>

          <!-- Scannable 3-Line Hierarchy -->
          <div class="pt-4 space-y-1.5">
            <div class="flex items-center justify-between text-[11px]">
              <div class="flex items-center gap-1 text-amber-500">
                <span>★★★★★</span>
                <span class="text-neutral-400 font-medium ml-1">${p.brand}</span>
              </div>
              <span class="text-[10px] font-semibold ${isAvailable ? 'text-emerald-600' : 'text-neutral-400'}">
                ${stockLabel}
              </span>
            </div>

            <h3 class="text-[14px] font-bold text-neutral-900 group-hover:text-red-600 transition-colors leading-snug line-clamp-2 min-h-[2.4rem]">
              <a href="#/producto/${p.id}">${p.name}</a>
            </h3>

            <div class="pt-0.5 flex items-baseline justify-between">
              ${p.type === 'direct_sale' && p.price != null ? `
                <span class="text-base font-extrabold text-neutral-900">$${Number(p.price).toFixed(2)} <span class="text-[11px] font-medium text-neutral-400">USD</span></span>
              ` : `
                <span class="text-xs font-bold text-neutral-700">Bajo cotización</span>
              `}
              <a href="#/producto/${p.id}" class="text-[11px] font-semibold text-neutral-400 hover:text-neutral-900 transition-colors">
                Ver ficha →
              </a>
            </div>
          </div>
        </div>

        <!-- 1 Clear Primary CTA -->
        <div class="pt-3.5">
          ${p.type === 'direct_sale' ? `
            <button class="add-to-cart-quick w-full py-2.5 px-4 rounded-xl bg-neutral-100 hover:bg-red-600 group-hover:bg-neutral-900 group-hover:hover:bg-red-600 text-neutral-900 group-hover:text-white font-bold text-xs transition-all duration-200 cursor-pointer" data-id="${p.id}">
              Agregar al carrito
            </button>
          ` : `
            <a href="#/cotizacion?producto=${p.id}" class="block w-full py-2.5 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-900 text-neutral-800 hover:text-white font-bold text-xs text-center transition-all duration-200">
              Solicitar cotización
            </a>
          `}
        </div>
      </div>
    `}).join('');

    // Re-bind quick add
    grid.querySelectorAll('.add-to-cart-quick').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        const prod = store.getProductById(id) || ONFIRE_DATA.products.find(p => p.id === id);
        if (prod) {
          cartStore.addItem(prod, 1);
          toast.show({
            title: 'Producto añadido',
            message: `${prod.name} se agregó a tu carrito.`,
            type: 'success'
          });
        }
      });
    });
  },

  updateUI() {
    this.renderGrid();
  },

  mount() {
    this.renderGrid();

    // Search input
    const searchInput = document.getElementById('catalog-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        this.state.search = searchInput.value.trim();
        this.renderGrid();
      });
    }

    const clearSearchBtn = document.getElementById('clear-search-btn');
    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', () => {
        this.state.search = '';
        if (searchInput) searchInput.value = '';
        this.renderGrid();
      });
    }

    // Category select
    const catSelect = document.getElementById('catalog-cat-select');
    if (catSelect) {
      catSelect.addEventListener('change', () => {
        this.state.category = catSelect.value;
        this.renderGrid();
      });
    }

    // Brand select
    const brandSelect = document.getElementById('catalog-brand-select');
    if (brandSelect) {
      brandSelect.addEventListener('change', () => {
        this.state.brand = brandSelect.value;
        this.renderGrid();
      });
    }

    // Sort select
    const sortSelect = document.getElementById('catalog-sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        this.state.sortBy = sortSelect.value;
        this.renderGrid();
      });
    }

    // Commercial Type filter buttons
    document.querySelectorAll('.type-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.type-filter-btn').forEach(b => {
          b.className = 'type-filter-btn px-3.5 py-1.5 rounded-full text-neutral-600 hover:bg-neutral-100 transition-colors';
        });
        const val = btn.getAttribute('data-type');
        this.state.type = val;

        if (val === 'direct_sale') {
          btn.className = 'type-filter-btn px-3.5 py-1.5 rounded-full bg-emerald-600 text-white font-bold transition-colors';
        } else {
          btn.className = 'type-filter-btn px-3.5 py-1.5 rounded-full bg-neutral-900 text-white font-bold transition-colors';
        }

        this.renderGrid();
      });
    });
  }
};
