/**
 * ONFIRE - VISTA DE CONFIRMACIÓN DE COMPRA (/confirmacion)
 * Diseño pulcro Obsidian / Blanco / Slate
 */

import { cartStore } from '../cart.js';
import { store } from '../store.js';
import { apiClient } from '../api.js';
import { toast } from '../components/toast.js';
import { ONFIRE_DATA } from '../data.js';

export const confirmationView = {
  render() {
    const order = cartStore.getLastOrder() || {
      orderNumber: 'ONF-0001',
      date: new Date().toLocaleDateString('es-EC', { year: 'numeric', month: 'long', day: 'numeric' }),
      customer: { firstName: 'Cliente', lastName: 'OnFire', email: 'cliente@empresa.ec', phone: '+593 98 765 4321' },
      shipping: { method: 'envio', province: 'Guayas', city: 'Guayaquil', address: 'Av. Juan Tanca Marengo' },
      paymentMethod: 'Tarjeta de Crédito / Débito',
      items: [
        { name: 'Detector Óptico de Humo Direccionable DOD-220', brand: 'Detnov', price: 68.50, quantity: 2 }
      ],
      subtotal: 137.00,
      shippingCost: 5.00,
      taxes: 20.55,
      total: 162.55
    };

    return `
      <div>
        <section class="bg-[#07090e] text-white pt-28 pb-10">
          <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span class="text-xs font-bold uppercase tracking-widest text-emerald-400">Confirmación de Pedido</span>
          </div>
        </section>

        <section class="bg-[#eef1f6] text-neutral-900 py-12 sm:py-16">
          <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            
            <div class="p-8 sm:p-10 rounded-2xl bg-white border border-neutral-200/80 shadow-xs text-center space-y-4">
              <div class="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <svg class="w-8 h-8 fill-none stroke-current" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
              </div>

              <div class="space-y-2">
                <span class="inline-block px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-mono text-xs font-bold">
                  Pedido #${order.orderNumber}
                </span>
                <h1 class="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
                  ¡Pedido recibido!
                </h1>
                <p class="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                  Gracias por comprar en OnFire. Hemos recibido correctamente tu pedido y nuestro equipo en Guayaquil está procesando el despacho.
                </p>
              </div>

              <div class="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a href="#/productos" class="w-full sm:w-auto px-6 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs transition-colors">
                  Seguir comprando
                </a>
                <a href="https://wa.me/${ONFIRE_DATA.company.phoneClean}?text=${encodeURIComponent(`Hola OnFire Ecuador, acabo de realizar el pedido #${order.orderNumber} por la página web.`)}" target="_blank" class="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2">
                  <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2z"/></svg>
                  <span>Contactar por WhatsApp</span>
                </a>
              </div>
            </div>

            <div class="rounded-2xl bg-white border border-neutral-200/80 p-6 sm:p-8 space-y-6 shadow-xs">
              <div class="flex items-center justify-between pb-4 border-b border-neutral-100">
                <div>
                  <h3 class="text-sm font-bold text-neutral-900">Detalle de la Transacción</h3>
                  <p class="text-xs text-neutral-500">Fecha: ${order.date}</p>
                </div>
                <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#f5f7fa] text-neutral-700 border border-neutral-200">
                  ${order.paymentMethod}
                </span>
              </div>

              <div class="space-y-3">
                <h4 class="text-[11px] font-bold uppercase tracking-widest text-neutral-400">Equipos Comprados</h4>
                <div class="divide-y divide-neutral-100">
                  ${order.items.map(item => `
                    <div class="py-3 flex items-center justify-between text-xs">
                      <div>
                        <span class="font-bold text-neutral-900 block">${item.name}</span>
                        <span class="text-neutral-500">${item.brand} · Cantidad: ${item.quantity}</span>
                      </div>
                      <span class="text-neutral-900 font-bold">$${(item.price * item.quantity).toFixed(2)} USD</span>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div class="pt-4 border-t border-neutral-100 space-y-2 text-xs">
                <div class="flex justify-between text-neutral-500">
                  <span>Subtotal:</span>
                  <span class="text-neutral-900 font-semibold">$${order.subtotal.toFixed(2)} USD</span>
                </div>
                <div class="flex justify-between text-neutral-500">
                  <span>Costo de entrega:</span>
                  <span class="text-emerald-600 font-semibold">${order.shippingCost === 0 ? 'Gratis' : '$' + order.shippingCost.toFixed(2) + ' USD'}</span>
                </div>
                <div class="flex justify-between text-neutral-500">
                  <span>IVA (15%):</span>
                  <span class="text-neutral-800 font-semibold">$${order.taxes.toFixed(2)} USD</span>
                </div>
                <div class="pt-3 border-t border-neutral-100 flex justify-between items-baseline text-sm font-bold text-neutral-900">
                  <span>Total Pagado:</span>
                  <span class="text-2xl font-extrabold text-red-600">$${order.total.toFixed(2)} <span class="text-xs font-normal text-neutral-400">USD</span></span>
                </div>
              </div>

              <div class="pt-4 border-t border-neutral-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div class="p-4 rounded-xl bg-[#f8fafc] border border-neutral-200/80 space-y-1">
                  <span class="text-[10px] uppercase font-bold text-neutral-400 block">Cliente</span>
                  <p class="text-neutral-900 font-semibold">${order.customer.firstName} ${order.customer.lastName}</p>
                  <p class="text-neutral-600">${order.customer.email}</p>
                  <p class="text-neutral-600">${order.customer.phone}</p>
                </div>
                <div class="p-4 rounded-xl bg-[#f8fafc] border border-neutral-200/80 space-y-1">
                  <span class="text-[10px] uppercase font-bold text-neutral-400 block">Destino de Entrega</span>
                  <p class="text-neutral-900 font-semibold">${order.shipping.city}, ${order.shipping.province}</p>
                  <p class="text-neutral-600">${order.shipping.address}</p>
                  <p class="text-neutral-500 text-[11px]">${order.shipping.reference || 'Sin referencia adicional'}</p>
                </div>
              </div>

            </div>

          </div>
        </section>
      </div>
    `;
  },

  async mount(params = {}) {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const searchParams = new URLSearchParams(window.location.search);
    const ppId = params.id || searchParams.get('id');
    const clientTxId = params.clientTransactionId || searchParams.get('clientTransactionId');

    if (store.isBackendMode && ppId && clientTxId) {
      try {
        const res = await apiClient.post('payphone.php?action=confirm', {
          id: Number(ppId),
          clientTransactionId: clientTxId
        });
        if (res && res.order) {
          cartStore.saveOrder(res.order);
        }
        if (res && res.approved) {
          cartStore.clearCart();
          toast.show({
            title: 'Pago aprobado por PayPhone',
            message: `Pedido #${clientTxId} confirmado correctamente.`,
            type: 'success'
          });
        } else {
          toast.show({
            title: 'Pago pendiente o cancelado',
            message: `Estado PayPhone: ${res?.transactionStatus || 'No aprobado'}`,
            type: 'info'
          });
        }
        await store.hydrateFromBackend();
      } catch (err) {
        toast.show({
          title: 'Error confirmando PayPhone',
          message: err.message || 'Verifica el estado del pedido.',
          type: 'error'
        });
      }
    }
  }
};
