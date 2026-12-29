/**
 * ONFIRE - VISTA DE CHECKOUT (/checkout)
 * Flujo por pasos con arquitectura limpia Obsidian / Blanco / Slate
 */

import { ONFIRE_DATA } from '../data.js';
import { cartStore } from '../cart.js';
import { store } from '../store.js';
import { apiClient } from '../api.js';
import { authValidators } from '../authValidation.js';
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
            <form id="checkout-form" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" novalidate>
              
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
                      <input type="text" name="firstName" maxlength="60" required placeholder="Ej. Roberto" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                      <p data-err-for="firstName" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Apellido *</label>
                      <input type="text" name="lastName" maxlength="60" required placeholder="Ej. Alvarado" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                      <p data-err-for="lastName" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                    </div>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Correo Electrónico *</label>
                      <input type="email" name="email" maxlength="190" required placeholder="roberto@empresa.ec" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                      <p data-err-for="email" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Teléfono Móvil / WhatsApp *</label>
                      <input type="tel" name="phone" maxlength="20" required placeholder="0991234567" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                      <p data-err-for="phone" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                    </div>
                  </div>

                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Empresa / Razón Comercial (Opcional)</label>
                    <input type="text" name="company" maxlength="120" placeholder="Ej. Constructora del Pacífico S.A." class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="company" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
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
                        <span class="text-[11px] text-neutral-500">Mucho Lote 2, C.C. San Antonio Local 29 · retiro sin costo adicional.</span>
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
                        <input type="text" name="city" maxlength="80" required value="Guayaquil" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500" />
                        <p data-err-for="city" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                      </div>
                    </div>

                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Dirección Principal *</label>
                      <input type="text" name="address" maxlength="200" required placeholder="Av. Principal y calle secundaria, Edificio / Bodega" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                      <p data-err-for="address" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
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
                      <h3 class="text-sm font-bold text-neutral-900">Datos de Facturación</h3>
                      <p class="text-[11px] text-neutral-500">Información fiscal para tu factura comercial (RUC, Cédula o Pasaporte)</p>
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
                      <input type="text" name="taxId" maxlength="20" required placeholder="Ej. 099XXXXXXXX001" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                      <p data-err-for="taxId" class="hidden mt-1 text-[11px] font-medium"></p>
                    </div>
                  </div>

                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Razón Social o Nombre Completo *</label>
                    <input type="text" name="taxName" maxlength="120" required placeholder="Nombre de la empresa o persona natural" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="taxName" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                </div>

                <!-- Step 4 -->
                <div class="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
                  <div class="flex items-center gap-3 pb-3 border-b border-neutral-100">
                    <span class="w-7 h-7 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-extrabold text-xs">4</span>
                    <div>
                      <h3 class="text-sm font-bold text-neutral-900">Método de Pago</h3>
                      <p class="text-[11px] text-neutral-500">Elige pago en línea con tarjeta vía PayPhone o transferencia bancaria directa</p>
                    </div>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button type="button" id="tab-payment-bank" class="payment-method-btn active p-3 rounded-xl border border-red-600 bg-red-50/70 text-neutral-900 font-bold text-xs flex items-center justify-center gap-2 transition-all">
                      <span>🏦 Transferencia Bancaria Directa</span>
                    </button>
                    <button type="button" id="tab-payment-card" class="payment-method-btn p-3 rounded-xl border border-neutral-200 bg-[#f8fafc] text-neutral-600 hover:text-neutral-900 font-semibold text-xs flex items-center justify-center gap-2 transition-all">
                      <span>💳 Tarjeta / PayPhone Ecuador</span>
                    </button>
                  </div>

                  <div id="bank-payment-panel" class="space-y-3 p-4 rounded-xl bg-[#f8fafc] border border-neutral-200 text-xs">
                    <div class="p-3 rounded-lg bg-white border border-neutral-200 space-y-1.5">
                      <span class="text-neutral-900 font-bold block">Transferencia Bancaria Directa</span>
                      <p class="text-neutral-600 leading-relaxed">
                        Al registrar tu pedido te enviaremos los datos bancarios verificados de OnFire Protect por WhatsApp (${ONFIRE_DATA.company.phone}) o por correo desde ${ONFIRE_DATA.company.email}.
                      </p>
                      <p class="text-emerald-600 text-[11px] pt-0.5 font-medium">Si ya realizaste la transferencia o depósito, adjunta tu comprobante abajo o envíalo a ${ONFIRE_DATA.company.email}.</p>
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Adjuntar comprobante de transferencia (JPG, PNG o PDF - Opcional)</label>
                      <input type="file" id="checkout-receipt-file" accept=".jpg,.jpeg,.png,.webp,.pdf" class="w-full text-xs file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-neutral-900 file:text-white file:font-semibold hover:file:bg-red-600 text-neutral-600" />
                      <p id="chk-receipt-error" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                    </div>
                  </div>

                  <div id="card-payment-panel" class="hidden space-y-3 p-4 rounded-xl bg-[#f8fafc] border border-neutral-200 text-xs">
                    <div class="p-3 rounded-lg bg-white border border-neutral-200 space-y-1.5">
                      <div class="flex items-center justify-between gap-2">
                        <span class="text-neutral-900 font-bold">Pago Seguro con PayPhone Ecuador</span>
                        <span id="payphone-live-badge" class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600">Verificando pasarela...</span>
                      </div>
                      <p class="text-neutral-600 leading-relaxed">
                        Acepta tarjetas <strong>Visa, Mastercard, Diners y Discover</strong> o saldo PayPhone. Al confirmar el pedido serás redirigido de forma segura a la pasarela oficial de PayPhone.
                      </p>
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
                    <span id="checkout-shipping-cost" class="text-emerald-600 font-semibold">${state.shipping === 0 ? 'Gratis' : '$' + state.shipping.toFixed(2) + ' USD'}</span>
                  </div>
                  <div class="flex justify-between text-neutral-500">
                    <span>IVA (15%):</span>
                    <span class="text-neutral-800 font-semibold">$${state.taxes.toFixed(2)} USD</span>
                  </div>
                  <div class="pt-3 border-t border-neutral-100 flex justify-between items-baseline">
                    <span class="text-sm font-bold text-neutral-900">Total Final:</span>
                    <span id="checkout-total-amount" class="text-2xl font-extrabold text-red-600">$${state.total.toFixed(2)} <span class="text-xs font-normal text-neutral-400">USD</span></span>
                  </div>
                </div>

                <div class="pt-2">
                  <button type="submit" id="submit-checkout-btn" class="w-full py-4 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-sm text-center shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2">
                    <span>Confirmar pedido</span>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                  </button>
                  <p class="text-[10px] text-center text-neutral-400 mt-2.5">
                    Al confirmar, recibirás el resumen del pedido y los datos para completar la transferencia.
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
    let paymentMethod = 'Transferencia Bancaria Directa';
    let payphoneConfigured = false;
    if (store.isBackendMode) {
      apiClient.get('payphone.php?action=public_status').then(res => {
        payphoneConfigured = !!(res && res.configured);
        const badge = document.getElementById('payphone-live-badge');
        if (badge) {
          badge.textContent = payphoneConfigured
            ? (res.mode === 'production' ? 'Activo · Producción' : 'Activo · Pruebas')
            : 'Pendiente Token en Admin';
          badge.className = payphoneConfigured
            ? 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200'
            : 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200';
        }
      }).catch(() => {});
    }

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
    const shippingFieldsBox = document.getElementById('shipping-fields');
    const receiptInputEl = document.getElementById('checkout-receipt-file');
    const receiptErrEl = document.getElementById('chk-receipt-error');

    const setFieldErr = (name, msg = '', okMsg = '') => {
      const input = form?.querySelector(`[name="${name}"]`);
      const errEl = form?.querySelector(`[data-err-for="${name}"]`);
      if (input) {
        input.classList.remove('border-neutral-200', 'border-red-500', 'border-emerald-500', 'bg-red-50/40');
        input.classList.add(msg ? 'border-red-500' : (okMsg ? 'border-emerald-500' : 'border-neutral-200'));
      }
      if (errEl) {
        if (msg) {
          errEl.className = 'mt-1 text-[11px] font-medium text-red-600';
          errEl.textContent = msg;
        } else if (okMsg) {
          errEl.className = 'mt-1 text-[11px] font-medium text-emerald-700';
          errEl.textContent = okMsg;
        } else {
          errEl.className = 'hidden mt-1 text-[11px] font-medium text-red-600';
          errEl.textContent = '';
        }
      }
    };

    // Prellenar datos del usuario autenticado si están disponibles
    const currentUser = store.getCurrentUser();
    if (form && currentUser) {
      const nameParts = String(currentUser.name || '').trim().split(/\s+/);
      const fn = form.querySelector('[name="firstName"]');
      const ln = form.querySelector('[name="lastName"]');
      const em = form.querySelector('[name="email"]');
      const ph = form.querySelector('[name="phone"]');
      const co = form.querySelector('[name="company"]');
      if (fn && !fn.value && nameParts[0]) fn.value = nameParts[0];
      if (ln && !ln.value && nameParts.length > 1) ln.value = nameParts.slice(1).join(' ');
      if (em && !em.value && currentUser.email) em.value = currentUser.email;
      if (ph && !ph.value && currentUser.phone) ph.value = currentUser.phone;
      if (co && !co.value && currentUser.company && currentUser.company !== 'Particular') co.value = currentUser.company;
    }

    // Alternar Envío vs Retiro en Oficina dinámicamente y recalcular totales en resumen
    const updateDeliveryUI = () => {
      const selected = form?.querySelector('input[name="deliveryMethod"]:checked')?.value || 'envio';
      const isPickup = selected === 'retiro';
      if (shippingFieldsBox) shippingFieldsBox.classList.toggle('hidden', isPickup);
      document.querySelectorAll('.delivery-radio-card').forEach(card => {
        const radio = card.querySelector('input[name="deliveryMethod"]');
        const active = radio && radio.value === selected;
        card.className = `delivery-radio-card p-4 rounded-xl border ${active ? 'border-red-600 bg-red-50/50' : 'border-neutral-200 bg-[#f8fafc]'} cursor-pointer flex items-start gap-3 transition-colors`;
      });
      const shipEl = document.getElementById('checkout-shipping-cost');
      const totalEl = document.getElementById('checkout-total-amount');
      const shipCost = cartStore.getShippingCost(selected);
      const totalAmt = cartStore.getTotal(selected);
      if (shipEl) shipEl.textContent = shipCost === 0 ? 'Gratis' : `$${shipCost.toFixed(2)} USD`;
      if (totalEl) totalEl.innerHTML = `$${totalAmt.toFixed(2)} <span class="text-xs font-normal text-neutral-400">USD</span>`;
    };
    form?.querySelectorAll('input[name="deliveryMethod"]').forEach(r => r.addEventListener('change', updateDeliveryUI));

    // Validación en vivo de RUC / Cédula / Pasaporte
    const taxTypeEl = form?.querySelector('[name="taxDocType"]');
    const taxIdEl = form?.querySelector('[name="taxId"]');
    const checkTaxLive = () => {
      if (!taxIdEl) return true;
      const res = authValidators.validateTaxDocument(taxTypeEl?.value || 'RUC', taxIdEl.value);
      setFieldErr('taxId', res.valid ? '' : res.message, res.valid ? `✓ ${taxTypeEl?.value || 'Documento'} válido` : '');
      return res.valid;
    };
    taxIdEl?.addEventListener('blur', () => { if (taxIdEl.value.trim()) checkTaxLive(); });
    taxIdEl?.addEventListener('input', () => { if (taxIdEl.value.trim().length >= 10) checkTaxLive(); else setFieldErr('taxId', ''); });
    taxTypeEl?.addEventListener('change', () => { if (taxIdEl?.value.trim()) checkTaxLive(); });

    // Validación inmediata del comprobante de pago al seleccionar archivo
    receiptInputEl?.addEventListener('change', () => {
      const f = receiptInputEl.files?.[0];
      const check = authValidators.validateFileAttachment(f, { allowedExts: ['jpg', 'jpeg', 'png', 'webp', 'pdf'], maxMb: 10 });
      if (!check.valid) {
        if (receiptErrEl) {
          receiptErrEl.textContent = check.message;
          receiptErrEl.classList.remove('hidden');
        }
        receiptInputEl.value = '';
      } else if (receiptErrEl) {
        receiptErrEl.textContent = '';
        receiptErrEl.classList.add('hidden');
      }
    });

    if (form) {
      const originalSubmitHtml = submitBtn ? submitBtn.innerHTML : 'Confirmar pedido';
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const deliveryMethod = formData.get('deliveryMethod') === 'retiro' ? 'retiro' : 'envio';

        const rFirst = authValidators.validatePersonName(formData.get('firstName'), 'Nombre');
        const rLast = authValidators.validatePersonName(formData.get('lastName'), 'Apellido');
        const rEmail = authValidators.validateEmail(formData.get('email'), { allowDisposable: true });
        const rPhone = authValidators.validatePhone(formData.get('phone'));
        const rCompany = authValidators.validateCompany(formData.get('company'));
        const rCity = deliveryMethod === 'envio'
          ? authValidators.validateRequiredText(formData.get('city'), 'la ciudad', 2, 80)
          : { valid: true, value: 'Guayaquil (Oficina)', message: '' };
        const rAddress = deliveryMethod === 'envio'
          ? authValidators.validateRequiredText(formData.get('address'), 'la dirección de entrega', 5, 200)
          : { valid: true, value: 'Retiro en Oficina C.C. San Antonio Local 29', message: '' };
        const rTaxId = authValidators.validateTaxDocument(formData.get('taxDocType'), formData.get('taxId'));
        const rTaxName = authValidators.validateRequiredText(formData.get('taxName'), 'la razón social o nombre', 2, 120);

        const checks = [
          ['firstName', rFirst], ['lastName', rLast], ['email', rEmail], ['phone', rPhone],
          ['company', rCompany], ['city', rCity], ['address', rAddress], ['taxId', rTaxId], ['taxName', rTaxName]
        ];
        let firstInvalid = null;
        checks.forEach(([k, res]) => {
          setFieldErr(k, res.valid ? '' : res.message);
          if (!res.valid && !firstInvalid) firstInvalid = k;
        });

        const receiptFile = receiptInputEl?.files?.[0] || null;
        const receiptCheck = authValidators.validateFileAttachment(receiptFile, { allowedExts: ['jpg', 'jpeg', 'png', 'webp', 'pdf'], maxMb: 10 });
        if (!receiptCheck.valid) {
          if (receiptErrEl) {
            receiptErrEl.textContent = receiptCheck.message;
            receiptErrEl.classList.remove('hidden');
          }
          if (!firstInvalid) firstInvalid = 'receipt';
        }

        if (firstInvalid) {
          form.querySelector(`[name="${firstInvalid}"]`)?.focus();
          toast.show({
            title: 'Revisa los datos del pedido',
            message: 'Corrige los campos señalados en rojo antes de confirmar.',
            type: 'warning'
          });
          return;
        }

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `
            <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg>
            <span>Procesando pedido...</span>
          `;
        }

        let receiptUrl = null;
        if (receiptFile) {
          try {
            const up = await store.uploadFile(receiptFile, 'receipts');
            if (up && up.url) receiptUrl = up.url;
          } catch (err) {
            toast.show({
              title: 'Comprobante inválido',
              message: err.message || 'No se pudo subir el comprobante.',
              type: 'error'
            });
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalSubmitHtml;
            }
            return;
          }
        }

        const items = cartStore.getItems();
        const subtotal = cartStore.getSubtotal();
        const shippingCost = cartStore.getShippingCost(deliveryMethod);
        const taxes = cartStore.getTaxes();
        const total = cartStore.getTotal(deliveryMethod);

        const baseOrderData = {
          customer: {
            firstName: rFirst.value,
            lastName: rLast.value,
            email: rEmail.value,
            phone: rPhone.value,
            company: rCompany.value || 'Particular'
          },
          shipping: {
            method: deliveryMethod,
            province: deliveryMethod === 'retiro' ? 'Guayas' : formData.get('province'),
            city: rCity.value,
            address: rAddress.value,
            reference: authValidators.normalizeText(formData.get('reference'))
          },
          tax: {
            type: formData.get('taxDocType'),
            id: rTaxId.value,
            name: rTaxName.value
          },
          paymentMethod: paymentMethod,
          receiptUrl: receiptUrl,
          items,
          subtotal,
          shippingCost,
          taxes,
          total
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
            } else {
              toast.show({
                title: 'PayPhone pendiente de activación',
                message: 'Configura el Token y Store ID en Admin → Integraciones → PayPhone, o usa Transferencia Bancaria.',
                type: 'warning'
              });
              if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalSubmitHtml;
              }
              return;
            }
          } catch (err) {
            toast.show({
              title: 'Error con PayPhone',
              message: err.message || 'No se pudo iniciar el pago con tarjeta.',
              type: 'error'
            });
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalSubmitHtml;
            }
            return;
          }
        }

        setTimeout(async () => {
          const orderNumber = 'ONF-' + Math.floor(1000 + Math.random() * 9000);
          const orderData = {
            orderNumber: orderNumber,
            date: new Date().toLocaleDateString('es-EC', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
            ...baseOrderData
          };

          const ok = await store.addOrder(orderData);
          if (!ok) {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalSubmitHtml;
            }
            return;
          }
          cartStore.saveOrder(orderData);
          store.trackEvent('purchase', {
            transaction_id: orderNumber,
            currency: 'USD',
            value: Number(orderData.total || 0)
          });
          cartStore.clearCart();

          window.location.hash = '#/confirmacion';
        }, 400);
      });
    }
  }
};
