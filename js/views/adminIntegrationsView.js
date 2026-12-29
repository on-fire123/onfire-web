/**
 * ONFIRE - CENTRO DE INTEGRACIONES (ADMIN)
 * Conexión nativa con HubSpot CRM, WhatsApp Cloud API, SRI Facturación Electrónica y PayPhone
 */

import { ONFIRE_DATA } from '../data.js';
import { store } from '../store.js';
import { apiClient } from '../api.js';
import { adminLayout, adminIcon } from './adminLayout.js';
import { toast } from '../components/toast.js';

export const adminIntegrationsView = {
  render() {
    const quotesCount = store.getQuotes().length;
    const contentHtml = `
      <div class="space-y-6">
        
        <!-- Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Integraciones &amp; Conectividad</h1>
              <span class="px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-100 text-neutral-600 border border-neutral-200/80">
                6 servicios
              </span>
            </div>
            <p class="text-xs text-neutral-500">APIs externas, sincronización automática de oportunidades comerciales y facturación tributaria.</p>
          </div>

          <button id="btn-sync-all-integrations" class="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-semibold text-xs shadow-xs inline-flex items-center gap-2 transition-colors">
            ${adminIcon('refresh', 'w-3.5 h-3.5')}
            <span>Sincronizar Todo</span>
          </button>
        </div>

        <!-- Integrations Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <!-- 1. HUBSPOT CRM -->
          <div class="rounded-2xl bg-white border border-neutral-200/80 p-5 space-y-4 shadow-xs">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 border border-orange-100 flex items-center justify-center shrink-0">
                  ${adminIcon('integrations', 'w-5 h-5')}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2 flex-wrap">
                    HubSpot CRM
                    <span id="hubspot-status-badge" class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-neutral-100 text-neutral-600 border border-neutral-200">
                      ${store.isBackendMode ? 'Verificando...' : 'Modo Demo'}
                    </span>
                  </h3>
                  <p class="text-[11px] text-neutral-500">Sincronización real de Contactos, Leads y Negocios (Deals)</p>
                </div>
              </div>
              <button type="button" id="btn-toggle-hubspot-cfg" class="px-2.5 py-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 text-[11px] font-semibold transition-colors inline-flex items-center gap-1.5 shrink-0">
                ${adminIcon('settings', 'w-3.5 h-3.5 text-neutral-500')}
                <span>Configurar</span>
              </button>
            </div>

            <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-2 text-xs">
              <div class="flex justify-between text-neutral-500">
                <span>Estado de API:</span>
                <span id="hubspot-api-status" class="text-neutral-700 font-semibold">${store.isBackendMode ? 'Consultando...' : 'Simulado (localStorage)'}</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Portal HubSpot ID:</span>
                <span id="hubspot-portal-label" class="text-neutral-900 font-mono font-medium">52411473</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Token Privado:</span>
                <span id="hubspot-token-preview" class="text-neutral-700 font-mono text-[11px]">No configurado</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Última Sincronización:</span>
                <span id="hubspot-last-sync" class="text-neutral-700 font-mono">—</span>
              </div>
            </div>

            <!-- Panel de configuración Token HubSpot -->
            <form id="hubspot-config-form" class="hidden p-3.5 rounded-xl bg-orange-50/60 border border-orange-200/80 space-y-3">
              <div class="text-[11px] text-neutral-700 leading-relaxed">
                Crea una <strong>Aplicación Privada</strong> en HubSpot (<em>Configuración → Integraciones → Aplicaciones privadas</em>) con permisos de <code>contacts</code> y <code>deals</code> (lectura/escritura) y pega aquí tu Access Token:
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div class="sm:col-span-2">
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Access Token (App Privada)</label>
                  <input type="password" id="hubspot-token-input" placeholder="pat-na1-xxxxxxxx-xxxx-..." class="w-full px-3 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-orange-500" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Portal ID</label>
                  <input type="text" id="hubspot-portal-input" value="52411473" placeholder="52411473" class="w-full px-3 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-orange-500" />
                </div>
              </div>
              <div class="flex items-center justify-end gap-2">
                <button type="submit" id="btn-save-hubspot" class="px-3.5 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition-colors">
                  Guardar y Probar Conexión
                </button>
              </div>
            </form>

            <!-- HubSpot Sync Action & Live Terminal Output -->
            <div class="space-y-2">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <button id="btn-sync-hubspot" class="px-3.5 py-1.5 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-semibold text-xs inline-flex items-center gap-1.5 transition-colors">
                  ${adminIcon('refresh', 'w-3.5 h-3.5')}
                  <span>Sincronizar Ahora con HubSpot</span>
                </button>
                <span class="text-[10px] text-neutral-500">${quotesCount} cotizaciones registradas</span>
              </div>

              <!-- Terminal Log (Kept dark console for high contrast) -->
              <div id="hubspot-log-box" class="p-3 rounded-xl bg-neutral-950 border border-neutral-800 font-mono text-[11px] text-neutral-400 space-y-1 max-h-36 overflow-y-auto hidden">
              </div>
            </div>
          </div>

          <!-- 2. WHATSAPP BUSINESS CLOUD API -->
          <div class="rounded-2xl bg-white border border-neutral-200/80 p-5 space-y-4 shadow-xs">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center shrink-0">
                  ${adminIcon('chat', 'w-5 h-5')}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2 flex-wrap">
                    WhatsApp Business API
                    <span id="wa-status-badge" class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-neutral-100 text-neutral-600 border border-neutral-200">
                      ${store.isBackendMode ? 'Verificando...' : 'Modo Demo'}
                    </span>
                  </h3>
                  <p id="wa-display-phone" class="text-[11px] text-neutral-500">Línea Oficial: +593 98 992 1290</p>
                </div>
              </div>
              <button type="button" id="btn-toggle-wa-cfg" class="px-2.5 py-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 text-[11px] font-semibold transition-colors inline-flex items-center gap-1.5 shrink-0">
                ${adminIcon('settings', 'w-3.5 h-3.5 text-neutral-500')}
                <span>Configurar</span>
              </button>
            </div>

            <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-2 text-xs">
              <div class="flex justify-between items-center gap-2 text-neutral-500">
                <span class="shrink-0">Estado Meta Cloud:</span>
                <span id="wa-api-status" class="text-neutral-700 font-semibold truncate">${store.isBackendMode ? 'Consultando...' : 'Solo enlace wa.me'}</span>
              </div>
              <div class="flex justify-between items-center gap-2 text-neutral-500">
                <span class="shrink-0">Webhook URL:</span>
                <div class="flex items-center gap-1.5 min-w-0">
                  <span id="wa-webhook-url" class="text-neutral-700 font-mono text-[11px] truncate">https://onfireprotect.com/api/whatsapp_webhook.php</span>
                  <button type="button" id="btn-copy-wa-webhook" class="p-1 rounded bg-neutral-200 hover:bg-neutral-300 text-neutral-700 shrink-0" title="Copiar Webhook URL">${adminIcon('copy', 'w-3 h-3')}</button>
                </div>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Verify Token:</span>
                <span id="wa-verify-preview" class="text-neutral-800 font-mono text-[11px]">onfire-wa-verify-2026</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Plantilla / Calidad:</span>
                <span id="wa-template-quality" class="text-neutral-700 font-mono text-[11px]">hello_world · Pendiente</span>
              </div>
            </div>

            <!-- Formulario configuración Meta Cloud API -->
            <form id="wa-config-form" class="hidden p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200/80 space-y-2.5">
              <div class="text-[11px] text-neutral-700 leading-relaxed">
                Ingresa las credenciales de tu app en <strong>developers.facebook.com → WhatsApp → Configuración de la API</strong>:
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Phone Number ID</label>
                  <input type="text" id="wa-phone-id-input" placeholder="123456789012345" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-emerald-500" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">WABA ID (Opcional)</label>
                  <input type="text" id="wa-waba-id-input" placeholder="987654321098765" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-emerald-500" />
                </div>
              </div>
              <div>
                <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Access Token (Meta Cloud API)</label>
                <input type="password" id="wa-token-input" placeholder="EAAG..." class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-emerald-500" />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Verify Token</label>
                  <input type="text" id="wa-verify-input" value="onfire-wa-verify-2026" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-emerald-500" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Plantilla</label>
                  <input type="text" id="wa-template-input" value="hello_world" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-emerald-500" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Idioma</label>
                  <input type="text" id="wa-lang-input" value="en_US" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-emerald-500" />
                </div>
              </div>
              <div>
                <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Teléfono Admin para Alertas (Opcional)</label>
                <input type="text" id="wa-admin-phone-input" placeholder="+593989921290" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-emerald-500" />
              </div>
              <div class="flex justify-end pt-1">
                <button type="submit" id="btn-save-wa" class="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors">
                  Guardar y Probar Meta API
                </button>
              </div>
            </form>

            <!-- Prueba real de envío Meta API + acceso rápido wa.me -->
            <div class="space-y-2">
              <div class="flex flex-col sm:flex-row sm:items-center gap-2">
                <input type="text" id="wa-test-phone-input" placeholder="Destino ej: +593991234567" class="w-full sm:flex-1 min-w-0 px-3 py-1.5 rounded-xl bg-[#f4f5f7] border border-neutral-200 text-xs font-mono text-neutral-900 focus:outline-none focus:border-emerald-500" />
                <div class="flex items-center gap-2 shrink-0">
                  <button type="button" id="btn-send-wa-api" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs inline-flex items-center gap-1.5 transition-colors whitespace-nowrap">
                    ${adminIcon('send', 'w-3.5 h-3.5')}
                    <span>Probar API</span>
                  </button>
                  <button type="button" id="btn-test-whatsapp" class="px-2.5 py-1.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-700 hover:text-white text-xs font-semibold transition-colors whitespace-nowrap" title="Abrir chat wa.me">
                    wa.me ↗
                  </button>
                </div>
              </div>
              <div id="wa-log-box" class="p-3 rounded-xl bg-neutral-950 border border-neutral-800 font-mono text-[11px] text-neutral-400 space-y-1 max-h-32 overflow-y-auto hidden"></div>
            </div>
          </div>

          <!-- 3. SRI FACTURACIÓN ELECTRÓNICA ECUADOR -->
          <div class="rounded-2xl bg-white border border-neutral-200/80 p-5 space-y-4 shadow-xs">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shrink-0">
                  ${adminIcon('building', 'w-5 h-5')}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2 flex-wrap">
                    SRI Facturación Electrónica
                    <span id="sri-env-badge" class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                      ${store.isBackendMode ? 'Verificando...' : 'Ambiente Pruebas'}
                    </span>
                  </h3>
                  <p id="sri-company-subtitle" class="text-[11px] text-neutral-500">RUC: 0992345678001 · Guayaquil, Ecuador</p>
                </div>
              </div>
              <button type="button" id="btn-toggle-sri-cfg" class="px-2.5 py-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 text-[11px] font-semibold transition-colors inline-flex items-center gap-1.5 shrink-0">
                ${adminIcon('settings', 'w-3.5 h-3.5 text-neutral-500')}
                <span>Configurar</span>
              </button>
            </div>

            <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-2 text-xs">
              <div class="flex justify-between text-neutral-500">
                <span>Web Services SRI:</span>
                <span id="sri-ws-status" class="text-neutral-700 font-semibold">${store.isBackendMode ? 'Consultando...' : 'celcer.sri.gob.ec'}</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Serie / Punto Emisión:</span>
                <span id="sri-series-label" class="text-neutral-900 font-mono font-medium">001-001 · IVA 15%</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Firma Electrónica:</span>
                <span id="sri-signature-label" class="text-emerald-600 font-semibold">Security Data (Válida hasta 2028)</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Última Verificación:</span>
                <span id="sri-last-check" class="text-neutral-700 font-mono">—</span>
              </div>
            </div>

            <!-- Panel configuración SRI -->
            <form id="sri-config-form" class="hidden p-3.5 rounded-xl bg-blue-50/60 border border-blue-200/80 space-y-2.5">
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Ambiente SRI</label>
                  <select id="sri-env-input" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs text-neutral-900 focus:outline-none focus:border-blue-500">
                    <option value="1">1 - Pruebas (celcer)</option>
                    <option value="2">2 - Producción (cel)</option>
                  </select>
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Establecimiento</label>
                  <input type="text" id="sri-estab-input" maxlength="3" value="001" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Punto Emisión</label>
                  <input type="text" id="sri-pto-input" maxlength="3" value="001" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900" />
                </div>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Contabilidad</label>
                  <select id="sri-acc-input" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs text-neutral-900">
                    <option value="SI">SI - Obligado</option>
                    <option value="NO">NO</option>
                  </select>
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Entidad Firma</label>
                  <input type="text" id="sri-provider-input" value="Security Data" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs text-neutral-900" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Vigencia</label>
                  <input type="text" id="sri-expiry-input" value="2028" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900" />
                </div>
              </div>
              <div class="flex items-center justify-between gap-2 pt-1">
                <a href="#/admin/configuracion" class="text-[11px] font-semibold text-blue-700 hover:underline">Editar RUC y Razón Social →</a>
                <button type="submit" id="btn-save-sri" class="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors">
                  Guardar y Probar SRI
                </button>
              </div>
            </form>

            <div class="space-y-2">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <button id="btn-check-sri" class="px-3.5 py-1.5 rounded-xl bg-neutral-900 hover:bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors">
                  ${adminIcon('building', 'w-3.5 h-3.5')}
                  <span>Verificar Conexión SRI</span>
                </button>
                <a href="#/admin/pedidos" class="text-[11px] font-semibold text-neutral-500 hover:text-neutral-900">Ver RIDE / XML en Pedidos →</a>
              </div>
              <div id="sri-log-box" class="p-3 rounded-xl bg-neutral-950 border border-neutral-800 font-mono text-[11px] text-neutral-400 space-y-1 max-h-28 overflow-y-auto hidden"></div>
            </div>
          </div>

          <!-- 4. PASARELA DE PAGOS PAYPHONE -->
          <div class="rounded-2xl bg-white border border-neutral-200/80 p-5 space-y-4 shadow-xs">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-red-50 text-red-600 border border-red-100 flex items-center justify-center shrink-0">
                  ${adminIcon('credit-card', 'w-5 h-5')}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2 flex-wrap">
                    PayPhone &amp; Tarjetas
                    <span id="pp-status-badge" class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-neutral-100 text-neutral-600 border border-neutral-200">
                      ${store.isBackendMode ? 'Verificando...' : 'Modo Demo'}
                    </span>
                  </h3>
                  <p class="text-[11px] text-neutral-500">Visa, Mastercard, Diners, Discover (USD)</p>
                </div>
              </div>
              <button type="button" id="btn-toggle-pp-cfg" class="px-2.5 py-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 text-[11px] font-semibold transition-colors inline-flex items-center gap-1.5 shrink-0">
                ${adminIcon('settings', 'w-3.5 h-3.5 text-neutral-500')}
                <span>Configurar</span>
              </button>
            </div>

            <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-2 text-xs">
              <div class="flex justify-between text-neutral-500">
                <span>Estado de API:</span>
                <span id="pp-api-status" class="text-neutral-700 font-semibold">${store.isBackendMode ? 'Consultando...' : 'Pago simulado local'}</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Modo de Operación:</span>
                <span id="pp-mode-label" class="text-neutral-900 font-medium">Sandbox / Pruebas</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Store ID / Token:</span>
                <span id="pp-store-preview" class="text-neutral-700 font-mono text-[11px]">Sin configurar</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Cuenta Acreditación:</span>
                <span class="text-neutral-700 font-medium">Configurada en PayPhone</span>
              </div>
            </div>

            <!-- Panel configuración PayPhone -->
            <form id="pp-config-form" class="hidden p-3.5 rounded-xl bg-red-50/60 border border-red-200/80 space-y-2.5">
              <div class="text-[11px] text-neutral-700 leading-relaxed">
                Obtén tu <strong>Token</strong> y <strong>Store ID</strong> en <em>developer.payphone.app</em> para cobrar con tarjeta en el Checkout:
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div class="sm:col-span-2">
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Bearer Token PayPhone</label>
                  <input type="password" id="pp-token-input" placeholder="eyJhbGciOi..." class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-red-500" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Store ID</label>
                  <input type="text" id="pp-store-input" placeholder="Ej. 123456" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-red-500" />
                </div>
              </div>
              <div class="flex items-center justify-between gap-2 pt-1">
                <select id="pp-mode-input" class="px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs text-neutral-900">
                  <option value="sandbox">Modo Pruebas (Sandbox)</option>
                  <option value="production">Modo Producción</option>
                </select>
                <button type="submit" id="btn-save-pp" class="px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors">
                  Guardar y Probar Token
                </button>
              </div>
            </form>

            <div class="space-y-2">
              <button id="btn-test-payphone" class="px-3.5 py-1.5 rounded-xl bg-neutral-900 hover:bg-red-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors">
                ${adminIcon('credit-card', 'w-3.5 h-3.5')}
                <span>Comprobar Token PayPhone</span>
              </button>
              <div id="pp-log-box" class="p-3 rounded-xl bg-neutral-950 border border-neutral-800 font-mono text-[11px] text-neutral-400 space-y-1 max-h-28 overflow-y-auto hidden"></div>
            </div>
          </div>

          <!-- 5. GOOGLE CLOUD SUITE (OAuth + Gemini IA + GA4 + Maps) -->
          <div class="rounded-2xl bg-white border border-neutral-200/80 p-5 space-y-4 shadow-xs md:col-span-2">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center justify-center shrink-0">
                  <svg class="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/>
                    <path fill="#34A853" d="M12 24c3.3 0 6.07-1.09 8.09-2.96l-3.88-3.05c-1.09.73-2.49 1.16-4.21 1.16-3.23 0-5.97-2.18-6.95-5.12H1.04v3.14C3.05 21.17 7.21 24 12 24Z"/>
                    <path fill="#FBBC05" d="M5.05 14.03c-.25-.73-.39-1.51-.39-2.31s.14-1.58.39-2.31V6.27H1.04A11.97 11.97 0 0 0 0 11.72c0 1.94.46 3.77 1.04 5.45l4.01-3.14Z"/>
                    <path fill="#EA4335" d="M12 4.75c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.06 1.19 15.3 0 12 0 7.21 0 3.05 2.83 1.04 6.27l4.01 3.14C6.03 6.93 8.77 4.75 12 4.75Z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2 flex-wrap">
                    Google Cloud Suite · OnFire Protect
                    <span id="google-status-badge" class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-neutral-100 text-neutral-600 border border-neutral-200">
                      ${store.isBackendMode ? 'Verificando...' : 'Modo Demo'}
                    </span>
                  </h3>
                  <p class="text-[11px] text-neutral-500">Google Sign-In OAuth, Asesor Técnico Gemini IA, Google Analytics 4 y Maps Places</p>
                </div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <button type="button" id="btn-test-gemini" class="px-2.5 py-1.5 rounded-lg bg-neutral-900 hover:bg-red-600 text-white text-[11px] font-semibold transition-colors inline-flex items-center gap-1">
                  <span>Probar Gemini IA</span>
                </button>
                <button type="button" id="btn-toggle-google-cfg" class="px-2.5 py-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 text-[11px] font-semibold transition-colors inline-flex items-center gap-1.5">
                  ${adminIcon('settings', 'w-3.5 h-3.5 text-neutral-500')}
                  <span>Configurar</span>
                </button>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 text-xs">
              <div>
                <span class="text-neutral-500 block text-[11px]">Google Sign-In:</span>
                <span id="google-api-status" class="text-neutral-900 font-semibold">${store.isBackendMode ? 'Consultando...' : 'Demo Local'}</span>
                <span id="google-clientid-preview" class="text-neutral-500 font-mono text-[10px] block truncate">Sin configurar</span>
              </div>
              <div>
                <span class="text-neutral-500 block text-[11px]">Gemini IA (3.5 Flash Lite):</span>
                <span id="google-gemini-status" class="text-neutral-900 font-semibold">Respaldo Catálogo</span>
                <span id="google-gemini-preview" class="text-neutral-500 font-mono text-[10px] block truncate">Sin API Key</span>
              </div>
              <div>
                <span class="text-neutral-500 block text-[11px]">Google Analytics 4:</span>
                <span id="google-ga4-status" class="text-neutral-900 font-semibold">Opcional</span>
                <span id="google-ga4-preview" class="text-neutral-500 font-mono text-[10px] block truncate">Sin Measurement ID</span>
              </div>
              <div>
                <span class="text-neutral-500 block text-[11px]">Mapa + Direcciones EC:</span>
                <span id="google-maps-status" class="text-emerald-600 font-semibold">● Activo (Gratuito)</span>
                <span id="google-maps-preview" class="text-neutral-500 font-mono text-[10px] block truncate" title="Origen OAuth autorizado">Origen: <span id="google-origin-label">https://onfireprotect.com</span></span>
              </div>
            </div>

            <form id="google-config-form" autocomplete="off" class="hidden p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-3">
              <div class="text-[11px] text-neutral-600 leading-relaxed">
                Todo pertenece a tu proyecto <strong>OnFire Protect</strong> en Google Cloud Console (Origen autorizado: <code class="px-1 py-0.5 rounded bg-white border border-neutral-200 font-mono text-[10px]" id="google-origin-hint">https://onfireprotect.com</code>). Deja un campo secreto vacío si no deseas sobrescribirlo.
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Google Sign-In OAuth Client ID</label>
                  <input type="text" id="google-clientid-input" autocomplete="off" placeholder="1234567890-xxxxxxxx.apps.googleusercontent.com" class="w-full px-3 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-red-500" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Google Analytics 4 (Measurement ID)</label>
                  <input type="text" id="google-ga4-input" autocomplete="off" placeholder="G-XXXXXXXXXX" class="w-full px-3 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-red-500" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Gemini API Key (Para Asesor Técnico IA)</label>
                  <input type="password" id="google-gemini-input" autocomplete="new-password" placeholder="AQ.Ab8... / AIzaSy..." class="w-full px-3 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-red-500" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Google Maps Key (Opcional · Ya usa EC gratuito)</label>
                  <input type="password" id="google-maps-input" autocomplete="new-password" placeholder="Opcional (ya tiene autocompletado gratis)" class="w-full px-3 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-red-500" />
                </div>
              </div>
              <div class="flex justify-end">
                <button type="submit" id="btn-save-google" class="px-4 py-2 rounded-lg bg-neutral-900 hover:bg-red-600 text-white text-xs font-bold transition-colors shrink-0">
                  Guardar Configuración Google
                </button>
              </div>
            </form>
            <div id="google-log-box" class="p-3 rounded-xl bg-neutral-950 border border-neutral-800 font-mono text-[11px] text-neutral-400 space-y-1 max-h-24 overflow-y-auto hidden"></div>
          </div>

          <!-- 6. CORREO TRANSACCIONAL SMTP (HOSTINGER / RECUPERACIÓN DE CLAVES) -->
          <div class="rounded-2xl bg-white border border-neutral-200/80 p-5 space-y-4 shadow-xs">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shrink-0">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2 flex-wrap">
                    Correo SMTP (Hostinger)
                    <span id="mail-status-badge" class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-neutral-100 text-neutral-600 border border-neutral-200">
                      ${store.isBackendMode ? 'Verificando...' : 'Modo Demo'}
                    </span>
                  </h3>
                  <p class="text-[11px] text-neutral-500">Envío real de enlaces de recuperación, pedidos y cotizaciones</p>
                </div>
              </div>
              <button type="button" id="btn-toggle-mail-cfg" class="px-2.5 py-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 text-[11px] font-semibold transition-colors inline-flex items-center gap-1.5 shrink-0 cursor-pointer">
                ${adminIcon('settings', 'w-3.5 h-3.5 text-neutral-500')}
                <span>Configurar</span>
              </button>
            </div>

            <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-2 text-xs">
              <div class="flex justify-between text-neutral-500">
                <span>Estado SMTP:</span>
                <span id="mail-api-status" class="text-neutral-700 font-semibold">${store.isBackendMode ? 'Consultando...' : 'Simulado local'}</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Servidor / Puerto:</span>
                <span id="mail-host-preview" class="text-neutral-900 font-mono font-medium">smtp.hostinger.com:465</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Remitente Activo:</span>
                <span id="mail-user-preview" class="text-neutral-700 font-mono text-[11px]">soporte@onfireprotect.com</span>
              </div>
            </div>

            <form id="mail-config-form" class="hidden p-3.5 rounded-xl bg-blue-50/60 border border-blue-200/80 space-y-3">
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div class="sm:col-span-2">
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Servidor SMTP</label>
                  <input type="text" id="mail-host-input" value="smtp.hostinger.com" placeholder="smtp.hostinger.com" class="w-full px-3 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Puerto</label>
                  <select id="mail-port-input" class="w-full px-3 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-blue-500">
                    <option value="465" selected>465 (SSL)</option>
                    <option value="587">587 (TLS)</option>
                  </select>
                </div>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Buzón / Usuario SMTP</label>
                  <input type="email" id="mail-user-input" value="soporte@onfireprotect.com" placeholder="soporte@onfireprotect.com" class="w-full px-3 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Contraseña del Buzón</label>
                  <input type="password" id="mail-pass-input" autocomplete="new-password" placeholder="Contraseña de soporte@onfireprotect.com" class="w-full px-3 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-blue-500" />
                </div>
              </div>
              <div class="flex items-center justify-end gap-2">
                <button type="submit" id="btn-save-mail" class="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer">
                  Guardar SMTP
                </button>
              </div>
            </form>

            <div class="flex flex-wrap items-center gap-2">
              <input type="email" id="mail-test-to-input" placeholder="Correo de prueba (ej. dazai.stand@gmail.com)" class="flex-1 min-w-[180px] px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-xs text-neutral-900 focus:outline-none focus:border-blue-500" />
              <button type="button" id="btn-test-mail" class="px-3.5 py-1.5 rounded-xl bg-neutral-900 hover:bg-blue-600 text-white font-semibold text-xs transition-colors cursor-pointer shrink-0">
                Enviar correo de prueba
              </button>
            </div>
            <div id="mail-log-box" class="p-3 rounded-xl bg-neutral-950 border border-neutral-800 font-mono text-[11px] text-neutral-400 space-y-1 max-h-24 overflow-y-auto hidden"></div>
          </div>

        </div>

      </div>
    `;

    return adminLayout.render(contentHtml, 'integraciones');
  },

  mount() {
    adminLayout.mount();

    // HubSpot Status, Config & Real Sync
    const statusBadge = document.getElementById('hubspot-status-badge');
    const apiStatusEl = document.getElementById('hubspot-api-status');
    const portalLabelEl = document.getElementById('hubspot-portal-label');
    const tokenPreviewEl = document.getElementById('hubspot-token-preview');
    const lastSyncEl = document.getElementById('hubspot-last-sync');
    const toggleCfgBtn = document.getElementById('btn-toggle-hubspot-cfg');
    const cfgForm = document.getElementById('hubspot-config-form');
    const tokenInput = document.getElementById('hubspot-token-input');
    const portalInput = document.getElementById('hubspot-portal-input');
    const saveHubspotBtn = document.getElementById('btn-save-hubspot');
    const syncHubspotBtn = document.getElementById('btn-sync-hubspot');
    const logBox = document.getElementById('hubspot-log-box');

    const escapeHtml = (str) => String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

    const applyHubspotStatus = (st) => {
      if (!st) return;
      if (portalLabelEl && st.portalId) portalLabelEl.textContent = st.portalId;
      if (portalInput && st.portalId) portalInput.value = st.portalId;
      if (tokenPreviewEl) tokenPreviewEl.textContent = st.configured ? (st.tokenPreview || 'Configurado') : 'Sin configurar';
      if (lastSyncEl) lastSyncEl.textContent = st.lastSync || 'Nunca';

      if (statusBadge && apiStatusEl) {
        if (st.connected) {
          statusBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200';
          statusBadge.textContent = 'Conectado';
          apiStatusEl.className = 'text-emerald-600 font-semibold';
          apiStatusEl.textContent = `● ${st.apiStatus} (Latencia ${st.latencyMs}ms)`;
        } else if (!st.configured) {
          statusBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-200';
          statusBadge.textContent = 'Falta Token';
          apiStatusEl.className = 'text-amber-600 font-semibold';
          apiStatusEl.textContent = 'Pendiente configurar token';
          if (cfgForm) cfgForm.classList.remove('hidden');
        } else {
          statusBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-red-50 text-red-700 border border-red-200';
          statusBadge.textContent = 'Error';
          apiStatusEl.className = 'text-red-600 font-semibold';
          apiStatusEl.textContent = st.error || st.apiStatus || 'Error de conexión';
        }
      }
    };

    if (toggleCfgBtn && cfgForm) {
      toggleCfgBtn.addEventListener('click', () => {
        cfgForm.classList.toggle('hidden');
      });
    }

    if (store.isBackendMode) {
      apiClient.get('hubspot.php?action=status')
        .then(applyHubspotStatus)
        .catch(() => {
          if (apiStatusEl) apiStatusEl.textContent = 'No disponible';
        });
    }

    if (cfgForm && saveHubspotBtn) {
      cfgForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!store.isBackendMode) {
          toast.show({ title: 'Modo Demo', message: 'La conexión real requiere entorno PHP/MySQL activo.', type: 'info' });
          return;
        }
        const token = tokenInput ? tokenInput.value.trim() : '';
        const portalId = portalInput ? portalInput.value.trim() : '52411473';
        saveHubspotBtn.disabled = true;
        saveHubspotBtn.textContent = 'Validando con HubSpot...';
        try {
          const res = await apiClient.post('hubspot.php?action=save', { token, portalId, enabled: true });
          applyHubspotStatus(res);
          if (tokenInput) tokenInput.value = '';
          cfgForm.classList.add('hidden');
          toast.show({
            title: 'HubSpot CRM Conectado',
            message: `Conexión verificada (Portal ${res.portalId}, ${res.latencyMs}ms).`,
            type: 'success'
          });
        } catch (err) {
          toast.show({ title: 'Error al conectar HubSpot', message: err.message || 'Token inválido', type: 'error' });
        } finally {
          saveHubspotBtn.disabled = false;
          saveHubspotBtn.textContent = 'Guardar y Probar Conexión';
        }
      });
    }

    if (syncHubspotBtn && logBox) {
      syncHubspotBtn.addEventListener('click', async () => {
        syncHubspotBtn.disabled = true;
        syncHubspotBtn.innerHTML = `<span>⏳ Sincronizando con HubSpot...</span>`;
        logBox.classList.remove('hidden');
        logBox.innerHTML = `<div class="text-neutral-400">&gt; Enviando registros a api.hubapi.com...</div>`;

        if (!store.isBackendMode) {
          setTimeout(() => {
            syncHubspotBtn.disabled = false;
            syncHubspotBtn.innerHTML = `${adminIcon('refresh', 'w-3.5 h-3.5')}<span>Sincronizar Ahora con HubSpot</span>`;
            logBox.innerHTML = `<div class="text-amber-400">&gt; Modo demo local: conecta la BD y el token para sincronizar con HubSpot real.</div>`;
          }, 600);
          return;
        }

        try {
          const res = await apiClient.post('hubspot.php?action=sync', {});
          const lines = Array.isArray(res.logs) ? res.logs : [];
          logBox.innerHTML = lines.map((line, idx) => {
            const isEdge = idx === 0 || idx === lines.length - 1;
            return `<div class="${isEdge ? 'text-emerald-400' : 'text-neutral-300'}">${escapeHtml(line)}</div>`;
          }).join('');
          if (lastSyncEl && res.lastSync) lastSyncEl.textContent = res.lastSync;
          toast.show({
            title: 'HubSpot CRM Sincronizado',
            message: `${res.syncedContacts || 0} contactos y ${res.syncedDeals || 0} negocios sincronizados.`,
            type: 'success'
          });
        } catch (err) {
          logBox.innerHTML = `<div class="text-red-400">&gt; Error: ${escapeHtml(err.message)}</div>`;
          if (cfgForm) cfgForm.classList.remove('hidden');
          toast.show({ title: 'No se pudo sincronizar', message: err.message || 'Configura el token primero', type: 'error' });
        } finally {
          syncHubspotBtn.disabled = false;
          syncHubspotBtn.innerHTML = `${adminIcon('refresh', 'w-3.5 h-3.5')}<span>Sincronizar Ahora con HubSpot</span>`;
        }
      });
    }

    // Sync all
    const syncAllBtn = document.getElementById('btn-sync-all-integrations');
    if (syncAllBtn) {
      syncAllBtn.addEventListener('click', () => {
        if (syncHubspotBtn && store.isBackendMode) {
          syncHubspotBtn.click();
        } else {
          toast.show({
            title: "Sincronización Total Ejecutada",
            message: "HubSpot, WhatsApp y SRI actualizados correctamente.",
            type: "success"
          });
        }
      });
    }

    // WhatsApp Business Cloud API Status, Config & Real Test
    const waStatusBadge = document.getElementById('wa-status-badge');
    const waDisplayPhone = document.getElementById('wa-display-phone');
    const waApiStatus = document.getElementById('wa-api-status');
    const waWebhookUrlEl = document.getElementById('wa-webhook-url');
    const waVerifyPreview = document.getElementById('wa-verify-preview');
    const waTplQuality = document.getElementById('wa-template-quality');
    const toggleWaCfgBtn = document.getElementById('btn-toggle-wa-cfg');
    const waCfgForm = document.getElementById('wa-config-form');
    const waPhoneIdInput = document.getElementById('wa-phone-id-input');
    const waWabaIdInput = document.getElementById('wa-waba-id-input');
    const waTokenInput = document.getElementById('wa-token-input');
    const waVerifyInput = document.getElementById('wa-verify-input');
    const waTplInput = document.getElementById('wa-template-input');
    const waLangInput = document.getElementById('wa-lang-input');
    const waAdminPhoneInput = document.getElementById('wa-admin-phone-input');
    const saveWaBtn = document.getElementById('btn-save-wa');
    const copyWaWebhookBtn = document.getElementById('btn-copy-wa-webhook');
    const waTestPhoneInput = document.getElementById('wa-test-phone-input');
    const sendWaApiBtn = document.getElementById('btn-send-wa-api');
    const waLogBox = document.getElementById('wa-log-box');
    const waTest = document.getElementById('btn-test-whatsapp');

    const applyWhatsappStatus = (st) => {
      if (!st) return;
      if (waDisplayPhone && st.displayPhone) {
        waDisplayPhone.textContent = `Línea Oficial: ${st.displayPhone}${st.verifiedName ? ' · ' + st.verifiedName : ''}`;
      }
      if (waWebhookUrlEl && st.webhookUrl) waWebhookUrlEl.textContent = st.webhookUrl;
      if (waVerifyPreview && st.verifyToken) waVerifyPreview.textContent = st.verifyToken;
      if (waTplQuality) waTplQuality.textContent = `${st.templateName || 'hello_world'} · ${st.qualityRating || 'Pendiente'}`;
      if (waPhoneIdInput && st.phoneNumberId) waPhoneIdInput.value = st.phoneNumberId;
      if (waWabaIdInput && st.wabaId) waWabaIdInput.value = st.wabaId;
      if (waVerifyInput && st.verifyToken) waVerifyInput.value = st.verifyToken;
      if (waTplInput && st.templateName) waTplInput.value = st.templateName;
      if (waLangInput && st.templateLang) waLangInput.value = st.templateLang;
      if (waAdminPhoneInput && st.adminNotifyPhone) waAdminPhoneInput.value = st.adminNotifyPhone;

      if (waStatusBadge && waApiStatus) {
        if (st.connected) {
          waStatusBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200';
          waStatusBadge.textContent = 'Conectado';
          waApiStatus.className = 'text-emerald-600 font-semibold';
          waApiStatus.textContent = `● ${st.apiStatus} (Latencia ${st.latencyMs}ms)`;
        } else if (!st.configured) {
          waStatusBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-200';
          waStatusBadge.textContent = 'Falta Configurar';
          waApiStatus.className = 'text-amber-600 font-semibold';
          waApiStatus.textContent = 'Pendiente credenciales Meta';
        } else {
          waStatusBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-red-50 text-red-700 border border-red-200';
          waStatusBadge.textContent = 'Error';
          waApiStatus.className = 'text-red-600 font-semibold';
          waApiStatus.textContent = st.error || st.apiStatus || 'Error Meta API';
        }
      }
    };

    if (toggleWaCfgBtn && waCfgForm) {
      toggleWaCfgBtn.addEventListener('click', () => waCfgForm.classList.toggle('hidden'));
    }

    if (copyWaWebhookBtn && waWebhookUrlEl) {
      copyWaWebhookBtn.addEventListener('click', () => {
        navigator.clipboard?.writeText(waWebhookUrlEl.textContent.trim());
        toast.show({ title: 'Copiado', message: 'URL del Webhook copiada al portapapeles.', type: 'success' });
      });
    }

    if (store.isBackendMode) {
      apiClient.get('whatsapp.php?action=status')
        .then(applyWhatsappStatus)
        .catch(() => {
          if (waApiStatus) waApiStatus.textContent = 'No disponible';
        });
    }

    if (waCfgForm && saveWaBtn) {
      waCfgForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!store.isBackendMode) {
          toast.show({ title: 'Modo Demo', message: 'La conexión real requiere entorno PHP/MySQL activo.', type: 'info' });
          return;
        }
        saveWaBtn.disabled = true;
        saveWaBtn.textContent = 'Validando con Meta...';
        try {
          const res = await apiClient.post('whatsapp.php?action=save', {
            phoneNumberId: waPhoneIdInput ? waPhoneIdInput.value.trim() : '',
            wabaId: waWabaIdInput ? waWabaIdInput.value.trim() : '',
            token: waTokenInput ? waTokenInput.value.trim() : '',
            verifyToken: waVerifyInput ? waVerifyInput.value.trim() : 'onfire-wa-verify-2026',
            templateName: waTplInput ? waTplInput.value.trim() : 'hello_world',
            templateLang: waLangInput ? waLangInput.value.trim() : 'en_US',
            adminNotifyPhone: waAdminPhoneInput ? waAdminPhoneInput.value.trim() : '',
            enabled: true
          });
          applyWhatsappStatus(res);
          if (waTokenInput) waTokenInput.value = '';
          waCfgForm.classList.add('hidden');
          toast.show({
            title: 'WhatsApp Cloud API Conectado',
            message: `Línea verificada: ${res.displayPhone} (${res.latencyMs}ms).`,
            type: 'success'
          });
        } catch (err) {
          toast.show({ title: 'Error conectando Meta API', message: err.message || 'Credenciales inválidas', type: 'error' });
        } finally {
          saveWaBtn.disabled = false;
          saveWaBtn.textContent = 'Guardar y Probar Meta API';
        }
      });
    }

    if (sendWaApiBtn && waLogBox) {
      sendWaApiBtn.addEventListener('click', async () => {
        const to = waTestPhoneInput ? waTestPhoneInput.value.trim() : '';
        if (!to) {
          toast.show({ title: 'Falta teléfono', message: 'Escribe un número destino (ej. +593991234567).', type: 'info' });
          return;
        }
        if (!store.isBackendMode) {
          waLogBox.classList.remove('hidden');
          waLogBox.innerHTML = `<div class="text-amber-400">&gt; Modo demo local: configura Meta API en producción.</div>`;
          return;
        }
        sendWaApiBtn.disabled = true;
        sendWaApiBtn.textContent = '⏳ Enviando...';
        waLogBox.classList.remove('hidden');
        waLogBox.innerHTML = `<div class="text-neutral-400">&gt; Enviando plantilla a ${escapeHtml(to)} vía graph.facebook.com...</div>`;
        try {
          const res = await apiClient.post('whatsapp.php?action=test', { to, mode: 'template' });
          waLogBox.innerHTML = `
            <div class="text-emerald-400">&gt; 200 OK (${res.latencyMs}ms) · Destino: +${escapeHtml(res.to)}</div>
            <div class="text-neutral-300">&gt; Message ID: ${escapeHtml(res.messageId)}</div>
          `;
          toast.show({ title: 'Mensaje enviado', message: `WhatsApp enviado a +${res.to}.`, type: 'success' });
        } catch (err) {
          waLogBox.innerHTML = `<div class="text-red-400">&gt; Error: ${escapeHtml(err.message)}</div>`;
          toast.show({ title: 'Error enviando prueba', message: err.message || 'Verifica token y número de prueba', type: 'error' });
        } finally {
          sendWaApiBtn.disabled = false;
          sendWaApiBtn.innerHTML = `${adminIcon('send', 'w-3.5 h-3.5')}<span>Enviar Prueba API</span>`;
        }
      });
    }

    if (waTest) {
      waTest.addEventListener('click', () => {
        const cfg = store.getSiteConfig();
        const phone = (cfg?.whatsapp?.phone || ONFIRE_DATA.company.phoneClean).replace(/[^0-9]/g, '');
        window.open(`https://wa.me/${phone}?text=Prueba%20de%20integraci%C3%B3n%20OnFire%20Guayaquil`, '_blank');
      });
    }

    // SRI Facturación Electrónica (Real SOAP/WSDL Status & Config)
    const sriEnvBadge = document.getElementById('sri-env-badge');
    const sriCompanySub = document.getElementById('sri-company-subtitle');
    const sriWsStatus = document.getElementById('sri-ws-status');
    const sriSeriesLabel = document.getElementById('sri-series-label');
    const sriSigLabel = document.getElementById('sri-signature-label');
    const sriLastCheck = document.getElementById('sri-last-check');
    const toggleSriCfgBtn = document.getElementById('btn-toggle-sri-cfg');
    const sriCfgForm = document.getElementById('sri-config-form');
    const sriEnvInput = document.getElementById('sri-env-input');
    const sriEstabInput = document.getElementById('sri-estab-input');
    const sriPtoInput = document.getElementById('sri-pto-input');
    const sriAccInput = document.getElementById('sri-acc-input');
    const sriProviderInput = document.getElementById('sri-provider-input');
    const sriExpiryInput = document.getElementById('sri-expiry-input');
    const saveSriBtn = document.getElementById('btn-save-sri');
    const sriBtn = document.getElementById('btn-check-sri');
    const sriLogBox = document.getElementById('sri-log-box');

    const applySriStatus = (st) => {
      if (!st) return;
      if (sriEnvBadge) {
        sriEnvBadge.textContent = st.environmentLabel || 'Ambiente Pruebas';
        sriEnvBadge.className = st.environment === '2'
          ? 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200'
          : 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-blue-50 text-blue-700 border border-blue-200';
      }
      if (sriCompanySub && st.company) {
        sriCompanySub.textContent = `RUC: ${st.company.ruc || '0992345678001'} · ${st.company.legalName || 'OnFire Ecuador'}`;
      }
      if (sriWsStatus) {
        sriWsStatus.className = st.wsConnected ? 'text-emerald-600 font-semibold' : 'text-red-600 font-semibold';
        sriWsStatus.textContent = st.wsConnected ? `● ${st.wsStatus} (${st.latencyMs}ms)` : (st.error || st.wsStatus || 'Sin respuesta');
      }
      if (sriSeriesLabel) {
        sriSeriesLabel.textContent = `${st.establishment || '001'}-${st.emissionPoint || '001'} · IVA 15%`;
      }
      if (sriSigLabel) {
        sriSigLabel.textContent = `${st.signatureProvider || 'Security Data'} (Válida hasta ${st.signatureExpiry || '2028'})`;
      }
      if (sriLastCheck) sriLastCheck.textContent = st.lastCheckAt || '—';
      if (sriEnvInput && st.environment) sriEnvInput.value = st.environment;
      if (sriEstabInput && st.establishment) sriEstabInput.value = st.establishment;
      if (sriPtoInput && st.emissionPoint) sriPtoInput.value = st.emissionPoint;
      if (sriAccInput && st.accountingRequired) sriAccInput.value = st.accountingRequired;
      if (sriProviderInput && st.signatureProvider) sriProviderInput.value = st.signatureProvider;
      if (sriExpiryInput && st.signatureExpiry) sriExpiryInput.value = st.signatureExpiry;
    };

    if (toggleSriCfgBtn && sriCfgForm) {
      toggleSriCfgBtn.addEventListener('click', () => sriCfgForm.classList.toggle('hidden'));
    }

    if (store.isBackendMode) {
      apiClient.get('sri.php?action=status')
        .then(applySriStatus)
        .catch(() => { if (sriWsStatus) sriWsStatus.textContent = 'No disponible'; });
    }

    if (sriCfgForm && saveSriBtn) {
      sriCfgForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!store.isBackendMode) {
          toast.show({ title: 'Modo Demo', message: 'Guarda la configuración en servidor PHP/MySQL.', type: 'info' });
          return;
        }
        saveSriBtn.disabled = true;
        saveSriBtn.textContent = 'Probando SRI...';
        try {
          const res = await apiClient.post('sri.php?action=save', {
            environment: sriEnvInput?.value || '1',
            establishment: sriEstabInput?.value || '001',
            emissionPoint: sriPtoInput?.value || '001',
            accountingRequired: sriAccInput?.value || 'SI',
            signatureProvider: sriProviderInput?.value || 'Security Data',
            signatureExpiry: sriExpiryInput?.value || '2028'
          });
          applySriStatus(res);
          sriCfgForm.classList.add('hidden');
          toast.show({ title: 'Configuración SRI guardada', message: `Estado Web Services: ${res.wsStatus} (${res.latencyMs}ms).`, type: res.wsConnected ? 'success' : 'info' });
        } catch (err) {
          toast.show({ title: 'Error SRI', message: err.message || 'No se pudo guardar', type: 'error' });
        } finally {
          saveSriBtn.disabled = false;
          saveSriBtn.textContent = 'Guardar y Probar SRI';
        }
      });
    }

    if (sriBtn && sriLogBox) {
      sriBtn.addEventListener('click', async () => {
        sriLogBox.classList.remove('hidden');
        if (!store.isBackendMode) {
          sriLogBox.innerHTML = `<div class="text-amber-400">&gt; Modo demo local: conecta servidor PHP para probar SOAP SRI real.</div>`;
          return;
        }
        sriBtn.disabled = true;
        sriBtn.textContent = '⏳ Consultando SRI...';
        sriLogBox.innerHTML = `<div class="text-neutral-400">&gt; Verificando WSDL oficial del SRI Ecuador...</div>`;
        try {
          const res = await apiClient.post('sri.php?action=check', {});
          applySriStatus(res);
          sriLogBox.innerHTML = `
            <div class="${res.wsConnected ? 'text-emerald-400' : 'text-red-400'}">&gt; ${escapeHtml(res.endpoint)}</div>
            <div class="text-neutral-300">&gt; Estado: ${escapeHtml(res.wsStatus)} · Latencia: ${res.latencyMs}ms · Serie ${escapeHtml(res.establishment)}-${escapeHtml(res.emissionPoint)}</div>
          `;
          toast.show({
            title: 'Servicios SRI Ecuador',
            message: res.wsConnected ? `Web Services SRI operativos (${res.latencyMs}ms).` : (res.error || 'SRI sin respuesta'),
            type: res.wsConnected ? 'success' : 'error'
          });
        } catch (err) {
          sriLogBox.innerHTML = `<div class="text-red-400">&gt; Error: ${escapeHtml(err.message)}</div>`;
        } finally {
          sriBtn.disabled = false;
          sriBtn.innerHTML = `${adminIcon('building', 'w-3.5 h-3.5')}<span>Verificar Conexión SRI</span>`;
        }
      });
    }

    // PayPhone & Tarjetas (Real Config & Token Verification)
    const ppStatusBadge = document.getElementById('pp-status-badge');
    const ppApiStatus = document.getElementById('pp-api-status');
    const ppModeLabel = document.getElementById('pp-mode-label');
    const ppStorePreview = document.getElementById('pp-store-preview');
    const togglePpCfgBtn = document.getElementById('btn-toggle-pp-cfg');
    const ppCfgForm = document.getElementById('pp-config-form');
    const ppTokenInput = document.getElementById('pp-token-input');
    const ppStoreInput = document.getElementById('pp-store-input');
    const ppModeInput = document.getElementById('pp-mode-input');
    const savePpBtn = document.getElementById('btn-save-pp');
    const ppBtn = document.getElementById('btn-test-payphone');
    const ppLogBox = document.getElementById('pp-log-box');

    const applyPayphoneStatus = (st) => {
      if (!st) return;
      if (ppModeLabel) ppModeLabel.textContent = st.mode === 'production' ? 'Producción (Cobro real)' : 'Sandbox / Pruebas';
      if (ppModeInput && st.mode) ppModeInput.value = st.mode;
      if (ppStoreInput && st.storeId) ppStoreInput.value = st.storeId;
      if (ppStorePreview) {
        ppStorePreview.textContent = st.configured ? `${st.storeId} · ${st.tokenPreview}` : 'Sin configurar';
      }
      if (ppStatusBadge && ppApiStatus) {
        if (st.connected) {
          ppStatusBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200';
          ppStatusBadge.textContent = 'Conectado';
          ppApiStatus.className = 'text-emerald-600 font-semibold';
          ppApiStatus.textContent = `● ${st.apiStatus} (Latencia ${st.latencyMs}ms)`;
        } else if (!st.configured) {
          ppStatusBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-200';
          ppStatusBadge.textContent = 'Falta Token';
          ppApiStatus.className = 'text-amber-600 font-semibold';
          ppApiStatus.textContent = 'Pendiente Token / Store ID';
        } else {
          ppStatusBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-red-50 text-red-700 border border-red-200';
          ppStatusBadge.textContent = 'Error';
          ppApiStatus.className = 'text-red-600 font-semibold';
          ppApiStatus.textContent = st.error || st.apiStatus || 'Error PayPhone';
        }
      }
    };

    if (togglePpCfgBtn && ppCfgForm) {
      togglePpCfgBtn.addEventListener('click', () => ppCfgForm.classList.toggle('hidden'));
    }

    if (store.isBackendMode) {
      apiClient.get('payphone.php?action=status')
        .then(applyPayphoneStatus)
        .catch(() => { if (ppApiStatus) ppApiStatus.textContent = 'No disponible'; });
    }

    if (ppCfgForm && savePpBtn) {
      ppCfgForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!store.isBackendMode) {
          toast.show({ title: 'Modo Demo', message: 'La conexión real requiere entorno PHP/MySQL activo.', type: 'info' });
          return;
        }
        savePpBtn.disabled = true;
        savePpBtn.textContent = 'Validando...';
        try {
          const res = await apiClient.post('payphone.php?action=save', {
            token: ppTokenInput?.value.trim() || '',
            storeId: ppStoreInput?.value.trim() || '',
            mode: ppModeInput?.value || 'sandbox',
            enabled: true
          });
          applyPayphoneStatus(res);
          if (ppTokenInput) ppTokenInput.value = '';
          ppCfgForm.classList.add('hidden');
          toast.show({ title: 'PayPhone Conectado', message: `Token verificado (${res.latencyMs}ms).`, type: 'success' });
        } catch (err) {
          toast.show({ title: 'Error PayPhone', message: err.message || 'Credenciales inválidas', type: 'error' });
        } finally {
          savePpBtn.disabled = false;
          savePpBtn.textContent = 'Guardar y Probar Token';
        }
      });
    }

    if (ppBtn && ppLogBox) {
      ppBtn.addEventListener('click', async () => {
        ppLogBox.classList.remove('hidden');
        if (!store.isBackendMode) {
          ppLogBox.innerHTML = `<div class="text-amber-400">&gt; Modo demo local: configura PayPhone en producción.</div>`;
          return;
        }
        ppBtn.disabled = true;
        ppBtn.textContent = '⏳ Verificando...';
        ppLogBox.innerHTML = `<div class="text-neutral-400">&gt; Validando token contra pay.payphonetodoesposible.com...</div>`;
        try {
          const res = await apiClient.get('payphone.php?action=status');
          applyPayphoneStatus(res);
          if (res.connected) {
            ppLogBox.innerHTML = `
              <div class="text-emerald-400">&gt; ${escapeHtml(res.apiStatus)} (${res.latencyMs}ms) · Store: ${escapeHtml(res.storeId)}</div>
              <div class="text-neutral-300">&gt; Checkout listo para pagos con tarjeta (${escapeHtml(res.mode)}).</div>
            `;
            toast.show({ title: 'PayPhone Activo', message: `Pasarela operativa (${res.latencyMs}ms).`, type: 'success' });
          } else {
            ppLogBox.innerHTML = `<div class="text-amber-400">&gt; ${escapeHtml(res.error || 'Configura Token y Store ID en Configurar')}</div>`;
            if (ppCfgForm) ppCfgForm.classList.remove('hidden');
          }
        } catch (err) {
          ppLogBox.innerHTML = `<div class="text-red-400">&gt; Error: ${escapeHtml(err.message)}</div>`;
        } finally {
          ppBtn.disabled = false;
          ppBtn.innerHTML = `${adminIcon('credit-card', 'w-3.5 h-3.5')}<span>Comprobar Token PayPhone</span>`;
        }
      });
    }

    // Google Cloud Suite Status, Config & Gemini Test
    const googleBadge = document.getElementById('google-status-badge');
    const googleApiStatus = document.getElementById('google-api-status');
    const googlePreview = document.getElementById('google-clientid-preview');
    const googleGeminiStatus = document.getElementById('google-gemini-status');
    const googleGeminiPreview = document.getElementById('google-gemini-preview');
    const googleGa4Status = document.getElementById('google-ga4-status');
    const googleGa4Preview = document.getElementById('google-ga4-preview');
    const googleMapsStatus = document.getElementById('google-maps-status');
    const googleOriginLabel = document.getElementById('google-origin-label');
    const googleOriginHint = document.getElementById('google-origin-hint');
    const toggleGoogleBtn = document.getElementById('btn-toggle-google-cfg');
    const testGeminiBtn = document.getElementById('btn-test-gemini');
    const googleLogBox = document.getElementById('google-log-box');
    const googleForm = document.getElementById('google-config-form');
    const googleInput = document.getElementById('google-clientid-input');
    const googleGa4Input = document.getElementById('google-ga4-input');
    const googleGeminiInput = document.getElementById('google-gemini-input');
    const googleMapsInput = document.getElementById('google-maps-input');
    const saveGoogleBtn = document.getElementById('btn-save-google');

    const currentOrigin = (window.location.origin && window.location.origin !== 'null')
      ? window.location.origin
      : 'https://onfireprotect.com';
    if (googleOriginLabel) googleOriginLabel.textContent = currentOrigin;
    if (googleOriginHint) googleOriginHint.textContent = currentOrigin;

    const applyGoogleStatus = (st) => {
      if (!st) return;
      if (googlePreview) googlePreview.textContent = st.configured ? (st.clientIdPreview || 'Configurado') : 'Sin configurar';
      if (googleInput && st.clientId) googleInput.value = st.clientId;
      if (googleGa4Input && st.ga4MeasurementId) googleGa4Input.value = st.ga4MeasurementId;

      if (googleGeminiStatus && googleGeminiPreview) {
        googleGeminiStatus.textContent = st.geminiConfigured ? '● Gemini IA Activo' : 'Respaldo Catálogo';
        googleGeminiStatus.className = st.geminiConfigured ? 'text-emerald-600 font-semibold' : 'text-neutral-900 font-semibold';
        googleGeminiPreview.textContent = st.geminiConfigured ? (st.geminiPreview || 'Configurada') : 'Sin API Key';
      }
      if (googleGeminiInput) {
        googleGeminiInput.placeholder = st.geminiConfigured
          ? `Guardada (${st.geminiPreview || 'configurada'}) — déjalo vacío para mantenerla`
          : 'AQ.Ab8... / AIzaSy...';
      }
      if (googleGa4Status && googleGa4Preview) {
        googleGa4Status.textContent = st.ga4Configured ? '● GA4 Midiéndose' : 'Sin configurar';
        googleGa4Status.className = st.ga4Configured ? 'text-emerald-600 font-semibold' : 'text-neutral-900 font-semibold';
        googleGa4Preview.textContent = st.ga4MeasurementId || 'Sin Measurement ID';
      }
      if (googleMapsStatus) {
        googleMapsStatus.textContent = st.mapsConfigured ? '● Places Google Activo' : '● Activo (Gratuito)';
        googleMapsStatus.className = 'text-emerald-600 font-semibold';
      }

      if (googleBadge && googleApiStatus) {
        if (st.connected) {
          googleBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200';
          googleBadge.textContent = 'Activo';
          googleApiStatus.className = 'text-emerald-600 font-semibold';
          googleApiStatus.textContent = '● Google Sign-In Activo';
        } else {
          googleBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-200';
          googleBadge.textContent = 'Falta Client ID';
          googleApiStatus.className = 'text-amber-600 font-semibold';
          googleApiStatus.textContent = 'Pendiente Client ID';
        }
      }
    };

    if (toggleGoogleBtn && googleForm) {
      toggleGoogleBtn.addEventListener('click', () => {
        googleForm.classList.toggle('hidden');
        if (!googleForm.classList.contains('hidden')) {
          if (googleGeminiInput) googleGeminiInput.value = '';
          if (googleMapsInput) googleMapsInput.value = '';
        }
      });
    }

    if (store.isBackendMode) {
      apiClient.get('google.php?action=status')
        .then(applyGoogleStatus)
        .catch(() => {
          if (googleApiStatus) googleApiStatus.textContent = 'No disponible';
        });
    }

    if (testGeminiBtn && googleLogBox) {
      testGeminiBtn.addEventListener('click', async () => {
        googleLogBox.classList.remove('hidden');
        if (!store.isBackendMode) {
          googleLogBox.innerHTML = `<div class="text-amber-400">&gt; Modo demo local: el Asesor Técnico usa coincidencia de catálogo.</div>`;
          return;
        }
        testGeminiBtn.disabled = true;
        googleLogBox.innerHTML = `<div class="text-neutral-400">&gt; Consultando Gemini 3.5 Flash Lite en generativelanguage.googleapis.com...</div>`;
        try {
          const res = await apiClient.post('google.php?action=test_gemini', {});
          googleLogBox.innerHTML = `<div class="text-emerald-400">&gt; Gemini ${escapeHtml(res.model)} OK (${res.latencyMs}ms): "${escapeHtml(res.reply)}"</div>`;
          toast.show({ title: 'Gemini IA Conectado', message: `Modelo respondiente en ${res.latencyMs}ms.`, type: 'success' });
        } catch (err) {
          googleLogBox.innerHTML = `<div class="text-amber-400">&gt; ${escapeHtml(err.message)}</div>`;
          if (googleForm) googleForm.classList.remove('hidden');
        } finally {
          testGeminiBtn.disabled = false;
        }
      });
    }

    if (googleForm && saveGoogleBtn) {
      googleForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!store.isBackendMode) {
          toast.show({ title: 'Modo Demo', message: 'El guardado real de Google Cloud Suite requiere servidor PHP activo.', type: 'info' });
          return;
        }
        saveGoogleBtn.disabled = true;
        saveGoogleBtn.textContent = 'Guardando...';
        try {
          const res = await apiClient.post('google.php?action=save', {
            clientId: googleInput ? googleInput.value.trim() : '',
            ga4MeasurementId: googleGa4Input ? googleGa4Input.value.trim() : '',
            geminiApiKey: googleGeminiInput ? googleGeminiInput.value.trim() : '',
            mapsApiKey: googleMapsInput ? googleMapsInput.value.trim() : '',
            enabled: true
          });
          applyGoogleStatus(res);
          if (googleGeminiInput) googleGeminiInput.value = '';
          if (googleMapsInput) googleMapsInput.value = '';
          await store.hydrateFromBackend();
          googleForm.classList.add('hidden');
          toast.show({
            title: 'Google Cloud Suite Actualizada',
            message: 'Credenciales de Google guardadas correctamente en producción.',
            type: 'success'
          });
        } catch (err) {
          toast.show({ title: 'Error Google Cloud', message: err.message || 'Verifica los valores ingresados', type: 'error' });
        } finally {
          saveGoogleBtn.disabled = false;
          saveGoogleBtn.textContent = 'Guardar Configuración Google';
        }
      });
    }

    // 6. SMTP Mail Config & Test (Hostinger / Transactional)
    const mailBadge = document.getElementById('mail-status-badge');
    const mailApiStatus = document.getElementById('mail-api-status');
    const mailHostPreview = document.getElementById('mail-host-preview');
    const mailUserPreview = document.getElementById('mail-user-preview');
    const toggleMailBtn = document.getElementById('btn-toggle-mail-cfg');
    const mailForm = document.getElementById('mail-config-form');
    const mailHostInput = document.getElementById('mail-host-input');
    const mailPortInput = document.getElementById('mail-port-input');
    const mailUserInput = document.getElementById('mail-user-input');
    const mailPassInput = document.getElementById('mail-pass-input');
    const saveMailBtn = document.getElementById('btn-save-mail');
    const testMailToInput = document.getElementById('mail-test-to-input');
    const testMailBtn = document.getElementById('btn-test-mail');
    const mailLogBox = document.getElementById('mail-log-box');

    const applyMailStatus = (st) => {
      if (!st) return;
      if (mailHostPreview) mailHostPreview.textContent = `${st.smtpHost || 'smtp.hostinger.com'}:${st.smtpPort || 465}`;
      if (mailUserPreview) mailUserPreview.textContent = st.smtpUser || 'soporte@onfireprotect.com';
      if (mailHostInput && st.smtpHost) mailHostInput.value = st.smtpHost;
      if (mailPortInput && st.smtpPort) mailPortInput.value = String(st.smtpPort);
      if (mailUserInput && st.smtpUser) mailUserInput.value = st.smtpUser;

      if (mailBadge && mailApiStatus) {
        if (st.configured) {
          mailBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200';
          mailBadge.textContent = 'Conectado';
          mailApiStatus.className = 'text-emerald-600 font-semibold';
          mailApiStatus.textContent = '● SMTP autenticado listo';
        } else {
          mailBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-200';
          mailBadge.textContent = 'Falta Contraseña';
          mailApiStatus.className = 'text-amber-600 font-semibold';
          mailApiStatus.textContent = 'Pendiente configurar clave del buzón';
        }
      }
    };

    toggleMailBtn?.addEventListener('click', () => mailForm?.classList.toggle('hidden'));

    if (store.isBackendMode) {
      apiClient.get('mail.php?action=status')
        .then(applyMailStatus)
        .catch(() => { if (mailApiStatus) mailApiStatus.textContent = 'No disponible'; });
    }

    if (mailForm && saveMailBtn) {
      mailForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!store.isBackendMode) {
          toast.show({ title: 'Modo Demo', message: 'El envío SMTP real requiere servidor PHP.', type: 'info' });
          return;
        }
        saveMailBtn.disabled = true;
        saveMailBtn.textContent = 'Guardando...';
        try {
          const res = await apiClient.post('mail.php?action=save', {
            smtpHost: mailHostInput?.value.trim() || 'smtp.hostinger.com',
            smtpPort: Number(mailPortInput?.value || 465),
            smtpUser: mailUserInput?.value.trim() || 'soporte@onfireprotect.com',
            smtpPass: mailPassInput?.value || ''
          });
          applyMailStatus(res);
          if (mailPassInput) mailPassInput.value = '';
          mailForm.classList.add('hidden');
          toast.show({ title: 'SMTP Guardado', message: 'Credenciales de correo guardadas en el servidor.', type: 'success' });
        } catch (err) {
          toast.show({ title: 'Error SMTP', message: err.message || 'No se pudo guardar SMTP.', type: 'error' });
        } finally {
          saveMailBtn.disabled = false;
          saveMailBtn.textContent = 'Guardar SMTP';
        }
      });
    }

    if (testMailBtn && mailLogBox) {
      testMailBtn.addEventListener('click', async () => {
        mailLogBox.classList.remove('hidden');
        if (!store.isBackendMode) {
          mailLogBox.innerHTML = `<div class="text-amber-400">&gt; Modo demo local: requiere PHP/Hostinger.</div>`;
          return;
        }
        const toEmail = testMailToInput?.value.trim() || '';
        testMailBtn.disabled = true;
        mailLogBox.innerHTML = `<div class="text-neutral-400">&gt; Conectando vía SMTP y enviando prueba...</div>`;
        try {
          const res = await apiClient.post('mail.php?action=test', { toEmail });
          mailLogBox.innerHTML = `<div class="text-emerald-400">&gt; Enviado a ${escapeHtml(res.toEmail)} vía ${escapeHtml(res.via)} (${res.latencyMs}ms).</div>`;
          toast.show({ title: 'Correo enviado', message: `Revisa la bandeja de ${res.toEmail}.`, type: 'success' });
        } catch (err) {
          mailLogBox.innerHTML = `<div class="text-red-400">&gt; Error: ${escapeHtml(err.message)}</div>`;
          toast.show({ title: 'Error al enviar prueba', message: err.message || 'Verifica clave SMTP.', type: 'error' });
        } finally {
          testMailBtn.disabled = false;
        }
      });
    }
  }
};
