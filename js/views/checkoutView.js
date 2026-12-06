/**
 * ONFIRE - VISTA DE CHECKOUT (/checkout)
 * Flujo por pasos con arquitectura limpia Obsidian / Blanco / Slate
 */

import { ONFIRE_DATA } from '../data.js';
import { cartStore } from '../cart.js';
import { store } from '../store.js';
import { apiClient } from '../api.js';
import { toast } from '../components/toast.js';

export const checkoutView = {
  render() {
    const state = cartStore.getState();
    const items = state.items;

    if (items.length === 0) {
      return `
        <div>
          <section class="bg-[#07090e] text-white pt-28 pb-10">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 class="text-2xl sm:text-3xl font-extrabold">Finalizar Pedido</h1>
            </div>
          </section>
          <section class="bg-[#eef1f6] text-neutral-900 py-20">
            <div class="max-w-md mx-auto px-4 text-center space-y-4 bg-white p-8 rounded-2xl border border-neutral-200/80 shadow-xs">
              <h2 class="text-xl font-extrabold text-neutral-900">No tienes productos en el carrito</h2>
              <p class="text-xs text-neutral-500">Selecciona algún producto del catálogo antes de iniciar el checkout.</p>
              <a href="#/productos" class="inline-block px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs">
                Ir al catálogo
              </a>
            </div>
          </section>
        </div>
      `;
    }

    return `
      <div>
        <!-- Obsidian Header -->
        <section class="bg-[#07090e] text-white pt-28 sm:pt-32 pb-10">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-red-500">Transacción Comercial</span>
              <h1 class="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
                Finalizar Pedido
              </h1>
            </div>
            <a href="#/carrito" class="text-xs font-bold text-neutral-300 hover:text-white transition-colors">
              ← Volver al carrito
            </a>
          </div>
        </section>

        <!-- Clean Cool-Gray Body -->
        <section class="bg-[#eef1f6] text-neutral-900 py-12 sm:py-16">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <form id="checkout-form" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              <!-- Main Checkout Form Steps (8 cols) -->
              <div class="lg:col-span-8 space-y-6">
                
                <!-- Step 1 -->
                <div class="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
                  <div class="flex items-center gap-3 pb-3 border-b border-neutral-100">
                    <span class="w-7 h-7 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-extrabold text-xs">1</span>
                    <div>
                      <h3 class="text-sm font-bold text-neutral-900">Información de Contacto</h3>
                      <p class="text-[11px] text-neutral-500">Datos para notificación del estado del pedido y comisionamiento</p>
                    </div>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Nombre *</label>
                      <input type="text" name="firstName" required placeholder="Ej. Roberto" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Apellido *</label>
                      <input type="text" name="lastName" required placeholder="Ej. Alvarado" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    </div>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Correo Electrónico *</label>
                      <input type="email" name="email" required placeholder="roberto@empresa.ec" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Teléfono Móvil / WhatsApp *</label>
                      <input type="tel" name="phone" required placeholder="0991234567" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    </div>
                  </div>

                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Empresa / Razón Comercial (Opcional)</label>
                    <input type="text" name="company" placeholder="Ej. Constructora del Pacífico S.A." class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                  </div>
                </div>

                <!-- Step 2 -->
                <div class="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
                  <div class="flex items-center gap-3 pb-3 border-b border-neutral-100">
                    <span class="w-7 h-7 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-extrabold text-xs">2</span>
                    <div>
                      <h3 class="text-sm font-bold text-neutral-900">Método de Entrega</h3>
                      <p class="text-[11px] text-neutral-500">Despacho en Guayaquil y cobertura a nivel nacional</p>
                    </div>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label class="delivery-radio-card p-4 rounded-xl border border-red-600 bg-red-50/50 cursor-pointer flex items-start gap-3">
                      <input type="radio" name="deliveryMethod" value="envio" checked class="mt-0.5 text-red-600 focus:ring-0" />
                      <div>
                        <span class="text-xs font-bold text-neutral-900 block">Envío a Dirección</span>
                        <span class="text-[11px] text-neutral-500">Entrega en 24-48 horas hábiles en Guayaquil o courier nacional.</span>
                      </div>
                    </label>
                    <label class="delivery-radio-card p-4 rounded-xl border border-neutral-200 bg-[#f8fafc] cursor-pointer flex items-start gap-3">
                      <input type="radio" name="deliveryMethod" value="retiro" class="mt-0.5 text-red-600 focus:ring-0" />
                      <div>
                        <span class="text-xs font-bold text-neutral-900 block">Retiro en Oficina Guayaquil</span>
                        <span class="text-[11px] text-neutral-500">Av. Costanera C.C. San Antonio · retiro sin costo adicional.</span>
                      </div>
                    </label>
                  </div>

                  <div id="shipping-fields" class="space-y-4 pt-2">
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label class="block text-xs font-semibold text-neutral-700 mb-1">Provincia *</label>
                        <select name="province" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500">
                          <option value="Guayas" selected>Guayas</option>
                          <option value="Pichincha">Pichincha</option>
                          <option value="Azuay">Azuay</option>
                          <option value="Manabí">Manabí</option>
                          <option value="El Oro">El Oro</option>
                          <option value="Otra">Otra provincia</option>
                        </select>
                      </div>
                      <div>
                        <label class="block text-xs font-semibold text-neutral-700 mb-1">Ciudad *</label>
                        <input type="text" name="city" required value="Guayaquil" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500" />
                      </div>
                    </div>

                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Dirección Principal *</label>
                      <input type="text" name="address" required placeholder="Av. Principal y calle secundaria, Edificio / Bodega" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    </div>

                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Referencia de Entrega</label>
                      <input type="text" name="reference" placeholder="Frente al parque empresarial, portón negro..." class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    </div>
                  </div>
                </div>

                <!-- Step 3 -->
                <div class="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
                  <div class="flex items-center gap-3 pb-3 border-b border-neutral-100">
                    <span class="w-7 h-7 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-extrabold text-xs">3</span>
                    <div>
                      <h3 class="text-sm font-bold text-neutral-900">Datos de Facturación Electrónica</h3>
                      <p class="text-[11px] text-neutral-500">Emisión de factura válida ante el SRI Ecuador</p>
                    </div>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Tipo de Documento *</label>
                      <select name="taxDocType" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500">
                        <option value="RUC">RUC</option>
                        <option value="Cedula">Cédula</option>
                        <option value="Pasaporte">Pasaporte</option>
                      </select>
                    </div>
                    <div class="sm:col-span-2">
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Número de Identificación (RUC/CI) *</label>
                      <input type="text" name="taxId" required placeholder="Ej. 099XXXXXXXX001" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    </div>
                  </div>

                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Razón Social o Nombre Completo *</label>
                    <input type="text" name="taxName" required placeholder="Nombre de la empresa o persona natural" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                  </div>
                </div>

                <!-- Step 4 -->
                <div class="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
                  <div class="flex items-center gap-3 pb-3 border-b border-neutral-100">
                    <span class="w-7 h-7 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-extrabold text-xs">4</span>
                    <div>
                      <h3 class="text-sm font-bold text-neutral-900">Método de Pago</h3>
                      <p class="text-[11px] text-neutral-500">Pasarela segura y datos bancarios oficiales</p>
                    </div>
                  </div>

                  <div class="grid grid-cols-2 gap-3">
                    <button type="button" id="tab-payment-card" class="payment-method-btn active p-3 rounded-xl border border-red-600 bg-red-50/70 text-neutral-900 font-bold text-xs flex items-center justify-center gap-2 transition-all">
                      <span>Tarjeta de Crédito / Débito</span>
                    </button>
                    <button type="button" id="tab-payment-bank" class="payment-method-btn p-3 rounded-xl border border-neutral-200 bg-[#f8fafc] text-neutral-600 hover:text-neutral-900 font-semibold text-xs flex items-center justify-center gap-2 transition-all">
                      <span>Transferencia Bancaria</span>
                    </button>
                  </div>

                  <div id="card-payment-panel" class="space-y-4 p-4 rounded-xl bg-[#f8fafc] border border-neutral-200">
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Número de Tarjeta</label>
                      <input type="text" id="card-num-input" maxlength="19" placeholder="4000 1234 5678 9010" class="w-full text-xs font-mono px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-red-500" />
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                      <div>
                        <label class="block text-xs font-semibold text-neutral-700 mb-1">Expiración (MM/AA)</label>
                        <input type="text" maxlength="5" placeholder="12/28" class="w-full text-xs font-mono px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-red-500" />
                      </div>
                      <div>
                        <label class="block text-xs font-semibold text-neutral-700 mb-1">CVV</label>
                        <input type="password" maxlength="4" placeholder="•••" class="w-full text-xs font-mono px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-red-500" />
                      </div>
                    </div>
                    <p class="text-[10px] text-neutral-500">Transacción protegida por protocolo seguro TLS 256-bit.</p>
                  </div>

                  <div id="bank-payment-panel" class="hidden space-y-3 p-4 rounded-xl bg-[#f8fafc] border border-neutral-200 text-xs">
                    <div class="p-3 rounded-lg bg-white border border-neutral-200 space-y-1.5">
                      <span class="text-neutral-900 font-bold block">Transferencia Bancaria Directa</span>
                      <p class="text-neutral-600 leading-relaxed">
                        Al registrar tu pedido te enviaremos los datos bancarios verificados de OnFire Protect por WhatsApp (${ONFIRE_DATA.company.phone}) o por correo desde ${ONFIRE_DATA.company.email}.
                      </p>
                      <p class="text-emerald-600 text-[11px] pt-0.5 font-medium">Si ya realizaste el depósito, adjunta tu comprobante abajo o envíalo a ${ONFIRE_DATA.company.email}.</p>
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Adjuntar comprobante de transferencia (JPG, PNG o PDF - Opcional)</label>
                      <input type="file" id="checkout-receipt-file" accept=".jpg,.jpeg,.png,.webp,.pdf" class="w-full text-xs file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-neutral-900 file:text-white file:font-semibold hover:file:bg-red-600 text-neutral-600" />
                    </div>
                  </div>
                </div>

              </div>

              <!-- Order Summary Sidebar (4 cols) -->
              <div class="lg:col-span-4 rounded-2xl bg-white border border-neutral-200/80 p-6 space-y-5 sticky top-28 shadow-xs">
                <h3 class="text-base font-extrabold text-neutral-900 pb-3 border-b border-neutral-100">
                  Resumen del Pedido
                </h3>

                <div class="space-y-3 max-h-60 overflow-y-auto pr-1">
                  ${items.map(item => `
                    <div class="flex items-center gap-3 text-xs">
                      <img src="${item.thumbnail}" alt="${item.name}" class="w-12 h-12 object-contain rounded-lg bg-[#f4f5f7] p-1 flex-shrink-0" />
                      <div class="flex-1 min-w-0">
                        <h4 class="text-neutral-900 font-bold truncate">${item.name}</h4>
                        <span class="text-neutral-500">${item.quantity} × $${item.price.toFixed(2)} USD</span>
                      </div>
                      <span class="text-neutral-900 font-bold">$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  `).join('')}
                </div>

                <div class="space-y-2.5 pt-3 border-t border-neutral-100 text-xs">
                  <div class="flex justify-between text-neutral-500">
                    <span>Subtotal:</span>
                    <span class="text-neutral-900 font-semibold">$${state.subtotal.toFixed(2)} USD</span>
                  </div>
                  <div class="flex justify-between text-neutral-500">
                    <span>Entrega:</span>
                    <span class="text-emerald-600 font-semibold">${state.shipping === 0 ? 'Gratis' : '$' + state.shipping.toFixed(2) + ' USD'}</span>
                  </div>
                  <div class="flex justify-between text-neutral-500">
                    <span>IVA (15%):</span>
                    <span class="text-neutral-800 font-semibold">$${state.taxes.toFixed(2)} USD</span>
                  </div>
                  <div class="pt-3 border-t border-neutral-100 flex justify-between items-baseline">
                    <span class="text-sm font-bold text-neutral-900">Total Final:</span>
                    <span class="text-2xl font-extrabold text-red-600">$${state.total.toFixed(2)} <span class="text-xs font-normal text-neutral-400">USD</span></span>
                  </div>
                </div>

                <div class="pt-2">
                  <button type="submit" id="submit-checkout-btn" class="w-full py-4 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-sm text-center shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2">
                    <span>Realizar pago</span>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                  </button>
                  <p class="text-[10px] text-center text-neutral-400 mt-2.5">
                    Al confirmar, recibirás la notificación y factura digital.
                  </p>
                </div>
              </div>

            </form>
          </div>
        </section>
      </div>
    `;
  },

  mount() {
    let paymentMethod = 'Tarjeta de Crédito / Débito';

    const stateOnMount = cartStore.getState();
    store.trackEvent('begin_checkout', {
      currency: 'USD',
      value: Number(stateOnMount.total || 0),
      items_count: (stateOnMount.items || []).length
    });

    const addressInput = document.querySelector('#checkout-form input[name="address"]');
    const cityInput = document.querySelector('#checkout-form input[name="city"]');
    const provinceSelect = document.querySelector('#checkout-form select[name="province"]');
    if (addressInput) {
      store.attachGooglePlacesAutocomplete(addressInput, ({ address, city, province }) => {
        if (address) addressInput.value = address;
        if (city && cityInput) cityInput.value = city;
        if (province && provinceSelect) {
          const match = Array.from(provinceSelect.options).find(opt =>
            province.toLowerCase().includes(opt.value.toLowerCase())
          );
          if (match) provinceSelect.value = match.value;
        }
      });
    }

    const cardTab = document.getElementById('tab-payment-card');
    const bankTab = document.getElementById('tab-payment-bank');
    const cardPanel = document.getElementById('card-payment-panel');
    const bankPanel = document.getElementById('bank-payment-panel');

    if (cardTab && bankTab && cardPanel && bankPanel) {
      cardTab.addEventListener('click', () => {
        paymentMethod = 'Tarjeta de Crédito / Débito';
        cardTab.className = 'payment-method-btn active p-3 rounded-xl border border-red-600 bg-red-50/70 text-neutral-900 font-bold text-xs flex items-center justify-center gap-2 transition-all';
        bankTab.className = 'payment-method-btn p-3 rounded-xl border border-neutral-200 bg-[#f8fafc] text-neutral-600 hover:text-neutral-900 font-semibold text-xs flex items-center justify-center gap-2 transition-all';
        cardPanel.classList.remove('hidden');
        bankPanel.classList.add('hidden');
      });

      bankTab.addEventListener('click', () => {
        paymentMethod = 'Transferencia Bancaria Directa';
        bankTab.className = 'payment-method-btn active p-3 rounded-xl border border-red-600 bg-red-50/70 text-neutral-900 font-bold text-xs flex items-center justify-center gap-2 transition-all';
        cardTab.className = 'payment-method-btn p-3 rounded-xl border border-neutral-200 bg-[#f8fafc] text-neutral-600 hover:text-neutral-900 font-semibold text-xs flex items-center justify-center gap-2 transition-all';
        bankPanel.classList.remove('hidden');
        cardPanel.classList.add('hidden');
      });
    }

    const form = document.getElementById('checkout-form');
    const submitBtn = document.getElementById('submit-checkout-btn');

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `
            <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg>
            <span>Procesando pedido...</span>
          `;
        }

        let receiptUrl = null;
        const receiptInput = document.getElementById('checkout-receipt-file');
        if (receiptInput && receiptInput.files && receiptInput.files[0]) {
          try {
            const up = await store.uploadFile(receiptInput.files[0], 'receipts');
            if (up && up.url) receiptUrl = up.url;
          } catch (err) {
            toast.show({
              title: 'Comprobante inválido',
              message: err.message || 'No se pudo subir el comprobante.',
              type: 'error'
            });
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = 'Realizar pago';
            }
            return;
          }
        }

        const state = cartStore.getState();
        const baseOrderData = {
          customer: {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            company: formData.get('company')
          },
          shipping: {
            method: formData.get('deliveryMethod'),
            province: formData.get('province'),
            city: formData.get('city'),
            address: formData.get('address'),
            reference: formData.get('reference')
          },
          tax: {
            type: formData.get('taxDocType'),
            id: formData.get('taxId'),
            name: formData.get('taxName')
          },
          paymentMethod: paymentMethod,
          receiptUrl: receiptUrl,
          items: state.items,
          subtotal: state.subtotal,
          shippingCost: state.shipping,
          taxes: state.taxes,
          total: state.total
        };

        // Si eligió Tarjeta y PayPhone está configurado en Hostinger, redirigir a la pasarela oficial
        if (store.isBackendMode && paymentMethod.toLowerCase().includes('tarjeta')) {
          try {
            const ppStatus = await apiClient.get('payphone.php?action=public_status');
            if (ppStatus && ppStatus.configured) {
              const prep = await apiClient.post('payphone.php?action=prepare', baseOrderData);
              if (prep && prep.payUrl) {
                if (prep.order) cartStore.saveOrder(prep.order);
                window.location.href = prep.payUrl;
                return;
              }
            }
          } catch (err) {
            toast.show({
              title: 'Error con PayPhone',
              message: err.message || 'No se pudo iniciar el pago con tarjeta.',
              type: 'error'
            });
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = 'Realizar pago';
            }
            return;
          }
        }

        setTimeout(() => {
          const orderNumber = 'ONF-' + Math.floor(1000 + Math.random() * 9000);
          const orderData = {
            orderNumber: orderNumber,
            date: new Date().toLocaleDateString('es-EC', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
            ...baseOrderData
          };

          cartStore.saveOrder(orderData);
          store.addOrder(orderData);
          store.trackEvent('purchase', {
            transaction_id: orderNumber,
            currency: 'USD',
            value: Number(orderData.total || 0)
          });
          cartStore.clearCart();

          window.location.hash = '#/confirmacion';
        }, 600);
      });
    }
  }
};
