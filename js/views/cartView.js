/**
 * ONFIRE - VISTA COMPLETA DEL CARRITO DE COMPRAS (/carrito)
 * Diseño pulcro Obsidian / Blanco / Slate
 */

import { cartStore } from '../cart.js';
import { toast } from '../components/toast.js';

export const cartView = {
  render() {
    const state = cartStore.getState();
    const items = state.items;

    return `
      <div>
        <!-- Obsidian Header Bar -->
        <section class="bg-[#07090e] text-white pt-28 sm:pt-32 pb-10">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-red-500">Proceso Comercial</span>
              <h1 class="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
                Carrito de Compra
              </h1>
            </div>
            <a href="#/productos" class="text-xs font-bold text-neutral-300 hover:text-white transition-colors">
              ← Continuar comprando
            </a>
          </div>
        </section>

        <!-- Clean Cool-Gray Body -->
        <section class="bg-[#eef1f6] text-neutral-900 py-14 min-h-[55vh]">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            ${items.length === 0 ? `
              <div class="py-16 p-8 rounded-2xl bg-white border border-neutral-200/80 text-center space-y-4 max-w-lg mx-auto shadow-xs">
                <div class="w-16 h-16 rounded-2xl bg-[#f4f5f7] flex items-center justify-center text-neutral-500 mx-auto">
                  <svg class="w-8 h-8 fill-none stroke-current" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                </div>
                <h2 class="text-xl font-extrabold text-neutral-900">Tu carrito de compras está vacío</h2>
                <p class="text-xs text-neutral-500 leading-relaxed max-w-sm mx-auto">
                  Explora los equipos y dispositivos disponibles para compra directa en nuestro catálogo online.
                </p>
                <div class="pt-2">
                  <a href="#/productos" class="inline-flex px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-xs shadow-md shadow-red-600/20 transition-all">
                    Explorar catálogo de productos
                  </a>
                </div>
              </div>
            ` : `
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                <div class="lg:col-span-8 space-y-4">
                  <div class="rounded-2xl bg-white border border-neutral-200/80 overflow-hidden shadow-xs">
                    <div class="p-4 bg-[#f8fafc] border-b border-neutral-200/80 text-xs font-bold text-neutral-500 uppercase tracking-wider grid grid-cols-12 gap-4">
                      <div class="col-span-6 sm:col-span-7">Producto</div>
                      <div class="col-span-3 sm:col-span-3 text-center">Cantidad</div>
                      <div class="col-span-3 sm:col-span-2 text-right">Subtotal</div>
                    </div>

                    <div class="divide-y divide-neutral-100">
                      ${items.map(item => `
                        <div class="p-4 sm:p-5 flex flex-col sm:grid sm:grid-cols-12 gap-4 items-center">
                          <div class="col-span-6 sm:col-span-7 flex items-center gap-3.5 w-full">
                            <img src="${item.thumbnail}" alt="${item.name}" class="w-16 h-16 object-contain rounded-xl bg-[#f4f5f7] p-1.5 flex-shrink-0" />
                            <div class="min-w-0">
                              <span class="text-[10px] font-bold text-neutral-400 uppercase">${item.brand}</span>
                              <h3 class="text-xs sm:text-sm font-bold text-neutral-900 truncate leading-snug">
                                <a href="#/producto/${item.id}" class="hover:text-red-600 transition-colors">${item.name}</a>
                              </h3>
                              <div class="text-xs text-neutral-500 mt-0.5">$${item.price.toFixed(2)} USD c/u</div>
                              <button class="cart-remove-item text-[11px] text-neutral-400 hover:text-red-600 transition-colors mt-1 block sm:hidden" data-id="${item.id}">
                                Eliminar del pedido
                              </button>
                            </div>
                          </div>

                          <div class="col-span-3 sm:col-span-3 flex sm:justify-center items-center gap-2 w-full sm:w-auto">
                            <div class="flex items-center border border-neutral-200 rounded-xl overflow-hidden bg-[#f8fafc]">
                              <button class="cart-qty-dec px-3 py-1.5 text-xs text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/60 font-bold" data-id="${item.id}">-</button>
                              <span class="px-3.5 py-1.5 text-xs text-neutral-900 font-bold">${item.quantity}</span>
                              <button class="cart-qty-inc px-3 py-1.5 text-xs text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/60 font-bold" data-id="${item.id}">+</button>
                            </div>
                            <button class="cart-remove-item text-neutral-400 hover:text-red-600 p-1.5 hidden sm:block" data-id="${item.id}" title="Eliminar">
                              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                            </button>
                          </div>

                          <div class="col-span-3 sm:col-span-2 text-right w-full sm:w-auto">
                            <span class="text-sm sm:text-base font-extrabold text-neutral-900">$${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        </div>
                      `).join('')}
                    </div>
                  </div>

                  <div class="p-4 rounded-xl bg-white border border-neutral-200/80 text-xs text-neutral-600 flex flex-wrap items-center justify-between gap-3">
                    <span>✓ Garantía oficial contra defectos de fábrica</span>
                    <span>✓ Facturación electrónica con RUC / Cédula</span>
                  </div>
                </div>

                <div class="lg:col-span-4 rounded-2xl bg-white border border-neutral-200/80 p-6 space-y-5 sticky top-28 shadow-xs">
                  <h3 class="text-base font-extrabold text-neutral-900 pb-3 border-b border-neutral-100">
                    Resumen del Pedido
                  </h3>

                  <div class="space-y-3 text-xs">
                    <div class="flex justify-between text-neutral-500">
                      <span>Subtotal productos (${state.count}):</span>
                      <span class="text-neutral-900 font-semibold">$${state.subtotal.toFixed(2)} USD</span>
                    </div>

                    <div class="flex justify-between text-neutral-500">
                      <span>Entrega (Guayaquil / Ecuador):</span>
                      <span class="text-emerald-600 font-semibold">${state.shipping === 0 ? 'Gratis' : '$' + state.shipping.toFixed(2) + ' USD'}</span>
                    </div>

                    <div class="flex justify-between text-neutral-500">
                      <span>IVA estimado (15% Ecuador):</span>
                      <span class="text-neutral-800 font-semibold">$${state.taxes.toFixed(2)} USD</span>
                    </div>

                    <div class="pt-3 border-t border-neutral-100 flex justify-between items-baseline">
                      <span class="text-sm font-bold text-neutral-900">Total a Pagar:</span>
                      <span class="text-2xl font-extrabold text-red-600">$${state.total.toFixed(2)} <span class="text-xs font-normal text-neutral-400">USD</span></span>
                    </div>
                  </div>

                  <div class="space-y-2.5 pt-2">
                    <a href="#/checkout" class="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm text-center shadow-md shadow-red-600/20 flex items-center justify-center gap-2 transition-all">
                      <span>Finalizar compra</span>
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                    </a>
                    <a href="#/productos" class="block w-full py-2.5 px-4 rounded-xl bg-[#f5f7fa] hover:bg-neutral-200/70 text-neutral-700 text-xs font-semibold text-center transition-colors">
                      Continuar comprando
                    </a>
                  </div>
                </div>

              </div>
            `}
          </div>
        </section>
      </div>
    `;
  },

  mount() {
    const items = cartStore.getItems();

    const refreshView = () => {
      const content = document.getElementById('view-content');
      if (content) {
        content.innerHTML = this.render();
        this.mount();
      }
    };

    document.querySelectorAll('.cart-qty-inc').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const itm = items.find(i => i.id === id);
        if (itm) {
          cartStore.updateQuantity(id, itm.quantity + 1);
          refreshView();
        }
      });
    });

    document.querySelectorAll('.cart-qty-dec').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const itm = items.find(i => i.id === id);
        if (itm) {
          cartStore.updateQuantity(id, itm.quantity - 1);
          refreshView();
        }
      });
    });

    document.querySelectorAll('.cart-remove-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        cartStore.removeItem(id);
        toast.show({
          title: 'Producto eliminado',
          message: 'Se actualizó tu carrito de compras.',
          type: 'info'
        });
        refreshView();
      });
    });
  }
};
