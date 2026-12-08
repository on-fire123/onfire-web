/**
 * ONFIRE - VISTA DE SOLICITUD DE COTIZACIÓN (/cotizacion)
 * Diseño pulcro Obsidian / Blanco / Slate conectado al Pipeline Kanban
 */

import { ONFIRE_DATA } from '../data.js';
import { store } from '../store.js';
import { toast } from '../components/toast.js';

export const quoteView = {
  render(params = {}) {
    let preselectedType = 'Proyecto';
    let defaultNotes = '';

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
            <form id="quote-request-form" class="p-6 sm:p-10 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-8">
              
              <div class="space-y-4">
                <h3 class="text-xs font-bold uppercase tracking-widest text-red-600 border-b border-neutral-100 pb-2.5">
                  1. Datos de Contacto Corporativo
                </h3>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Nombre *</label>
                    <input type="text" name="firstName" required placeholder="Ej. Andrés" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Apellido *</label>
                    <input type="text" name="lastName" required placeholder="Ej. Mendoza" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Empresa / Razón Social *</label>
                    <input type="text" name="company" required placeholder="Ej. Ingenieros Asociados S.A." class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Ciudad *</label>
                    <input type="text" name="city" required value="Guayaquil" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500" />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Correo Electrónico *</label>
                    <input type="email" name="email" required placeholder="andres@empresa.ec" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Teléfono / WhatsApp *</label>
                    <input type="tel" name="phone" required placeholder="0998765432" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                  </div>
                </div>
              </div>

              <div class="space-y-4">
                <h3 class="text-xs font-bold uppercase tracking-widest text-red-600 border-b border-neutral-100 pb-2.5">
                  2. Especificación del Requerimiento
                </h3>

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
                  <textarea name="description" rows="4" required placeholder="Ej. Requerimos cotizar un sistema de detección direccionable para una nave industrial de 1.200 m²..." class="w-full text-xs p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500 leading-relaxed">${defaultNotes}</textarea>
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
    const fileIndicator = document.getElementById('file-selected-indicator');
    const fileNameText = document.getElementById('file-name-text');
    const removeFileBtn = document.getElementById('remove-file-btn');
    let attachedFile = null;

    if (dropzone && fileInput) {
      dropzone.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          attachedFile = e.target.files[0];
          fileNameText.textContent = `${attachedFile.name} (${Math.round(attachedFile.size / 1024)} KB)`;
          fileIndicator.classList.remove('hidden');
        }
      });
    }

    if (removeFileBtn) {
      removeFileBtn.addEventListener('click', () => {
        attachedFile = null;
        if (fileInput) fileInput.value = '';
        fileIndicator.classList.add('hidden');
      });
    }

    const form = document.getElementById('quote-request-form');
    const submitBtn = document.getElementById('submit-quote-btn');
    const container = document.getElementById('quote-flow-container');
    const quoteCityInput = document.querySelector('#quote-request-form input[name="city"]');
    if (quoteCityInput) {
      store.attachGooglePlacesAutocomplete(quoteCityInput, ({ city, address }) => {
        if (city || address) quoteCityInput.value = city || address;
      });
    }

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);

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
              submitBtn.textContent = 'Enviar solicitud';
            }
            return;
          }
        }

        setTimeout(() => {
          const quoteCode = 'COT-2026-' + Math.floor(1000 + Math.random() * 9000);

          const crmQuoteData = {
            hs_lead_id: quoteCode,
            firstname: formData.get('firstName'),
            lastname: formData.get('lastName'),
            company: formData.get('company'),
            city: formData.get('city'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            requirement_type: formData.get('requestType'),
            message: formData.get('description'),
            has_attachment: !!attachedFile,
            attachment_name: attachedFile ? attachedFile.name : null,
            attachment_url: uploadedAttachmentUrl,
            prefer_whatsapp: formData.get('preferWhatsapp') === 'yes',
            lifecycle_stage: 'salesqualifiedlead',
            lead_source: 'Website Quote Form - Guayaquil',
            submitted_at: new Date().toISOString()
          };

          console.log('[HubSpot CRM Integration Payload Prepared]:', crmQuoteData);

          store.addQuote({
            code: quoteCode,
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

          container.innerHTML = `
            <div class="p-8 sm:p-12 rounded-2xl bg-white border border-neutral-200 text-center space-y-6 shadow-xs animate-in fade-in duration-300">
              <div class="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <svg class="w-8 h-8 fill-none stroke-current" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
              </div>

              <div class="space-y-2">
                <span class="inline-block px-3.5 py-1 rounded-full bg-orange-50 text-orange-600 font-mono text-xs font-bold">
                  Código de Solicitud #${quoteCode}
                </span>
                <h2 class="text-3xl font-extrabold text-neutral-900">Solicitud recibida</h2>
                <p class="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                  Gracias por contactarnos, <strong>${crmQuoteData.firstname} ${crmQuoteData.lastname}</strong>. Hemos recibido correctamente tu información y requerimiento comercial.
                </p>
              </div>

              <div class="p-5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-left text-xs space-y-2.5 max-w-md mx-auto">
                <div class="flex justify-between border-b border-neutral-200 pb-2">
                  <span class="text-neutral-500">Empresa:</span>
                  <span class="text-neutral-900 font-semibold">${crmQuoteData.company} (${crmQuoteData.city})</span>
                </div>
                <div class="flex justify-between border-b border-neutral-200 pb-2">
                  <span class="text-neutral-500">Requerimiento:</span>
                  <span class="text-orange-600 font-semibold">${crmQuoteData.requirement_type}</span>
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
          store.trackEvent('generate_lead', {
            source: 'quote_form',
            request_type: crmQuoteData.requirement_type || 'Proyecto'
          });

          window.scrollTo({ top: 120, behavior: 'smooth' });
        }, 1200);
      });
    }
  }
};
