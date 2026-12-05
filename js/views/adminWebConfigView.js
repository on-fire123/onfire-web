/**
 * ONFIRE - CONFIGURACIÓN WEB (CMS VISUAL EN VIVO)
 * Módulo estrella para personalizar y editar secciones, textos, botones, banners y orden sin tocar código.
 */

import { store } from '../store.js';
import { adminLayout, adminIcon } from './adminLayout.js';
import { toast } from '../components/toast.js';

export const adminWebConfigView = {
  activeTab: 'hero', // 'hero', 'sections', 'banner', 'whatsapp', 'company', 'benefits', 'content'
  previewDevice: 'desktop', // 'desktop', 'tablet', 'mobile'
  draftConfig: null,

  render() {
    // Cargar borrador actual desde el store
    this.draftConfig = JSON.parse(JSON.stringify(store.getSiteConfig()));
    const config = this.draftConfig;

    const sectionsList = [
      { id: 'hero', name: 'Hero Principal', icon: 'web', desc: 'Título, subtítulo, CTAs e imagen' },
      { id: 'sections', name: 'Orden y Visibilidad', icon: 'inventory', desc: 'Reordenar y activar/desactivar' },
      { id: 'banner', name: 'Banner Superior', icon: 'megaphone', desc: 'Aviso promocional o evento' },
      { id: 'whatsapp', name: 'Widget WhatsApp', icon: 'chat', desc: 'Número, saludo y estado' },
      { id: 'benefits', name: 'Beneficios (3 Pilares)', icon: 'shield', desc: 'Tecnología, soporte y stock' },
      { id: 'content', name: 'Títulos de Secciones', icon: 'edit', desc: 'Catálogo, Soluciones, FAQ, etc.' },
      { id: 'company', name: 'Identidad y Contacto', icon: 'building', desc: 'Razón social, RUC, teléfonos' }
    ];

    const contentHtml = `
      <div class="space-y-6">
        
        <!-- Top Toolbar Header -->
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white border border-neutral-200/80 p-4 sm:p-5 rounded-2xl shadow-xs">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-red-600 shrink-0">
              ${adminIcon('web', 'w-5 h-5')}
            </div>
            <div>
              <div class="flex items-center gap-2">
                <h1 class="text-lg sm:text-xl font-black text-neutral-900">Configuración Web</h1>
                <span class="px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-100 text-neutral-600 border border-neutral-200/80">CMS en Vivo</span>
              </div>
              <p class="text-xs text-neutral-500">Edita el contenido visible de la página pública sin tocar código. Los cambios son instantáneos.</p>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <button id="cms-reset-btn" class="px-3.5 py-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 hover:text-neutral-900 text-xs font-semibold border border-neutral-200 transition-colors inline-flex items-center gap-1.5" title="Restablecer valores originales">
              ${adminIcon('refresh', 'w-3.5 h-3.5')}
              <span>Restaurar</span>
            </button>
            <button id="cms-save-draft-btn" class="px-3.5 py-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-900 text-xs font-semibold border border-neutral-200 transition-colors inline-flex items-center gap-1.5">
              ${adminIcon('document', 'w-3.5 h-3.5')}
              <span>Guardar borrador</span>
            </button>
            <button id="cms-publish-btn" class="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-red-600 text-white text-xs font-semibold shadow-xs transition-colors inline-flex items-center gap-2">
              ${adminIcon('check', 'w-3.5 h-3.5')}
              <span>Publicar cambios</span>
            </button>
            <a href="#/" target="_blank" class="px-3.5 py-2 rounded-xl bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900 text-xs font-semibold border border-neutral-200 transition-colors inline-flex items-center gap-1.5">
              ${adminIcon('globe', 'w-3.5 h-3.5 text-neutral-500')}
              <span>Ver sitio</span>
            </a>
          </div>
        </div>

        <!-- 3-Column CMS Workspace -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          <!-- ============================================== -->
          <!-- COL 1: SECTIONS TREE & SELECTOR (3 cols)        -->
          <!-- ============================================== -->
          <div class="lg:col-span-3 space-y-4">
            <div class="bg-white border border-neutral-200/80 rounded-2xl p-4 shadow-xs">
              <span class="text-[11px] font-bold uppercase tracking-wider text-neutral-400 block mb-3 px-1">
                Componentes de la Web
              </span>
              <div class="space-y-1.5">
                ${sectionsList.map(sec => `
                  <button data-tab="${sec.id}" class="cms-tab-btn w-full p-2.5 rounded-xl text-left transition-all flex items-center justify-between group ${
                    this.activeTab === sec.id
                      ? 'bg-[#eef1f6] text-neutral-900 border border-neutral-300 font-bold shadow-xs'
                      : 'text-neutral-600 hover:text-neutral-900 hover:bg-[#f8fafc]'
                  }">
                    <div class="flex items-center gap-2.5 truncate">
                      <span class="w-7 h-7 rounded-lg ${this.activeTab === sec.id ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-[#f4f5f7] text-neutral-600'} flex items-center justify-center shrink-0">${adminIcon(sec.icon, 'w-3.5 h-3.5')}</span>
                      <div class="truncate">
                        <span class="text-xs block text-neutral-900 group-hover:text-red-600 transition-colors">${sec.name}</span>
                        <span class="text-[10px] text-neutral-500 truncate block">${sec.desc}</span>
                      </div>
                    </div>
                    <span class="text-neutral-400 group-hover:text-neutral-900">${adminIcon('chevron-right', 'w-3.5 h-3.5')}</span>
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Quick Tip Box -->
            <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 text-neutral-600 text-xs space-y-2 shadow-xs">
              <div class="flex items-center gap-2 text-neutral-900 font-bold">
                <span class="text-red-600">${adminIcon('shield', 'w-4 h-4')}</span>
                <span>Guía rápida CMS</span>
              </div>
              <p class="text-[11px] text-neutral-500 leading-relaxed">
                Cambia el título del Hero o desactiva una sección. Al hacer clic en <strong class="text-neutral-900">Publicar</strong>, abre la página de inicio para ver cómo se transforma en tiempo real.
              </p>
            </div>
          </div>

          <!-- ============================================== -->
          <!-- COL 2: LIVE RESPONSIVE PREVIEW (5 cols)        -->
          <!-- ============================================== -->
          <div class="lg:col-span-5 space-y-3">
            <div class="bg-white border border-neutral-200/80 rounded-2xl p-3 shadow-xs flex flex-col">
              
              <!-- Preview Toolbar -->
              <div class="flex items-center justify-between pb-3 border-b border-neutral-100 text-xs">
                <div class="flex items-center gap-2">
                  <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span class="font-bold text-neutral-900">Vista Previa Dinámica</span>
                </div>

                <!-- Device Switcher -->
                <div class="flex items-center bg-[#f4f5f7] p-1 rounded-xl border border-neutral-200 text-neutral-500 gap-0.5">
                  <button id="prev-device-desktop" class="device-switch px-2 py-1 rounded-lg text-xs transition-colors ${this.previewDevice === 'desktop' ? 'bg-white text-neutral-900 font-bold shadow-xs' : 'hover:text-neutral-900'}" title="Escritorio">
                    ${adminIcon('monitor', 'w-4 h-4')}
                  </button>
                  <button id="prev-device-tablet" class="device-switch px-2 py-1 rounded-lg text-xs transition-colors ${this.previewDevice === 'tablet' ? 'bg-white text-neutral-900 font-bold shadow-xs' : 'hover:text-neutral-900'}" title="Tablet">
                    ${adminIcon('tablet', 'w-4 h-4')}
                  </button>
                  <button id="prev-device-mobile" class="device-switch px-2 py-1 rounded-lg text-xs transition-colors ${this.previewDevice === 'mobile' ? 'bg-white text-neutral-900 font-bold shadow-xs' : 'hover:text-neutral-900'}" title="Móvil">
                    ${adminIcon('smartphone', 'w-4 h-4')}
                  </button>
                </div>
              </div>

              <!-- Preview Frame Container -->
              <div class="py-4 flex justify-center bg-[#f4f5f7] rounded-xl mt-3 min-h-[460px] overflow-x-hidden overflow-y-auto max-h-[580px]">
                <div id="cms-preview-frame" class="transition-all duration-300 w-full ${
                  this.previewDevice === 'mobile'
                    ? 'max-w-[360px] border-x-4 border-t-8 border-b-8 border-neutral-800 rounded-3xl p-3 bg-white shadow-lg'
                    : this.previewDevice === 'tablet'
                    ? 'max-w-[620px] border-x-4 border-neutral-300 rounded-2xl p-4 bg-white shadow-md'
                    : 'w-full p-4'
                }">
                  ${this.renderLivePreviewContent(config)}
                </div>
              </div>

              <div class="pt-3 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-500">
                <span>Modo: <strong class="text-neutral-800">${this.previewDevice.toUpperCase()}</strong></span>
                <span class="text-emerald-600 font-mono font-semibold">Render Reactivo OK</span>
              </div>
            </div>
          </div>

          <!-- ============================================== -->
          <!-- COL 3: PROPERTY INSPECTOR & FORM (4 cols)      -->
          <!-- ============================================== -->
          <div class="lg:col-span-4 space-y-4">
            <div class="bg-white border border-neutral-200/80 rounded-2xl p-4 sm:p-5 shadow-xs">
              <div class="flex items-center justify-between pb-3 border-b border-neutral-100 mb-4">
                <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2">
                  <span class="text-neutral-500">${adminIcon('settings', 'w-4 h-4')}</span>
                  <span>Editor de Propiedades</span>
                </h3>
                <span class="text-[10px] font-mono text-neutral-600 px-2 py-0.5 rounded bg-[#f4f5f7] border border-neutral-200">
                  ${this.activeTab.toUpperCase()}
                </span>
              </div>

              <!-- Inspector Form Container -->
              <form id="cms-inspector-form" class="space-y-4 text-xs">
                ${this.renderInspectorFields(this.activeTab, config)}
              </form>
            </div>
          </div>

        </div>

      </div>
    `;

    return adminLayout.render(contentHtml, 'configuracion-web');
  },

  renderInspectorFields(tab, config) {
    switch (tab) {
      case 'hero':
        return `
          <div class="space-y-3.5">
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título Principal del Hero</label>
              <textarea id="field-hero-title" rows="3" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500 text-xs">${this.escapeHtml(config.home.hero.title)}</textarea>
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Subtítulo / Texto Descriptivo</label>
              <textarea id="field-hero-subtitle" rows="3" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500 text-xs">${this.escapeHtml(config.home.hero.subtitle)}</textarea>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold text-neutral-700 mb-1">Botón 1 (Texto)</label>
                <input type="text" id="field-hero-cta1-text" value="${this.escapeHtml(config.home.hero.ctaPrimaryText)}" class="w-full px-2.5 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
              </div>
              <div>
                <label class="block font-semibold text-neutral-700 mb-1">Botón 1 (URL)</label>
                <input type="text" id="field-hero-cta1-url" value="${this.escapeHtml(config.home.hero.ctaPrimaryUrl)}" class="w-full px-2.5 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold text-neutral-700 mb-1">Botón 2 (Texto)</label>
                <input type="text" id="field-hero-cta2-text" value="${this.escapeHtml(config.home.hero.ctaSecondaryText)}" class="w-full px-2.5 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
              </div>
              <div>
                <label class="block font-semibold text-neutral-700 mb-1">Botón 2 (URL)</label>
                <input type="text" id="field-hero-cta2-url" value="${this.escapeHtml(config.home.hero.ctaSecondaryUrl)}" class="w-full px-2.5 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
              </div>
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Enlace Asesor Rápido</label>
              <input type="text" id="field-hero-advisor" value="${this.escapeHtml(config.home.hero.ctaAdvisorText)}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Estado de Monitor (Pedestal Derecho)</label>
              <input type="text" id="field-hero-status" value="${this.escapeHtml(config.home.hero.systemStatus)}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Imagen del Producto Hero</label>
              <select id="field-hero-image" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs">
                <option value="assets/images/prod-dod-220.svg" ${config.home.hero.image.includes('dod-220') ? 'selected' : ''}>Detector Óptico Detnov DOD-220</option>
                <option value="assets/images/prod-cad-150-mini.svg" ${config.home.hero.image.includes('cad-150') ? 'selected' : ''}>Central Analógica Detnov CAD-150</option>
                <option value="assets/images/prod-dspa-5-1.svg" ${config.home.hero.image.includes('dspa') ? 'selected' : ''}>Generador de Aerosol DSPA 5-1</option>
                <option value="assets/images/prod-sgd-010.svg" ${config.home.hero.image.includes('sgd-010') ? 'selected' : ''}>Sirena Direccionable Detnov SGD-010</option>
                ${config.home.hero.image && config.home.hero.image.startsWith('uploads/') ? `<option value="${this.escapeHtml(config.home.hero.image)}" selected>Imagen personalizada (${this.escapeHtml(config.home.hero.image.split('/').pop())})</option>` : ''}
              </select>
              <div class="mt-2">
                <label class="block text-[11px] font-medium text-neutral-500 mb-1">O subir imagen propia (JPG, PNG, WEBP, SVG):</label>
                <input type="file" id="field-hero-image-file" accept=".jpg,.jpeg,.png,.webp,.svg" class="w-full text-[11px] file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:bg-neutral-900 file:text-white file:font-semibold hover:file:bg-red-600 text-neutral-500" />
              </div>
            </div>
          </div>
        `;

      case 'sections':
        const namesMap = {
          hero: 'Hero Principal',
          benefits: 'Beneficios Clave',
          categories: 'Catálogo de Categorías',
          products: 'Equipamiento Destacado',
          solutions: 'Soluciones Especializadas',
          whyUs: '¿Por qué OnFire?',
          brands: 'Marcas y Tecnologías',
          quoteCta: 'CTA de Cotización de Proyectos',
          trainings: 'Jornadas de Capacitaciones',
          articles: 'Artículos Técnicos & Blog',
          faq: 'Preguntas Frecuentes',
          finalCta: 'Llamado a la Acción Final'
        };

        return `
          <div class="space-y-3">
            <p class="text-neutral-500 text-[11px] leading-relaxed">
              Activa o desactiva secciones visibles en la portada y reorganiza su orden de aparición:
            </p>
            <div class="space-y-2 max-h-[400px] overflow-y-auto pr-1">
              ${config.home.sectionsOrder.map((secKey, idx) => {
                const isVisible = config.home.sectionsVisibility[secKey] !== false;
                const name = namesMap[secKey] || secKey;
                return `
                  <div class="flex items-center justify-between p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-xs">
                    <div class="flex items-center gap-2 truncate">
                      <span class="text-neutral-400 font-mono text-[10px] w-4">${idx + 1}.</span>
                      <span class="font-medium text-neutral-900 truncate">${name}</span>
                    </div>

                    <div class="flex items-center gap-1.5 flex-shrink-0">
                      <button type="button" data-move-up="${secKey}" class="p-1 rounded bg-white border border-neutral-200 hover:bg-neutral-100 text-neutral-600 hover:text-neutral-900" title="Subir" ${idx === 0 ? 'disabled opacity-30' : ''}>
                        ▲
                      </button>
                      <button type="button" data-move-down="${secKey}" class="p-1 rounded bg-white border border-neutral-200 hover:bg-neutral-100 text-neutral-600 hover:text-neutral-900" title="Bajar" ${idx === config.home.sectionsOrder.length - 1 ? 'disabled opacity-30' : ''}>
                        ▼
                      </button>
                      <label class="relative inline-flex items-center cursor-pointer ml-1">
                        <input type="checkbox" data-sec-vis="${secKey}" class="sr-only peer" ${isVisible ? 'checked' : ''}>
                        <div class="w-8 h-4 bg-neutral-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-emerald-600"></div>
                      </label>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;

      case 'banner':
        return `
          <div class="space-y-3.5">
            <div class="flex items-center justify-between p-3 rounded-xl bg-[#f8fafc] border border-neutral-200">
              <div>
                <span class="font-bold text-neutral-900 block">Mostrar Banner Superior</span>
                <span class="text-[10px] text-neutral-500">Visible en la parte superior de toda la web</span>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" id="field-banner-enabled" class="sr-only peer" ${config.banner.enabled ? 'checked' : ''}>
                <div class="w-9 h-5 bg-neutral-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-red-600"></div>
              </label>
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Texto del Mensaje</label>
              <textarea id="field-banner-text" rows="2" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs">${this.escapeHtml(config.banner.text)}</textarea>
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Enlace de Destino</label>
              <input type="text" id="field-banner-link" value="${this.escapeHtml(config.banner.link)}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Estilo de Color</label>
              <select id="field-banner-color" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs">
                <option value="from-red-600 to-orange-600" ${config.banner.color.includes('red-600') ? 'selected' : ''}>Rojo a Naranja (OnFire Original)</option>
                <option value="from-amber-600 to-red-600" ${config.banner.color.includes('amber-600') ? 'selected' : ''}>Ámbar a Rojo (Alerta Suave)</option>
                <option value="from-blue-600 to-indigo-600" ${config.banner.color.includes('blue-600') ? 'selected' : ''}>Azul Institucional</option>
                <option value="from-emerald-600 to-teal-600" ${config.banner.color.includes('emerald-600') ? 'selected' : ''}>Esmeralda Seguridad</option>
              </select>
            </div>
          </div>
        `;

      case 'whatsapp':
        return `
          <div class="space-y-3.5">
            <div class="flex items-center justify-between p-3 rounded-xl bg-[#f8fafc] border border-neutral-200">
              <div>
                <span class="font-bold text-neutral-900 block">Widget WhatsApp Flotante</span>
                <span class="text-[10px] text-neutral-500">Botón emergente en esquina inferior derecha</span>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" id="field-wa-enabled" class="sr-only peer" ${config.whatsapp.enabled ? 'checked' : ''}>
                <div class="w-9 h-5 bg-neutral-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
              </label>
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Número Telefónico (Formato Internacional)</label>
              <input type="text" id="field-wa-phone" value="${this.escapeHtml(config.whatsapp.phone)}" placeholder="593987654321" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
              <p class="text-[10px] text-neutral-500 mt-1">Ecuador: código 593 sin signo más ni espacios.</p>
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Mensaje de Saludo Inicial</label>
              <textarea id="field-wa-greeting" rows="2" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs">${this.escapeHtml(config.whatsapp.greeting)}</textarea>
            </div>
          </div>
        `;

      case 'benefits':
        return `
          <div class="space-y-4">
            <p class="text-neutral-500 text-[11px]">Personaliza los pilares de confianza que aparecen bajo el Hero:</p>
            ${(config.home.benefits || []).map((b, i) => `
              <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-2">
                <span class="font-bold text-red-600 text-[11px] block">Pilar #${i + 1}</span>
                <div>
                  <label class="block text-neutral-600 text-[10px] mb-0.5">Título</label>
                  <input type="text" data-benefit-title="${i}" value="${this.escapeHtml(b.title)}" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-900 text-xs" />
                </div>
                <div>
                  <label class="block text-neutral-600 text-[10px] mb-0.5">Descripción</label>
                  <textarea data-benefit-desc="${i}" rows="2" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-900 text-xs">${this.escapeHtml(b.description)}</textarea>
                </div>
              </div>
            `).join('')}
          </div>
        `;

      case 'content':
        return `
          <div class="space-y-3.5 max-h-[440px] overflow-y-auto pr-1">
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título Sección Catálogo</label>
              <input type="text" id="field-cat-title" value="${this.escapeHtml(config.home.categoriesTitle)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título Productos Destacados</label>
              <input type="text" id="field-prod-title" value="${this.escapeHtml(config.home.productsTitle)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título Soluciones Empresariales</label>
              <input type="text" id="field-sol-title" value="${this.escapeHtml(config.home.solutionsTitle)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título ¿Por qué OnFire?</label>
              <input type="text" id="field-why-title" value="${this.escapeHtml(config.home.whyUsTitle)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título CTA Cotización</label>
              <input type="text" id="field-quotecta-title" value="${this.escapeHtml(config.home.quoteCtaTitle)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Texto CTA Cotización</label>
              <textarea id="field-quotecta-text" rows="2" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs">${this.escapeHtml(config.home.quoteCtaText)}</textarea>
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título Llamado a la Acción Final</label>
              <input type="text" id="field-finalcta-title" value="${this.escapeHtml(config.home.finalCtaTitle)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Texto Llamado a la Acción Final</label>
              <textarea id="field-finalcta-text" rows="2" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs">${this.escapeHtml(config.home.finalCtaText)}</textarea>
            </div>
          </div>
        `;

      case 'company':
        return `
          <div class="space-y-3.5">
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Razón Social</label>
              <input type="text" id="field-comp-legal" value="${this.escapeHtml(config.company.legalName)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">RUC (Ecuador)</label>
              <input type="text" id="field-comp-ruc" value="${this.escapeHtml(config.company.ruc)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Dirección Matriz</label>
              <input type="text" id="field-comp-addr" value="${this.escapeHtml(config.company.address)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Teléfono Principal</label>
              <input type="text" id="field-comp-phone" value="${this.escapeHtml(config.company.phone)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Correo Electrónico</label>
              <input type="text" id="field-comp-email" value="${this.escapeHtml(config.company.email)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Horario de Atención</label>
              <input type="text" id="field-comp-sched" value="${this.escapeHtml(config.company.schedule)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>
          </div>
        `;

      default:
        return `<p class="text-neutral-500">Selecciona una sección de la izquierda.</p>`;
    }
  },

  renderLivePreviewContent(config) {
    return `
      <div class="space-y-4 text-neutral-900 font-sans select-none bg-white rounded-xl overflow-hidden border border-neutral-200/80 shadow-xs">
        
        <!-- Live Banner Preview (if enabled) -->
        ${config.banner.enabled ? `
          <div class="p-1.5 text-center text-[10px] font-bold text-white bg-gradient-to-r ${config.banner.color}">
            ${this.escapeHtml(config.banner.text)}
          </div>
        ` : ''}

        <!-- Mini Mock Header -->
        <div class="flex items-center justify-between px-4 py-2.5 bg-[#07090e] text-xs text-white">
          <div class="flex items-center gap-1.5">
            <div class="w-5 h-5 rounded bg-red-600 flex items-center justify-center text-white text-[9px] font-black">OF</div>
            <span class="font-black text-white text-[11px]">ON<span class="text-red-500">FIRE</span></span>
          </div>
          <div class="flex items-center gap-2 text-[9px] text-neutral-300">
            <span>Productos</span>
            <span>Soluciones</span>
            <span class="px-2 py-0.5 rounded-full bg-red-600 text-white font-bold">Cotizar</span>
          </div>
        </div>

        <!-- Live Light Hero Mockup -->
        <div class="mx-3 p-4 rounded-xl bg-[#eef1f6] border border-neutral-200/80 space-y-2.5">
          <h2 class="text-base font-extrabold text-neutral-900 leading-tight">
            ${this.escapeHtml(config.home.hero.title)}
          </h2>

          <p class="text-[11px] text-neutral-600 line-clamp-2 leading-relaxed">
            ${this.escapeHtml(config.home.hero.subtitle)}
          </p>

          <div class="flex flex-wrap items-center gap-2 pt-1">
            <span class="px-3 py-1 rounded-full bg-red-600 text-white font-bold text-[10px]">
              ${this.escapeHtml(config.home.hero.ctaPrimaryText)}
            </span>
            <span class="px-3 py-1 rounded-full bg-white text-neutral-800 font-semibold text-[10px] border border-neutral-200">
              ${this.escapeHtml(config.home.hero.ctaSecondaryText)}
            </span>
          </div>

          <div class="mt-3 p-3 rounded-xl bg-white border border-neutral-200 flex items-center justify-between">
            <div class="space-y-0.5">
              <span class="text-[9px] uppercase font-bold text-emerald-600 flex items-center gap-1">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                ${this.escapeHtml(config.home.hero.systemStatus)}
              </span>
              <span class="text-[11px] font-bold text-neutral-900 block">Equipamiento Activo</span>
              <span class="text-[9px] text-neutral-500">Detnov / Securiton / DSPA</span>
            </div>
            <img src="${config.home.hero.image}" class="w-12 h-12 object-contain" alt="Hero product preview" />
          </div>
        </div>

        <!-- Live Benefits Mockup -->
        <div class="px-3 grid grid-cols-3 gap-2 text-center text-[9px]">
          ${(config.home.benefits || []).slice(0, 3).map(b => `
            <div class="p-2 rounded-lg bg-[#f8fafc] border border-neutral-200/80">
              <span class="font-bold text-neutral-900 block truncate">${this.escapeHtml(b.title)}</span>
            </div>
          `).join('')}
        </div>

        <!-- Section Status List Preview -->
        <div class="mx-3 mb-3 p-3 rounded-xl bg-[#f8fafc] border border-neutral-200/80 space-y-1.5 text-[10px]">
          <span class="text-neutral-500 font-bold block uppercase tracking-wider text-[9px]">Estructura de Secciones Activa</span>
          <div class="flex flex-wrap gap-1">
            ${config.home.sectionsOrder.map(s => {
              const active = config.home.sectionsVisibility[s] !== false;
              return `
                <span class="px-2 py-0.5 rounded text-[9px] ${active ? 'bg-white text-neutral-700 border border-neutral-200 font-medium' : 'bg-red-50 text-red-500 line-through border border-red-200'}">
                  ${s}
                </span>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Live WhatsApp Widget Mockup -->
        ${config.whatsapp.enabled ? `
          <div class="mx-3 mb-3 p-2 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-[10px] text-emerald-800">
            <div class="flex items-center gap-1.5">
              ${adminIcon('chat', 'w-3.5 h-3.5 text-emerald-700')}
              <span>Widget Activo: <strong>+${config.whatsapp.phone}</strong></span>
            </div>
            <span class="text-[9px] bg-emerald-100 px-1.5 py-0.5 rounded text-emerald-700 font-bold">En línea</span>
          </div>
        ` : ''}

      </div>
    `;
  },

  mount() {
    adminLayout.mount();

    const config = this.draftConfig;

    // Tabs navigation
    document.querySelectorAll('.cms-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeTab = btn.getAttribute('data-tab');
        this.refreshInspectorAndPreview();
      });
    });

    // Device switchers
    const devDesktop = document.getElementById('prev-device-desktop');
    const devTablet = document.getElementById('prev-device-tablet');
    const devMobile = document.getElementById('prev-device-mobile');

    if (devDesktop) devDesktop.addEventListener('click', () => { this.previewDevice = 'desktop'; this.refreshInspectorAndPreview(); });
    if (devTablet) devTablet.addEventListener('click', () => { this.previewDevice = 'tablet'; this.refreshInspectorAndPreview(); });
    if (devMobile) devMobile.addEventListener('click', () => { this.previewDevice = 'mobile'; this.refreshInspectorAndPreview(); });

    // Live preview update on typing
    this.bindLiveFormInputs();

    // Reorder & visibility handlers
    this.bindSectionsControls();

    // Action: Save Draft
    const saveDraftBtn = document.getElementById('cms-save-draft-btn');
    if (saveDraftBtn) {
      saveDraftBtn.addEventListener('click', () => {
        this.syncInputsToDraft();
        toast.show({
          title: "Borrador guardado",
          message: "Los cambios se guardaron localmente en tu sesión de trabajo.",
          type: "info"
        });
      });
    }

    // Action: Publish changes
    const publishBtn = document.getElementById('cms-publish-btn');
    if (publishBtn) {
      publishBtn.addEventListener('click', () => {
        this.syncInputsToDraft();
        store.saveSiteConfig(this.draftConfig);
        toast.show({
          title: "Cambios publicados",
          message: "El sitio web público se ha actualizado inmediatamente con los nuevos contenidos.",
          type: "success"
        });
        store.logActivity("Publicó cambios visuales mediante el CMS de Configuración Web");
      });
    }

    // Action: Reset to defaults
    const resetBtn = document.getElementById('cms-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm("¿Estás seguro de que deseas restaurar la configuración web a los valores predeterminados?")) {
          store.resetToDefaults();
          this.draftConfig = JSON.parse(JSON.stringify(store.getSiteConfig()));
          this.refreshInspectorAndPreview();
          toast.show({
            title: "Configuración restaurada",
            message: "Se han restablecido los textos y secciones originales.",
            type: "info"
          });
        }
      });
    }
  },

  bindLiveFormInputs() {
    const form = document.getElementById('cms-inspector-form');
    if (!form) return;

    form.querySelectorAll('input:not([type="file"]), textarea, select').forEach(input => {
      input.addEventListener('input', () => {
        this.syncInputsToDraft();
        this.updatePreviewOnly();
      });
      input.addEventListener('change', () => {
        this.syncInputsToDraft();
        this.updatePreviewOnly();
      });
    });

    const heroFileInput = document.getElementById('field-hero-image-file');
    if (heroFileInput) {
      heroFileInput.addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        try {
          const res = await store.uploadFile(file, 'products');
          if (res && res.url) {
            this.draftConfig.home.hero.image = res.url;
            this.refreshInspectorAndPreview();
            toast.show({
              title: "Imagen subida al servidor",
              message: "Recuerda hacer clic en 'Publicar cambios' para aplicarla en Inicio.",
              type: "success"
            });
          }
        } catch (err) {
          toast.show({ title: "Error al subir imagen", message: err.message, type: "error" });
        }
      });
    }
  },

  syncInputsToDraft() {
    const config = this.draftConfig;
    if (!config) return;

    // Hero fields
    const title = document.getElementById('field-hero-title');
    if (title) config.home.hero.title = title.value;

    const subtitle = document.getElementById('field-hero-subtitle');
    if (subtitle) config.home.hero.subtitle = subtitle.value;

    const cta1Text = document.getElementById('field-hero-cta1-text');
    if (cta1Text) config.home.hero.ctaPrimaryText = cta1Text.value;

    const cta1Url = document.getElementById('field-hero-cta1-url');
    if (cta1Url) config.home.hero.ctaPrimaryUrl = cta1Url.value;

    const cta2Text = document.getElementById('field-hero-cta2-text');
    if (cta2Text) config.home.hero.ctaSecondaryText = cta2Text.value;

    const cta2Url = document.getElementById('field-hero-cta2-url');
    if (cta2Url) config.home.hero.ctaSecondaryUrl = cta2Url.value;

    const advisor = document.getElementById('field-hero-advisor');
    if (advisor) config.home.hero.ctaAdvisorText = advisor.value;

    const status = document.getElementById('field-hero-status');
    if (status) config.home.hero.systemStatus = status.value;

    const image = document.getElementById('field-hero-image');
    if (image) config.home.hero.image = image.value;

    // Banner fields
    const bannerEnabled = document.getElementById('field-banner-enabled');
    if (bannerEnabled) config.banner.enabled = bannerEnabled.checked;

    const bannerText = document.getElementById('field-banner-text');
    if (bannerText) config.banner.text = bannerText.value;

    const bannerLink = document.getElementById('field-banner-link');
    if (bannerLink) config.banner.link = bannerLink.value;

    const bannerColor = document.getElementById('field-banner-color');
    if (bannerColor) config.banner.color = bannerColor.value;

    // WhatsApp fields
    const waEnabled = document.getElementById('field-wa-enabled');
    if (waEnabled) config.whatsapp.enabled = waEnabled.checked;

    const waPhone = document.getElementById('field-wa-phone');
    if (waPhone) config.whatsapp.phone = waPhone.value;

    const waGreeting = document.getElementById('field-wa-greeting');
    if (waGreeting) config.whatsapp.greeting = waGreeting.value;

    // Benefits
    document.querySelectorAll('[data-benefit-title]').forEach(input => {
      const idx = parseInt(input.getAttribute('data-benefit-title'), 10);
      if (config.home.benefits[idx]) config.home.benefits[idx].title = input.value;
    });
    document.querySelectorAll('[data-benefit-desc]').forEach(input => {
      const idx = parseInt(input.getAttribute('data-benefit-desc'), 10);
      if (config.home.benefits[idx]) config.home.benefits[idx].description = input.value;
    });

    // Content titles
    const catTitle = document.getElementById('field-cat-title');
    if (catTitle) config.home.categoriesTitle = catTitle.value;

    const prodTitle = document.getElementById('field-prod-title');
    if (prodTitle) config.home.productsTitle = prodTitle.value;

    const solTitle = document.getElementById('field-sol-title');
    if (solTitle) config.home.solutionsTitle = solTitle.value;

    const whyTitle = document.getElementById('field-why-title');
    if (whyTitle) config.home.whyUsTitle = whyTitle.value;

    const quoteTitle = document.getElementById('field-quotecta-title');
    if (quoteTitle) config.home.quoteCtaTitle = quoteTitle.value;

    const quoteText = document.getElementById('field-quotecta-text');
    if (quoteText) config.home.quoteCtaText = quoteText.value;

    const finalTitle = document.getElementById('field-finalcta-title');
    if (finalTitle) config.home.finalCtaTitle = finalTitle.value;

    const finalText = document.getElementById('field-finalcta-text');
    if (finalText) config.home.finalCtaText = finalText.value;

    // Company
    const compLegal = document.getElementById('field-comp-legal');
    if (compLegal) config.company.legalName = compLegal.value;

    const compRuc = document.getElementById('field-comp-ruc');
    if (compRuc) config.company.ruc = compRuc.value;

    const compAddr = document.getElementById('field-comp-addr');
    if (compAddr) config.company.address = compAddr.value;

    const compPhone = document.getElementById('field-comp-phone');
    if (compPhone) config.company.phone = compPhone.value;

    const compEmail = document.getElementById('field-comp-email');
    if (compEmail) config.company.email = compEmail.value;

    const compSched = document.getElementById('field-comp-sched');
    if (compSched) config.company.schedule = compSched.value;
  },

  bindSectionsControls() {
    const config = this.draftConfig;
    if (!config) return;

    // Move Up
    document.querySelectorAll('[data-move-up]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-move-up');
        const idx = config.home.sectionsOrder.indexOf(key);
        if (idx > 0) {
          const temp = config.home.sectionsOrder[idx - 1];
          config.home.sectionsOrder[idx - 1] = key;
          config.home.sectionsOrder[idx] = temp;
          this.refreshInspectorAndPreview();
        }
      });
    });

    // Move Down
    document.querySelectorAll('[data-move-down]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-move-down');
        const idx = config.home.sectionsOrder.indexOf(key);
        if (idx < config.home.sectionsOrder.length - 1) {
          const temp = config.home.sectionsOrder[idx + 1];
          config.home.sectionsOrder[idx + 1] = key;
          config.home.sectionsOrder[idx] = temp;
          this.refreshInspectorAndPreview();
        }
      });
    });

    // Visibility Checkbox
    document.querySelectorAll('[data-sec-vis]').forEach(chk => {
      chk.addEventListener('change', () => {
        const key = chk.getAttribute('data-sec-vis');
        config.home.sectionsVisibility[key] = chk.checked;
        this.updatePreviewOnly();
      });
    });
  },

  updatePreviewOnly() {
    const frame = document.getElementById('cms-preview-frame');
    if (frame) {
      frame.innerHTML = this.renderLivePreviewContent(this.draftConfig);
    }
  },

  refreshInspectorAndPreview() {
    // Re-render whole view into app container or just the workspace
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = this.render();
      this.mount();
    }
  },

  escapeHtml(str) {
    return store.escapeHtml(str);
  }
};
