/**
 * ONFIRE - SISTEMA DE NOTIFICACIONES TOAST
 * Mensajes visuales no invasivos para confirmaciones, alertas y microinteracciones
 */

class ToastService {
  constructor() {
    this.container = null;
    this.init();
  }

  init() {
    if (!document.body) {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => this.init());
      }
      return;
    }
    if (!document.getElementById('toast-container')) {
      this.container = document.createElement('div');
      this.container.id = 'toast-container';
      this.container.className = 'fixed bottom-24 left-6 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full';
      document.body.appendChild(this.container);
    } else {
      this.container = document.getElementById('toast-container');
    }
  }

  show({ title, message, type = 'success', duration = 3500 }) {
    if (!this.container) this.init();

    const toast = document.createElement('div');
    toast.className = `pointer-events-auto transform transition-all duration-300 ease-out translate-y-4 opacity-0 flex items-start gap-3 p-4 rounded-xl border shadow-2xl backdrop-blur-md ${
      type === 'success'
        ? 'bg-neutral-900/95 border-emerald-500/40 text-neutral-100 shadow-emerald-950/20'
        : type === 'info'
        ? 'bg-neutral-900/95 border-blue-500/40 text-neutral-100 shadow-blue-950/20'
        : type === 'warning'
        ? 'bg-neutral-900/95 border-amber-500/40 text-neutral-100 shadow-amber-950/20'
        : 'bg-neutral-900/95 border-red-500/40 text-neutral-100 shadow-red-950/20'
    }`;

    const iconMap = {
      success: `<div class="p-1 rounded-lg bg-emerald-500/20 text-emerald-400">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
      </div>`,
      info: `<div class="p-1 rounded-lg bg-blue-500/20 text-blue-400">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      </div>`,
      warning: `<div class="p-1 rounded-lg bg-amber-500/20 text-amber-400">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
      </div>`,
      error: `<div class="p-1 rounded-lg bg-red-500/20 text-red-400">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
      </div>`
    };

    toast.innerHTML = `
      ${iconMap[type] || iconMap.info}
      <div class="flex-1 min-w-0">
        ${title ? `<h4 class="text-sm font-bold tracking-tight text-white mb-0.5">${title}</h4>` : ''}
        <p class="text-xs text-neutral-300 leading-relaxed">${message}</p>
      </div>
      <button class="text-neutral-500 hover:text-white p-1 transition-colors" aria-label="Cerrar">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
      </button>
    `;

    const closeBtn = toast.querySelector('button');
    closeBtn.addEventListener('click', () => this.dismiss(toast));

    this.container.appendChild(toast);

    // Trigger enter animation
    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-4', 'opacity-0');
      toast.classList.add('translate-y-0', 'opacity-100');
    });

    if (duration > 0) {
      setTimeout(() => this.dismiss(toast), duration);
    }
  }

  dismiss(toast) {
    if (!toast || !toast.parentNode) return;
    toast.classList.add('opacity-0', '-translate-y-2');
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 300);
  }
}

export const toast = new ToastService();
