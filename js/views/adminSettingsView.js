/**
 * ONFIRE - CONFIGURACIÓN GENERAL DEL SISTEMA (ADMIN)
 * Parámetros fiscales, impuestos SRI, notificaciones y mantenimiento
 */

import { store } from '../store.js';
import { adminLayout, adminIcon } from './adminLayout.js';
import { toast } from '../components/toast.js';

export const adminSettingsView = {
  render() {
    const config = store.getSiteConfig();
    const notifications = config.notifications || { newOrder: true, newQuote: true, lowStock: true };
    const maintenance = config.maintenance || {
      enabled: false,
      title: 'Sitio en Mantenimiento y Actualización',
      message: 'Estamos realizando mejoras técnicas en nuestra plataforma para ofrecerte una mejor experiencia. Muy pronto estaremos completamente en línea.',
      etaText: 'Atención comercial y cotizaciones disponibles por nuestros canales directos.',
      previewKey: 'onfire-preview'
    };
    const originBase = (window.location.origin && window.location.origin !== 'null') ? window.location.origin : 'https://onfireprotect.com';
    const previewUrl = `${originBase}/?preview=${encodeURIComponent(maintenance.previewKey || 'onfire-preview')}`;

    const contentHtml = `
      <div class="space-y-6 max-w-4xl">
        
        <!-- Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Configuración del Sistema</h1>
            <p class="text-xs text-neutral-500">Ajustes generales de la empresa, modo mantenimiento, parámetros SRI y alertas.</p>
          </div>
          <button id="btn-save-settings" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-sm">
            Guardar Configuración
          </button>
        </div>

        <!-- 0. Maintenance Mode & Admin Preview -->
        <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 space-y-4 shadow-xs">
          <div class="flex items-center justify-between gap-3 pb-3 border-b border-neutral-100">
            <div class="flex items-center gap-2.5">
              <span class="w-7 h-7 rounded-lg bg-neutral-100 border border-neutral-200/70 text-neutral-700 flex items-center justify-center">${adminIcon('shield', 'w-4 h-4')}</span>
              <div>
                <h2 class="text-sm font-bold text-neutral-900">Modo Mantenimiento (Sitio en Desarrollo)</h2>
                <p class="text-[11px] text-neutral-500">Muestra pantalla en actualización a visitantes mientras tú ves el sitio completo.</p>
              </div>
            </div>
            <span id="maint-status-pill" class="px-2.5 py-1 rounded-full text-[10px] font-bold border ${maintenance.enabled ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}">
              ${maintenance.enabled ? 'Mantenimiento Activo' : 'Sitio Público'}
            </span>
          </div>

          <label class="flex items-center justify-between p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 cursor-pointer">
            <div>
              <span class="font-bold text-neutral-900 text-xs block">Activar pantalla de mantenimiento para visitantes públicos</span>
              <span class="text-[11px] text-neutral-500">Con tu sesión de Administrador o el enlace de vista previa seguirás viendo toda la web normal.</span>
            </div>
            <input type="checkbox" id="set-maint-enabled" ${maintenance.enabled ? 'checked' : ''} class="w-4 h-4 rounded border-neutral-300 text-red-600 focus:ring-0" />
          </label>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título en Pantalla de Mantenimiento</label>
              <input type="text" id="set-maint-title" value="${store.escapeHtml(maintenance.title || '')}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:outline-none focus:border-red-500" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Llave Secreta de Vista Previa (?preview=...)</label>
              <input type="text" id="set-maint-key" value="${store.escapeHtml(maintenance.previewKey || 'onfire-preview')}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 font-mono text-xs focus:bg-white focus:outline-none focus:border-red-500" />
            </div>
            <div class="sm:col-span-2">
              <label class="block font-semibold text-neutral-700 mb-1">Mensaje para Visitantes</label>
              <textarea id="set-maint-message" rows="2" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:outline-none focus:border-red-500">${store.escapeHtml(maintenance.message || '')}</textarea>
            </div>
          </div>

          <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div class="min-w-0">
              <span class="text-[10px] font-bold uppercase text-neutral-400 block">Enlace privado para probar sin iniciar sesión Admin (ej. móvil / incógnito):</span>
              <code id="maint-preview-url" class="text-[11px] font-mono text-neutral-800 break-all">${store.escapeHtml(previewUrl)}</code>
            </div>
            <button type="button" id="btn-copy-preview-url" class="px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-red-600 text-white text-[11px] font-semibold transition-colors shrink-0 inline-flex items-center gap-1.5">
              ${adminIcon('copy', 'w-3.5 h-3.5')}
              <span>Copiar enlace</span>
            </button>
          </div>
        </div>

        <!-- 1. Fiscal and Commercial Parameters -->
        <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 space-y-4 shadow-xs">
          <div class="flex items-center gap-2.5 pb-3 border-b border-neutral-100">
            <span class="w-7 h-7 rounded-lg bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center">${adminIcon('building', 'w-4 h-4')}</span>
            <h2 class="text-sm font-bold text-neutral-900">Parámetros Comerciales &amp; SRI</h2>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Razón Social</label>
              <input type="text" id="set-legal-name" value="${store.escapeHtml(config.company.legalName || config.company.name || '')}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:outline-none focus:border-red-500" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">RUC Registrado</label>
              <input type="text" id="set-ruc" value="${store.escapeHtml(config.company.ruc || '')}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:outline-none focus:border-red-500" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Moneda Oficial de Transacción</label>
              <input type="text" disabled value="USD - Dólar Estadounidense ($)" class="w-full px-3 py-2 rounded-xl bg-[#f4f5f7] border border-neutral-200 text-neutral-500 text-xs cursor-not-allowed" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Tarifa General del IVA (Ecuador)</label>
              <input type="text" disabled value="15% IVA (Ley Orgánica SRI)" class="w-full px-3 py-2 rounded-xl bg-[#f4f5f7] border border-neutral-200 text-neutral-500 text-xs cursor-not-allowed" />
            </div>

            <div class="sm:col-span-2">
              <label class="block font-semibold text-neutral-700 mb-1">Dirección Matriz</label>
              <input type="text" id="set-address" value="${store.escapeHtml(config.company.address || '')}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:outline-none focus:border-red-500" />
            </div>
          </div>
        </div>

        <!-- 2. Notifications & Alerts -->
        <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 space-y-4 shadow-xs">
          <div class="flex items-center gap-2.5 pb-3 border-b border-neutral-100">
            <span class="w-7 h-7 rounded-lg bg-neutral-100 border border-neutral-200/70 text-neutral-700 flex items-center justify-center">${adminIcon('bell', 'w-4 h-4')}</span>
            <h2 class="text-sm font-bold text-neutral-900">Notificaciones y Alertas Automáticas</h2>
          </div>

          <div class="space-y-3 text-xs">
            <label class="flex items-center justify-between p-3 rounded-xl bg-[#f8fafc] border border-neutral-200/70 cursor-pointer">
              <div>
                <span class="font-bold text-neutral-900 block">Aviso inmediato por nuevo pedido</span>
                <span class="text-[10px] text-neutral-500">Notificar cuando un cliente realiza una compra en línea</span>
              </div>
              <input type="checkbox" id="set-alert-order" ${notifications.newOrder !== false ? 'checked' : ''} class="rounded border-neutral-300 text-red-600 focus:ring-0" />
            </label>

            <label class="flex items-center justify-between p-3 rounded-xl bg-[#f8fafc] border border-neutral-200/70 cursor-pointer">
              <div>
                <span class="font-bold text-neutral-900 block">Alerta de nueva cotización entrante</span>
                <span class="text-[10px] text-neutral-500">Notificar a ejecutivos técnicos comerciales en Guayaquil</span>
              </div>
              <input type="checkbox" id="set-alert-quote" ${notifications.newQuote !== false ? 'checked' : ''} class="rounded border-neutral-300 text-red-600 focus:ring-0" />
            </label>

            <label class="flex items-center justify-between p-3 rounded-xl bg-[#f8fafc] border border-neutral-200/70 cursor-pointer">
              <div>
                <span class="font-bold text-neutral-900 block">Alerta de stock crítico</span>
                <span class="text-[10px] text-neutral-500">Avisar cuando un equipo tenga 5 o menos unidades en bodega</span>
              </div>
              <input type="checkbox" id="set-alert-stock" ${notifications.lowStock !== false ? 'checked' : ''} class="rounded border-neutral-300 text-red-600 focus:ring-0" />
            </label>
          </div>
        </div>

        ${store.isBackendMode ? `
          <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 space-y-3 shadow-xs">
            <h2 class="text-sm font-bold text-neutral-900">Sincronización con Servidor MySQL (Hostinger)</h2>
            <p class="text-xs text-neutral-500">
              Los cambios se guardan directamente en tu base de datos MySQL. Si modificaste registros directamente en phpMyAdmin, puedes recargar el caché de la sesión aquí.
            </p>
            <button id="btn-sync-mysql" class="px-4 py-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-800 hover:text-white font-bold text-xs transition-colors inline-flex items-center gap-2">
              ${adminIcon('refresh', 'w-3.5 h-3.5')}
              <span>Recargar datos desde MySQL</span>
            </button>
          </div>
        ` : `
          <div class="p-6 rounded-2xl bg-red-50/70 border border-red-200 space-y-4 shadow-xs">
            <div class="flex items-center gap-2.5 pb-3 border-b border-red-200/70">
              <span class="w-7 h-7 rounded-lg bg-red-100 border border-red-200 text-red-700 flex items-center justify-center">${adminIcon('alert', 'w-4 h-4')}</span>
              <div>
                <h2 class="text-sm font-bold text-red-900">Zona de Restauración de la Demostración</h2>
                <span class="text-[10px] text-red-700">Permite dejar la plataforma local limpia como el primer día</span>
              </div>
            </div>
            <p class="text-xs text-red-800 leading-relaxed">
              Si realizaste modificaciones locales de prueba, puedes regresar toda la información local al estado original.
            </p>
            <div class="pt-1">
              <button id="btn-reset-demo-data" class="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs shadow-sm transition-all flex items-center gap-2">
                <span>↺ Restablecer datos de demostración</span>
              </button>
            </div>
          </div>
        `}

      </div>
    `;

    return adminLayout.render(contentHtml, 'configuracion');
  },

  mount() {
    adminLayout.mount();

    const maintKeyInput = document.getElementById('set-maint-key');
    const maintUrlEl = document.getElementById('maint-preview-url');
    const copyPrevBtn = document.getElementById('btn-copy-preview-url');
    const originBase = (window.location.origin && window.location.origin !== 'null') ? window.location.origin : 'https://onfireprotect.com';

    if (maintKeyInput && maintUrlEl) {
      maintKeyInput.addEventListener('input', () => {
        const keyVal = maintKeyInput.value.trim() || 'onfire-preview';
        maintUrlEl.textContent = `${originBase}/?preview=${encodeURIComponent(keyVal)}`;
      });
    }
    if (copyPrevBtn && maintUrlEl) {
      copyPrevBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(maintUrlEl.textContent || '');
          toast.show({ title: 'Enlace copiado', message: 'Compártelo o ábrelo en incógnito para ver el sitio en desarrollo.', type: 'success' });
        } catch (_) {
          toast.show({ title: 'Enlace de vista previa', message: maintUrlEl.textContent || '', type: 'info' });
        }
      });
    }

    const saveBtn = document.getElementById('btn-save-settings');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const cfg = JSON.parse(JSON.stringify(store.getSiteConfig()));
        const maintEnabled = !!document.getElementById('set-maint-enabled')?.checked;
        const maintKey = (document.getElementById('set-maint-key')?.value || 'onfire-preview').trim() || 'onfire-preview';
        cfg.maintenance = {
          ...(cfg.maintenance || {}),
          enabled: maintEnabled,
          title: (document.getElementById('set-maint-title')?.value || '').trim() || 'Sitio en Mantenimiento y Actualización',
          message: (document.getElementById('set-maint-message')?.value || '').trim() || 'Estamos realizando mejoras técnicas en nuestra plataforma.',
          previewKey: maintKey
        };
        cfg.company.legalName = document.getElementById('set-legal-name')?.value || cfg.company.legalName;
        cfg.company.ruc = document.getElementById('set-ruc')?.value || cfg.company.ruc;
        cfg.company.address = document.getElementById('set-address')?.value || cfg.company.address;
        cfg.notifications = {
          newOrder: !!document.getElementById('set-alert-order')?.checked,
          newQuote: !!document.getElementById('set-alert-quote')?.checked,
          lowStock: !!document.getElementById('set-alert-stock')?.checked
        };
        store.saveSiteConfig(cfg);
        const pill = document.getElementById('maint-status-pill');
        if (pill) {
          pill.className = `px-2.5 py-1 rounded-full text-[10px] font-bold border ${maintEnabled ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}`;
          pill.textContent = maintEnabled ? 'Mantenimiento Activo' : 'Sitio Público';
        }
        toast.show({
          title: "Configuración guardada",
          message: maintEnabled ? "Modo mantenimiento activado para visitantes públicos." : "Parámetros guardados y sitio visible para todo el público.",
          type: "success"
        });
      });
    }

    const syncBtn = document.getElementById('btn-sync-mysql');
    if (syncBtn) {
      syncBtn.addEventListener('click', async () => {
        await store.hydrateFromBackend();
        toast.show({ title: "Sincronizado", message: "Datos actualizados desde MySQL.", type: "success" });
        const app = document.getElementById('app');
        if (app) { app.innerHTML = this.render(); this.mount(); }
      });
    }

    const resetBtn = document.getElementById('btn-reset-demo-data');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm("¿Estás seguro de que deseas restablecer todos los datos locales de demostración?")) {
          store.resetToDefaults();
          toast.show({
            title: "Datos restablecidos con éxito",
            message: "La plataforma OnFire ha vuelto a su configuración original.",
            type: "success"
          });
          setTimeout(() => {
            window.location.hash = '#/admin';
          }, 800);
        }
      });
    }
  }
};
