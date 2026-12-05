/**
 * ONFIRE - VISTA DE REGISTRO DE CLIENTES (/registro)
 * Diseño Split Card moderno coherente con Login y Portal Cliente
 */

import { store } from '../store.js';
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

            <form id="register-form" class="space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label class="block text-xs font-semibold text-neutral-700 mb-1">Nombre *</label>
                  <input type="text" name="firstName" required placeholder="Ej. Fernando" class="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-neutral-700 mb-1">Apellido *</label>
                  <input type="text" name="lastName" required placeholder="Ej. Salgado" class="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label class="block text-xs font-semibold text-neutral-700 mb-1">Empresa / Razón Comercial</label>
                  <input type="text" name="company" placeholder="Ej. Proyectos & Obras S.A." class="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-neutral-700 mb-1">Teléfono / WhatsApp *</label>
                  <input type="tel" name="phone" required placeholder="0991234567" class="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Correo electrónico *</label>
                <input type="email" name="email" required placeholder="fernando@empresa.ec" class="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label class="block text-xs font-semibold text-neutral-700 mb-1">Contraseña *</label>
                  <input type="password" name="password" required placeholder="Mínimo 6 caracteres" class="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-neutral-700 mb-1">Confirmar Contraseña *</label>
                  <input type="password" name="confirmPassword" required placeholder="Repite la contraseña" class="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
                </div>
              </div>

              <div class="pt-1">
                <label class="flex items-start gap-2.5 cursor-pointer text-xs text-neutral-600">
                  <input type="checkbox" required class="mt-0.5 w-4 h-4 rounded text-red-600 bg-white border-neutral-300 focus:ring-0" />
                  <span>Acepto las políticas comerciales y términos de uso de OnFire Ecuador.</span>
                </label>
              </div>

              <button type="submit" class="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-red-600/20 transition-all">
                Crear cuenta y continuar →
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
                  <span class="text-neutral-500 text-[11px]">Consulta despachos, facturación SRI y estado de pagos.</span>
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
              <img src="assets/images/prod-cad-150-mini.svg" alt="Central Detnov" class="w-14 h-14 object-contain" />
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
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(form);

        const password = fd.get('password');
        const confirm = fd.get('confirmPassword');

        if (password !== confirm) {
          toast.show({
            title: "Error de validación",
            message: "Las contraseñas no coinciden. Por favor verifícalas.",
            type: "warning"
          });
          return;
        }

        const clientData = {
          firstName: fd.get('firstName'),
          lastName: fd.get('lastName'),
          company: fd.get('company'),
          phone: fd.get('phone'),
          email: fd.get('email'),
          password: password
        };

        const res = await store.registerClient(clientData);
        if (res.success) {
          toast.show({
            title: "¡Cuenta creada exitosamente!",
            message: `Bienvenido a OnFire, ${res.user.name}.`,
            type: "success"
          });
          window.location.hash = '#/cuenta';
        } else {
          toast.show({
            title: "Error al registrar",
            message: res.message,
            type: "error"
          });
        }
      });
    }
  }
};
