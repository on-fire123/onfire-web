/**
 * ONFIRE - VISTA DE INICIO DE SESIÓN (/login)
 * Diseño Split Card moderno (Formulario blanco pulcro + Panel visual OnFire)
 */

import { store } from '../store.js';
import { apiClient } from '../api.js';
import { toast } from '../components/toast.js';

export function renderGoogleAuthBlock(buttonId = 'google-auth-btn', buttonText = 'Continuar con Google', dividerText = 'o ingresa con tu correo') {
  return `
    <div class="space-y-4">
      <button type="button" id="${buttonId}" class="w-full py-3 px-4 rounded-xl bg-white hover:bg-neutral-50 border border-neutral-200 hover:border-neutral-300 text-neutral-800 font-semibold text-xs sm:text-sm shadow-xs transition-all flex items-center justify-center gap-2.5">
        <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/>
          <path fill="#34A853" d="M12 24c3.3 0 6.07-1.09 8.09-2.96l-3.88-3.05c-1.09.73-2.49 1.16-4.21 1.16-3.23 0-5.97-2.18-6.95-5.12H1.04v3.14C3.05 21.17 7.21 24 12 24Z"/>
          <path fill="#FBBC05" d="M5.05 14.03c-.25-.73-.39-1.51-.39-2.31s.14-1.58.39-2.31V6.27H1.04A11.97 11.97 0 0 0 0 11.72c0 1.94.46 3.77 1.04 5.45l4.01-3.14Z"/>
          <path fill="#EA4335" d="M12 4.75c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.06 1.19 15.3 0 12 0 7.21 0 3.05 2.83 1.04 6.27l4.01 3.14C6.03 6.93 8.77 4.75 12 4.75Z"/>
        </svg>
        <span>${buttonText}</span>
      </button>

      <div class="relative flex items-center justify-center">
        <div class="w-full border-t border-neutral-200/90"></div>
        <span class="px-3 bg-white text-[11px] font-medium text-neutral-400 whitespace-nowrap">${dividerText}</span>
        <div class="w-full border-t border-neutral-200/90"></div>
      </div>
    </div>
  `;
}

export function mountGoogleAuthButton(buttonId = 'google-auth-btn', onSuccess = null) {
  const btn = document.getElementById(buttonId);
  if (!btn) return;
  const originalHtml = btn.innerHTML;
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    btn.innerHTML = `<span class="w-4 h-4 rounded-full border-2 border-neutral-300 border-t-neutral-700 animate-spin"></span><span>Conectando con Google...</span>`;
    try {
      const res = await store.loginWithGooglePopup();
      if (res && res.success && res.user) {
        if (typeof onSuccess === 'function') {
          onSuccess(res.user, !!res.isNew);
        } else {
          toast.show({
            title: `¡Bienvenido, ${res.user.name}!`,
            message: res.user.role === 'ADMIN' ? 'Sesión iniciada con Google en Admin.' : 'Accediendo a Mi Cuenta.',
            type: 'success'
          });
          window.location.hash = res.user.role === 'ADMIN' ? '#/admin' : '#/cuenta';
        }
      } else if (res && !res.cancelled) {
        toast.show({
          title: 'Acceso con Google',
          message: res.message || 'No se pudo completar el inicio de sesión con Google.',
          type: res.code === 'GOOGLE_NOT_CONFIGURED' ? 'warning' : 'error'
        });
      }
    } finally {
      btn.disabled = false;
      btn.innerHTML = originalHtml;
    }
  });
}

