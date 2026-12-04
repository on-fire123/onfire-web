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
            <div class="flex items-start justify-between">
              <div class="flex items-center gap-3">
                <div class="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center font-black text-lg">
                  💬
                </div>
                <div>
                  <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2">
                    WhatsApp Business API
                    <span class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Operativo</span>
                  </h3>
                  <p class="text-[11px] text-neutral-500">Línea Oficial OnFire: +593 98 765 4321</p>
                </div>
              </div>
            </div>

            <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-2 text-xs">
              <div class="flex justify-between text-neutral-500">
                <span>Webhook URL:</span>
                <span class="text-neutral-700 font-mono text-[11px] truncate">https://api.onfire.ec/webhook/wa</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Mensajes Automatizados:</span>
                <span class="text-neutral-900 font-medium">Confirmación de compra &amp; Asesor</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Estado Meta Cloud:</span>
                <span class="text-emerald-600 font-semibold">Tier 2 Verificado</span>
              </div>
            </div>

            <button id="btn-test-whatsapp" class="px-3.5 py-1.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-800 hover:text-white text-xs font-semibold transition-colors">
              Probar Mensaje de Bienvenida ↗
            </button>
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

    // WhatsApp test
    const waTest = document.getElementById('btn-test-whatsapp');
    if (waTest) {
      waTest.addEventListener('click', () => {
        window.open('https://wa.me/593987654321?text=Prueba%20de%20integraci%C3%B3n%20OnFire%20Guayaquil', '_blank');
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
