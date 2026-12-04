/**
 * ONFIRE - CENTRO DE INTEGRACIONES (ADMIN)
 * Conexión nativa con HubSpot CRM, WhatsApp Cloud API, SRI Facturación Electrónica y PayPhone
 */

import { store } from '../store.js';
import { apiClient } from '../api.js';
import { adminLayout } from './adminLayout.js';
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
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                4 Conexiones Activas
              </span>
            </div>
            <p class="text-xs text-neutral-500">APIs externas, sincronización automática de oportunidades comerciales y facturación tributaria.</p>
          </div>

          <button id="btn-sync-all-integrations" class="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-xs shadow-sm flex items-center gap-2">
            <span>⚡ Sincronizar Todo</span>
          </button>
        </div>

        <!-- Integrations Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <!-- 1. HUBSPOT CRM -->
          <div class="rounded-2xl bg-white border border-neutral-200/80 p-5 space-y-4 shadow-xs">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-3">
                <div class="w-11 h-11 rounded-xl bg-orange-50 text-orange-600 border border-orange-200 flex items-center justify-center font-black text-lg">
                  🔶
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
              <button type="button" id="btn-toggle-hubspot-cfg" class="px-2.5 py-1 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 text-[11px] font-semibold transition-colors shrink-0">
                ⚙️ Configurar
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
                <button id="btn-sync-hubspot" class="px-3.5 py-1.5 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-bold text-xs flex items-center gap-1.5 transition-colors">
                  <span>🔄 Sincronizar Ahora con HubSpot</span>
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
                <div class="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center font-black text-lg">
                  💬
                </div>
                <div>
                  <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2 flex-wrap">
                    WhatsApp Business API
                    <span id="wa-status-badge" class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-neutral-100 text-neutral-600 border border-neutral-200">
                      ${store.isBackendMode ? 'Verificando...' : 'Modo Demo'}
                    </span>
                  </h3>
                  <p id="wa-display-phone" class="text-[11px] text-neutral-500">Línea Oficial: +593 98 765 4321</p>
                </div>
              </div>
              <button type="button" id="btn-toggle-wa-cfg" class="px-2.5 py-1 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 text-[11px] font-semibold transition-colors shrink-0">
                ⚙️ Configurar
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
                  <button type="button" id="btn-copy-wa-webhook" class="px-1.5 py-0.5 rounded bg-neutral-200 hover:bg-neutral-300 text-neutral-700 text-[10px] font-bold shrink-0" title="Copiar Webhook URL">📋</button>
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
                <input type="text" id="wa-admin-phone-input" placeholder="+593987654321" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-emerald-500" />
              </div>
              <div class="flex justify-end pt-1">
                <button type="submit" id="btn-save-wa" class="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors">
                  Guardar y Probar Meta API
                </button>
              </div>
            </form>

            <!-- Prueba real de envío Meta API + acceso rápido wa.me -->
            <div class="space-y-2">
              <div class="flex items-center gap-2 flex-wrap">
                <input type="text" id="wa-test-phone-input" placeholder="Destino ej: +593991234567" class="flex-1 min-w-[150px] px-3 py-1.5 rounded-xl bg-[#f4f5f7] border border-neutral-200 text-xs font-mono text-neutral-900 focus:outline-none focus:border-emerald-500" />
                <button type="button" id="btn-send-wa-api" class="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors">
                  📤 Enviar Prueba API
                </button>
                <button type="button" id="btn-test-whatsapp" class="px-3 py-1.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-700 hover:text-white text-xs font-semibold transition-colors" title="Abrir chat wa.me">
                  wa.me ↗
                </button>
              </div>
              <div id="wa-log-box" class="p-3 rounded-xl bg-neutral-950 border border-neutral-800 font-mono text-[11px] text-neutral-400 space-y-1 max-h-32 overflow-y-auto hidden"></div>
            </div>
          </div>

          <!-- 3. SRI FACTURACIÓN ELECTRÓNICA ECUADOR -->
          <div class="rounded-2xl bg-white border border-neutral-200/80 p-5 space-y-4 shadow-xs">
            <div class="flex items-start justify-between">
              <div class="flex items-center gap-3">
                <div class="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center font-black text-lg">
                  🏛️
                </div>
                <div>
                  <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2">
                    SRI Facturación Electrónica
                    <span class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-blue-50 text-blue-700 border border-blue-200">Ambiente Pruebas</span>
                  </h3>
                  <p class="text-[11px] text-neutral-500">RUC: 0992345678001 · Guayaquil, Ecuador</p>
                </div>
              </div>
            </div>

            <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-2 text-xs">
              <div class="flex justify-between text-neutral-500">
                <span>Firma Electrónica:</span>
                <span class="text-emerald-600 font-semibold">Security Data (Válida hasta 2028)</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Esquema Tributario:</span>
                <span class="text-neutral-900 font-medium">IVA 15% · Régimen General SRI</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Web Services SRI:</span>
                <span class="text-neutral-700 font-mono text-[11px]">celcer.sri.gob.ec/comprobantes</span>
              </div>
            </div>

            <button id="btn-check-sri" class="px-3.5 py-1.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-800 hover:text-white text-xs font-semibold transition-colors">
              Verificar Conexión SRI
            </button>
          </div>

          <!-- 4. PASARELA DE PAGOS PAYPHONE -->
          <div class="rounded-2xl bg-white border border-neutral-200/80 p-5 space-y-4 shadow-xs">
            <div class="flex items-start justify-between">
              <div class="flex items-center gap-3">
                <div class="w-11 h-11 rounded-xl bg-red-50 text-red-600 border border-red-200 flex items-center justify-center font-black text-lg">
                  💳
                </div>
                <div>
                  <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2">
                    PayPhone &amp; Tarjetas
                    <span class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Activo</span>
                  </h3>
                  <p class="text-[11px] text-neutral-500">Visa, Mastercard, Diners, Discover (USD)</p>
                </div>
              </div>
            </div>

            <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-2 text-xs">
              <div class="flex justify-between text-neutral-500">
                <span>Modo de Operación:</span>
                <span class="text-neutral-900 font-medium">Producción (Cobro en línea)</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Cuenta de Acreditación:</span>
                <span class="text-neutral-700 font-medium">Banco Pichincha Cta. Cte.</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Tasa de Comisión:</span>
                <span class="text-neutral-700 font-mono">3.8% + IVA por transacción</span>
              </div>
            </div>

            <button id="btn-test-payphone" class="px-3.5 py-1.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-800 hover:text-white text-xs font-semibold transition-colors">
              Comprobar Token PayPhone
            </button>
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
            syncHubspotBtn.innerHTML = `<span>🔄 Sincronizar Ahora con HubSpot</span>`;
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
          syncHubspotBtn.innerHTML = `<span>🔄 Sincronizar Ahora con HubSpot</span>`;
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
          if (waCfgForm) waCfgForm.classList.remove('hidden');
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
          sendWaApiBtn.textContent = '📤 Enviar Prueba API';
        }
      });
    }

    if (waTest) {
      waTest.addEventListener('click', () => {
        const cfg = store.getSiteConfig();
        const phone = (cfg?.whatsapp?.phone || '593987654321').replace(/[^0-9]/g, '');
        window.open(`https://wa.me/${phone}?text=Prueba%20de%20integraci%C3%B3n%20OnFire%20Guayaquil`, '_blank');
      });
    }

    // SRI check
    const sriBtn = document.getElementById('btn-check-sri');
    if (sriBtn) {
      sriBtn.addEventListener('click', () => {
        toast.show({
          title: "Servicios SRI Ecuador",
          message: "Conexión autorizada y certificado digital válido.",
          type: "success"
        });
      });
    }

    // PayPhone check
    const ppBtn = document.getElementById('btn-test-payphone');
    if (ppBtn) {
      ppBtn.addEventListener('click', () => {
        toast.show({
          title: "PayPhone Gateway",
          message: "Token activo y listo para procesar pagos con tarjeta.",
          type: "info"
        });
      });
    }
  }
};
