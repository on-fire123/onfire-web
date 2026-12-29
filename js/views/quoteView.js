/**
 * ONFIRE - VISTA DE SOLICITUD DE COTIZACIÓN (/cotizacion)
 * Diseño pulcro Obsidian / Blanco / Slate conectado al Pipeline Kanban
 */

import { ONFIRE_DATA } from '../data.js';
import { store } from '../store.js';
import { quoteListStore } from '../cart.js';
import { authValidators } from '../authValidation.js';
import { toast } from '../components/toast.js';

export const quoteView = {
  render(params = {}) {
    let preselectedType = 'Proyecto';
    let defaultNotes = '';
    const quoteListItems = quoteListStore.getItems();
    const hasQuoteList = (params.quotelist === '1' || (!params.calc && !params.kit && !params.solucion && !params.producto)) && quoteListItems.length > 0;

    if (params.calc) {
      preselectedType = 'Proyecto';
      defaultNotes = decodeURIComponent(params.calc);
    } else if (params.kit) {
      const kit = (ONFIRE_DATA.kits || []).find(k => k.id === params.kit);
      preselectedType = 'Proyecto';
      defaultNotes = kit ? (kit.quoteText || `Requerimiento para ${kit.title}.`) : decodeURIComponent(params.kit);
    } else if (params.solucion) {
      const sol = ONFIRE_DATA.solutions.find(s => s.id === params.solucion);
      if (sol) {
        preselectedType = 'Proyecto';
        defaultNotes = `Requerimiento para la solución: ${sol.title}.`;
      }
    } else if (params.producto) {
      const prod = store.getProductById(params.producto) || ONFIRE_DATA.products.find(p => p.id === params.producto);
      if (prod) {
        preselectedType = 'Producto';
        defaultNotes = `Cotización para el producto: ${prod.name} (${prod.brand}).`;
      }
    } else if (hasQuoteList) {
      preselectedType = quoteListItems.length > 1 ? 'Proyecto' : 'Producto';
      const lines = quoteListItems.map((i, idx) => `${idx + 1}. ${i.name} (${i.brand})`);
      defaultNotes = `Cotización para lista de equipos seleccionados:\n${lines.join('\n')}\n\nDetalles adicionales del proyecto: `;
    }

    return `
      <div>
        <!-- Full-Width Clean Obsidian Header -->
        <section class="bg-[#07090e] text-white pt-32 sm:pt-36 pb-16 relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(249,115,22,0.12),transparent)] pointer-events-none"></div>
          <div class="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <span class="text-xs font-bold uppercase tracking-widest text-orange-400 block mb-2">Atención a Empresas y Proyectos</span>
            <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Cuéntanos sobre tu proyecto
            </h1>
            <p class="text-sm text-neutral-400 mt-3 max-w-2xl leading-relaxed">
              Nuestro equipo técnico evaluará tus requerimientos, planos o listas de equipos para preparar una propuesta comercial y técnica a medida.
            </p>
          </div>
        </section>

        <!-- Clean Cool-Gray Form Section -->
        <section class="bg-[#eef1f6] text-neutral-900 py-14 sm:py-16">
          <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" id="quote-flow-container">
            <form id="quote-request-form" class="p-6 sm:p-10 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-8" novalidate>
              
              <div class="space-y-4">
                <h3 class="text-xs font-bold uppercase tracking-widest text-red-600 border-b border-neutral-100 pb-2.5">
                  1. Datos de Contacto Corporativo
                </h3>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Nombre *</label>
                    <input type="text" name="firstName" maxlength="60" required placeholder="Ej. Andrés" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="firstName" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Apellido *</label>
                    <input type="text" name="lastName" maxlength="60" required placeholder="Ej. Mendoza" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="lastName" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Empresa / Razón Social *</label>
                    <input type="text" name="company" maxlength="120" required placeholder="Ej. Ingenieros Asociados S.A." class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="company" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Ciudad *</label>
                    <input type="text" name="city" maxlength="80" required value="Guayaquil" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="city" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Correo Electrónico *</label>
                    <input type="email" name="email" maxlength="190" required placeholder="andres@empresa.ec" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="email" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Teléfono / WhatsApp *</label>
                    <input type="tel" name="phone" maxlength="20" required placeholder="0998765432" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="phone" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                </div>
              </div>

              <div class="space-y-4">
                <h3 class="text-xs font-bold uppercase tracking-widest text-red-600 border-b border-neutral-100 pb-2.5">
                  2. Especificación del Requerimiento
                </h3>

                ${hasQuoteList ? `
                  <div id="quote-list-preview-box" class="p-4 rounded-xl bg-orange-50/70 border border-orange-200/80 space-y-2.5">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-xs font-bold text-neutral-900">Equipos incluidos en tu lista (${quoteListItems.length})</span>
                      <a href="#/productos" class="text-[11px] font-semibold text-orange-700 hover:underline">+ Agregar más del catálogo</a>
                    </div>
                    <div class="flex flex-wrap gap-2">
                      ${quoteListItems.map(item => `
                        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-orange-200 text-[11px] font-semibold text-neutral-800">
                          <span>${store.escapeHtml(item.name)}</span>
                          <span class="text-neutral-400">(${store.escapeHtml(item.brand)})</span>
                        </span>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}

                <div>
                  <label class="block text-xs font-semibold text-neutral-700 mb-2">Tipo de requerimiento *</label>
                  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    ${['Producto', 'Detección', 'Alarmas', 'Extinción', 'Proyecto', 'Asesoría', 'Otro'].map(type => `
                      <label class="p-2.5 rounded-xl border border-neutral-200 bg-[#f8fafc] hover:bg-white cursor-pointer flex items-center gap-2 transition-colors">
                        <input type="radio" name="requestType" value="${type}" ${type === preselectedType ? 'checked' : ''} class="text-red-600 focus:ring-0" />
                        <span class="text-neutral-800 font-medium">${type}</span>
                      </label>
                    `).join('')}
                  </div>
                </div>

                <div>
                  <label class="block text-xs font-semibold text-neutral-700 mb-1">Describe brevemente lo que necesitas *</label>
                  <textarea name="description" rows="4" maxlength="2500" required placeholder="Ej. Requerimos cotizar un sistema de detección direccionable para una nave industrial de 1.200 m²..." class="w-full text-xs p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500 leading-relaxed">${defaultNotes}</textarea>
                  <p data-err-for="description" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>

                <div>
                  <label class="block text-xs font-semibold text-neutral-700 mb-1">Adjuntar plano, fotografía o documento técnico (Opcional)</label>
                  <div id="file-dropzone" class="p-6 rounded-2xl border-2 border-dashed border-neutral-300 hover:border-red-500 bg-[#f8fafc] text-center transition-colors cursor-pointer group">
                    <input type="file" id="quote-file-input" class="hidden" accept=".pdf,.jpg,.jpeg,.png,.webp" />
                    <div class="space-y-1">
                      <div class="text-xs font-semibold text-neutral-800">
                        Haz clic para subir un archivo o arrástralo aquí
                      </div>
                      <p class="text-[11px] text-neutral-500">Formatos soportados: PDF, JPG, PNG, WEBP (máx. 10 MB)</p>
                    </div>
                  </div>
                  <p id="quote-file-error" class="hidden mt-1.5 text-[11px] font-medium text-red-600"></p>
                  <div id="file-selected-indicator" class="hidden mt-2 p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 flex items-center justify-between text-xs text-neutral-700">
                    <span id="file-name-text" class="font-medium"></span>
                    <button type="button" id="remove-file-btn" class="text-neutral-500 hover:text-red-600 text-xs">Eliminar</button>
                  </div>
                </div>

                <div class="pt-1">
                  <label class="flex items-center gap-2.5 cursor-pointer">
                    <input type="checkbox" name="preferWhatsapp" value="yes" checked class="w-4 h-4 rounded text-red-600 focus:ring-0 border-neutral-300" />
                    <span class="text-xs text-neutral-700 font-medium">Prefiero que me contacten por WhatsApp para agilizar la cotización</span>
                  </label>
                </div>
              </div>

              <div class="pt-4 border-t border-neutral-100">
                <button type="submit" id="submit-quote-btn" class="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-sm shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2">
                  <span>Enviar solicitud</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </button>
                <p class="text-[11px] text-center text-neutral-400 mt-2.5">
                  Un asesor técnico de OnFire Guayaquil revisará tu información en menos de 24 horas laborables.
                </p>
              </div>

            </form>
          </div>
        </section>
      </div>
    `;
  },

  mount() {
    const dropzone = document.getElementById('file-dropzone');
    const fileInput = document.getElementById('quote-file-input');
    const fileErr = document.getElementById('quote-file-error');
    const fileIndicator = document.getElementById('file-selected-indicator');
    const fileNameText = document.getElementById('file-name-text');
    const removeFileBtn = document.getElementById('remove-file-btn');
    let attachedFile = null;

    const handleFileSelect = (file) => {
      const check = authValidators.validateFileAttachment(file, { allowedExts: ['pdf', 'jpg', 'jpeg', 'png', 'webp'], maxMb: 10 });
      if (!check.valid) {
        attachedFile = null;
        if (fileInput) fileInput.value = '';
        fileIndicator?.classList.add('hidden');
        if (fileErr) {
          fileErr.textContent = check.message;
          fileErr.classList.remove('hidden');
        }
        return;
      }
      if (fileErr) {
        fileErr.textContent = '';
        fileErr.classList.add('hidden');
      }
      attachedFile = file;
      if (fileNameText) fileNameText.textContent = `${attachedFile.name} (${Math.max(1, Math.round(attachedFile.size / 1024))} KB)`;
      fileIndicator?.classList.remove('hidden');
    };

    if (dropzone && fileInput) {
      dropzone.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          handleFileSelect(e.target.files[0]);
        }
      });
      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('border-red-500', 'bg-red-50/40');
      });
      dropzone.addEventListener('dragleave', () => {
        dropzone.classList.remove('border-red-500', 'bg-red-50/40');
      });
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('border-red-500', 'bg-red-50/40');
        const f = e.dataTransfer?.files?.[0];
        if (f) handleFileSelect(f);
      });
    }

    if (removeFileBtn) {
      removeFileBtn.addEventListener('click', () => {
        attachedFile = null;
        if (fileInput) fileInput.value = '';
        fileIndicator?.classList.add('hidden');
        if (fileErr) fileErr.classList.add('hidden');
      });
    }

    const form = document.getElementById('quote-request-form');
    const submitBtn = document.getElementById('submit-quote-btn');
    const container = document.getElementById('quote-flow-container');
    const currentUser = store.getCurrentUser();
    if (form && currentUser) {
      const parts = String(currentUser.name || '').trim().split(/\s+/);
      const fn = form.querySelector('[name="firstName"]');
      const ln = form.querySelector('[name="lastName"]');
      const co = form.querySelector('[name="company"]');
      const em = form.querySelector('[name="email"]');
      const ph = form.querySelector('[name="phone"]');
      if (fn && !fn.value && parts[0]) fn.value = parts[0];
      if (ln && !ln.value && parts.length > 1) ln.value = parts.slice(1).join(' ');
      if (co && !co.value && currentUser.company && currentUser.company !== 'Particular') co.value = currentUser.company;
      if (em && !em.value && currentUser.email) em.value = currentUser.email;
      if (ph && !ph.value && currentUser.phone) ph.value = currentUser.phone;
    }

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

    const quoteCityInput = document.querySelector('#quote-request-form input[name="city"]');
    if (quoteCityInput) {
      store.attachGooglePlacesAutocomplete(quoteCityInput, ({ city, address }) => {
        if (city || address) quoteCityInput.value = city || address;
      });
    }

    if (form) {
      const originalSubmitHtml = submitBtn ? submitBtn.innerHTML : 'Enviar solicitud';
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);

        const rFirst = authValidators.validatePersonName(formData.get('firstName'), 'Nombre');
        const rLast = authValidators.validatePersonName(formData.get('lastName'), 'Apellido');
        const rCompany = authValidators.validateRequiredText(formData.get('company'), 'la empresa o razón social', 2, 120);
        const rCity = authValidators.validateRequiredText(formData.get('city'), 'la ciudad', 2, 80);
        const rEmail = authValidators.validateEmail(formData.get('email'), { allowDisposable: true });
        const rPhone = authValidators.validatePhone(formData.get('phone'));
        const rDesc = authValidators.validateRequiredText(formData.get('description'), 'la descripción del requerimiento', 8, 2500);

        const checks = [
          ['firstName', rFirst], ['lastName', rLast], ['company', rCompany],
          ['city', rCity], ['email', rEmail], ['phone', rPhone], ['description', rDesc]
        ];
        let firstBad = null;
        checks.forEach(([k, res]) => {
          setErr(k, res.valid ? '' : res.message);
          if (!res.valid && !firstBad) firstBad = k;
        });

        if (firstBad) {
          form.querySelector(`[name="${firstBad}"]`)?.focus();
          toast.show({
            title: 'Revisa el formulario',
            message: 'Corrige los campos señalados en rojo antes de enviar.',
            type: 'warning'
          });
          return;
        }

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `
            <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg>
            <span>Enviando solicitud...</span>
          `;
        }

        let uploadedAttachmentUrl = null;
        if (attachedFile) {
          try {
            const uploadRes = await store.uploadFile(attachedFile, 'quotes');
            if (uploadRes && uploadRes.url) {
              uploadedAttachmentUrl = uploadRes.url;
            }
          } catch (uploadErr) {
            toast.show({
              title: 'Archivo no válido',
              message: uploadErr.message || 'No se pudo subir el plano adjunto.',
              type: 'error'
            });
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalSubmitHtml;
            }
            return;
          }
        }

        const draftCode = 'COT-2026-' + Math.floor(1000 + Math.random() * 9000);
        const crmQuoteData = {
          hs_lead_id: draftCode,
          firstname: rFirst.value,
          lastname: rLast.value,
          company: rCompany.value,
          city: rCity.value,
          email: rEmail.value,
          phone: rPhone.value,
          requirement_type: formData.get('requestType'),
          message: rDesc.value,
          has_attachment: !!attachedFile,
          attachment_name: attachedFile ? attachedFile.name : null,
          attachment_url: uploadedAttachmentUrl,
          prefer_whatsapp: formData.get('preferWhatsapp') === 'yes',
          lifecycle_stage: 'salesqualifiedlead',
          lead_source: 'Website Quote Form - Guayaquil',
          submitted_at: new Date().toISOString()
        };

        try {
          const quoteRes = await store.addQuote({
            code: draftCode,
            date: new Date().toLocaleDateString('es-EC') + ' ' + new Date().toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit' }),
            company: crmQuoteData.company || 'Empresa Particular',
            contact: `${crmQuoteData.firstname} ${crmQuoteData.lastname}`,
            client: `${crmQuoteData.firstname} ${crmQuoteData.lastname}`,
            email: crmQuoteData.email,
            phone: crmQuoteData.phone,
            city: crmQuoteData.city || 'Guayaquil',
            requestType: crmQuoteData.requirement_type,
            requirement: `${crmQuoteData.requirement_type}: ${crmQuoteData.message || 'Sin detalle adicional'}`,
            description: crmQuoteData.message || '',
            hasAttachment: !!attachedFile,
            attachmentName: crmQuoteData.attachment_name,
            attachmentUrl: crmQuoteData.attachment_url,
            preferWhatsapp: crmQuoteData.prefer_whatsapp,
            estimatedValue: 6500.00,
            status: "Nueva Solicitud",
            stage: "nueva",
            notes: [{ author: "Web Inbound", text: "Registrado a través del formulario de cotización.", date: new Date().toLocaleDateString('es-EC') }]
          });

          const quoteCode = (quoteRes && quoteRes.quote && quoteRes.quote.code) ? quoteRes.quote.code : draftCode;

          container.innerHTML = `
            <div class="p-8 sm:p-12 rounded-2xl bg-white border border-neutral-200 text-center space-y-6 shadow-xs animate-in fade-in duration-300">
              <div class="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <svg class="w-8 h-8 fill-none stroke-current" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
              </div>

              <div class="space-y-2">
                <span class="inline-block px-3.5 py-1 rounded-full bg-orange-50 text-orange-600 font-mono text-xs font-bold">
                  Código de Solicitud #${store.escapeHtml(quoteCode)}
                </span>
                <h2 class="text-3xl font-extrabold text-neutral-900">Solicitud recibida</h2>
                <p class="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                  Gracias por contactarnos, <strong>${store.escapeHtml(crmQuoteData.firstname)} ${store.escapeHtml(crmQuoteData.lastname)}</strong>. Hemos recibido correctamente tu información y requerimiento comercial.
                </p>
              </div>

              <div class="p-5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-left text-xs space-y-2.5 max-w-md mx-auto">
                <div class="flex justify-between border-b border-neutral-200 pb-2">
                  <span class="text-neutral-500">Empresa:</span>
                  <span class="text-neutral-900 font-semibold">${store.escapeHtml(crmQuoteData.company)} (${store.escapeHtml(crmQuoteData.city)})</span>
                </div>
                <div class="flex justify-between border-b border-neutral-200 pb-2">
                  <span class="text-neutral-500">Requerimiento:</span>
                  <span class="text-orange-600 font-semibold">${store.escapeHtml(crmQuoteData.requirement_type)}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-neutral-500">Canal preferente:</span>
                  <span class="text-emerald-600 font-semibold">${crmQuoteData.prefer_whatsapp ? 'WhatsApp directo' : 'Correo electrónico'}</span>
                </div>
              </div>

              <div class="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a href="#/" class="w-full sm:w-auto px-6 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs transition-colors">
                  Volver al inicio
                </a>
                <a href="https://wa.me/${ONFIRE_DATA.company.phoneClean}?text=${encodeURIComponent(`Hola OnFire, envié la solicitud de cotización #${quoteCode} para ${crmQuoteData.company}.`)}" target="_blank" class="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2">
                  <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2z"/></svg>
                  <span>Seguimiento por WhatsApp</span>
                </a>
              </div>
            </div>
          `;

          toast.show({
            title: 'Solicitud enviada con éxito',
            message: `Registramos tu solicitud #${quoteCode}. Nos comunicaremos a la brevedad.`,
            type: 'success'
          });
          if (quoteListStore.getCount() > 0) {
            quoteListStore.clear();
          }
          store.trackEvent('generate_lead', {
            source: 'quote_form',
            request_type: crmQuoteData.requirement_type || 'Proyecto'
          });

          window.scrollTo({ top: 120, behavior: 'smooth' });
        } catch (err) {
          toast.show({
            title: 'No se pudo enviar la solicitud',
            message: err.message || 'Verifica tus datos e intenta nuevamente.',
            type: 'error'
          });
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalSubmitHtml;
          }
        }
      });
    }
  }
};
