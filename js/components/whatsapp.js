/**
 * ONFIRE - WIDGET INTERACTIVO DE WHATSAPP
 * Experiencia de atención directa elegante, no intrusiva y configurable
 */

import { ONFIRE_DATA } from '../data.js';
import { store } from '../store.js';

export class WhatsAppWidget {
  constructor() {
    this.isOpen = false;
    this.selectedOption = 'Solicitar cotización';
    this.phone = ONFIRE_DATA.company.phoneClean;
    this.init();
  }

  isEcuadorOfficeHours() {
    try {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Guayaquil',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      const parts = Object.fromEntries(fmt.formatToParts(now).map(p => [p.type, p.value]));
      const isWeekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(parts.weekday);
      const mins = Number(parts.hour) * 60 + Number(parts.minute);
      return isWeekday && mins >= (8 * 60 + 30) && mins <= (17 * 60 + 30);
    } catch (_) {
      return false;
    }
  }

  init() {
    if (!document.body) {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => this.init());
      }
      return;
    }
    if (document.getElementById('onfire-whatsapp-widget')) return;

    const isOpenHours = this.isEcuadorOfficeHours();
    const statusBadgeClass = isOpenHours
      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
      : 'bg-white/[0.06] text-neutral-300 border-white/10';
    const statusLabel = isOpenHours ? 'En línea' : 'Asesor IA 24/7';
    const subLabel = isOpenHours
      ? 'Guayaquil, Ecuador · Soporte y Ventas'
      : 'Guayaquil · Horario oficina L–V 08:30–17:30';

    const wrapper = document.createElement('div');
    wrapper.id = 'onfire-whatsapp-widget';
    wrapper.className = 'fixed bottom-6 right-6 z-40 select-none';

    wrapper.innerHTML = `
      <!-- Popup Chat Box -->
      <div id="wa-chat-box" class="hidden mb-4 w-80 sm:w-96 rounded-2xl bg-neutral-900 border border-neutral-800 shadow-2xl overflow-hidden backdrop-blur-xl transition-all duration-300 transform scale-95 opacity-0 origin-bottom-right">
        <!-- Header -->
        <div class="bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 p-4 border-b border-neutral-800 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="relative">
              <div class="w-10 h-10 rounded-full bg-gradient-to-tr from-red-600 to-orange-500 flex items-center justify-center text-white shadow-lg shadow-red-950/40 font-black">
                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 2.17.7 4.19 1.9 5.86L2.6 21.4a.75.75 0 00.94.94l3.54-1.3A9.95 9.95 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.8 0-3.48-.59-4.86-1.59a.75.75 0 00-.47-.16.74.74 0 00-.28.06l-2.48.91.91-2.48a.74.74 0 00-.1-.75A7.95 7.95 0 014 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z"/></svg>
              </div>
              <span class="absolute bottom-0 right-0 w-3 h-3 ${isOpenHours ? 'bg-emerald-500' : 'bg-amber-400'} border-2 border-neutral-900 rounded-full"></span>
            </div>
            <div>
              <h4 class="text-sm font-bold text-white flex items-center gap-1.5">
                OnFire Protect
                <span class="text-[10px] font-medium px-1.5 py-0.5 rounded ${statusBadgeClass} border">${statusLabel}</span>
              </h4>
              <p class="text-[11px] text-neutral-400">${subLabel}</p>
            </div>
          </div>
          <button id="wa-close-btn" class="text-neutral-400 hover:text-white p-1 rounded-lg hover:bg-neutral-800/80 transition-colors" aria-label="Cerrar chat">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        <!-- Mode Switcher: WhatsApp Directo vs Asesor IA (Gemini) -->
        <div class="grid grid-cols-2 gap-1 p-1.5 bg-neutral-950 border-b border-neutral-800 text-[11px] font-semibold">
          <button type="button" id="widget-tab-wa" class="py-1.5 px-2.5 rounded-lg bg-neutral-800 text-white transition-colors">
            WhatsApp Directo
          </button>
          <button type="button" id="widget-tab-ai" class="py-1.5 px-2.5 rounded-lg text-neutral-400 hover:text-white transition-colors flex items-center justify-center">
            <span>Asesor Técnico IA</span>
          </button>
        </div>

        <!-- Panel 1: WhatsApp -->
        <div id="widget-panel-wa">
        <!-- Chat Body -->
        <div class="p-4 bg-neutral-950/70 space-y-3.5 max-h-[380px] overflow-y-auto">
          <!-- Bubble from OnFire -->
          <div class="flex items-start gap-2.5">
            <div class="bg-neutral-800 border border-neutral-700/60 p-3.5 rounded-2xl rounded-tl-sm text-neutral-200 text-xs leading-relaxed max-w-[85%] shadow-sm">
              <p class="font-semibold text-white mb-1">Hola 👋 ¿Cómo podemos ayudarte?</p>
              <p class="text-neutral-300">Selecciona el motivo de tu consulta para conectarte directamente con el especialista asignado en Guayaquil:</p>
            </div>
          </div>

          <!-- Options Chips -->
          <div class="space-y-1.5 pt-1">
            <p class="text-[11px] font-bold uppercase tracking-wider text-neutral-500 px-1">¿Qué necesitas?</p>
            <div class="grid grid-cols-1 gap-1.5" id="wa-options-group">
              <button data-topic="Comprar un producto" class="wa-topic-chip text-left text-xs px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-red-500/40 text-neutral-200 transition-all flex items-center justify-between">
                <span>🛒 Comprar un producto</span>
                <span class="text-neutral-500 text-[10px]">Tienda</span>
              </button>
              <button data-topic="Solicitar cotización" class="wa-topic-chip active text-left text-xs px-3 py-2 rounded-xl bg-red-950/40 border border-red-500/50 text-white font-medium transition-all flex items-center justify-between">
                <span>📋 Solicitar cotización</span>
                <span class="text-red-400 text-[10px]">Proyectos</span>
              </button>
              <button data-topic="Necesito asesoría técnica" class="wa-topic-chip text-left text-xs px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-red-500/40 text-neutral-200 transition-all flex items-center justify-between">
                <span>💡 Necesito asesoría</span>
                <span class="text-neutral-500 text-[10px]">Ingeniería</span>
              </button>
              <button data-topic="Consulta técnica de equipos" class="wa-topic-chip text-left text-xs px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-red-500/40 text-neutral-200 transition-all flex items-center justify-between">
                <span>🔧 Consulta técnica</span>
                <span class="text-neutral-500 text-[10px]">Soporte</span>
              </button>
              <button data-topic="Información sobre capacitaciones" class="wa-topic-chip text-left text-xs px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-red-500/40 text-neutral-200 transition-all flex items-center justify-between">
                <span>🎓 Capacitaciones</span>
                <span class="text-neutral-500 text-[10px]">Cursos</span>
              </button>
            </div>
          </div>

          <!-- Note input -->
          <div>
            <label class="block text-[11px] text-neutral-400 mb-1 px-1">Mensaje adicional (opcional):</label>
            <input type="text" id="wa-custom-msg" placeholder="Ej. Me interesa el detector Detnov DOD-220..." class="w-full text-xs px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-500 focus:outline-none focus:border-red-500/60" />
          </div>
        </div>

        <!-- Footer Action -->
        <div class="p-3 bg-neutral-900/90 border-t border-neutral-800">
          <button id="wa-submit-btn" class="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-950/40 flex items-center justify-center gap-2 transition-all">
            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2z"/></svg>
            Continuar en WhatsApp
          </button>
        </div>
        </div>

        <!-- Panel 2: Asesor Técnico IA (Gemini) -->
        <div id="widget-panel-ai" class="hidden">
          <div id="ai-chat-thread" class="p-4 bg-neutral-950/70 space-y-3 h-[290px] overflow-y-auto text-xs select-text">
            <div class="bg-neutral-800 border border-neutral-700/60 p-3 rounded-2xl rounded-tl-sm text-neutral-200 leading-relaxed max-w-[92%]">
              <p class="font-semibold text-white mb-1">Asesor Técnico OnFire</p>
              <p class="text-neutral-300">Cuéntame sobre tu proyecto (ej. m², bodega, oficinas, tableros eléctricos o norma NFPA 72 / EN 54) y te recomiendo el equipamiento exacto.</p>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" class="ai-prompt-chip px-2.5 py-1 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-[11px] text-neutral-300 transition-colors" data-prompt="Qué sistema recomiendan para una bodega de 800 m2">Bodega 800 m²</button>
              <button type="button" class="ai-prompt-chip px-2.5 py-1 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-[11px] text-neutral-300 transition-colors" data-prompt="Cómo proteger tableros eléctricos o servidores sin tuberías">Tableros DSPA</button>
              <button type="button" class="ai-prompt-chip px-2.5 py-1 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-[11px] text-neutral-300 transition-colors" data-prompt="Qué detectores y central Detnov tienen disponibles">Equipos Detnov</button>
            </div>
          </div>

          <div class="p-3 bg-neutral-900/95 border-t border-neutral-800 space-y-2">
            <form id="ai-chat-form" class="flex items-center gap-2">
              <input type="text" id="ai-chat-input" placeholder="Escribe tu consulta técnica..." class="flex-1 text-xs px-3 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-white placeholder-neutral-500 focus:outline-none focus:border-red-500/60" />
              <button type="submit" id="ai-send-btn" class="px-3 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-colors shrink-0">
                Enviar
              </button>
            </form>
            <div class="flex items-center justify-between text-[11px] pt-0.5">
              <a href="#/cotizacion" class="text-neutral-400 hover:text-white transition-colors">Ir a cotizar ↗</a>
              <button type="button" id="ai-handoff-wa-btn" class="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">
                Enviar consulta a WhatsApp →
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Floating Trigger Button (compact circular FAB to avoid covering hero/card copy) -->
      <button id="wa-toggle-btn" class="group relative w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-700/80 hover:border-emerald-500/60 shadow-2xl shadow-black/50 transition-all duration-300 hover:scale-105" aria-label="Abrir WhatsApp o Asesor Técnico OnFire" title="Atención WhatsApp / Asesor Técnico">
        <span class="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
          ${isOpenHours ? '<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>' : ''}
          <span class="relative inline-flex rounded-full h-3.5 w-3.5 border-2 border-neutral-950 ${isOpenHours ? 'bg-emerald-500' : 'bg-amber-400'}"></span>
        </span>
        <div class="w-6 h-6 text-emerald-400 group-hover:text-emerald-300 transition-colors flex items-center justify-center">
          <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm0 18.04c-1.53 0-3.03-.41-4.34-1.19l-.31-.18-3.23.85.86-3.15-.2-.32a8.04 8.04 0 01-1.24-4.29c0-4.43 3.61-8.04 8.04-8.04 2.15 0 4.17.84 5.69 2.36a8.02 8.02 0 012.35 5.68c0 4.43-3.61 8.04-8.04 8.04zm4.4-6.02c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z"/></svg>
        </div>
      </button>
    `;

    document.body.appendChild(wrapper);
    this.bindEvents();
    const initialPath = (window.location.hash.slice(1) || '/').split('?')[0];
    this.syncVisibility(initialPath);
  }

  syncVisibility(path = '') {
    const wrapper = document.getElementById('onfire-whatsapp-widget');
    if (!wrapper) return;

    const config = store.getSiteConfig();
    if (config?.whatsapp?.phone) {
      this.phone = String(config.whatsapp.phone).replace(/[^0-9]/g, '') || ONFIRE_DATA.company.phoneClean;
    }

    const isAdminRoute = path.startsWith('/admin');
    const isAuthScreen = path === '/login' || path === '/registro';
    const isMaintenanceScreen = store.isMaintenanceActive() && !store.hasMaintenanceBypass() && !isAdminRoute && path !== '/login';
    const isEnabled = config?.whatsapp?.enabled !== false;
    const isBuyingActionRoute = path.startsWith('/producto/') || path === '/checkout';

    const toggleBtn = document.getElementById('wa-toggle-btn');

    if (isAdminRoute || isAuthScreen || isMaintenanceScreen || !isEnabled) {
      wrapper.classList.add('hidden');
      this.isOpen = false;
      const chatBox = document.getElementById('wa-chat-box');
      if (chatBox) chatBox.classList.add('hidden');
    } else {
      wrapper.classList.remove('hidden');
      if (toggleBtn) {
        if (isBuyingActionRoute) {
          toggleBtn.classList.add('hidden');
        } else {
          toggleBtn.classList.remove('hidden');
        }
      }
    }
  }

  bindEvents() {
    const toggleBtn = document.getElementById('wa-toggle-btn');
    const closeBtn = document.getElementById('wa-close-btn');
    const chatBox = document.getElementById('wa-chat-box');
    const submitBtn = document.getElementById('wa-submit-btn');
    const customMsgInput = document.getElementById('wa-custom-msg');
    const topicChips = document.querySelectorAll('.wa-topic-chip');

    const toggleOpen = (open) => {
      this.isOpen = open !== undefined ? open : !this.isOpen;
      if (this.isOpen) {
        chatBox.classList.remove('hidden');
        requestAnimationFrame(() => {
          chatBox.classList.remove('scale-95', 'opacity-0');
          chatBox.classList.add('scale-100', 'opacity-100');
        });
      } else {
        chatBox.classList.remove('scale-100', 'opacity-100');
        chatBox.classList.add('scale-95', 'opacity-0');
        setTimeout(() => chatBox.classList.add('hidden'), 300);
      }
    };

    toggleBtn.addEventListener('click', () => toggleOpen());
    closeBtn.addEventListener('click', () => toggleOpen(false));

    topicChips.forEach(chip => {
      chip.addEventListener('click', () => {
        topicChips.forEach(c => {
          c.classList.remove('active', 'bg-red-950/40', 'border-red-500/50', 'text-white', 'font-medium');
          c.classList.add('bg-neutral-900', 'border-neutral-800', 'text-neutral-200');
        });
        chip.classList.add('active', 'bg-red-950/40', 'border-red-500/50', 'text-white', 'font-medium');
        chip.classList.remove('bg-neutral-900', 'border-neutral-800', 'text-neutral-200');
        this.selectedOption = chip.getAttribute('data-topic');
      });
    });

    submitBtn.addEventListener('click', () => {
      const extra = customMsgInput.value.trim();
      let text = `Hola OnFire Ecuador, me comunico desde la página web. Motivo de mi consulta: *${this.selectedOption}*.`;
      if (extra) {
        text += `\nDetalle adicional: ${extra}`;
      }
      store.trackEvent('generate_lead', { source: 'whatsapp_widget', topic: this.selectedOption });
      const url = `https://wa.me/${this.phone}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');
      toggleOpen(false);
    });

    // Tab switching & AI Assistant (Gemini + Catalog)
    const tabWa = document.getElementById('widget-tab-wa');
    const tabAi = document.getElementById('widget-tab-ai');
    const panelWa = document.getElementById('widget-panel-wa');
    const panelAi = document.getElementById('widget-panel-ai');
    const aiThread = document.getElementById('ai-chat-thread');
    const aiForm = document.getElementById('ai-chat-form');
    const aiInput = document.getElementById('ai-chat-input');
    const aiSendBtn = document.getElementById('ai-send-btn');
    const aiHandoffBtn = document.getElementById('ai-handoff-wa-btn');
    const aiHistory = [];

    const switchTab = (mode) => {
      if (!panelWa || !panelAi || !tabWa || !tabAi) return;
      if (mode === 'ai') {
        panelWa.classList.add('hidden');
        panelAi.classList.remove('hidden');
        tabAi.className = 'py-1.5 px-2.5 rounded-lg bg-neutral-800 text-white transition-colors flex items-center justify-center gap-1.5';
        tabWa.className = 'py-1.5 px-2.5 rounded-lg text-neutral-400 hover:text-white transition-colors';
        if (aiInput) aiInput.focus();
      } else {
        panelAi.classList.add('hidden');
        panelWa.classList.remove('hidden');
        tabWa.className = 'py-1.5 px-2.5 rounded-lg bg-neutral-800 text-white transition-colors';
        tabAi.className = 'py-1.5 px-2.5 rounded-lg text-neutral-400 hover:text-white transition-colors flex items-center justify-center gap-1.5';
      }
    };

    if (tabWa) tabWa.addEventListener('click', () => switchTab('wa'));
    if (tabAi) tabAi.addEventListener('click', () => switchTab('ai'));

    const formatAiReplyHtml = (rawText) => {
      let text = String(rawText || '');
      // Limpia posibles corchetes alrededor de rutas sueltas como [#/cotizacion]
      text = text.replace(/\[(#\/[a-zA-Z0-9_/-]+)\]/g, '$1');

      const mdLinks = [];
      // Protege enlaces Markdown reales [Texto](#/ruta) o [Texto](https://...) antes de escapar HTML
      text = text.replace(/\[([^\]]+)\]\((#\/[a-zA-Z0-9_/-]+)\)/g, (_, label, route) => {
        const idx = mdLinks.length;
        mdLinks.push(
          `<a href="${store.escapeHtml(route)}" class="inline-flex items-center gap-1 text-red-400 underline underline-offset-2 hover:text-red-300 font-semibold">${store.escapeHtml(label)} ↗</a>`
        );
        return `@@MDLINK_${idx}@@`;
      });

      let html = store.escapeHtml(text)
        .replace(/^(\s*)[-*]\s+/gm, '$1• ')
        .replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold text-white">$1</strong>')
        .replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s.,;:!?)]|$)/g, '$1<em>$2</em>')
        .replace(/`([^`]+)`/g, '<code class="px-1 py-0.5 rounded bg-neutral-900 text-neutral-100 font-mono text-[11px]">$1</code>')
        .replace(/#\/producto\/([a-zA-Z0-9_-]+)/g, '<a href="#/producto/$1" class="text-red-400 underline hover:text-red-300 font-semibold">Ver ficha ↗</a>')
        .replace(/#\/capacitaciones/g, '<a href="#/capacitaciones" class="text-red-400 underline hover:text-red-300 font-semibold">Ver capacitaciones ↗</a>')
        .replace(/#\/cotizacion/g, '<a href="#/cotizacion" class="text-red-400 underline hover:text-red-300 font-semibold">Solicitar cotización</a>')
        .replace(/#\/productos/g, '<a href="#/productos" class="text-red-400 underline hover:text-red-300 font-semibold">Ver catálogo</a>')
        .replace(/#\/contacto/g, '<a href="#/contacto" class="text-red-400 underline hover:text-red-300 font-semibold">Contacto</a>');

      mdLinks.forEach((anchorHtml, idx) => {
        html = html.replace(`@@MDLINK_${idx}@@`, anchorHtml);
      });
      return html;
    };

    const appendBubble = (role, text) => {
      if (!aiThread) return;
      const div = document.createElement('div');
      div.className = role === 'user'
        ? 'ml-auto bg-red-600/20 border border-red-500/30 p-2.5 rounded-2xl rounded-tr-sm text-white max-w-[88%] whitespace-pre-line'
        : 'bg-neutral-800 border border-neutral-700/60 p-3 rounded-2xl rounded-tl-sm text-neutral-200 leading-relaxed max-w-[92%] whitespace-pre-line';
      if (role === 'assistant') {
        div.innerHTML = formatAiReplyHtml(text);
      } else {
        div.textContent = text;
      }
      aiThread.appendChild(div);
      aiThread.scrollTop = aiThread.scrollHeight;
    };

    const sendAiQuestion = async (questionText) => {
      const q = String(questionText || '').trim();
      if (!q) return;
      appendBubble('user', q);
      if (aiInput) aiInput.value = '';
      if (aiSendBtn) aiSendBtn.disabled = true;

      const loadingEl = document.createElement('div');
      loadingEl.className = 'text-[11px] text-neutral-400 italic px-1';
      loadingEl.textContent = 'Analizando recomendación técnica...';
      if (aiThread) {
        aiThread.appendChild(loadingEl);
        aiThread.scrollTop = aiThread.scrollHeight;
      }

      try {
        const res = await store.askAiAssistant(q, aiHistory);
        loadingEl.remove();
        const reply = (res && res.reply) || 'Escríbenos por WhatsApp para asesorarte de inmediato.';
        appendBubble('assistant', reply);
        aiHistory.push({ role: 'user', text: q }, { role: 'assistant', text: reply });
      } catch (err) {
        loadingEl.remove();
        appendBubble('assistant', 'No pude conectar en este momento. Puedes pasar directo a WhatsApp aquí abajo.');
      } finally {
        if (aiSendBtn) aiSendBtn.disabled = false;
      }
    };

    if (aiForm) {
      aiForm.addEventListener('submit', (e) => {
        e.preventDefault();
        sendAiQuestion(aiInput ? aiInput.value : '');
      });
    }

    document.querySelectorAll('.ai-prompt-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        sendAiQuestion(chip.getAttribute('data-prompt'));
      });
    });

    if (aiHandoffBtn) {
      aiHandoffBtn.addEventListener('click', () => {
        const lastUserMsg = [...aiHistory].reverse().find(m => m.role === 'user')?.text || 'Asesoría técnica IA';
        if (customMsgInput) customMsgInput.value = lastUserMsg;
        switchTab('wa');
      });
    }
  }

  // Helper method so any button on the site can trigger WhatsApp with preloaded context
  openWithTopic(topic, customDetail = '') {
    this.selectedOption = topic;
    const chatBox = document.getElementById('wa-chat-box');
    const customMsgInput = document.getElementById('wa-custom-msg');
    if (customMsgInput && customDetail) {
      customMsgInput.value = customDetail;
    }
    if (chatBox) {
      chatBox.classList.remove('hidden');
      requestAnimationFrame(() => {
        chatBox.classList.remove('scale-95', 'opacity-0');
        chatBox.classList.add('scale-100', 'opacity-100');
      });
      this.isOpen = true;
    }
  }
}

export const whatsappWidget = new WhatsAppWidget();
