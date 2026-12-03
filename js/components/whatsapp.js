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

  init() {
    if (!document.body) {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => this.init());
      }
      return;
    }
    if (document.getElementById('onfire-whatsapp-widget')) return;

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
              <span class="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-neutral-900 rounded-full"></span>
            </div>
            <div>
              <h4 class="text-sm font-bold text-white flex items-center gap-1.5">
                OnFire
                <span class="text-[10px] font-medium px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">En línea</span>
              </h4>
              <p class="text-[11px] text-neutral-400">Guayaquil, Ecuador · Soporte y Ventas</p>
            </div>
          </div>
          <button id="wa-close-btn" class="text-neutral-400 hover:text-white p-1 rounded-lg hover:bg-neutral-800/80 transition-colors" aria-label="Cerrar chat">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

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

      <!-- Floating Trigger Button -->
      <button id="wa-toggle-btn" class="group relative flex items-center gap-2.5 p-3.5 sm:px-4 sm:py-3.5 rounded-full bg-gradient-to-r from-neutral-900 to-neutral-950 border border-neutral-700/80 hover:border-red-500/60 shadow-2xl shadow-black/60 transition-all duration-300 hover:scale-105" aria-label="Abrir WhatsApp OnFire">
        <span class="relative flex h-3.5 w-3.5">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
        </span>
        <div class="w-6 h-6 text-emerald-400 group-hover:text-emerald-300 transition-colors flex items-center justify-center">
          <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm0 18.04c-1.53 0-3.03-.41-4.34-1.19l-.31-.18-3.23.85.86-3.15-.2-.32a8.04 8.04 0 01-1.24-4.29c0-4.43 3.61-8.04 8.04-8.04 2.15 0 4.17.84 5.69 2.36a8.02 8.02 0 012.35 5.68c0 4.43-3.61 8.04-8.04 8.04zm4.4-6.02c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z"/></svg>
        </div>
        <span class="hidden sm:inline-block text-xs font-bold text-white tracking-wide">
          Atención WhatsApp
        </span>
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
    const isEnabled = config?.whatsapp?.enabled !== false;

    if (isAdminRoute || isAuthScreen || !isEnabled) {
      wrapper.classList.add('hidden');
      this.isOpen = false;
      const chatBox = document.getElementById('wa-chat-box');
      if (chatBox) chatBox.classList.add('hidden');
    } else {
      wrapper.classList.remove('hidden');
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
      const url = `https://wa.me/${this.phone}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');
      toggleOpen(false);
    });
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
