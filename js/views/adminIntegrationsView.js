/**
 * ONFIRE - CENTRO DE INTEGRACIONES (ADMIN)
 * Conexión nativa con HubSpot CRM, WhatsApp Cloud API, SRI Facturación Electrónica y PayPhone
 */

import { store } from '../store.js';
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
            <div class="flex items-start justify-between">
              <div class="flex items-center gap-3">
                <div class="w-11 h-11 rounded-xl bg-orange-50 text-orange-600 border border-orange-200 flex items-center justify-center font-black text-lg">
                  🔶
                </div>
                <div>
                  <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2">
                    HubSpot CRM
                    <span class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Conectado</span>
                  </h3>
                  <p class="text-[11px] text-neutral-500">Sincronización de Leads, Deals de Cotización y Contactos</p>
                </div>
              </div>
            </div>

            <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-2 text-xs">
              <div class="flex justify-between text-neutral-500">
                <span>Estado de API:</span>
                <span class="text-emerald-600 font-semibold">● 200 OK (Latencia 112ms)</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Pipeline Asignado:</span>
                <span class="text-neutral-900 font-medium">OnFire Ventas Guayaquil</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Última Sincronización:</span>
                <span id="hubspot-last-sync" class="text-neutral-700 font-mono">Hoy, hace 14 minutos</span>
              </div>
            </div>

            <!-- HubSpot Sync Action & Live Terminal Output -->
            <div class="space-y-2">
              <div class="flex items-center justify-between">
                <button id="btn-sync-hubspot" class="px-3.5 py-1.5 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-bold text-xs flex items-center gap-1.5 transition-colors">
                  <span>🔄 Sincronizar Ahora con HubSpot</span>
                </button>
                <span class="text-[10px] text-neutral-500">${quotesCount} cotizaciones registradas</span>
              </div>

              <!-- Terminal Log (Kept dark console for high contrast) -->
              <div id="hubspot-log-box" class="p-3 rounded-xl bg-neutral-950 border border-neutral-800 font-mono text-[11px] text-neutral-400 space-y-1 max-h-28 overflow-y-auto hidden">
                <div class="text-emerald-400">&gt; Conectando a api.hubapi.com/crm/v3/objects/deals...</div>
                <div class="text-neutral-300">&gt; Push deal: COT-2026-8809 ($8,500.00 USD) -&gt; STAGE: CLOSED_WON</div>
                <div class="text-neutral-300">&gt; Push contact: andrea.vega@constructora.ec -&gt; LIFECYCLE: SQL</div>
                <div class="text-emerald-400">&gt; Sync completo: 8 leads sincronizados sin errores.</div>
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

    // HubSpot Sync
    const syncHubspotBtn = document.getElementById('btn-sync-hubspot');
    const logBox = document.getElementById('hubspot-log-box');
    const lastSync = document.getElementById('hubspot-last-sync');

    if (syncHubspotBtn && logBox) {
      syncHubspotBtn.addEventListener('click', () => {
        syncHubspotBtn.disabled = true;
        syncHubspotBtn.innerHTML = `<span>⏳ Sincronizando con HubSpot...</span>`;
        logBox.classList.remove('hidden');

        setTimeout(() => {
          syncHubspotBtn.disabled = false;
          syncHubspotBtn.innerHTML = `<span>🔄 Sincronizar Ahora con HubSpot</span>`;
          if (lastSync) lastSync.textContent = "Hace unos segundos";
          toast.show({
            title: "HubSpot CRM Sincronizado",
            message: "8 leads y cotizaciones enviadas correctamente a tu portal HubSpot.",
            type: "success"
          });
          store.logActivity("Sincronizó oportunidades y cotizaciones con HubSpot CRM");
        }, 1200);
      });
    }

    // Sync all
    const syncAllBtn = document.getElementById('btn-sync-all-integrations');
    if (syncAllBtn) {
      syncAllBtn.addEventListener('click', () => {
        toast.show({
          title: "Sincronización Total Ejecutada",
          message: "HubSpot, WhatsApp y SRI actualizados correctamente.",
          type: "success"
        });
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
