/**
 * ONFIRE - FICHA DE PRODUCTO PREMIUM (/producto/:id)
 * Lectura guiada sin traslapes, botones lado a lado en rounded-xl,
 * señales B2B reales (SRI, entrega, garantía) y pestañas técnicas ordenadas.
 */

import { ONFIRE_DATA } from '../data.js';
import { store } from '../store.js';
import { cartStore, quoteListStore } from '../cart.js';
import { toast } from '../components/toast.js';
import { whatsappWidget } from '../components/whatsapp.js';
import { modals } from '../components/modals.js';

export const productDetailView = {
  currentQty: 1,
  activeDetailTab: 'specs', // 'specs', 'features', 'desc'

  render(params = {}) {
    const productId = params.id;
    const product = store.getProductById(productId) || ONFIRE_DATA.products.find(p => p.id === productId || p.slug === productId) || store.getProducts()[0];
    this.currentQty = 1;

    const related = store.getProducts()
      .filter(p => p.id !== product.id && (p.category === product.category || p.brand === product.brand))
      .slice(0, 4);

    const gallery = (product.gallery && product.gallery.length > 0) ? product.gallery : [product.thumbnail || 'assets/images/products/detnov-dod-220.jpg'];
    const features = product.features || [];
    const applications = product.applications || [];
    const specifications = product.specifications || [];
    const isAvailable = product.stock > 0 || product.inStock === true || product.availability === 'Disponible';
    const stockLabel = product.availability || (isAvailable ? 'Disponible' : 'Bajo pedido');

    // Default active tab cleanly to whichever section exists first
    if (specifications.length > 0) {
      this.activeDetailTab = 'specs';
    } else if (features.length > 0) {
      this.activeDetailTab = 'features';
    } else {
      this.activeDetailTab = 'desc';
    }

    const tabs = [];
    if (specifications.length > 0) tabs.push({ id: 'specs', label: 'Especificaciones Técnicas' });
    if (features.length > 0 || applications.length > 0) tabs.push({ id: 'features', label: 'Características y Aplicaciones' });
    if (product.description) tabs.push({ id: 'desc', label: 'Descripción General' });

    const safeName = store.escapeHtml(product.name);
    const safeBrand = store.escapeHtml(product.brand);
    const safeCat = store.escapeHtml(product.categoryName || product.category);
    const safeThumb = store.safeUrl(product.thumbnail, 'assets/images/products/detnov-dod-220.jpg');

    return `
      <div>
        <!-- Slim Obsidian Breadcrumb Header -->
        <section class="bg-[#07090e] text-neutral-400 pt-28 sm:pt-32 pb-5 border-b border-white/[0.06]">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav class="flex items-center gap-2 text-xs overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <a href="#/" class="hover:text-white transition-colors">Inicio</a>
              <span class="text-neutral-600">/</span>
              <a href="#/productos" class="hover:text-white transition-colors">Productos</a>
              <span class="text-neutral-600">/</span>
              <a href="#/productos?cat=${store.escapeHtml(product.category)}" class="hover:text-white transition-colors">${safeCat}</a>
              <span class="text-neutral-600">/</span>
              <span class="text-white font-semibold">${safeName}</span>
            </nav>
          </div>
        </section>

        <!-- Main White Product Showcase -->
        <section class="bg-white text-neutral-900 py-10 sm:py-14">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

              <!-- Left Column: Visual Gallery (6 cols) -->
              <div class="lg:col-span-6 space-y-3.5">
                <div class="rounded-3xl bg-[#f4f5f7] border border-neutral-200/70 p-6 sm:p-10 flex items-center justify-center min-h-[280px] sm:min-h-[360px]">
                  <img id="main-product-img" src="${safeThumb}" alt="${safeName}" class="max-h-60 sm:max-h-72 w-auto object-contain mix-blend-multiply transition-all duration-300" />
                </div>

                ${gallery.length > 1 ? `
                  <div class="flex items-center gap-3 overflow-x-auto pb-1">
                    <button type="button" class="gallery-thumb-btn active p-2 rounded-xl bg-[#f4f5f7] border-2 border-red-600 transition-all flex-shrink-0" data-src="${safeThumb}">
                      <img src="${safeThumb}" alt="${safeName} vista 1" class="w-12 h-12 sm:w-14 sm:h-14 object-contain" />
                    </button>
                    ${gallery.filter(g => g !== product.thumbnail).map((img, i) => `
                      <button type="button" class="gallery-thumb-btn p-2 rounded-xl bg-[#f4f5f7] border-2 border-transparent hover:border-neutral-300 transition-all flex-shrink-0" data-src="${store.safeUrl(img, safeThumb)}">
                        <img src="${store.safeUrl(img, safeThumb)}" alt="${safeName} vista ${i + 2}" class="w-12 h-12 sm:w-14 sm:h-14 object-contain" />
                      </button>
                    `).join('')}
                  </div>
                ` : ''}
              </div>

              <!-- Right Column: Clean Step-by-Step Commercial Box (6 cols) -->
              <div class="lg:col-span-6 space-y-5">
                <div>
                  <div class="flex flex-wrap items-center gap-2.5 mb-2">
                    <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-red-50 text-red-600">
                      ${safeBrand}
                    </span>
                    <span class="text-xs text-neutral-500 font-medium">${safeCat}</span>
                  </div>
                  <h1 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight leading-snug">
                    ${safeName}
                  </h1>
                  <p class="text-sm text-neutral-600 mt-2.5 leading-relaxed">
                    ${store.escapeHtml(product.shortDescription || product.description || '')}
                  </p>
                </div>

                <!-- Pricing & Unobstructed Buying Card -->
                <div class="p-5 sm:p-6 rounded-2xl bg-[#f5f7fa] border border-neutral-200/80 space-y-4">
                  <div class="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      ${product.type === 'direct_sale' && product.price != null ? `
                        <span class="text-[11px] uppercase font-bold tracking-wider text-neutral-400 block">Precio unitario</span>
                        <div class="text-3xl font-extrabold text-neutral-900 tabular-nums mt-0.5">
                          $${Number(product.price).toFixed(2)} <span class="text-sm font-semibold text-neutral-400">USD</span>
                        </div>
                        <span class="text-[11px] text-neutral-500 mt-0.5 block">+ IVA 15% · Facturación comercial</span>
                      ` : `
                        <span class="text-[11px] uppercase font-bold tracking-wider text-orange-600 block">Venta Especializada</span>
                        <div class="text-2xl font-extrabold text-neutral-900 mt-0.5">
                          Precio bajo cotización
                        </div>
                      `}
                    </div>
                    <div class="sm:text-right">
                      <span class="text-xs font-semibold ${isAvailable ? 'text-emerald-600' : 'text-neutral-500'} inline-flex items-center gap-1.5">
                        <span class="w-2 h-2 rounded-full ${isAvailable ? 'bg-emerald-500' : 'bg-neutral-400'}"></span>
                        ${store.escapeHtml(stockLabel)}
                      </span>
                      <span class="text-[11px] text-neutral-500 mt-0.5 block">Guayaquil 24–48h · Envíos Ecuador</span>
                    </div>
                  </div>

                  ${product.type === 'direct_sale' ? `
                    <div class="space-y-4 pt-4 border-t border-neutral-200/80">
                      <div class="flex flex-wrap items-center justify-between gap-3">
                        <div class="flex items-center gap-3">
                          <span class="text-xs font-semibold text-neutral-600">Cantidad:</span>
                          <div class="flex items-center border border-neutral-300 rounded-xl overflow-hidden bg-white">
                            <button type="button" id="qty-minus-btn" class="px-3.5 py-2 text-sm text-neutral-700 hover:bg-neutral-100 font-bold transition-colors">-</button>
                            <span id="qty-display" class="px-4 py-2 text-sm text-neutral-900 font-bold w-12 text-center tabular-nums">1</span>
                            <button type="button" id="qty-plus-btn" class="px-3.5 py-2 text-sm text-neutral-700 hover:bg-neutral-100 font-bold transition-colors">+</button>
                          </div>
                        </div>
                        <span class="text-[11px] text-neutral-500">Descuentos por volumen</span>
                      </div>

                      <!-- Side-by-side Primary Actions (rounded-xl, zero overlap) -->
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button type="button" id="add-to-cart-main-btn" class="w-full py-3.5 px-4 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer">
                          <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                          <span>Agregar al carrito</span>
                        </button>
                        <button type="button" id="buy-now-btn" class="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-red-600/20 transition-all cursor-pointer">
                          Comprar ahora
                        </button>
                      </div>
                    </div>
                  ` : `
                    <div class="space-y-4 pt-4 border-t border-neutral-200/80">
                      <p class="text-xs text-neutral-600 leading-relaxed">
                        Este equipo requiere dimensionamiento técnico según las características del proyecto para emitir una cotización formal.
                      </p>
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <a href="#/cotizacion?producto=${product.id}" class="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm text-center shadow-md shadow-red-600/20 transition-all">
                          Solicitar cotización
                        </a>
                        <button type="button" id="pdp-toggle-quote-list-btn" class="w-full py-3.5 px-4 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${quoteListStore.hasItem(product.id) ? 'bg-orange-500 border-orange-500 text-white' : 'bg-white hover:bg-neutral-100 text-neutral-900 border-neutral-300'}">
                          ${quoteListStore.hasItem(product.id) ? `✓ En lista de cotización (${quoteListStore.getCount()})` : '+ Agregar a lista'}
                        </button>
                      </div>
                      <button type="button" id="product-advisor-btn" class="w-full py-2.5 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-semibold text-xs transition-colors cursor-pointer">
                        Hablar con un asesor técnico
                      </button>
                    </div>
                  `}

                  <!-- Integrated Support & Datasheet Utility Links -->
                  <div class="pt-2 border-t border-neutral-200/60 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <button type="button" id="product-whatsapp-btn" class="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 font-semibold transition-colors cursor-pointer">
                      <svg class="w-4 h-4 fill-emerald-600 shrink-0" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2z"/></svg>
                      <span>Consultar por WhatsApp</span>
                    </button>
                    <div class="flex items-center gap-3">
                      <button type="button" id="open-tech-sheet-btn" class="inline-flex items-center gap-1.5 text-neutral-700 hover:text-neutral-950 font-semibold transition-colors cursor-pointer">
                        <svg class="w-4 h-4 text-red-600 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                        <span>Descargar ficha PDF</span>
                      </button>
                      <button type="button" id="preview-tech-sheet-btn" class="text-[11px] font-medium text-neutral-500 hover:text-neutral-900 underline underline-offset-2 cursor-pointer">
                        Vista previa
                      </button>
                    </div>
                  </div>
                </div>

                <!-- 3-Column Commercial Assurance Strip -->
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div class="p-3 rounded-xl bg-white border border-neutral-200">
                    <span class="font-bold text-neutral-900 block">Garantía oficial</span>
                    <span class="text-neutral-500 text-[11px]">Respaldo de fabricante</span>
                  </div>
                  <div class="p-3 rounded-xl bg-white border border-neutral-200">
                    <span class="font-bold text-neutral-900 block">Facturación</span>
                    <span class="text-neutral-500 text-[11px]">Con RUC o Cédula comercial</span>
                  </div>
                  <div class="p-3 rounded-xl bg-white border border-neutral-200">
                    <span class="font-bold text-neutral-900 block">Soporte técnico</span>
                    <span class="text-neutral-500 text-[11px]">Normativa NFPA / EN 54</span>
                  </div>
                </div>

                ${(() => {
                  const localProd = ONFIRE_DATA.products.find(x => x.id === product.id);
                  const compat = product.compatibleWith || (localProd && localProd.compatibleWith) || (product.brand === 'Detnov' ? 'Lazos analógicos y centrales Detnov serie CAD-150' : '');
                  return compat ? `
                    <div class="px-4 py-3 rounded-xl bg-[#f8fafc] border border-neutral-200/80 text-xs flex items-start gap-2.5">
                      <span class="text-red-600 font-bold shrink-0">Compatibilidad:</span>
                      <span class="text-neutral-600 leading-snug">${store.escapeHtml(compat)}</span>
                    </div>
                  ` : '';
                })()}
              </div>

            </div>
          </div>
        </section>

        <!-- Progressive Disclosure Technical Tabs (#eef1f6 Soft Slate) -->
        ${tabs.length > 0 ? `
          <section class="bg-[#eef1f6] text-neutral-900 py-10 sm:py-14 border-y border-neutral-200/70">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

              <!-- Responsive Tab Headers -->
              <div class="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-1">
                ${tabs.map(t => `
                  <button type="button" data-pdp-tab="${t.id}" class="pdp-tab-btn px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    this.activeDetailTab === t.id
                      ? 'bg-neutral-900 text-white shadow-xs'
                      : 'bg-white text-neutral-600 hover:text-neutral-900 border border-neutral-200/80'
                  }">
                    ${t.label}
                  </button>
                `).join('')}
              </div>

              <!-- Tab Panels -->
              <div class="bg-white rounded-2xl border border-neutral-200/80 p-5 sm:p-8 shadow-xs">
                ${specifications.length > 0 ? `
                  <div data-pdp-panel="specs" class="${this.activeDetailTab === 'specs' ? 'block' : 'hidden'} space-y-4">
                    <h3 class="text-xs font-bold uppercase tracking-widest text-neutral-900">Especificaciones Técnicas Certificadas</h3>
                    <div class="overflow-x-auto rounded-xl border border-neutral-200">
                      <table class="w-full text-left text-xs">
                        <tbody class="divide-y divide-neutral-200">
                          ${specifications.map((spec, i) => `
                            <tr class="${i % 2 === 0 ? 'bg-[#f8fafc]' : 'bg-white'}">
                              <td class="py-3 px-4 sm:px-5 font-semibold text-neutral-500 w-2/5 sm:w-1/3">${store.escapeHtml(spec.label)}</td>
                              <td class="py-3 px-4 sm:px-5 text-neutral-900 font-medium">${store.escapeHtml(spec.value)}</td>
                            </tr>
                          `).join('')}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ` : ''}

                ${(features.length > 0 || applications.length > 0) ? `
                  <div data-pdp-panel="features" class="${this.activeDetailTab === 'features' ? 'block' : 'hidden'} grid grid-cols-1 md:grid-cols-2 gap-8">
                    ${features.length > 0 ? `
                      <div class="space-y-3">
                        <h3 class="text-xs font-bold uppercase tracking-widest text-neutral-900">Características Principales</h3>
                        <ul class="space-y-2.5 text-xs text-neutral-600">
                          ${features.map(f => `
                            <li class="flex items-start gap-2.5">
                              <span class="text-emerald-600 font-bold mt-0.5">✓</span>
                              <span class="leading-relaxed">${store.escapeHtml(f)}</span>
                            </li>
                          `).join('')}
                        </ul>
                      </div>
                    ` : ''}
                    ${applications.length > 0 ? `
                      <div class="space-y-3">
                        <h3 class="text-xs font-bold uppercase tracking-widest text-neutral-900">Aplicaciones Recomendadas</h3>
                        <div class="flex flex-wrap gap-2">
                          ${applications.map(app => `
                            <span class="px-3.5 py-2 rounded-xl bg-[#f5f7fa] border border-neutral-200/70 text-xs font-medium text-neutral-700">${store.escapeHtml(app)}</span>
                          `).join('')}
                        </div>
                      </div>
                    ` : ''}
                  </div>
                ` : ''}

                ${product.description ? `
                  <div data-pdp-panel="desc" class="${this.activeDetailTab === 'desc' ? 'block' : 'hidden'} space-y-3">
                    <h3 class="text-xs font-bold uppercase tracking-widest text-red-600">Descripción General</h3>
                    <p class="text-sm text-neutral-600 leading-relaxed max-w-4xl">${store.escapeHtml(product.description)}</p>
                  </div>
                ` : ''}
              </div>

            </div>
          </section>
        ` : ''}

        <!-- Obsidian Advisor Strip -->
        <section class="bg-[#07090e] text-white py-12 sm:py-14">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div class="space-y-1 text-center sm:text-left">
              <h3 class="text-lg font-bold text-white">¿Necesitas ayuda para elegir este producto?</h3>
              <p class="text-xs sm:text-sm text-neutral-400">
                Nuestros ingenieros en Guayaquil pueden asesorarte sobre compatibilidad, dimensionamiento de lazo o normativa aplicable.
              </p>
            </div>
            <button type="button" id="callout-advisor-btn" class="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs transition-all flex-shrink-0 cursor-pointer">
              Hablar con un asesor
            </button>
          </div>
        </section>

        <!-- Related Products -->
        ${related.length > 0 ? `
          <section class="bg-white text-neutral-900 py-14 sm:py-16">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <h3 class="text-2xl font-extrabold text-neutral-900 tracking-tight">Productos relacionados</h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                ${related.map(r => `
                  <div class="group rounded-2xl bg-white border border-neutral-200/80 hover:border-neutral-300 p-4 flex flex-col justify-between transition-all hover:shadow-md">
                    <div>
                      <a href="#/producto/${r.id}" class="block rounded-xl bg-[#f4f5f7] aspect-[4/3] p-5 mb-3 flex items-center justify-center">
                        <img src="${store.safeUrl(r.thumbnail, 'assets/images/products/detnov-dod-220.jpg')}" alt="${store.escapeHtml(r.name)}" class="h-24 w-auto object-contain mix-blend-multiply group-hover:scale-105 transition-transform" />
                      </a>
                      <span class="text-xs text-neutral-500 font-medium block">${store.escapeHtml(r.brand)}</span>
                      <h4 class="text-sm font-bold text-neutral-900 group-hover:text-red-600 transition-colors line-clamp-2 mt-0.5">
                        <a href="#/producto/${r.id}">${store.escapeHtml(r.name)}</a>
                      </h4>
                    </div>
                    <div class="pt-3 flex items-center justify-between">
                      <span class="text-sm font-extrabold text-neutral-900 tabular-nums">
                        ${r.type === 'direct_sale' && r.price != null ? '$' + Number(r.price).toFixed(2) + ' USD' : 'Bajo cotización'}
                      </span>
                      <a href="#/producto/${r.id}" class="text-xs font-bold text-neutral-500 hover:text-red-600">
                        Ver →
                      </a>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>
        ` : ''}
      </div>
    `;
  },

  mount(params = {}) {
    const productId = params.id;
    const product = store.getProductById(productId) || ONFIRE_DATA.products.find(p => p.id === productId || p.slug === productId) || store.getProducts()[0];

    const mainImg = document.getElementById('main-product-img');
    const thumbBtns = document.querySelectorAll('.gallery-thumb-btn');
    thumbBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        thumbBtns.forEach(b => {
          b.className = 'gallery-thumb-btn p-2 rounded-xl bg-[#f4f5f7] border-2 border-transparent hover:border-neutral-300 transition-all flex-shrink-0';
        });
        btn.className = 'gallery-thumb-btn active p-2 rounded-xl bg-[#f4f5f7] border-2 border-red-600 transition-all flex-shrink-0';
        const newSrc = btn.getAttribute('data-src');
        if (mainImg) mainImg.src = newSrc;
      });
    });

    // Progressive Technical Tabs
    const tabBtns = document.querySelectorAll('.pdp-tab-btn');
    const tabPanels = document.querySelectorAll('[data-pdp-panel]');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-pdp-tab');
        this.activeDetailTab = target;
        tabBtns.forEach(b => {
          const isAct = b.getAttribute('data-pdp-tab') === target;
          b.className = `pdp-tab-btn px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
            isAct ? 'bg-neutral-900 text-white shadow-xs' : 'bg-white text-neutral-600 hover:text-neutral-900 border border-neutral-200/80'
          }`;
        });
        tabPanels.forEach(p => {
          const show = p.getAttribute('data-pdp-panel') === target;
          p.classList.toggle('hidden', !show);
          p.classList.toggle('block', show);
        });
      });
    });

    const qtyMinus = document.getElementById('qty-minus-btn');
    const qtyPlus = document.getElementById('qty-plus-btn');
    const qtyDisplay = document.getElementById('qty-display');

    if (qtyMinus && qtyPlus && qtyDisplay) {
      qtyMinus.addEventListener('click', () => {
        if (this.currentQty > 1) {
          this.currentQty--;
          qtyDisplay.textContent = this.currentQty;
        }
      });
      qtyPlus.addEventListener('click', () => {
        this.currentQty++;
        qtyDisplay.textContent = this.currentQty;
      });
    }

    const addCartBtn = document.getElementById('add-to-cart-main-btn');
    if (addCartBtn) {
      addCartBtn.addEventListener('click', () => {
        cartStore.addItem(product, this.currentQty);
        modals.openCartDrawer();
        toast.show({
          title: '¡Añadido al carrito!',
          message: `${this.currentQty} × ${product.name} agregados exitosamente.`,
          type: 'success'
        });
      });
    }

    const buyNowBtn = document.getElementById('buy-now-btn');
    if (buyNowBtn) {
      buyNowBtn.addEventListener('click', () => {
        cartStore.addItem(product, this.currentQty);
        window.location.hash = '#/checkout';
      });
    }

    const waBtn = document.getElementById('product-whatsapp-btn');
    if (waBtn) {
      waBtn.addEventListener('click', () => {
        whatsappWidget.openWithTopic('Comprar un producto', `Hola, deseo consultar sobre el equipo: ${product.name} (${product.brand}).`);
      });
    }

    const advBtn = document.getElementById('product-advisor-btn');
    if (advBtn) {
      advBtn.addEventListener('click', () => {
        whatsappWidget.openWithTopic('Solicitar cotización', `Hola, requiero asesoría y cotización para el producto: ${product.name}.`);
      });
    }

    const pdpQuoteListBtn = document.getElementById('pdp-toggle-quote-list-btn');
    if (pdpQuoteListBtn) {
      pdpQuoteListBtn.addEventListener('click', () => {
        const added = quoteListStore.toggleItem(product);
        const count = quoteListStore.getCount();
        pdpQuoteListBtn.className = `w-full py-3.5 px-4 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${added ? 'bg-orange-500 border-orange-500 text-white' : 'bg-white hover:bg-neutral-100 text-neutral-900 border-neutral-300'}`;
        pdpQuoteListBtn.textContent = added ? `✓ En lista de cotización (${count})` : '+ Agregar a lista';
        toast.show({
          title: added ? 'Agregado a tu lista' : 'Retirado de tu lista',
          message: added
            ? `${product.name} guardado (${count} en lista). Envía todos juntos desde el catálogo o Cotización.`
            : `${product.name} fue retirado de tu lista de cotización.`,
          type: added ? 'success' : 'info'
        });
      });
    }

    const calloutAdvBtn = document.getElementById('callout-advisor-btn');
    if (calloutAdvBtn) {
      calloutAdvBtn.addEventListener('click', () => {
        whatsappWidget.openWithTopic('Necesito asesoría técnica', `Hola, necesito orientación técnica para la selección de: ${product.name}.`);
      });
    }

    const techBtn = document.getElementById('open-tech-sheet-btn');
    if (techBtn) {
      techBtn.addEventListener('click', () => {
        modals.downloadTechSheetPdf(product);
      });
    }

    const previewSheetBtn = document.getElementById('preview-tech-sheet-btn');
    if (previewSheetBtn) {
      previewSheetBtn.addEventListener('click', () => {
        modals.openTechSheet(product);
      });
    }
  }
};
