/**
 * ONFIRE - FICHA DE PRODUCTO PREMIUM (/producto/:id)
 * Diseño pulcro: galería en escenario claro, compra directa vs cotización y ficha técnica oficial
 */

import { ONFIRE_DATA } from '../data.js';
import { store } from '../store.js';
import { cartStore } from '../cart.js';
import { toast } from '../components/toast.js';
import { whatsappWidget } from '../components/whatsapp.js';
import { modals } from '../components/modals.js';

export const productDetailView = {
  currentQty: 1,

  render(params = {}) {
    const productId = params.id;
    const product = store.getProductById(productId) || ONFIRE_DATA.products.find(p => p.id === productId || p.slug === productId) || store.getProducts()[0];
    this.currentQty = 1;

    const related = store.getProducts()
      .filter(p => p.id !== product.id && (p.category === product.category || p.brand === product.brand))
      .slice(0, 4);

    const gallery = (product.gallery && product.gallery.length > 0) ? product.gallery : [product.thumbnail || 'assets/images/prod-dod-220.svg'];
    const features = product.features || [];
    const applications = product.applications || [];
    const specifications = product.specifications || [];
    const isAvailable = product.stock > 0 || product.inStock === true || product.availability === 'Disponible';
    const stockLabel = product.availability || (isAvailable ? 'Disponible' : 'Bajo pedido');

    return `
      <div>
        <!-- Slim Obsidian Breadcrumb Header -->
        <section class="bg-[#07090e] text-neutral-400 pt-28 sm:pt-32 pb-6 border-b border-white/[0.06]">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav class="flex items-center gap-2 text-xs overflow-x-auto whitespace-nowrap">
              <a href="#/" class="hover:text-white transition-colors">Inicio</a>
              <span class="text-neutral-600">/</span>
              <a href="#/productos" class="hover:text-white transition-colors">Productos</a>
              <span class="text-neutral-600">/</span>
              <a href="#/productos?cat=${product.category}" class="hover:text-white transition-colors">${product.categoryName || product.category}</a>
              <span class="text-neutral-600">/</span>
              <span class="text-white font-semibold">${product.name}</span>
            </nav>
          </div>
        </section>

        <!-- Main White Product Showcase -->
        <section class="bg-white text-neutral-900 py-12 sm:py-16">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              
              <!-- Left Column: Visual Gallery -->
              <div class="lg:col-span-6 space-y-4">
                <div class="rounded-3xl bg-[#f4f5f7] border border-neutral-200/70 p-8 sm:p-12 flex items-center justify-center min-h-[360px] sm:min-h-[420px]">
                  <img id="main-product-img" src="${product.thumbnail || 'assets/images/prod-dod-220.svg'}" alt="${product.name}" class="max-h-72 sm:max-h-80 w-auto object-contain drop-shadow-xl transition-all duration-300" />
                </div>

                ${gallery.length > 1 ? `
                  <div class="flex items-center gap-3 overflow-x-auto pb-1">
                    <button class="gallery-thumb-btn active p-2 rounded-xl bg-[#f4f5f7] border-2 border-red-600 transition-all flex-shrink-0" data-src="${product.thumbnail}">
                      <img src="${product.thumbnail}" alt="${product.name} vista 1" class="w-14 h-14 object-contain" />
                    </button>
                    ${gallery.filter(g => g !== product.thumbnail).map((img, i) => `
                      <button class="gallery-thumb-btn p-2 rounded-xl bg-[#f4f5f7] border-2 border-transparent hover:border-neutral-300 transition-all flex-shrink-0" data-src="${img}">
                        <img src="${img}" alt="${product.name} vista ${i + 2}" class="w-14 h-14 object-contain" />
                      </button>
                    `).join('')}
                  </div>
                ` : ''}
              </div>

              <!-- Right Column: Product Data & Buying Actions -->
              <div class="lg:col-span-6 space-y-6">
                <div>
                  <div class="flex items-center gap-2.5 mb-2.5">
                    <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-red-50 text-red-600">
                      ${product.brand}
                    </span>
                    <span class="text-xs text-neutral-500 font-medium">${product.categoryName || product.category}</span>
                  </div>
                  <h1 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight leading-snug">
                    ${product.name}
                  </h1>
                  <p class="text-sm text-neutral-600 mt-3 leading-relaxed">
                    ${product.shortDescription || product.description || ''}
                  </p>
                </div>

                <!-- Pricing & Commercial Card -->
                <div class="p-6 rounded-2xl bg-[#f5f7fa] border border-neutral-200/80 space-y-5">
                  <div class="flex items-center justify-between">
                    <div>
                      ${product.type === 'direct_sale' && product.price != null ? `
                        <span class="text-[11px] uppercase font-bold tracking-wider text-neutral-400 block">Precio unitario</span>
                        <div class="text-3xl font-extrabold text-neutral-900 mt-0.5">
                          $${Number(product.price).toFixed(2)} <span class="text-sm font-semibold text-neutral-400">USD</span>
                        </div>
                      ` : `
                        <span class="text-[11px] uppercase font-bold tracking-wider text-orange-600 block">Venta Especializada</span>
                        <div class="text-2xl font-extrabold text-neutral-900 mt-0.5">
                          Precio bajo cotización
                        </div>
                      `}
                    </div>
                    <div class="text-right">
                      <span class="text-xs font-semibold ${isAvailable ? 'text-emerald-600' : 'text-neutral-500'} flex items-center justify-end gap-1.5">
                        <span class="w-2 h-2 rounded-full ${isAvailable ? 'bg-emerald-500' : 'bg-neutral-400'}"></span>
                        ${stockLabel}
                      </span>
                      <span class="text-[11px] text-neutral-400 mt-0.5 block">Guayaquil &amp; envíos Ecuador</span>
                    </div>
                  </div>

                  ${product.type === 'direct_sale' ? `
                    <div class="space-y-4 pt-4 border-t border-neutral-200/80">
                      <div class="flex items-center gap-4">
                        <span class="text-xs font-semibold text-neutral-600">Cantidad:</span>
                        <div class="flex items-center border border-neutral-300 rounded-xl overflow-hidden bg-white">
                          <button id="qty-minus-btn" class="px-3.5 py-2 text-sm text-neutral-700 hover:bg-neutral-100 font-bold transition-colors">-</button>
                          <span id="qty-display" class="px-4 py-2 text-sm text-neutral-900 font-bold w-12 text-center">1</span>
                          <button id="qty-plus-btn" class="px-3.5 py-2 text-sm text-neutral-700 hover:bg-neutral-100 font-bold transition-colors">+</button>
                        </div>
                      </div>

                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button id="add-to-cart-main-btn" class="w-full py-3.5 px-4 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2">
                          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                          <span>Agregar al carrito</span>
                        </button>
                        <button id="buy-now-btn" class="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-red-600/20 transition-all">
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
                        <button id="product-advisor-btn" class="w-full py-3.5 px-4 rounded-xl bg-white hover:bg-neutral-100 text-neutral-900 font-bold text-xs sm:text-sm border border-neutral-300 transition-colors">
                          Hablar con un asesor
                        </button>
                      </div>
                    </div>
                  `}

                  <button id="product-whatsapp-btn" class="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-emerald-50 border border-neutral-200 hover:border-emerald-300 text-emerald-700 font-semibold text-xs transition-all flex items-center justify-center gap-2">
                    <svg class="w-4 h-4 fill-emerald-600" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2z"/></svg>
                    <span>Consultar este producto por WhatsApp</span>
                  </button>
                </div>

                <!-- Tech Sheet Strip -->
                <div class="p-4 rounded-2xl bg-white border border-neutral-200 flex items-center justify-between gap-4">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                    </div>
                    <div>
                      <h4 class="text-xs font-bold text-neutral-900">Documentación Técnica</h4>
                      <p class="text-[11px] text-neutral-500">Especificaciones certificadas del fabricante</p>
                    </div>
                  </div>
                  <button id="open-tech-sheet-btn" class="px-4 py-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-900 hover:text-white font-bold text-xs transition-colors flex items-center gap-1.5 whitespace-nowrap">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                    <span>Ficha técnica</span>
                  </button>
                </div>

              </div>
            </div>
          </div>
        </section>

        <!-- Soft Slate Technical Specs & Features Section -->
        <section class="bg-[#eef1f6] text-neutral-900 py-14 sm:py-16 border-y border-neutral-200/70">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            
            ${product.description ? `
              <div class="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/80 space-y-3">
                <h3 class="text-xs font-bold uppercase tracking-widest text-red-600">Descripción General</h3>
                <p class="text-sm text-neutral-600 leading-relaxed max-w-4xl">${product.description}</p>
              </div>
            ` : ''}

            ${(features.length > 0 || applications.length > 0) ? `
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                ${features.length > 0 ? `
                  <div class="p-6 sm:p-7 rounded-2xl bg-white border border-neutral-200/80 space-y-4">
                    <h3 class="text-xs font-bold uppercase tracking-widest text-neutral-900">Características Principales</h3>
                    <ul class="space-y-2.5 text-xs text-neutral-600">
                      ${features.map(f => `
                        <li class="flex items-start gap-2.5">
                          <span class="text-emerald-600 font-bold mt-0.5">✓</span>
                          <span class="leading-relaxed">${f}</span>
                        </li>
                      `).join('')}
                    </ul>
                  </div>
                ` : ''}

                ${applications.length > 0 ? `
                  <div class="p-6 sm:p-7 rounded-2xl bg-white border border-neutral-200/80 space-y-4">
                    <h3 class="text-xs font-bold uppercase tracking-widest text-neutral-900">Aplicaciones Recomendadas</h3>
                    <div class="flex flex-wrap gap-2">
                      ${applications.map(app => `
                        <span class="px-3.5 py-2 rounded-xl bg-[#f5f7fa] border border-neutral-200/70 text-xs font-medium text-neutral-700">${app}</span>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}
              </div>
            ` : ''}

            ${specifications.length > 0 ? `
              <div class="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/80 space-y-4">
                <h3 class="text-xs font-bold uppercase tracking-widest text-neutral-900">Especificaciones Técnicas Certificadas</h3>
                <div class="overflow-x-auto rounded-xl border border-neutral-200">
                  <table class="w-full text-left text-xs">
                    <tbody class="divide-y divide-neutral-200">
                      ${specifications.map((spec, i) => `
                        <tr class="${i % 2 === 0 ? 'bg-[#f8fafc]' : 'bg-white'}">
                          <td class="py-3 px-5 font-semibold text-neutral-500 w-1/3">${spec.label}</td>
                          <td class="py-3 px-5 text-neutral-900 font-medium">${spec.value}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            ` : ''}

          </div>
        </section>

        <!-- Obsidian Advisor Strip -->
        <section class="bg-[#07090e] text-white py-14">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div class="space-y-1 text-center sm:text-left">
              <h3 class="text-lg font-bold text-white">¿Necesitas ayuda para elegir este producto?</h3>
              <p class="text-xs sm:text-sm text-neutral-400">
                Nuestros ingenieros en Guayaquil pueden asesorarte sobre compatibilidad, dimensionamiento de lazo o normativa aplicable.
              </p>
            </div>
            <button id="callout-advisor-btn" class="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs transition-all flex-shrink-0">
              Hablar con un asesor
            </button>
          </div>
        </section>

        <!-- Related Products (Clean White Grid) -->
        ${related.length > 0 ? `
          <section class="bg-white text-neutral-900 py-16">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <h3 class="text-2xl font-extrabold text-neutral-900 tracking-tight">Productos relacionados</h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                ${related.map(r => `
                  <div class="group rounded-2xl bg-white border border-neutral-200/80 hover:border-neutral-300 p-4 flex flex-col justify-between transition-all hover:shadow-md">
                    <div>
                      <a href="#/producto/${r.id}" class="block rounded-xl bg-[#f4f5f7] aspect-[4/3] p-5 mb-3 flex items-center justify-center">
                        <img src="${r.thumbnail}" alt="${r.name}" class="h-24 w-auto object-contain group-hover:scale-105 transition-transform" />
                      </a>
                      <span class="text-[11px] text-neutral-400 font-medium block">${r.brand}</span>
                      <h4 class="text-sm font-bold text-neutral-900 group-hover:text-red-600 transition-colors line-clamp-2 mt-0.5">${r.name}</h4>
                    </div>
                    <div class="pt-3 flex items-center justify-between">
                      <span class="text-sm font-extrabold text-neutral-900">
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

    const calloutAdvBtn = document.getElementById('callout-advisor-btn');
    if (calloutAdvBtn) {
      calloutAdvBtn.addEventListener('click', () => {
        whatsappWidget.openWithTopic('Necesito asesoría técnica', `Hola, necesito orientación técnica para la selección de: ${product.name}.`);
      });
    }

    const techBtn = document.getElementById('open-tech-sheet-btn');
    if (techBtn) {
      techBtn.addEventListener('click', () => {
        if (product.datasheetUrl && (product.datasheetUrl.startsWith('uploads/') || product.datasheetUrl.startsWith('http'))) {
          window.open(product.datasheetUrl, '_blank');
        } else {
          modals.openTechSheet(product);
        }
      });
    }
  }
};
