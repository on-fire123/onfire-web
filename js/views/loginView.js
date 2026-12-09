/**
 * ONFIRE - VISTA DE INICIO DE SESIÓN (/login)
 * Diseño Split Card moderno (Formulario blanco pulcro + Panel visual OnFire)
 */

import { store } from '../store.js';
import { apiClient } from '../api.js';
import { authValidators } from '../authValidation.js';
import { toast } from '../components/toast.js';
import { ONFIRE_DATA } from '../data.js';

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

              <form id="login-form" class="space-y-4" novalidate>
                <div id="login-form-alert" class="hidden p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5" role="alert">
                  <svg class="w-4 h-4 shrink-0 mt-0.5 text-red-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01M10.29 3.86l-7.5 13A1 1 0 003.65 18h16.7a1 1 0 00.86-1.5l-7.5-13a1 1 0 00-1.72 0z"/></svg>
                  <span id="login-form-alert-text" class="leading-relaxed font-medium"></span>
                </div>

                <div>
                  <label for="login-email" class="block text-xs font-semibold text-neutral-700 mb-1.5">Correo electrónico</label>
                  <input type="email" id="login-email" autocomplete="email" maxlength="190" required placeholder="correo@empresa.ec" class="w-full text-xs sm:text-sm px-4 py-3 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                  <p id="login-email-error" class="hidden mt-1.5 text-[11px] font-medium text-red-600"></p>
                  <button type="button" id="login-email-suggestion" class="hidden mt-1.5 text-[11px] font-semibold text-orange-600 hover:text-orange-700 underline underline-offset-2 cursor-pointer"></button>
                </div>

                <div>
                  <div class="flex items-center justify-between mb-1.5">
                    <label for="login-password" class="block text-xs font-semibold text-neutral-700">Contraseña</label>
                    <button type="button" id="forgot-password-btn" class="text-[11px] font-semibold text-red-600 hover:text-red-700 transition-colors cursor-pointer">
                      ¿Olvidaste tu contraseña?
                    </button>
                  </div>
                  <div class="relative">
                    <input type="password" id="login-password" autocomplete="current-password" maxlength="128" required placeholder="••••••••" class="w-full text-xs sm:text-sm pl-4 pr-11 py-3 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                    <button type="button" id="toggle-login-password" aria-label="Mostrar contraseña" class="absolute inset-y-0 right-0 px-3.5 flex items-center text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer">
                      <svg class="w-4 h-4 eye-open" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                      <svg class="w-4 h-4 eye-closed hidden" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"/></svg>
                    </button>
                  </div>
                  <p id="login-capslock-warning" class="hidden mt-1.5 text-[11px] font-medium text-amber-700 flex items-center gap-1">
                    <span>⚠ Bloq Mayús está activado</span>
                  </p>
                  <p id="login-password-error" class="hidden mt-1.5 text-[11px] font-medium text-red-600"></p>
                </div>

                <div class="flex items-center justify-between text-xs pt-0.5">
                  <label class="flex items-center gap-2 cursor-pointer text-neutral-600">
                    <input type="checkbox" id="login-remember" checked class="w-4 h-4 rounded text-red-600 bg-white border-neutral-300 focus:ring-0" />
                    <span>Recordarme en este equipo</span>
                  </label>
                </div>

                <button type="submit" id="login-submit-btn" class="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-xs sm:text-sm shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer">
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
    const rememberCheckbox = document.getElementById('login-remember');
    const emailErrorEl = document.getElementById('login-email-error');
    const emailSuggestionBtn = document.getElementById('login-email-suggestion');
    const passwordErrorEl = document.getElementById('login-password-error');
    const capsWarningEl = document.getElementById('login-capslock-warning');
    const formAlertEl = document.getElementById('login-form-alert');
    const formAlertTextEl = document.getElementById('login-form-alert-text');
    const submitBtn = document.getElementById('login-submit-btn');

    const REMEMBER_EMAIL_KEY = 'onfire_remembered_email';
    let cooldownTimer = null;

    const setFieldState = (input, errEl, message = '') => {
      if (!input || !errEl) return;
      if (message) {
        input.setAttribute('aria-invalid', 'true');
        input.classList.remove('border-neutral-200', 'focus:border-red-500');
        input.classList.add('border-red-500', 'bg-red-50/40');
        errEl.textContent = message;
        errEl.classList.remove('hidden');
      } else {
        input.removeAttribute('aria-invalid');
        input.classList.remove('border-red-500', 'bg-red-50/40');
        input.classList.add('border-neutral-200', 'focus:border-red-500');
        errEl.textContent = '';
        errEl.classList.add('hidden');
      }
    };

    const showFormAlert = (msg = '') => {
      if (!formAlertEl || !formAlertTextEl) return;
      if (!msg) {
        formAlertEl.classList.add('hidden');
        formAlertTextEl.textContent = '';
        return;
      }
      formAlertTextEl.textContent = msg;
      formAlertEl.classList.remove('hidden');
    };

    // Cargar correo recordado si el usuario activó "Recordarme" previamente
    try {
      const rememberedEmail = localStorage.getItem(REMEMBER_EMAIL_KEY);
      if (rememberedEmail && emailInput && !emailInput.value) {
        emailInput.value = rememberedEmail;
      }
    } catch (e) { /* ignore storage errors */ }

    const handleSuccess = (user) => {
      try {
        if (rememberCheckbox && rememberCheckbox.checked && emailInput?.value.trim()) {
          localStorage.setItem(REMEMBER_EMAIL_KEY, emailInput.value.trim().toLowerCase());
        } else if (rememberCheckbox && !rememberCheckbox.checked) {
          localStorage.removeItem(REMEMBER_EMAIL_KEY);
        }
      } catch (e) { /* ignore storage errors */ }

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

    // Toggle mostrar/ocultar contraseña
    const togglePwdBtn = document.getElementById('toggle-login-password');
    if (togglePwdBtn && passwordInput) {
      togglePwdBtn.addEventListener('click', () => {
        const show = passwordInput.type === 'password';
        passwordInput.type = show ? 'text' : 'password';
        togglePwdBtn.setAttribute('aria-label', show ? 'Ocultar contraseña' : 'Mostrar contraseña');
        togglePwdBtn.querySelector('.eye-open')?.classList.toggle('hidden', show);
        togglePwdBtn.querySelector('.eye-closed')?.classList.toggle('hidden', !show);
      });
    }

    // Detector de Bloq Mayús
    if (passwordInput && capsWarningEl) {
      const checkCaps = (ev) => {
        if (typeof ev.getModifierState === 'function') {
          capsWarningEl.classList.toggle('hidden', !ev.getModifierState('CapsLock'));
        }
      };
      passwordInput.addEventListener('keydown', checkCaps);
      passwordInput.addEventListener('keyup', checkCaps);
      passwordInput.addEventListener('blur', () => capsWarningEl.classList.add('hidden'));
    }

    // Validación en tiempo real del correo + sugerencia de dominio tipográfico
    const validateEmailLive = (showErrorOnEmpty = false) => {
      const raw = emailInput ? emailInput.value : '';
      if (!raw.trim() && !showErrorOnEmpty) {
        setFieldState(emailInput, emailErrorEl, '');
        emailSuggestionBtn?.classList.add('hidden');
        return false;
      }
      const res = authValidators.validateEmail(raw, { allowDisposable: true });
      setFieldState(emailInput, emailErrorEl, res.valid ? '' : res.message);
      if (emailSuggestionBtn) {
        if (res.suggestion) {
          emailSuggestionBtn.textContent = `¿Quisiste decir ${res.suggestion}?`;
          emailSuggestionBtn.dataset.suggestion = res.suggestion;
          emailSuggestionBtn.classList.remove('hidden');
        } else {
          emailSuggestionBtn.classList.add('hidden');
        }
      }
      return res.valid;
    };

    if (emailSuggestionBtn && emailInput) {
      emailSuggestionBtn.addEventListener('click', () => {
        const sug = emailSuggestionBtn.dataset.suggestion;
        if (sug) {
          emailInput.value = sug;
          validateEmailLive(true);
          emailSuggestionBtn.classList.add('hidden');
        }
      });
    }

    if (emailInput) {
      emailInput.addEventListener('blur', () => validateEmailLive(Boolean(emailInput.value.trim())));
      emailInput.addEventListener('input', () => {
        showFormAlert('');
        if (emailErrorEl && !emailErrorEl.classList.contains('hidden')) {
          validateEmailLive(true);
        } else {
          const quick = authValidators.validateEmail(emailInput.value, { allowDisposable: true });
          if (emailSuggestionBtn && quick.suggestion) {
            emailSuggestionBtn.textContent = `¿Quisiste decir ${quick.suggestion}?`;
            emailSuggestionBtn.dataset.suggestion = quick.suggestion;
            emailSuggestionBtn.classList.remove('hidden');
          } else {
            emailSuggestionBtn?.classList.add('hidden');
          }
        }
      });
    }

    if (passwordInput) {
      passwordInput.addEventListener('input', () => {
        showFormAlert('');
        if (passwordErrorEl && !passwordErrorEl.classList.contains('hidden') && passwordInput.value.length > 0) {
          setFieldState(passwordInput, passwordErrorEl, passwordInput.value.length > 128 ? 'La contraseña excede la longitud máxima permitida.' : '');
        }
      });
    }

    const startRateLimitCountdown = (seconds) => {
      if (cooldownTimer) clearInterval(cooldownTimer);
      let remaining = Math.max(1, Number(seconds) || 60);
      if (submitBtn) submitBtn.disabled = true;
      const updateText = () => {
        const mins = Math.floor(remaining / 60);
        const secs = remaining % 60;
        const label = mins > 0 ? `${mins}m ${String(secs).padStart(2, '0')}s` : `${secs}s`;
        showFormAlert(`Demasiados intentos fallidos. Por seguridad, vuelve a intentar en ${label}.`);
      };
      updateText();
      cooldownTimer = setInterval(() => {
        remaining -= 1;
        if (remaining <= 0) {
          clearInterval(cooldownTimer);
          cooldownTimer = null;
          if (submitBtn) submitBtn.disabled = false;
          showFormAlert('');
        } else {
          updateText();
        }
      }, 1000);
    };

    if (form) {
      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        showFormAlert('');

        const check = authValidators.validateLoginForm({
          email: emailInput?.value || '',
          password: passwordInput?.value || ''
        });

        setFieldState(emailInput, emailErrorEl, check.errors.email || '');
        setFieldState(passwordInput, passwordErrorEl, check.errors.password || '');

        if (!check.valid) {
          if (check.firstInvalidField === 'email') emailInput?.focus();
          else if (check.firstInvalidField === 'password') passwordInput?.focus();
          return;
        }

        if (emailInput) emailInput.value = check.normalized.email;

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `<span class="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin"></span><span>Verificando acceso...</span>`;
        }

        let lockedOut = false;
        try {
          const remember = rememberCheckbox ? rememberCheckbox.checked : true;
          const res = await store.login(check.normalized.email, check.normalized.password, remember);
          if (res.success) {
            handleSuccess(res.user);
          } else {
            if (res.status === 429 && res.retryAfterSeconds > 0) {
              lockedOut = true;
              startRateLimitCountdown(res.retryAfterSeconds);
            } else {
              if (res.field === 'email') setFieldState(emailInput, emailErrorEl, res.message);
              if (res.field === 'password') setFieldState(passwordInput, passwordErrorEl, res.message);
              showFormAlert(res.message || 'Correo electrónico o contraseña incorrectos.');
            }
          }
        } finally {
          if (submitBtn) {
            submitBtn.innerHTML = originalBtnHtml;
            if (!lockedOut) submitBtn.disabled = false;
          }
        }
      });
    }

    // Quick demo buttons (solo modo local file://, bloqueado bajo http/https)
    if (!apiClient.isHttpProtocol() && !store.isBackendMode) {
      const demoAdminBtn = document.getElementById('demo-admin-login-btn');
      if (demoAdminBtn) {
        demoAdminBtn.addEventListener('click', async () => {
          const res = await store.login('admin@onfire.ec', 'admin', true);
          if (res.success) handleSuccess(res.user);
        });
      }

      const demoClientBtn = document.getElementById('demo-client-login-btn');
      if (demoClientBtn) {
        demoClientBtn.addEventListener('click', async () => {
          const res = await store.login('cliente@empresa.ec', 'cliente', true);
          if (res.success) handleSuccess(res.user);
        });
      }
    }

    // Modal profesional de recuperación de contraseña (reemplaza browser prompt)
    const forgotBtn = document.getElementById('forgot-password-btn');
    if (forgotBtn) {
      forgotBtn.addEventListener('click', () => {
        const initialEmail = emailInput?.value.trim() || '';
        const existing = document.getElementById('forgot-password-modal');
        if (existing) existing.remove();

        const modal = document.createElement('div');
        modal.id = 'forgot-password-modal';
        modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-sm';
        modal.innerHTML = `
          <div class="w-full max-w-md rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 sm:p-7 space-y-5 text-neutral-900">
            <div class="flex items-start justify-between gap-3">
              <div>
                <h3 class="text-lg font-black text-neutral-900">Recuperar contraseña</h3>
                <p class="text-xs text-neutral-500 mt-1">Ingresa el correo registrado en OnFire para solicitar asistencia o restablecimiento.</p>
              </div>
              <button type="button" id="close-forgot-modal" class="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 cursor-pointer">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>

            <form id="forgot-password-form" class="space-y-4" novalidate>
              <div>
                <label for="forgot-email-input" class="block text-xs font-semibold text-neutral-700 mb-1.5">Correo electrónico *</label>
                <input type="email" id="forgot-email-input" value="${store.escapeHtml(initialEmail)}" placeholder="nombre@empresa.ec" class="w-full text-xs sm:text-sm px-4 py-3 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
                <p id="forgot-email-error" class="hidden mt-1.5 text-[11px] font-medium text-red-600"></p>
              </div>

              <div id="forgot-result-box" class="hidden p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs leading-relaxed"></div>

              <div class="flex flex-col sm:flex-row gap-2.5">
                <button type="submit" id="forgot-submit-btn" class="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs cursor-pointer">
                  Enviar solicitud
                </button>
                <a href="https://wa.me/${ONFIRE_DATA.company.phoneClean}?text=${encodeURIComponent('Hola OnFire, necesito ayuda para recuperar acceso a mi cuenta.')}" target="_blank" rel="noopener noreferrer" class="py-3 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-semibold text-xs text-center">
                  Soporte WhatsApp
                </a>
              </div>
            </form>
          </div>
        `;
        document.body.appendChild(modal);

        const closeModal = () => modal.remove();
        document.getElementById('close-forgot-modal')?.addEventListener('click', closeModal);
        modal.addEventListener('click', (ev) => {
          if (ev.target === modal) closeModal();
        });

        const fpForm = document.getElementById('forgot-password-form');
        const fpInput = document.getElementById('forgot-email-input');
        const fpErr = document.getElementById('forgot-email-error');
        const fpResult = document.getElementById('forgot-result-box');
        const fpSubmit = document.getElementById('forgot-submit-btn');

        fpInput?.focus();
        fpForm?.addEventListener('submit', async (ev) => {
          ev.preventDefault();
          const v = authValidators.validateEmail(fpInput?.value || '', { allowDisposable: true });
          if (!v.valid) {
            if (fpErr) {
              fpErr.textContent = v.message;
              fpErr.classList.remove('hidden');
            }
            fpInput?.focus();
            return;
          }
          if (fpErr) fpErr.classList.add('hidden');
          if (fpSubmit) {
            fpSubmit.disabled = true;
            fpSubmit.textContent = 'Enviando...';
          }
          try {
            const resp = await store.requestPasswordReset(v.value);
            if (resp.success) {
              if (fpResult) {
                fpResult.textContent = resp.message;
                fpResult.classList.remove('hidden');
              }
              toast.show({ title: 'Solicitud registrada', message: resp.message, type: 'info' });
            } else if (fpErr) {
              fpErr.textContent = resp.message || 'No se pudo procesar tu solicitud.';
              fpErr.classList.remove('hidden');
            }
          } finally {
            if (fpSubmit) {
              fpSubmit.disabled = false;
              fpSubmit.textContent = 'Enviar solicitud';
            }
          }
        });
      });
    }

    // Flujo automático cuando el usuario llega desde el enlace de restablecimiento en su correo
    if (params.reset_token && params.email) {
      const existingReset = document.getElementById('reset-password-modal');
      if (existingReset) existingReset.remove();

      const resetModal = document.createElement('div');
      resetModal.id = 'reset-password-modal';
      resetModal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-sm';
      resetModal.innerHTML = `
        <div class="w-full max-w-md rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 sm:p-7 space-y-5 text-neutral-900">
          <div class="flex items-start justify-between gap-3">
            <div>
              <h3 class="text-lg font-black text-neutral-900">Nueva contraseña</h3>
              <p class="text-xs text-neutral-500 mt-1">Cuenta: <strong class="text-neutral-800">${store.escapeHtml(params.email)}</strong></p>
            </div>
            <button type="button" id="close-reset-modal" class="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 cursor-pointer">✕</button>
          </div>

          <form id="reset-password-form" class="space-y-4" novalidate>
            <div id="reset-form-alert" class="hidden p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium"></div>
            <div>
              <label for="reset-new-pwd" class="block text-xs font-semibold text-neutral-700 mb-1">Nueva contraseña *</label>
              <input type="password" id="reset-new-pwd" maxlength="72" placeholder="Mín. 8 caracteres seguros" class="w-full text-xs sm:text-sm px-4 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
              <p id="reset-pwd-error" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
            </div>
            <div>
              <label for="reset-confirm-pwd" class="block text-xs font-semibold text-neutral-700 mb-1">Confirmar contraseña *</label>
              <input type="password" id="reset-confirm-pwd" maxlength="72" placeholder="Repite la nueva contraseña" class="w-full text-xs sm:text-sm px-4 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
              <p id="reset-confirm-error" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
            </div>
            <p class="text-[11px] text-neutral-500">Incluye al menos 8 caracteres, una mayúscula, una minúscula y un número, sin espacios.</p>
            <button type="submit" id="reset-submit-btn" class="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs cursor-pointer">
              Guardar nueva contraseña
            </button>
          </form>
        </div>
      `;
      document.body.appendChild(resetModal);

      document.getElementById('close-reset-modal')?.addEventListener('click', () => {
        resetModal.remove();
        window.location.hash = '#/login';
      });

      const rForm = document.getElementById('reset-password-form');
      const rPwd = document.getElementById('reset-new-pwd');
      const rConf = document.getElementById('reset-confirm-pwd');
      const rErr = document.getElementById('reset-pwd-error');
      const rConfErr = document.getElementById('reset-confirm-error');
      const rAlert = document.getElementById('reset-form-alert');
      const rBtn = document.getElementById('reset-submit-btn');

      rPwd?.focus();
      rForm?.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        if (rAlert) rAlert.classList.add('hidden');
        const pwdVal = rPwd?.value || '';
        const confVal = rConf?.value || '';
        const evalRes = authValidators.evaluatePassword(pwdVal, { email: params.email });

        if (rErr) {
          rErr.textContent = evalRes.valid ? '' : evalRes.message;
          rErr.classList.toggle('hidden', evalRes.valid);
        }
        if (rConfErr) {
          const match = pwdVal === confVal && confVal !== '';
          rConfErr.textContent = match ? '' : 'Las contraseñas no coinciden.';
          rConfErr.classList.toggle('hidden', match);
        }
        if (!evalRes.valid || pwdVal !== confVal) return;

        if (rBtn) {
          rBtn.disabled = true;
          rBtn.textContent = 'Guardando...';
        }
        try {
          const resp = await store.completePasswordReset(params.email, params.reset_token, pwdVal, confVal);
          if (resp.success) {
            resetModal.remove();
            if (emailInput) emailInput.value = params.email;
            toast.show({ title: 'Contraseña actualizada', message: resp.message, type: 'success' });
            window.location.hash = '#/login';
          } else {
            if (rAlert) {
              rAlert.textContent = resp.message || 'No se pudo restablecer la contraseña.';
              rAlert.classList.remove('hidden');
            }
          }
        } finally {
          if (rBtn) {
            rBtn.disabled = false;
            rBtn.textContent = 'Guardar nueva contraseña';
          }
        }
      });
    }
  }
};
