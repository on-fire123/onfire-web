/**
 * ONFIRE - VISTA DE REGISTRO DE CLIENTES (/registro)
 * Diseño Split Card moderno coherente con Login y Portal Cliente
 */

import { store } from '../store.js';
import { authValidators } from '../authValidation.js';
import { toast } from '../components/toast.js';
import { renderGoogleAuthBlock, mountGoogleAuthButton } from './loginView.js';

export const registerView = {
  render() {
    return `
      <div class="min-h-screen bg-[#eef1f6] py-10 sm:py-16 px-4 sm:px-6 flex items-center justify-center">
        <div class="w-full max-w-5xl rounded-3xl bg-white border border-neutral-200/80 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">

          <!-- Left Column: Form -->
          <div class="lg:col-span-7 p-7 sm:p-11 space-y-6">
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

            <div class="space-y-1">
              <h1 class="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight">
                Crear Cuenta en OnFire
              </h1>
              <p class="text-xs sm:text-sm text-neutral-500">
                Gestiona tus compras directas, cotizaciones de proyecto y capacitaciones en un solo lugar.
              </p>
            </div>

            ${renderGoogleAuthBlock('register-google-btn', 'Registrarse con Google', 'o completa tus datos')}

            <form id="register-form" class="space-y-4" novalidate>
              <div id="register-form-alert" class="hidden p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5" role="alert">
                <svg class="w-4 h-4 shrink-0 mt-0.5 text-red-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01M10.29 3.86l-7.5 13A1 1 0 003.65 18h16.7a1 1 0 00.86-1.5l-7.5-13a1 1 0 00-1.72 0z"/></svg>
                <div class="space-y-1">
                  <span id="register-form-alert-text" class="block font-medium leading-relaxed"></span>
                  <a href="#/login" id="register-existing-login-link" class="hidden inline-block font-bold text-red-700 underline underline-offset-2">Iniciar sesión con esta cuenta →</a>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label for="register-first-name" class="block text-xs font-semibold text-neutral-700 mb-1">Nombre *</label>
                  <input type="text" id="register-first-name" name="firstName" autocomplete="given-name" maxlength="60" required placeholder="Ej. Fernando" class="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                  <p id="err-firstName" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
                <div>
                  <label for="register-last-name" class="block text-xs font-semibold text-neutral-700 mb-1">Apellido *</label>
                  <input type="text" id="register-last-name" name="lastName" autocomplete="family-name" maxlength="60" required placeholder="Ej. Salgado" class="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                  <p id="err-lastName" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label for="register-company" class="block text-xs font-semibold text-neutral-700 mb-1">Empresa / Razón Comercial</label>
                  <input type="text" id="register-company" name="company" autocomplete="organization" maxlength="120" placeholder="Ej. Proyectos & Obras S.A." class="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                  <p id="err-company" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
                <div>
                  <label for="register-phone" class="block text-xs font-semibold text-neutral-700 mb-1">Teléfono / WhatsApp *</label>
                  <input type="tel" id="register-phone" name="phone" autocomplete="tel" maxlength="20" required placeholder="0991234567 o +593 99 123 4567" class="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                  <p id="err-phone" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
              </div>

              <div>
                <label for="register-email" class="block text-xs font-semibold text-neutral-700 mb-1">Correo electrónico *</label>
                <input type="email" id="register-email" name="email" autocomplete="email" maxlength="190" required placeholder="fernando@empresa.ec" class="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                <p id="err-email" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                <button type="button" id="reg-email-suggestion" class="hidden mt-1 text-[11px] font-semibold text-orange-600 hover:text-orange-700 underline underline-offset-2 cursor-pointer"></button>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label for="register-password" class="block text-xs font-semibold text-neutral-700 mb-1">Contraseña *</label>
                  <div class="relative">
                    <input type="password" id="register-password" name="password" autocomplete="new-password" maxlength="72" required placeholder="Mín. 8 caracteres seguros" class="w-full text-xs sm:text-sm pl-3.5 pr-10 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                    <button type="button" id="toggle-reg-password" aria-label="Mostrar contraseña" class="absolute inset-y-0 right-0 px-3 flex items-center text-neutral-400 hover:text-neutral-700 cursor-pointer">
                      <svg class="w-4 h-4 eye-open" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                      <svg class="w-4 h-4 eye-closed hidden" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"/></svg>
                    </button>
                  </div>
                  <p id="err-password" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
                <div>
                  <label for="register-confirm-password" class="block text-xs font-semibold text-neutral-700 mb-1">Confirmar Contraseña *</label>
                  <div class="relative">
                    <input type="password" id="register-confirm-password" name="confirmPassword" autocomplete="new-password" maxlength="72" required placeholder="Repite la contraseña" class="w-full text-xs sm:text-sm pl-3.5 pr-10 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                    <button type="button" id="toggle-reg-confirm" aria-label="Mostrar confirmación" class="absolute inset-y-0 right-0 px-3 flex items-center text-neutral-400 hover:text-neutral-700 cursor-pointer">
                      <svg class="w-4 h-4 eye-open" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                      <svg class="w-4 h-4 eye-closed hidden" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"/></svg>
                    </button>
                  </div>
                  <p id="err-confirmPassword" class="hidden mt-1 text-[11px] font-medium"></p>
                </div>
              </div>

              <!-- Medidor de Seguridad y Lista de Requisitos en Vivo -->
              <div id="reg-password-security-box" class="p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200/80 space-y-2.5">
                <div class="flex items-center justify-between text-[11px]">
                  <span class="font-semibold text-neutral-600">Seguridad de contraseña:</span>
                  <span id="reg-pwd-strength-label" class="font-bold text-neutral-500">Sin ingresar</span>
                </div>
                <div class="grid grid-cols-4 gap-1.5" id="reg-pwd-strength-bars">
                  <div class="h-1.5 rounded-full bg-neutral-200 transition-colors"></div>
                  <div class="h-1.5 rounded-full bg-neutral-200 transition-colors"></div>
                  <div class="h-1.5 rounded-full bg-neutral-200 transition-colors"></div>
                  <div class="h-1.5 rounded-full bg-neutral-200 transition-colors"></div>
                </div>
                <p id="reg-capslock-warning" class="hidden text-[11px] font-medium text-amber-700">⚠ Bloq Mayús está activado</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] pt-0.5">
                  <div id="chk-minLength" class="text-neutral-500 flex items-center gap-1.5"><span>○</span><span>8 a 72 caracteres</span></div>
                  <div id="chk-case" class="text-neutral-500 flex items-center gap-1.5"><span>○</span><span>Mayúscula y minúscula</span></div>
                  <div id="chk-number" class="text-neutral-500 flex items-center gap-1.5"><span>○</span><span>Al menos 1 número</span></div>
                  <div id="chk-safe" class="text-neutral-500 flex items-center gap-1.5"><span>○</span><span>Sin espacios ni datos personales</span></div>
                </div>
              </div>

              <div class="pt-1 space-y-1">
                <label class="flex items-start gap-2.5 cursor-pointer text-xs text-neutral-600">
                  <input type="checkbox" id="register-terms" name="acceptTerms" required class="mt-0.5 w-4 h-4 rounded text-red-600 bg-white border-neutral-300 focus:ring-0" />
                  <span>Acepto las políticas comerciales y términos de uso de OnFire Ecuador.</span>
                </label>
                <p id="err-acceptTerms" class="hidden text-[11px] font-medium text-red-600 pl-6"></p>
              </div>

              <button type="submit" id="register-submit-btn" class="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-xs sm:text-sm shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer">
                <span>Crear cuenta y continuar →</span>
              </button>
            </form>

            <div class="text-center text-xs text-neutral-500 pt-3 border-t border-neutral-100">
              ¿Ya tienes cuenta?
              <a href="#/login" class="font-bold text-red-600 hover:text-red-700 transition-colors ml-1">
                Iniciar sesión
              </a>
            </div>
          </div>

          <!-- Right Column: Visual Benefits Panel -->
          <div class="lg:col-span-5 bg-[#f6f8fb] border-t lg:border-t-0 lg:border-l border-neutral-200/80 p-8 sm:p-10 flex flex-col justify-center space-y-5">
            <div class="space-y-3 text-xs">
              <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 flex items-start gap-3">
                <span class="w-8 h-8 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold flex-shrink-0">🛒</span>
                <div>
                  <span class="font-bold text-neutral-900 block">Seguimiento de pedidos</span>
                  <span class="text-neutral-500 text-[11px]">Consulta despachos, facturación comercial y estado de pagos.</span>
                </div>
              </div>
              <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 flex items-start gap-3">
                <span class="w-8 h-8 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold flex-shrink-0">📋</span>
                <div>
                  <span class="font-bold text-neutral-900 block">Cotizaciones de proyectos</span>
                  <span class="text-neutral-500 text-[11px]">Revisa avances de ingeniería, propuestas y planos adjuntos.</span>
                </div>
              </div>
              <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 flex items-start gap-3">
                <span class="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold flex-shrink-0">🎓</span>
                <div>
                  <span class="font-bold text-neutral-900 block">Capacitaciones técnicas</span>
                  <span class="text-neutral-500 text-[11px]">Acceso directo a jornadas EN 54, NFPA y supresión DSPA.</span>
                </div>
              </div>
            </div>

            <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 flex items-center gap-3">
              <img src="assets/images/products/detnov-cad-150-mini.jpg" alt="Central Detnov" class="w-14 h-14 object-contain" />
              <div class="text-xs">
                <span class="font-bold text-neutral-900 block">Atención en Guayaquil y todo Ecuador</span>
                <span class="text-neutral-500 text-[11px]">Soporte directo con especialistas certificados.</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    `;
  },

  mount() {
    mountGoogleAuthButton('register-google-btn', (user, isNew) => {
      toast.show({
        title: isNew ? '¡Cuenta creada con Google!' : `¡Bienvenido, ${user.name}!`,
        message: user.role === 'ADMIN' ? 'Sesión iniciada en el Panel Administrativo.' : 'Accediendo a Mi Cuenta.',
        type: 'success'
      });
      window.location.hash = user.role === 'ADMIN' ? '#/admin' : '#/cuenta';
    });

    const form = document.getElementById('register-form');
    if (!form) return;

    const fields = {
      firstName: document.getElementById('register-first-name'),
      lastName: document.getElementById('register-last-name'),
      company: document.getElementById('register-company'),
      phone: document.getElementById('register-phone'),
      email: document.getElementById('register-email'),
      password: document.getElementById('register-password'),
      confirmPassword: document.getElementById('register-confirm-password'),
      acceptTerms: document.getElementById('register-terms')
    };

    const errEls = {
      firstName: document.getElementById('err-firstName'),
      lastName: document.getElementById('err-lastName'),
      company: document.getElementById('err-company'),
      phone: document.getElementById('err-phone'),
      email: document.getElementById('err-email'),
      password: document.getElementById('err-password'),
      confirmPassword: document.getElementById('err-confirmPassword'),
      acceptTerms: document.getElementById('err-acceptTerms')
    };

    const formAlert = document.getElementById('register-form-alert');
    const formAlertText = document.getElementById('register-form-alert-text');
    const existingLoginLink = document.getElementById('register-existing-login-link');
    const emailSuggestionBtn = document.getElementById('reg-email-suggestion');
    const capsWarning = document.getElementById('reg-capslock-warning');
    const submitBtn = document.getElementById('register-submit-btn');

    const touched = new Set();

    const setInputStatus = (key, message = '', okText = '') => {
      const input = fields[key];
      const errEl = errEls[key];
      if (!errEl) return;

      if (input && input.type !== 'checkbox') {
        input.classList.remove('border-neutral-200', 'border-red-500', 'border-emerald-500', 'bg-red-50/40');
        if (message) {
          input.setAttribute('aria-invalid', 'true');
          input.classList.add('border-red-500', 'bg-red-50/40');
        } else {
          input.removeAttribute('aria-invalid');
          input.classList.add(okText ? 'border-emerald-500' : 'border-neutral-200');
        }
      }

      if (message) {
        errEl.className = 'mt-1 text-[11px] font-medium text-red-600';
        errEl.textContent = message;
      } else if (okText) {
        errEl.className = 'mt-1 text-[11px] font-medium text-emerald-700';
        errEl.textContent = okText;
      } else {
        errEl.className = 'hidden mt-1 text-[11px] font-medium text-red-600';
        errEl.textContent = '';
      }
    };

    const showAlert = (msg = '', showExistingLink = false) => {
      if (!formAlert || !formAlertText) return;
      if (!msg) {
        formAlert.classList.add('hidden');
        formAlertText.textContent = '';
        existingLoginLink?.classList.add('hidden');
        return;
      }
      formAlertText.textContent = msg;
      existingLoginLink?.classList.toggle('hidden', !showExistingLink);
      formAlert.classList.remove('hidden');
    };

    const updateChecklistItem = (id, passed, hasInput) => {
      const el = document.getElementById(id);
      if (!el) return;
      const icon = el.querySelector('span:first-child');
      if (!hasInput) {
        el.className = 'text-neutral-500 flex items-center gap-1.5';
        if (icon) icon.textContent = '○';
      } else if (passed) {
        el.className = 'text-emerald-700 font-semibold flex items-center gap-1.5';
        if (icon) icon.textContent = '✓';
      } else {
        el.className = 'text-red-600 flex items-center gap-1.5';
        if (icon) icon.textContent = '✕';
      }
    };

    const updatePasswordSecurityUI = () => {
      const pwd = fields.password?.value || '';
      const evalRes = authValidators.evaluatePassword(pwd, {
        firstName: fields.firstName?.value || '',
        lastName: fields.lastName?.value || '',
        email: fields.email?.value || ''
      });

      const labelEl = document.getElementById('reg-pwd-strength-label');
      const barsEl = document.getElementById('reg-pwd-strength-bars');
      const labelColors = ['text-red-600', 'text-orange-600', 'text-amber-600', 'text-emerald-600', 'text-emerald-700'];
      const barColors = ['bg-red-500', 'bg-orange-500', 'bg-amber-500', 'bg-emerald-500', 'bg-emerald-600'];

      if (labelEl) {
        labelEl.textContent = evalRes.strengthLabel;
        labelEl.className = `font-bold ${pwd ? labelColors[evalRes.score] : 'text-neutral-500'}`;
      }
      if (barsEl) {
        Array.from(barsEl.children).forEach((bar, idx) => {
          bar.className = `h-1.5 rounded-full transition-colors ${pwd && idx < evalRes.score ? barColors[evalRes.score] : 'bg-neutral-200'}`;
        });
      }

      const hasInput = pwd.length > 0;
      updateChecklistItem('chk-minLength', evalRes.checks.minLength && evalRes.checks.maxLength, hasInput);
      updateChecklistItem('chk-case', evalRes.checks.hasUpper && evalRes.checks.hasLower, hasInput);
      updateChecklistItem('chk-number', evalRes.checks.hasNumber, hasInput);
      updateChecklistItem('chk-safe', evalRes.checks.noSpaces && evalRes.checks.notCommon && evalRes.checks.notPersonal, hasInput);

      return evalRes;
    };

    const validateSingleField = (key) => {
      switch (key) {
        case 'firstName': {
          const r = authValidators.validatePersonName(fields.firstName?.value, 'Nombre');
          setInputStatus('firstName', r.valid ? '' : r.message);
          return r.valid;
        }
        case 'lastName': {
          const r = authValidators.validatePersonName(fields.lastName?.value, 'Apellido');
          setInputStatus('lastName', r.valid ? '' : r.message);
          return r.valid;
        }
        case 'company': {
          const r = authValidators.validateCompany(fields.company?.value);
          setInputStatus('company', r.valid ? '' : r.message);
          return r.valid;
        }
        case 'phone': {
          const r = authValidators.validatePhone(fields.phone?.value);
          setInputStatus('phone', r.valid ? '' : r.message, r.valid ? '✓ Teléfono válido' : '');
          return r.valid;
        }
        case 'email': {
          const r = authValidators.validateEmail(fields.email?.value, { allowDisposable: false });
          setInputStatus('email', r.valid ? '' : r.message);
          if (emailSuggestionBtn) {
            if (r.suggestion) {
              emailSuggestionBtn.textContent = `¿Quisiste decir ${r.suggestion}?`;
              emailSuggestionBtn.dataset.suggestion = r.suggestion;
              emailSuggestionBtn.classList.remove('hidden');
            } else {
              emailSuggestionBtn.classList.add('hidden');
            }
          }
          return r.valid;
        }
        case 'password': {
          const evalRes = updatePasswordSecurityUI();
          setInputStatus('password', evalRes.valid ? '' : evalRes.message);
          return evalRes.valid;
        }
        case 'confirmPassword': {
          const pwd = fields.password?.value || '';
          const conf = fields.confirmPassword?.value || '';
          if (!conf) {
            setInputStatus('confirmPassword', 'Confirma tu contraseña.');
            return false;
          }
          if (pwd !== conf) {
            setInputStatus('confirmPassword', '✕ Las contraseñas no coinciden.');
            return false;
          }
          setInputStatus('confirmPassword', '', '✓ Las contraseñas coinciden');
          return true;
        }
        case 'acceptTerms': {
          const ok = Boolean(fields.acceptTerms?.checked);
          setInputStatus('acceptTerms', ok ? '' : 'Debes aceptar las políticas comerciales y términos de uso.');
          return ok;
        }
        default:
          return true;
      }
    };

    // Eye toggles
    const bindToggle = (btnId, inputEl, showLabel, hideLabel) => {
      const btn = document.getElementById(btnId);
      if (!btn || !inputEl) return;
      btn.addEventListener('click', () => {
        const show = inputEl.type === 'password';
        inputEl.type = show ? 'text' : 'password';
        btn.setAttribute('aria-label', show ? hideLabel : showLabel);
        btn.querySelector('.eye-open')?.classList.toggle('hidden', show);
        btn.querySelector('.eye-closed')?.classList.toggle('hidden', !show);
      });
    };
    bindToggle('toggle-reg-password', fields.password, 'Mostrar contraseña', 'Ocultar contraseña');
    bindToggle('toggle-reg-confirm', fields.confirmPassword, 'Mostrar confirmación', 'Ocultar confirmación');

    // CapsLock detector en campos de contraseña
    [fields.password, fields.confirmPassword].forEach(el => {
      if (!el || !capsWarning) return;
      const checkCaps = (ev) => {
        if (typeof ev.getModifierState === 'function') {
          capsWarning.classList.toggle('hidden', !ev.getModifierState('CapsLock'));
        }
      };
      el.addEventListener('keydown', checkCaps);
      el.addEventListener('keyup', checkCaps);
      el.addEventListener('blur', () => capsWarning.classList.add('hidden'));
    });

    // Sugerencia de typo en correo
    emailSuggestionBtn?.addEventListener('click', () => {
      const sug = emailSuggestionBtn.dataset.suggestion;
      if (sug && fields.email) {
        fields.email.value = sug;
        touched.add('email');
        validateSingleField('email');
        emailSuggestionBtn.classList.add('hidden');
      }
    });

    // Eventos blur & input en todos los campos
    ['firstName', 'lastName', 'company', 'phone', 'email', 'password', 'confirmPassword'].forEach(key => {
      const input = fields[key];
      if (!input) return;

      input.addEventListener('blur', () => {
        if (key === 'company' && !input.value.trim()) {
          setInputStatus('company', '');
          return;
        }
        if (input.value.trim() || touched.has(key)) {
          touched.add(key);
          validateSingleField(key);
        }
      });

      input.addEventListener('input', () => {
        showAlert('');
        if (key === 'password') {
          updatePasswordSecurityUI();
          if (touched.has('password')) validateSingleField('password');
          if ((fields.confirmPassword?.value || '').length > 0) {
            validateSingleField('confirmPassword');
          }
          return;
        }
        if (key === 'confirmPassword') {
          if ((input.value || '').length > 0 || touched.has('confirmPassword')) {
            touched.add('confirmPassword');
            validateSingleField('confirmPassword');
          }
          return;
        }
        if (key === 'firstName' || key === 'lastName' || key === 'email') {
          if ((fields.password?.value || '').length > 0) {
            updatePasswordSecurityUI();
            if (touched.has('password')) validateSingleField('password');
          }
        }
        if (key === 'email' && emailSuggestionBtn) {
          const quick = authValidators.validateEmail(input.value, { allowDisposable: false });
          if (quick.suggestion) {
            emailSuggestionBtn.textContent = `¿Quisiste decir ${quick.suggestion}?`;
            emailSuggestionBtn.dataset.suggestion = quick.suggestion;
            emailSuggestionBtn.classList.remove('hidden');
          } else {
            emailSuggestionBtn.classList.add('hidden');
          }
        }
        if (touched.has(key)) validateSingleField(key);
      });
    });

    fields.acceptTerms?.addEventListener('change', () => {
      touched.add('acceptTerms');
      validateSingleField('acceptTerms');
    });

    const originalSubmitHtml = submitBtn ? submitBtn.innerHTML : '';

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      showAlert('');

      const check = authValidators.validateRegisterForm({
        firstName: fields.firstName?.value || '',
        lastName: fields.lastName?.value || '',
        company: fields.company?.value || '',
        phone: fields.phone?.value || '',
        email: fields.email?.value || '',
        password: fields.password?.value || '',
        confirmPassword: fields.confirmPassword?.value || '',
        acceptTerms: Boolean(fields.acceptTerms?.checked)
      });

      ['firstName', 'lastName', 'company', 'phone', 'email', 'password', 'confirmPassword', 'acceptTerms'].forEach(k => {
        touched.add(k);
        if (check.errors[k]) {
          setInputStatus(k, check.errors[k]);
        } else {
          setInputStatus(k, '', k === 'phone' ? '✓ Teléfono válido' : (k === 'confirmPassword' ? '✓ Las contraseñas coinciden' : ''));
        }
      });
      updatePasswordSecurityUI();

      if (!check.valid) {
        const firstEl = check.firstInvalidField ? fields[check.firstInvalidField] : null;
        firstEl?.focus();
        showAlert(check.firstInvalidField ? check.errors[check.firstInvalidField] : 'Revisa los campos señalados.');
        return;
      }

      // Sincronizar valores normalizados
      if (fields.firstName) fields.firstName.value = check.normalized.firstName;
      if (fields.lastName) fields.lastName.value = check.normalized.lastName;
      if (fields.phone) fields.phone.value = check.normalized.phone;
      if (fields.email) fields.email.value = check.normalized.email;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin"></span><span>Creando tu cuenta...</span>`;
      }

      try {
        const res = await store.registerClient({
          ...check.normalized,
          confirmPassword: fields.confirmPassword?.value || '',
          acceptTerms: Boolean(fields.acceptTerms?.checked)
        });

        if (res.success) {
          toast.show({
            title: '¡Cuenta creada exitosamente!',
            message: `Bienvenido a OnFire, ${res.user.name}.`,
            type: 'success'
          });
          window.location.hash = '#/cuenta';
        } else {
          if (res.field && fields[res.field]) {
            setInputStatus(res.field, res.message);
            fields[res.field].focus();
          }
          showAlert(res.message || 'No se pudo completar el registro.', res.status === 409);
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalSubmitHtml;
        }
      }
    });
  }
};
