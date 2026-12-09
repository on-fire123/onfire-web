/**
 * ONFIRE - VISTA DE CONTACTO COMERCIAL (/contacto)
 * Diseño pulcro Obsidian / Blanco / Slate con canales directos en Guayaquil
 */

import { ONFIRE_DATA } from '../data.js';
import { store } from '../store.js';
import { authValidators } from '../authValidation.js';
import { toast } from '../components/toast.js';

export const contactView = {
  selectedReason: 'Cotizaciones',

  render() {
    const reasons = [
      { id: 'compras', name: 'Compras', desc: 'Disponibilidad y venta directa de equipos' },
      { id: 'cotizaciones', name: 'Cotizaciones', desc: 'Requerimientos de proyectos y volumen' },
      { id: 'soporte', name: 'Soporte', desc: 'Consultas técnicas y programación' },
      { id: 'capacitaciones', name: 'Capacitaciones', desc: 'Webinars, cursos y certificaciones' }
    ];

    return `
      <div>
        <!-- Full-Width Obsidian Header -->
        <section class="bg-[#07090e] text-white pt-32 sm:pt-36 pb-16 relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(239,68,68,0.12),transparent)] pointer-events-none"></div>
          <div class="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <span class="text-xs font-bold uppercase tracking-widest text-red-500 block mb-2">Canales de Atención Oficiales</span>
            <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Estamos aquí para ayudarte
            </h1>
            <p class="text-sm text-neutral-400 mt-3 max-w-2xl leading-relaxed">
              Selecciona el motivo de tu consulta y nuestro equipo en Guayaquil te conectará con el especialista correspondiente.
            </p>
          </div>
        </section>

        <!-- Clean Cool-Gray Body -->
        <section class="bg-[#eef1f6] text-neutral-900 py-14 sm:py-16">
          <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            <!-- Contact Form (7 cols) -->
            <div class="lg:col-span-7" id="contact-form-container">
              <form id="general-contact-form" class="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-5" novalidate>
                
                <div>
                  <label class="block text-xs font-bold text-neutral-700 mb-2">Motivo de contacto *</label>
                  <div class="grid grid-cols-2 gap-2.5">
                    ${reasons.map(r => `
                      <button type="button" class="contact-reason-btn text-left p-3.5 rounded-xl border ${r.name === 'Cotizaciones' ? 'border-red-600 bg-red-50/70' : 'border-neutral-200 bg-[#f8fafc]'} hover:border-neutral-300 transition-all" data-reason="${r.name}">
                        <span class="text-xs font-bold text-neutral-900 block mb-0.5">${r.name}</span>
                        <span class="text-[11px] text-neutral-500 block leading-tight">${r.desc}</span>
                      </button>
                    `).join('')}
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Nombre Completo *</label>
                    <input type="text" name="name" maxlength="100" required placeholder="Ej. Fernando Salazar" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="name" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Empresa / Institución</label>
                    <input type="text" name="company" maxlength="120" placeholder="Ej. Corporación Guayas" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="company" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Correo Electrónico *</label>
                    <input type="email" name="email" maxlength="190" required placeholder="fernando@empresa.ec" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="email" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Teléfono Móvil *</label>
                    <input type="tel" name="phone" maxlength="20" required placeholder="0987654321" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="phone" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                </div>

                <div>
                  <label class="block text-xs font-semibold text-neutral-700 mb-1">Mensaje o Requerimiento *</label>
                  <textarea name="message" rows="4" maxlength="2000" required placeholder="Escribe aquí tu consulta comercial o técnica..." class="w-full text-xs p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500 leading-relaxed"></textarea>
                  <p data-err-for="message" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>

                <div class="pt-1">
                  <button type="submit" id="contact-submit-btn" class="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2">
                    <span>Enviar mensaje</span>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                  </button>
                </div>
              </form>
            </div>

            <!-- Direct Channels & WhatsApp Card (5 cols) -->
            <div class="lg:col-span-5 space-y-6">
              <div class="p-6 rounded-2xl bg-white border border-emerald-200 shadow-xs space-y-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2z"/></svg>
                  </div>
                  <div>
                    <h3 class="text-sm font-bold text-neutral-900">Canal Prioritario WhatsApp</h3>
                    <span class="text-[11px] text-emerald-600 font-semibold">Respuesta inmediata en horario laboral</span>
                  </div>
                </div>
                <p class="text-xs text-neutral-600 leading-relaxed">
                  Para requerimientos urgentes de obra o cotizaciones express, comunícate directamente con nuestro equipo técnico.
                </p>
                <a href="https://wa.me/${ONFIRE_DATA.company.phoneClean}?text=${encodeURIComponent('Hola OnFire Ecuador, me comunico desde la sección de contacto de la página web.')}" target="_blank" class="block w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs text-center transition-colors">
                  Iniciar conversación por WhatsApp
                </a>
              </div>

              <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4 text-xs">
                <h3 class="text-[11px] font-bold uppercase tracking-widest text-neutral-400 pb-2 border-b border-neutral-100">
                  Información Institucional
                </h3>

                <div class="space-y-3.5">
                  <div>
                    <span class="font-bold text-neutral-900 block">Ubicación Central</span>
                    <span class="text-neutral-500">${ONFIRE_DATA.company.location}</span>
                  </div>
                  <div>
                    <span class="font-bold text-neutral-900 block">Correo Electrónico</span>
                    <span class="text-neutral-500">${ONFIRE_DATA.company.email}</span>
                  </div>
                  <div>
                    <span class="font-bold text-neutral-900 block">Horario de Atención</span>
                    <span class="text-neutral-500">${ONFIRE_DATA.company.hours}</span>
                  </div>
                </div>
              </div>

              <!-- Google Maps Guayaquil Card -->
              <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-3">
                <div class="flex items-center justify-between gap-2">
                  <div>
                    <h3 class="text-xs font-bold text-neutral-900">Ubicación en Google Maps</h3>
                    <p class="text-[11px] text-neutral-500">Mucho Lote 2, C.C. San Antonio Local 29 · Guayaquil, Ecuador</p>
                  </div>
                  <a href="https://www.google.com/maps/search/?api=1&query=Av.+Costanera+C.C.+San+Antonio%2C+Guayaquil%2C+Ecuador" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold text-red-600 hover:text-red-700 shrink-0">
                    Abrir mapa ↗
                  </a>
                </div>
                <div class="w-full h-48 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100">
                  <iframe
                    title="Mapa OnFire Protect Av. Costanera C.C. San Antonio Guayaquil"
                    src="https://maps.google.com/maps?q=Av.%20Costanera%20C.C.%20San%20Antonio%2C%20Guayaquil%2C%20Ecuador&t=&z=16&ie=UTF8&iwloc=&output=embed"
                    class="w-full h-full border-0"
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </div>

          </div>
        </section>
      </div>
    `;
  },

  mount() {
    this.selectedReason = 'Cotizaciones';

    const reasonBtns = document.querySelectorAll('.contact-reason-btn');
    reasonBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        reasonBtns.forEach(b => {
          b.className = 'contact-reason-btn text-left p-3.5 rounded-xl border border-neutral-200 bg-[#f8fafc] hover:border-neutral-300 transition-all';
        });
        btn.className = 'contact-reason-btn text-left p-3.5 rounded-xl border border-red-600 bg-red-50/70 transition-all';
        this.selectedReason = btn.getAttribute('data-reason');
      });
    });

    const form = document.getElementById('general-contact-form');
    const container = document.getElementById('contact-form-container');
    const submitBtn = document.getElementById('contact-submit-btn');

    const setErr = (name, msg = '') => {
      const inp = form?.querySelector(`[name="${name}"]`);
      const err = form?.querySelector(`[data-err-for="${name}"]`);
      if (inp) {
        inp.classList.remove('border-neutral-200', 'border-red-500');
        inp.classList.add(msg ? 'border-red-500' : 'border-neutral-200');
      }
      if (err) {
        err.textContent = msg;
        err.classList.toggle('hidden', !msg);
      }
    };

    if (form) {
      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : 'Enviar mensaje';
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);

        const rName = authValidators.validatePersonName(formData.get('name'), 'Nombre completo');
        const rComp = authValidators.validateCompany(formData.get('company'));
        const rEmail = authValidators.validateEmail(formData.get('email'), { allowDisposable: true });
        const rPhone = authValidators.validatePhone(formData.get('phone'));
        const rMsg = authValidators.validateRequiredText(formData.get('message'), 'tu mensaje o requerimiento', 8, 2000);

        const list = [['name', rName], ['company', rComp], ['email', rEmail], ['phone', rPhone], ['message', rMsg]];
        let firstBad = null;
        list.forEach(([k, res]) => {
          setErr(k, res.valid ? '' : res.message);
          if (!res.valid && !firstBad) firstBad = k;
        });

        if (firstBad) {
          form.querySelector(`[name="${firstBad}"]`)?.focus();
          return;
        }

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Enviando mensaje...';
        }

        const contactData = {
          kind: 'message',
          reason: this.selectedReason,
          name: rName.value,
          company: rComp.value || 'Particular',
          email: rEmail.value,
          phone: rPhone.value,
          message: rMsg.value,
          submittedAt: new Date().toISOString()
        };

        try {
          await store.submitContactMessage(contactData);
          store.trackEvent('generate_lead', { source: 'contact_form', reason: this.selectedReason });
        } catch (err) {
          toast.show({
            title: 'Error al enviar',
            message: err.message || 'No pudimos enviar tu mensaje en este momento.',
            type: 'error'
          });
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
          }
          return;
        }

        container.innerHTML = `
          <div class="p-8 sm:p-10 rounded-2xl bg-white border border-neutral-200 text-center space-y-4 shadow-xs animate-in fade-in">
            <div class="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <svg class="w-8 h-8 fill-none stroke-current" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h3 class="text-2xl font-extrabold text-neutral-900">¡Mensaje Enviado con Éxito!</h3>
            <p class="text-xs text-neutral-600 max-w-sm mx-auto leading-relaxed">
              Gracias por comunicarte con OnFire, <strong>${store.escapeHtml(contactData.name)}</strong>. Hemos canalizado tu mensaje al departamento de <strong>${store.escapeHtml(this.selectedReason)}</strong> en Guayaquil.
            </p>
            <div class="pt-2">
              <button type="button" id="contact-reset-btn" class="px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-semibold text-xs transition-colors cursor-pointer">
                Enviar otro mensaje
              </button>
            </div>
          </div>
        `;

        document.getElementById('contact-reset-btn')?.addEventListener('click', () => {
          const root = document.getElementById('view-content');
          if (root) {
            root.innerHTML = this.render();
            this.mount();
          }
        });

        toast.show({
          title: 'Mensaje recibido',
          message: 'Gracias por escribirnos. Nos pondremos en contacto pronto.',
          type: 'success'
        });
      });
    }
  }
};
