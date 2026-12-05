/**
 * ONFIRE - SISTEMA DE MODALES Y DRAWERS INTERACTIVOS (Light / Slate Design)
 * Incluye: Ficha Técnica Oficial, Registro a Capacitación, Drawer de Carrito (con IVA 15%) y Búsqueda Rápida
 */

import { ONFIRE_DATA } from '../data.js';
import { store } from '../store.js';
import { cartStore } from '../cart.js';
import { toast } from './toast.js';

export const modals = {
  // 1. FICHA TÉCNICA MODAL
  openTechSheet(product) {
    if (!product) return;
    const modalId = 'modal-tech-sheet';
    let container = document.getElementById(modalId);
    if (!container) {
      container = document.createElement('div');
      container.id = modalId;
      document.body.appendChild(container);
    }

    const features = product.features || [];
    const specifications = product.specifications || [];
    const applications = product.applications || [];

    container.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-neutral-950/60 backdrop-blur-sm transition-opacity duration-300';
    container.innerHTML = `
      <div class="relative w-full max-w-3xl max-h-[90vh] bg-white border border-neutral-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200 text-neutral-900">
        <!-- Sheet Header Bar -->
        <div class="p-4 sm:px-6 bg-white border-b border-neutral-200 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-red-50 text-red-600 border border-red-200 flex items-center justify-center font-black">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
            </div>
            <div>
              <h3 class="text-sm sm:text-base font-bold text-neutral-900">Ficha Técnica Oficial · ${store.escapeHtml(product.brand)}</h3>
              <p class="text-[11px] text-neutral-500">Documento técnico de especificaciones · OnFire Guayaquil</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button id="tech-sheet-print-btn" class="px-3 py-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-900 text-xs font-semibold text-neutral-700 hover:text-white border border-neutral-200 flex items-center gap-1.5 transition-colors">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4H7v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
              <span>Imprimir / PDF</span>
            </button>
            <button id="tech-sheet-close-btn" class="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
        </div>

        <!-- Sheet Content Body -->
        <div id="printable-tech-sheet" class="p-6 sm:p-8 overflow-y-auto space-y-6 text-neutral-700 text-xs sm:text-sm bg-[#f8fafc]">
          <div class="flex items-start justify-between pb-5 border-b border-neutral-200">
            <div>
              <div class="flex items-center gap-2 mb-1">
                <span class="text-xl font-black text-neutral-900 tracking-wider">ON<span class="text-red-600">FIRE</span></span>
                <span class="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-white text-neutral-600 border border-neutral-200">Canal Técnico Oficial</span>
              </div>
              <p class="text-xs text-neutral-500">Protección y Soluciones Contra Incendios · Guayaquil, Ecuador</p>
            </div>
            <div class="text-right">
              <span class="text-xs font-mono font-bold text-red-600 block">${store.escapeHtml((product.id || '').toUpperCase())}</span>
              <span class="text-[11px] text-neutral-400">Revisión Técnica 2026</span>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div class="md:col-span-1 flex justify-center bg-white p-6 rounded-2xl border border-neutral-200">
              <img src="${store.safeUrl(product.thumbnail, 'assets/images/prod-dod-220.svg')}" alt="${store.escapeHtml(product.name)}" class="max-h-44 w-auto object-contain" />
            </div>
            <div class="md:col-span-2 space-y-3">
              <div class="flex items-center gap-2">
                <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-200">${store.escapeHtml(product.brand)}</span>
                <span class="text-xs text-neutral-500">${store.escapeHtml(product.categoryName || product.category)}</span>
              </div>
              <h2 class="text-lg sm:text-xl font-black text-neutral-900 leading-tight">${store.escapeHtml(product.name)}</h2>
              <p class="text-neutral-600 text-xs sm:text-sm leading-relaxed">${store.escapeHtml(product.description)}</p>
            </div>
          </div>

          ${features.length > 0 ? `
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3 flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-red-500"></span>
                Características Principales
              </h4>
              <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                ${features.map(f => `
                  <li class="flex items-start gap-2 bg-white p-2.5 rounded-xl border border-neutral-200">
                    <span class="text-emerald-600 font-bold">✓</span>
                    <span class="text-neutral-700 leading-snug">${store.escapeHtml(f)}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : ''}

          ${specifications.length > 0 ? `
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3 flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-orange-500"></span>
                Especificaciones Técnicas Certificadas
              </h4>
              <div class="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
                <table class="w-full text-left text-xs">
                  <tbody>
                    ${specifications.map((spec, i) => `
                      <tr class="${i % 2 === 0 ? 'bg-[#f8fafc]' : 'bg-white'} border-b border-neutral-100 last:border-0">
                        <td class="py-2.5 px-4 font-semibold text-neutral-500 w-1/3">${store.escapeHtml(spec.label)}</td>
                        <td class="py-2.5 px-4 text-neutral-900 font-medium">${store.escapeHtml(spec.value)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          ` : ''}

          ${applications.length > 0 ? `
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2 flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-blue-500"></span>
                Aplicaciones Recomendadas
              </h4>
              <div class="flex flex-wrap gap-2">
                ${applications.map(app => `
                  <span class="text-xs px-3 py-1.5 rounded-lg bg-white text-neutral-700 border border-neutral-200">${store.escapeHtml(app)}</span>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <div class="pt-4 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 gap-2">
            <span>Suministrado y respaldado por OnFire · Guayaquil, Ecuador</span>
            <span>Canal comercial: ${ONFIRE_DATA.company.email} · ${ONFIRE_DATA.company.phone}</span>
          </div>
        </div>
      </div>
    `;

    document.getElementById('tech-sheet-close-btn').addEventListener('click', () => {
      container.remove();
    });
    container.addEventListener('click', (e) => {
      if (e.target === container) container.remove();
    });

    document.getElementById('tech-sheet-print-btn').addEventListener('click', () => {
      window.print();
    });
  },

  // 2. MODAL DE INSCRIPCIÓN A CAPACITACIÓN
  openTrainingModal(training) {
    if (!training) return;
    const modalId = 'modal-training-reg';
    let container = document.getElementById(modalId);
    if (!container) {
      container = document.createElement('div');
      container.id = modalId;
      document.body.appendChild(container);
    }

    container.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-neutral-950/60 backdrop-blur-sm transition-opacity duration-300';
    container.innerHTML = `
      <div class="relative w-full max-w-lg bg-white border border-neutral-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200 text-neutral-900">
        <!-- Header -->
        <div class="p-5 bg-white border-b border-neutral-200 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 border border-orange-200 flex items-center justify-center">
              <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 14.86L4.2 13.6 2 14.8V19c0 2.21 4.48 4 10 4s10-1.79 10-4v-4.2l-2.2-1.2-7.8 4.26z"/></svg>
            </div>
            <div>
              <h3 class="text-base font-bold text-neutral-900">Inscripción a Capacitación</h3>
              <p class="text-xs text-neutral-500">OnFire Capacitaciones y Webinars Técnicos</p>
            </div>
          </div>
          <button id="training-modal-close" class="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        <div id="training-modal-content" class="p-6 overflow-y-auto space-y-4">
          <div class="p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-1.5">
            <span class="text-[10px] font-bold uppercase tracking-wider text-orange-700 px-2 py-0.5 rounded bg-orange-50 border border-orange-200 inline-block">
              ${store.escapeHtml(training.status)}
            </span>
            <h4 class="text-sm font-bold text-neutral-900 leading-snug">${store.escapeHtml(training.title)}</h4>
            <div class="flex flex-wrap items-center gap-3 text-xs text-neutral-500 pt-1">
              <span>📅 ${store.escapeHtml(training.date)}</span>
              <span>⏰ ${store.escapeHtml(training.time)}</span>
              <span>📍 ${store.escapeHtml(training.modality)}</span>
            </div>
          </div>

          <form id="training-reg-form" class="space-y-3.5">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Nombre *</label>
                <input type="text" name="firstName" required placeholder="Ej. Carlos" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Apellido *</label>
                <input type="text" name="lastName" required placeholder="Ej. Morales" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Empresa / Institución</label>
                <input type="text" name="company" placeholder="Ej. ElectroSeguridad Cía. Ltda." class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Cargo *</label>
                <input type="text" name="role" required placeholder="Ej. Ingeniero de Proyectos" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Correo Electrónico *</label>
                <input type="email" name="email" required placeholder="carlos@empresa.ec" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Teléfono / WhatsApp *</label>
                <input type="tel" name="phone" required placeholder="0987654321" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
              </div>
            </div>

            <div class="pt-2">
              <button type="submit" class="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-md shadow-red-600/20 flex items-center justify-center gap-2 transition-all">
                <span>Registrar inscripción</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </button>
              <p class="text-[10px] text-center text-neutral-400 mt-2">
                Recibirás la confirmación y detalles de acceso en tu correo electrónico.
              </p>
            </div>
          </form>
        </div>
      </div>
    `;

    const closeBtn = document.getElementById('training-modal-close');
    closeBtn.addEventListener('click', () => container.remove());
    container.addEventListener('click', (e) => {
      if (e.target === container) container.remove();
    });

    const form = document.getElementById('training-reg-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const regCode = 'INS-2026-' + Math.floor(1000 + Math.random() * 9000);

      const leadData = {
        code: regCode,
        trainingId: training.id,
        trainingTitle: training.title,
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        company: formData.get('company'),
        role: formData.get('role'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        dateSubmitted: new Date().toISOString()
      };
      if (window.store && typeof window.store.registerTraining === 'function') {
        try { await window.store.registerTraining(leadData); } catch (err) {}
      }

      const content = document.getElementById('training-modal-content');
      content.innerHTML = `
        <div class="text-center py-6 space-y-4">
          <div class="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto">
            <svg class="w-8 h-8 fill-none stroke-current" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <div>
            <span class="text-xs font-mono font-bold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              Inscripción #${regCode}
            </span>
            <h3 class="text-xl font-black text-neutral-900 mt-3">¡Inscripción Registrada!</h3>
            <p class="text-xs text-neutral-600 max-w-sm mx-auto mt-1 leading-relaxed">
              Gracias por registrarte, <strong>${store.escapeHtml(leadData.firstName)} ${store.escapeHtml(leadData.lastName)}</strong>. Hemos reservado tu cupo para la capacitación técnica de OnFire.
            </p>
          </div>

          <div class="p-4 rounded-xl bg-[#f8fafc] border border-neutral-200 text-left text-xs space-y-2 max-w-md mx-auto">
            <div class="flex justify-between border-b border-neutral-200 pb-2">
              <span class="text-neutral-500">Actividad:</span>
              <span class="text-neutral-900 font-semibold text-right">${store.escapeHtml(training.title)}</span>
            </div>
            <div class="flex justify-between border-b border-neutral-200 pb-2">
              <span class="text-neutral-500">Fecha y Hora:</span>
              <span class="text-neutral-800">${store.escapeHtml(training.date)} · ${store.escapeHtml(training.time)}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-neutral-500">Modalidad:</span>
              <span class="text-neutral-800">${store.escapeHtml(training.modality)}</span>
            </div>
          </div>

          <div class="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
            <button id="training-done-btn" class="px-5 py-2.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-800 font-semibold text-xs transition-colors">
              Cerrar ventana
            </button>
            <a href="https://wa.me/${ONFIRE_DATA.company.phoneClean}?text=${encodeURIComponent(`Hola OnFire, me acabo de registrar a la capacitación "${training.title}" con el código ${regCode}.`)}" target="_blank" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5">
              <span>Confirmar por WhatsApp</span>
            </a>
          </div>
        </div>
      `;

      document.getElementById('training-done-btn').addEventListener('click', () => container.remove());
      toast.show({
        title: 'Inscripción Confirmada',
        message: `Tu cupo para "${training.title}" está reservado exitosamente.`,
        type: 'success'
      });
    });
  },

  // 3. QUICK CART SIDE DRAWER (Light / Slate Design + IVA 15%)
  openCartDrawer() {
    const drawerId = 'cart-quick-drawer';
    let container = document.getElementById(drawerId);
    if (!container) {
      container = document.createElement('div');
      container.id = drawerId;
      document.body.appendChild(container);
    }

    const state = cartStore.getState();
    const items = state.items;

    container.className = 'fixed inset-0 z-50 flex justify-end bg-neutral-950/50 backdrop-blur-sm transition-opacity duration-300';
    container.innerHTML = `
      <div class="relative w-full max-w-md h-full bg-[#eef1f6] border-l border-neutral-200 shadow-2xl flex flex-col transform transition-transform duration-300 ease-out translate-x-0 text-neutral-900">
        <!-- Drawer Header -->
        <div class="p-4 sm:p-5 bg-white border-b border-neutral-200 flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-red-50 text-red-600 border border-red-200 flex items-center justify-center">
              <svg class="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
            </div>
            <div>
              <h3 class="text-sm font-black text-neutral-900">Carrito de Compra</h3>
              <p class="text-[11px] text-neutral-500">${state.count} ${state.count === 1 ? 'producto' : 'productos'} seleccionados</p>
            </div>
          </div>
          <button id="cart-drawer-close" class="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        <!-- Items List -->
        <div class="flex-1 overflow-y-auto p-4 space-y-3">
          ${items.length === 0 ? `
            <div class="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div class="w-16 h-16 rounded-2xl bg-white border border-neutral-200 flex items-center justify-center text-neutral-400 shadow-xs">
                <svg class="w-8 h-8 fill-none stroke-current" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              </div>
              <p class="text-sm font-bold text-neutral-900">Tu carrito está vacío</p>
              <p class="text-xs text-neutral-500 max-w-xs">Explora nuestro catálogo de equipos y tecnología contra incendios con compra directa.</p>
              <a href="#/productos" id="drawer-browse-btn" class="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition-colors shadow-sm">
                Ver Catálogo de Productos
              </a>
            </div>
          ` : items.map(item => `
            <div class="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
              <div class="w-16 h-16 rounded-xl bg-[#f4f5f7] p-1.5 flex items-center justify-center flex-shrink-0">
                <img src="${store.safeUrl(item.thumbnail, 'assets/images/prod-dod-220.svg')}" alt="${store.escapeHtml(item.name)}" class="w-full h-full object-contain" />
              </div>
              <div class="flex-1 min-w-0">
                <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">${store.escapeHtml(item.brand)}</span>
                <h4 class="text-xs font-bold text-neutral-900 truncate">${store.escapeHtml(item.name)}</h4>
                <div class="text-xs text-red-600 font-extrabold mt-0.5">$${Number(item.price).toFixed(2)} USD</div>
                <div class="flex items-center gap-2 mt-2">
                  <div class="flex items-center border border-neutral-200 rounded-lg overflow-hidden bg-[#f8fafc]">
                    <button class="drawer-qty-dec px-2.5 py-0.5 text-xs text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/60 font-bold" data-id="${store.escapeHtml(item.id)}">-</button>
                    <span class="px-2.5 py-0.5 text-xs text-neutral-900 font-bold">${item.quantity}</span>
                    <button class="drawer-qty-inc px-2.5 py-0.5 text-xs text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/60 font-bold" data-id="${store.escapeHtml(item.id)}">+</button>
                  </div>
                  <button class="drawer-remove-item text-[11px] font-medium text-neutral-400 hover:text-red-600 transition-colors ml-auto" data-id="${store.escapeHtml(item.id)}">
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Drawer Footer Summary -->
        ${items.length > 0 ? `
          <div class="p-4 sm:p-5 bg-white border-t border-neutral-200 space-y-3.5">
            <div class="space-y-1.5 text-xs">
              <div class="flex justify-between text-neutral-500">
                <span>Subtotal:</span>
                <span class="text-neutral-900 font-semibold">$${state.subtotal.toFixed(2)} USD</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Entrega estimada:</span>
                <span class="text-emerald-600 font-semibold">${state.shipping === 0 ? 'Gratis' : '$' + state.shipping.toFixed(2) + ' USD'}</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>IVA (15% Ecuador):</span>
                <span class="text-neutral-900 font-semibold">$${state.taxes.toFixed(2)} USD</span>
              </div>
              <div class="flex justify-between text-sm font-bold text-neutral-900 pt-2.5 border-t border-neutral-100">
                <span>Total estimado:</span>
                <span class="text-red-600 text-base font-black">$${state.total.toFixed(2)} USD</span>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2.5 pt-1">
              <a href="#/carrito" id="drawer-view-cart-btn" class="py-2.5 px-3 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-800 font-bold text-xs text-center border border-neutral-200 transition-colors">
                Ver Carrito
              </a>
              <a href="#/checkout" id="drawer-checkout-btn" class="py-2.5 px-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs text-center shadow-md shadow-red-600/20 transition-all">
                Finalizar Compra
              </a>
            </div>
          </div>
        ` : ''}
      </div>
    `;

    const closeBtn = document.getElementById('cart-drawer-close');
    closeBtn.addEventListener('click', () => container.remove());
    container.addEventListener('click', (e) => {
      if (e.target === container) container.remove();
    });

    container.querySelectorAll('.drawer-qty-dec').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const itm = items.find(i => i.id === id);
        if (itm) {
          cartStore.updateQuantity(id, itm.quantity - 1);
          this.openCartDrawer();
        }
      });
    });

    container.querySelectorAll('.drawer-qty-inc').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const itm = items.find(i => i.id === id);
        if (itm) {
          cartStore.updateQuantity(id, itm.quantity + 1);
          this.openCartDrawer();
        }
      });
    });

    container.querySelectorAll('.drawer-remove-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        cartStore.removeItem(id);
        this.openCartDrawer();
      });
    });

    const viewCartBtn = document.getElementById('drawer-view-cart-btn');
    if (viewCartBtn) viewCartBtn.addEventListener('click', () => container.remove());

    const checkoutBtn = document.getElementById('drawer-checkout-btn');
    if (checkoutBtn) checkoutBtn.addEventListener('click', () => container.remove());

    const browseBtn = document.getElementById('drawer-browse-btn');
    if (browseBtn) browseBtn.addEventListener('click', () => container.remove());
  },

  // 4. MODAL DE BÚSQUEDA RÁPIDA (Light Design + Catálogo en vivo)
  openSearchModal() {
    const modalId = 'modal-quick-search';
    let container = document.getElementById(modalId);
    if (!container) {
      container = document.createElement('div');
      container.id = modalId;
      document.body.appendChild(container);
    }

    container.className = 'fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-neutral-950/60 backdrop-blur-sm transition-opacity duration-300';
    container.innerHTML = `
      <div class="relative w-full max-w-xl bg-white border border-neutral-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200 text-neutral-900">
        <div class="p-4 bg-[#f8fafc] border-b border-neutral-200 flex items-center gap-3">
          <svg class="w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          <input type="text" id="quick-search-input" placeholder="Buscar detectores, centrales, sirenas, aerosoles DSPA..." autofocus class="flex-1 bg-transparent text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none" />
          <button id="quick-search-close" class="text-neutral-500 hover:text-neutral-900 p-1 rounded-lg hover:bg-neutral-200/70 text-xs font-semibold px-2">ESC</button>
        </div>

        <div id="quick-search-results" class="max-h-96 overflow-y-auto p-3 space-y-2 text-xs">
          <p class="text-neutral-400 text-center py-6">Escribe al menos 2 caracteres para buscar en el catálogo y soluciones...</p>
        </div>
      </div>
    `;

    const input = document.getElementById('quick-search-input');
    const resultsContainer = document.getElementById('quick-search-results');
    const closeBtn = document.getElementById('quick-search-close');

    closeBtn.addEventListener('click', () => container.remove());
    container.addEventListener('click', (e) => {
      if (e.target === container) container.remove();
    });

    const handleSearch = () => {
      const query = input.value.trim().toLowerCase();
      if (query.length < 2) {
        resultsContainer.innerHTML = `<p class="text-neutral-400 text-center py-6">Escribe al menos 2 caracteres para buscar en el catálogo y soluciones...</p>`;
        return;
      }

      const products = store.getProducts();
      const matchedProducts = products.filter(p =>
        (p.name || '').toLowerCase().includes(query) ||
        (p.brand || '').toLowerCase().includes(query) ||
        (p.categoryName || p.category || '').toLowerCase().includes(query) ||
        (p.shortDescription || p.shortDesc || p.description || '').toLowerCase().includes(query)
      );

      const matchedSolutions = ONFIRE_DATA.solutions.filter(s =>
        s.title.toLowerCase().includes(query) ||
        s.summary.toLowerCase().includes(query)
      );

      if (matchedProducts.length === 0 && matchedSolutions.length === 0) {
        resultsContainer.innerHTML = `<p class="text-neutral-400 text-center py-6">No se encontraron resultados para "${store.escapeHtml(query)}". Intenta con "Detnov", "DSPA", "humo" o "central".</p>`;
        return;
      }

      resultsContainer.innerHTML = `
        ${matchedProducts.length > 0 ? `
          <div class="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-neutral-400">Productos (${matchedProducts.length})</div>
          ${matchedProducts.map(p => `
            <a href="#/producto/${store.escapeHtml(p.id)}" class="quick-search-item flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#f8fafc] transition-colors">
              <img src="${store.safeUrl(p.thumbnail, 'assets/images/prod-dod-220.svg')}" alt="${store.escapeHtml(p.name)}" class="w-10 h-10 object-contain p-1 rounded-lg bg-[#f4f5f7] border border-neutral-200" />
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2">
                  <span class="text-[10px] font-bold text-red-600">${store.escapeHtml(p.brand)}</span>
                  <span class="text-[10px] text-neutral-400">${store.escapeHtml(p.categoryName || p.category)}</span>
                </div>
                <div class="text-xs font-bold text-neutral-900 truncate">${store.escapeHtml(p.name)}</div>
              </div>
              <div class="text-right">
                <span class="text-xs font-bold ${p.price ? 'text-neutral-900' : 'text-orange-600'}">
                  ${p.price ? '$' + Number(p.price).toFixed(2) : 'Cotización'}
                </span>
              </div>
            </a>
          `).join('')}
        ` : ''}

        ${matchedSolutions.length > 0 ? `
          <div class="px-2 pt-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-neutral-400">Soluciones Especializadas (${matchedSolutions.length})</div>
          ${matchedSolutions.map(s => `
            <a href="#/soluciones" class="quick-search-item flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#f8fafc] transition-colors">
              <div class="w-10 h-10 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center text-red-600 font-bold">
                ⚡
              </div>
              <div class="flex-1 min-w-0">
                <div class="text-xs font-bold text-neutral-900 truncate">${store.escapeHtml(s.title)}</div>
                <div class="text-[11px] text-neutral-500 truncate">${store.escapeHtml(s.tagline)}</div>
              </div>
            </a>
          `).join('')}
        ` : ''}
      `;

      resultsContainer.querySelectorAll('.quick-search-item').forEach(link => {
        link.addEventListener('click', () => container.remove());
      });
    };

    input.addEventListener('input', handleSearch);
    input.focus();
  }
};