export const loginView = {
  render(params = {}) {
    return `
      <div class="min-h-screen bg-[#eef1f6] py-10 sm:py-16 px-4 sm:px-6 flex items-center justify-center">
        <div class="w-full max-w-5xl rounded-3xl bg-white border border-neutral-200/80 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">

          <!-- Left Column: Clean White Login Form -->
          <div class="lg:col-span-6 p-7 sm:p-11 flex flex-col justify-between space-y-6">
            <div class="space-y-6">
              <div class="flex items-center justify-between">
                <a href="#/" class="inline-flex items-center gap-2.5 group">
                  <img src="assets/images/logo-emblem.png" alt="OnFire Protect" class="w-10 h-10 object-contain shrink-0 group-hover:scale-105 transition-transform" />
                  <div class="flex flex-col">
                    <span class="text-lg font-black text-neutral-900 tracking-tight leading-none">ON <span class="text-red-600">FIRE</span></span>
                    <span class="text-[8px] uppercase tracking-[0.26em] font-bold text-neutral-500 mt-0.5">PROTECT</span>
                  </div>
                </a>
                <a href="#/" class="text-xs font-semibold text-neutral-500 hover:text-neutral-900 transition-colors">
                  ← Volver al sitio
                </a>
              </div>

              <div class="space-y-1.5 pt-2">
                <h1 class="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight">
                  Iniciar sesión
                </h1>
                <p class="text-xs sm:text-sm text-neutral-500 leading-relaxed">
                  Accede a tu cuenta para gestionar pedidos, cotizaciones y capacitaciones.
                </p>
              </div>

              ${renderGoogleAuthBlock('login-google-btn', 'Continuar con Google', 'o ingresa con tu correo')}

              <form id="login-form" class="space-y-4">
                <div>
                  <label class="block text-xs font-semibold text-neutral-700 mb-1.5">Correo electrónico</label>
                  <input type="email" id="login-email" required placeholder="correo@empresa.ec" class="w-full text-xs sm:text-sm px-4 py-3 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                </div>

                <div>
                  <div class="flex items-center justify-between mb-1.5">
                    <label class="block text-xs font-semibold text-neutral-700">Contraseña</label>
                    <button type="button" id="forgot-password-btn" class="text-[11px] font-semibold text-red-600 hover:text-red-700 transition-colors">
                      ¿Olvidaste tu contraseña?
                    </button>
                  </div>
                  <input type="password" id="login-password" required placeholder="••••••••" class="w-full text-xs sm:text-sm px-4 py-3 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                </div>

                <div class="flex items-center justify-between text-xs pt-0.5">
                  <label class="flex items-center gap-2 cursor-pointer text-neutral-600">
                    <input type="checkbox" id="login-remember" checked class="w-4 h-4 rounded text-red-600 bg-white border-neutral-300 focus:ring-0" />
                    <span>Recordarme en este equipo</span>
                  </label>
                </div>

                <button type="submit" id="login-submit-btn" class="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2">
                  <span>Iniciar sesión</span>
                  <span class="text-sm">→</span>
                </button>
              </form>

              ${!apiClient.isHttpProtocol() && !store.isBackendMode ? `
                <!-- Quick Demo Shortcuts (Solo ejecución local file://, nunca en web http/https) -->
                <div class="pt-4 border-t border-neutral-100 space-y-2">
                  <span class="text-[10px] uppercase font-bold tracking-wider text-neutral-400 block text-center">
                    Accesos rápidos de demostración
                  </span>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button type="button" id="demo-admin-login-btn" class="p-2.5 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5">
                      <span>🛡️ Acceso Admin</span>
                      <span class="text-[10px] px-1.5 py-0.2 rounded bg-red-600 text-white">Full</span>
                    </button>
                    <button type="button" id="demo-client-login-btn" class="p-2.5 rounded-xl bg-[#f8fafc] hover:bg-neutral-100 border border-neutral-200 text-neutral-700 text-xs font-semibold transition-all text-center flex items-center justify-center gap-1.5">
                      <span>👤 Acceso Cliente</span>
                      <span class="text-[10px] px-1.5 py-0.2 rounded bg-neutral-200 text-neutral-700">Portal</span>
                    </button>
                  </div>
                </div>
              ` : ''}
            </div>

            <div class="text-center text-xs text-neutral-500 pt-4 border-t border-neutral-100">
              ¿No tienes una cuenta aún?
              <a href="#/registro" class="font-bold text-red-600 hover:text-red-700 transition-colors ml-1">
                Crear cuenta
              </a>
            </div>
          </div>

          <!-- Right Column: Visual Showcase Panel -->
          <div class="lg:col-span-6 bg-[#f6f8fb] border-t lg:border-t-0 lg:border-l border-neutral-200/80 p-8 sm:p-11 flex flex-col justify-between items-center text-center relative overflow-hidden">
            <div class="space-y-2 max-w-sm relative z-10 pt-2">
              <h2 class="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight">
                Bienvenido de nuevo
              </h2>
              <p class="text-xs text-neutral-500 leading-relaxed">
                Control centralizado para tus pedidos en línea, cotizaciones de ingeniería y certificaciones técnicas.
              </p>
            </div>

            <!-- Clean White Pedestal Illustration -->
            <div class="my-6 w-full max-w-xs rounded-3xl bg-white border border-neutral-200/80 shadow-sm p-8 flex flex-col items-center justify-center space-y-3 relative z-10">
              <img src="assets/images/prod-dod-220.svg" alt="Tecnología OnFire" class="w-40 h-40 object-contain drop-shadow-lg" />
              <div class="w-full pt-3 border-t border-neutral-100 flex items-center justify-between text-[10px] text-neutral-500 font-medium">
                <span class="flex items-center gap-1.5">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Sistema Activo
                </span>
                <span class="font-mono text-neutral-400">EN 54 · NFPA 72</span>
              </div>
            </div>

            <div class="grid grid-cols-3 gap-2.5 w-full max-w-sm text-[11px] relative z-10">
              <div class="p-2.5 rounded-xl bg-white border border-neutral-200/80">
                <span class="font-bold text-neutral-900 block">Pedidos</span>
                <span class="text-neutral-500 text-[10px]">Seguimiento real</span>
              </div>
              <div class="p-2.5 rounded-xl bg-white border border-neutral-200/80">
                <span class="font-bold text-neutral-900 block">Proyectos</span>
                <span class="text-neutral-500 text-[10px]">Cotizaciones</span>
              </div>
              <div class="p-2.5 rounded-xl bg-white border border-neutral-200/80">
                <span class="font-bold text-neutral-900 block">Soporte</span>
                <span class="text-neutral-500 text-[10px]">Asesoría directa</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    `;
  },

  mount(params = {}) {
    const redirect = params.redirect || '';
    const form = document.getElementById('login-form');
    const emailInput = document.getElementById('login-email');
    const passwordInput = document.getElementById('login-password');

    const handleSuccess = (user) => {
      toast.show({
        title: `¡Bienvenido, ${user.name}!`,
        message: user.role === 'ADMIN' ? 'Sesión iniciada en el Panel Administrativo.' : 'Accediendo a Mi Cuenta.',
        type: 'success'
      });

      if (user.role === 'ADMIN') {
        window.location.hash = redirect && redirect.startsWith('/admin') ? '#' + redirect : '#/admin';
      } else {
        window.location.hash = '#/cuenta';
      }
    };

    mountGoogleAuthButton('login-google-btn', (user) => handleSuccess(user));

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const submitBtn = document.getElementById('login-submit-btn');
        if (submitBtn) submitBtn.disabled = true;

        try {
          const res = await store.login(email, password);
          if (res.success) {
            handleSuccess(res.user);
          } else {
            toast.show({
              title: 'Error de acceso',
              message: res.message || 'Credenciales incorrectas.',
              type: 'error'
            });
          }
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    }

    // Quick demo buttons (solo modo local file://, bloqueado bajo http/https)
    if (!apiClient.isHttpProtocol() && !store.isBackendMode) {
      const demoAdminBtn = document.getElementById('demo-admin-login-btn');
      if (demoAdminBtn) {
        demoAdminBtn.addEventListener('click', async () => {
          const res = await store.login('admin@onfire.ec', 'admin');
          if (res.success) handleSuccess(res.user);
        });
      }

      const demoClientBtn = document.getElementById('demo-client-login-btn');
      if (demoClientBtn) {
        demoClientBtn.addEventListener('click', async () => {
          const res = await store.login('cliente@empresa.ec', 'cliente');
          if (res.success) handleSuccess(res.user);
        });
      }
    }

    // Forgot password prompt
    const forgotBtn = document.getElementById('forgot-password-btn');
    if (forgotBtn) {
      forgotBtn.addEventListener('click', () => {
        const email = prompt("Ingresa tu correo para restablecer la contraseña:", "contacto@empresa.ec");
        if (email) {
          toast.show({
            title: "Solicitud registrada",
            message: `Si ${email} está registrado, recibirás instrucciones en tu correo.`,
            type: "info"
          });
        }
      });
    }
  }
};
