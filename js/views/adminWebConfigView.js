/**
 * ONFIRE - CONFIGURACIÓN WEB (CMS VISUAL EN VIVO)
 * Permite editar secciones, textos, botones, banner superior, orden, beneficios e identidad
 * con vista previa real a escala y pantalla completa antes de publicar en producción.
 */

import { ONFIRE_DATA } from '../data.js';
import { store } from '../store.js';
import { adminLayout, adminIcon } from './adminLayout.js';
import { headerComponent } from '../components/header.js';
import { footerComponent } from '../components/footer.js';
import { homeView } from './homeView.js';
import { toast } from '../components/toast.js';

const CMS_DRAFT_KEY = 'onfire_cms_draft_v1';

export const adminWebConfigView = {
  activeTab: 'hero', // 'hero', 'sections', 'banner', 'whatsapp', 'company', 'benefits', 'content'
  previewDevice: 'desktop', // 'desktop', 'tablet', 'mobile'
  draftConfig: null,

  cloneConfig(cfg) {
    return JSON.parse(JSON.stringify(cfg || {}));
  },

  normalizeDraft(rawCfg) {
    const base = store.getDefaultSiteConfig();
    const cfg = this.cloneConfig(rawCfg || base);
    cfg.banner = { ...base.banner, ...(cfg.banner || {}) };
    cfg.whatsapp = { ...base.whatsapp, ...(cfg.whatsapp || {}) };
    cfg.company = { ...ONFIRE_DATA.company, ...(base.company || {}), ...(cfg.company || {}) };
    cfg.home = { ...base.home, ...(cfg.home || {}) };
    cfg.home.hero = { ...base.home.hero, ...(cfg.home.hero || {}) };
    cfg.home.sectionsOrder = Array.isArray(cfg.home.sectionsOrder) && cfg.home.sectionsOrder.length
      ? cfg.home.sectionsOrder
      : [...base.home.sectionsOrder];
    cfg.home.sectionsVisibility = { ...base.home.sectionsVisibility, ...(cfg.home.sectionsVisibility || {}) };
    cfg.home.benefits = Array.isArray(cfg.home.benefits) && cfg.home.benefits.length
      ? cfg.home.benefits
      : this.cloneConfig(base.home.benefits);
    return cfg;
  },

  loadInitialDraft(forceLive = false) {
    if (!forceLive) {
      try {
        const savedDraft = localStorage.getItem(CMS_DRAFT_KEY);
        if (savedDraft) {
          return this.normalizeDraft(JSON.parse(savedDraft));
        }
      } catch (e) {
        // Ignorar borrador corrupto
      }
    }
    return this.normalizeDraft(store.getSiteConfig());
  },

  persistDraft() {
    if (!this.draftConfig) return;
    try {
      localStorage.setItem(CMS_DRAFT_KEY, JSON.stringify(this.draftConfig));
    } catch (e) {}
  },

  clearSavedDraft() {
    try {
      localStorage.removeItem(CMS_DRAFT_KEY);
    } catch (e) {}
  },

  hasPendingDraftChanges() {
    if (!this.draftConfig) return false;
    try {
      const liveNorm = this.normalizeDraft(store.getSiteConfig());
      const draftNorm = this.normalizeDraft(this.draftConfig);
      return JSON.stringify(liveNorm) !== JSON.stringify(draftNorm);
    } catch (e) {
      return false;
    }
  },

  render() {
    if (!this.draftConfig) {
      this.draftConfig = this.loadInitialDraft(false);
    } else {
      this.draftConfig = this.normalizeDraft(this.draftConfig);
    }

    const config = this.draftConfig;
    const hasUnsaved = this.hasPendingDraftChanges();
    const benefitsCount = (config.home.benefits || []).length;

    const sectionsList = [
      { id: 'hero', name: 'Hero Principal', icon: 'web', desc: 'Título, subtítulo, CTAs e imagen' },
      { id: 'sections', name: 'Orden y Visibilidad', icon: 'inventory', desc: 'Reordenar y activar/desactivar' },
      { id: 'banner', name: 'Banner Superior', icon: 'megaphone', desc: 'Aviso promocional o evento' },
      { id: 'whatsapp', name: 'Widget WhatsApp', icon: 'chat', desc: 'Número, saludo y estado' },
      { id: 'benefits', name: `Beneficios (${benefitsCount} Pilares)`, icon: 'shield', desc: 'Tecnología, soporte y stock' },
      { id: 'content', name: 'Títulos de Secciones', icon: 'edit', desc: 'Catálogo, Soluciones, CTAs' },
      { id: 'company', name: 'Identidad y Contacto', icon: 'building', desc: 'Dirección, teléfonos y horario' }
    ];

    const previewWidthMap = {
      desktop: { w: 1280, zoom: 0.31, label: 'ESCRITORIO (1280px)' },
      tablet: { w: 768, zoom: 0.50, label: 'TABLET (768px)' },
      mobile: { w: 375, zoom: 0.90, label: 'MÓVIL (375px)' }
    };
    const devSpec = previewWidthMap[this.previewDevice] || previewWidthMap.desktop;

    const contentHtml = `
      <div class="space-y-6">

        <!-- Top Toolbar Header -->
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white border border-neutral-200/80 p-4 sm:p-5 rounded-2xl shadow-xs">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-red-600 shrink-0">
              ${adminIcon('web', 'w-5 h-5')}
            </div>
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <h1 class="text-lg sm:text-xl font-black text-neutral-900">Configuración Web</h1>
                <span class="px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-100 text-neutral-600 border border-neutral-200/80">CMS en Vivo</span>
                <span id="cms-dirty-badge" class="${hasUnsaved ? 'inline-flex' : 'hidden'} items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                  <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                  Borrador sin publicar
                </span>
              </div>
              <p class="text-xs text-neutral-500">Previsualiza los cambios en la web real antes de publicarlos.</p>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <button id="cms-reset-btn" type="button" class="px-3.5 py-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 hover:text-neutral-900 text-xs font-semibold border border-neutral-200 transition-colors inline-flex items-center gap-1.5" title="Restablecer textos y orden originales">
              ${adminIcon('refresh', 'w-3.5 h-3.5')}
              <span>Restaurar</span>
            </button>
            <button id="cms-save-draft-btn" type="button" class="px-3.5 py-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-900 text-xs font-semibold border border-neutral-200 transition-colors inline-flex items-center gap-1.5">
              ${adminIcon('document', 'w-3.5 h-3.5')}
              <span>Guardar borrador</span>
            </button>
            <button id="cms-publish-btn" type="button" class="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-red-600 text-white text-xs font-semibold shadow-xs transition-colors inline-flex items-center gap-2">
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
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">

          <!-- COL 1: SECTIONS TREE & SELECTOR -->
          <div class="lg:col-span-5 xl:col-span-3 lg:order-1 space-y-4">
            <div class="bg-white border border-neutral-200/80 rounded-2xl p-4 shadow-xs">
              <span class="text-[11px] font-bold uppercase tracking-wider text-neutral-400 block mb-3 px-1">
                Componentes de la Web
              </span>
              <div class="space-y-1.5">
                ${sectionsList.map(sec => `
                  <button type="button" data-tab="${sec.id}" class="cms-tab-btn w-full p-2.5 rounded-xl text-left transition-all flex items-center justify-between group ${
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

            <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 text-neutral-600 text-xs space-y-2 shadow-xs">
              <div class="flex items-center gap-2 text-neutral-900 font-bold">
                <span class="text-red-600">${adminIcon('shield', 'w-4 h-4')}</span>
                <span>Flujo de trabajo</span>
              </div>
              <p class="text-[11px] text-neutral-500 leading-relaxed">
                Cada cambio se refleja al instante en la vista previa central y en <strong class="text-neutral-900">Pantalla completa</strong> sin afectar la web pública hasta que pulses <strong class="text-neutral-900">Publicar cambios</strong>.
              </p>
            </div>
          </div>

          <!-- COL 2: LIVE RESPONSIVE REAL PREVIEW -->
          <div class="lg:col-span-12 xl:col-span-5 lg:order-3 xl:order-2 space-y-3">
            <div class="bg-white border border-neutral-200/80 rounded-2xl p-3 shadow-xs flex flex-col">

              <!-- Preview Toolbar -->
              <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-neutral-100 text-xs">
                <div class="flex items-center gap-2">
                  <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span class="font-bold text-neutral-900">Vista Previa Real</span>
                </div>

                <div class="flex items-center gap-2">
                  <button type="button" id="cms-fullscreen-preview-btn" class="px-2.5 py-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-700 hover:text-white border border-neutral-200 text-[11px] font-semibold transition-colors">
                    Pantalla completa
                  </button>
                  <div class="flex items-center bg-[#f4f5f7] p-1 rounded-xl border border-neutral-200 text-neutral-500 gap-0.5">
                    <button type="button" id="prev-device-desktop" class="device-switch px-2 py-1 rounded-lg text-xs transition-colors ${this.previewDevice === 'desktop' ? 'bg-white text-neutral-900 font-bold shadow-xs' : 'hover:text-neutral-900'}" title="Escritorio (1280px)">
                      ${adminIcon('monitor', 'w-4 h-4')}
                    </button>
                    <button type="button" id="prev-device-tablet" class="device-switch px-2 py-1 rounded-lg text-xs transition-colors ${this.previewDevice === 'tablet' ? 'bg-white text-neutral-900 font-bold shadow-xs' : 'hover:text-neutral-900'}" title="Tablet (768px)">
                      ${adminIcon('tablet', 'w-4 h-4')}
                    </button>
                    <button type="button" id="prev-device-mobile" class="device-switch px-2 py-1 rounded-lg text-xs transition-colors ${this.previewDevice === 'mobile' ? 'bg-white text-neutral-900 font-bold shadow-xs' : 'hover:text-neutral-900'}" title="Móvil (375px)">
                      ${adminIcon('smartphone', 'w-4 h-4')}
                    </button>
                  </div>
                </div>
              </div>

              <!-- Real Scaled Viewport Frame -->
              <div id="cms-preview-scroll" class="py-3 px-2 flex justify-center bg-[#e9edf3] rounded-xl mt-3 h-[540px] overflow-x-auto overflow-y-auto">
                <div id="cms-preview-frame" class="transition-all duration-200 bg-white shadow-md overflow-hidden self-start ${
                  this.previewDevice === 'mobile'
                    ? 'border-[6px] border-neutral-900 rounded-3xl'
                    : this.previewDevice === 'tablet'
                    ? 'border-2 border-neutral-300 rounded-xl'
                    : 'rounded-lg border border-neutral-300'
                }" style="width:${devSpec.w}px; box-sizing:content-box; zoom:${devSpec.zoom};">
                  <iframe id="cms-preview-iframe" title="Vista previa responsive OnFire" class="border-0 block bg-white" style="width:${devSpec.w}px; height:520px;" scrolling="no"></iframe>
                </div>
              </div>

              <div class="pt-3 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-500">
                <span>Modo: <strong class="text-neutral-800">${devSpec.label}</strong></span>
                <span class="text-emerald-600 font-mono font-semibold">Vista previa del borrador</span>
              </div>
            </div>
          </div>

          <!-- COL 3: PROPERTY INSPECTOR & FORM -->
          <div class="lg:col-span-7 xl:col-span-4 lg:order-2 xl:order-3 space-y-4">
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

              <form id="cms-inspector-form" class="space-y-4 text-xs" onsubmit="return false;">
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
    const heroImg = (config.home.hero && config.home.hero.image) || 'assets/images/products/detnov-dod-220.jpg';
    const companyLoc = config.company.location || config.company.address || ONFIRE_DATA.company.location;
    const companyHours = config.company.hours || config.company.schedule || ONFIRE_DATA.company.hours;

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
              <label class="block font-semibold text-neutral-700 mb-1">Estado de Monitor (Pedestal Derecho)</label>
              <input type="text" id="field-hero-status" value="${this.escapeHtml(config.home.hero.systemStatus)}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Imagen del Producto Hero</label>
              <select id="field-hero-image" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs">
                <option value="assets/images/products/detnov-dod-220.jpg" ${heroImg.includes('dod-220') ? 'selected' : ''}>Detector Óptico Detnov DOD-220</option>
                <option value="assets/images/products/detnov-cad-150-mini.jpg" ${heroImg.includes('cad-150') ? 'selected' : ''}>Central Analógica Detnov CAD-150</option>
                <option value="assets/images/products/dspa-5-1.png" ${heroImg.includes('dspa') ? 'selected' : ''}>Generador de Aerosol DSPA 5-1</option>
                <option value="assets/images/products/detnov-sfd-230.jpg" ${heroImg.includes('sgd-010') ? 'selected' : ''}>Sirena Direccionable Detnov SGD-010</option>
                ${heroImg && heroImg.startsWith('uploads/') ? `<option value="${this.escapeHtml(heroImg)}" selected>Imagen personalizada (${this.escapeHtml(heroImg.split('/').pop())})</option>` : ''}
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
            <div class="space-y-2 max-h-[430px] overflow-y-auto pr-1">
              ${config.home.sectionsOrder.map((secKey, idx) => {
                const isVisible = config.home.sectionsVisibility[secKey] !== false;
                const name = namesMap[secKey] || secKey;
                return `
                  <div class="flex items-center justify-between p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-xs">
                    <div class="flex items-center gap-2 truncate">
                      <span class="text-neutral-400 font-mono text-[10px] w-4">${idx + 1}.</span>
                      <span class="font-medium text-neutral-900 truncate ${!isVisible ? 'line-through text-neutral-400' : ''}">${name}</span>
                    </div>

                    <div class="flex items-center gap-1.5 flex-shrink-0">
                      <button type="button" data-move-up="${secKey}" class="px-1.5 py-1 rounded bg-white border border-neutral-200 hover:bg-neutral-100 text-neutral-600 hover:text-neutral-900 disabled:opacity-30" title="Subir" ${idx === 0 ? 'disabled' : ''}>
                        ▲
                      </button>
                      <button type="button" data-move-down="${secKey}" class="px-1.5 py-1 rounded bg-white border border-neutral-200 hover:bg-neutral-100 text-neutral-600 hover:text-neutral-900 disabled:opacity-30" title="Bajar" ${idx === config.home.sectionsOrder.length - 1 ? 'disabled' : ''}>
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
                <option value="from-red-600 to-orange-600" ${String(config.banner.color).includes('red-600') ? 'selected' : ''}>Rojo a Naranja (OnFire Original)</option>
                <option value="from-amber-600 to-red-600" ${String(config.banner.color).includes('amber-600') ? 'selected' : ''}>Ámbar a Rojo (Alerta Suave)</option>
                <option value="from-blue-600 to-indigo-600" ${String(config.banner.color).includes('blue-600') ? 'selected' : ''}>Azul Institucional</option>
                <option value="from-emerald-600 to-teal-600" ${String(config.banner.color).includes('emerald-600') ? 'selected' : ''}>Esmeralda Seguridad</option>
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
              <input type="text" id="field-wa-phone" value="${this.escapeHtml(config.whatsapp.phone)}" placeholder="593989921290" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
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
          <div class="space-y-3.5 max-h-[440px] overflow-y-auto pr-1">
            <p class="text-neutral-500 text-[11px]">Personaliza los pilares de confianza que aparecen debajo del Hero:</p>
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
              <label class="block font-semibold text-neutral-700 mb-1">Título Sección Categorías</label>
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
              <label class="block font-semibold text-neutral-700 mb-1">Título Marcas y Tecnologías</label>
              <input type="text" id="field-brands-title" value="${this.escapeHtml(config.home.brandsTitle || 'Marcas y tecnologías')}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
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
              <label class="block font-semibold text-neutral-700 mb-1">Nombre / Razón Social</label>
              <input type="text" id="field-comp-legal" value="${this.escapeHtml(config.company.legalName || config.company.name || 'OnFire Protect Ecuador')}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">RUC (Ecuador)</label>
              <input type="text" id="field-comp-ruc" value="${this.escapeHtml(config.company.ruc || '')}" placeholder="Ej. 0990000000001" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Dirección Matriz</label>
              <input type="text" id="field-comp-addr" value="${this.escapeHtml(companyLoc)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Teléfono Principal</label>
              <input type="text" id="field-comp-phone" value="${this.escapeHtml(config.company.phone || ONFIRE_DATA.company.phone)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Correo Electrónico</label>
              <input type="text" id="field-comp-email" value="${this.escapeHtml(config.company.email || ONFIRE_DATA.company.email)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Horario de Atención</label>
              <input type="text" id="field-comp-sched" value="${this.escapeHtml(companyHours)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>
          </div>
        `;

      default:
        return `<p class="text-neutral-500">Selecciona una sección de la izquierda.</p>`;
    }
  },

  renderLivePreviewContent(config) {
    // Render real header (without fixed positioning escaping container) + real Home + real Footer
    const rawHeader = headerComponent.render('/', config)
      .replace(/id="top-nav-shell" class="fixed [^"]+"/g, 'id="preview-top-nav-shell" class="relative z-10"')
      .replace(/class="fixed top-0 left-0 right-0 z-\d+ /g, 'class="relative z-10 ')
      .replace(/id="main-header" class="[^"]+"/g, 'id="preview-main-header" class="relative z-10 py-3.5 bg-[#07090e] border-b border-white/[0.06]"');

    const rawHome = homeView.render(config)
      .replace(/pt-32 pb-16 sm:pt-36 sm:pb-20/g, 'pt-14 pb-16 sm:pt-16 sm:pb-20');

    const rawFooter = footerComponent.render(config);

    return `
      <div class="pointer-events-none select-none bg-[#07090e] relative overflow-hidden">
        ${rawHeader}
        <div id="preview-home-canvas">${rawHome}</div>
        ${rawFooter}
        ${config.whatsapp && config.whatsapp.enabled ? `
          <div class="ml-auto mr-4 -mt-16 pb-4 w-14 relative z-20">
            <div class="relative w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-700/80 shadow-2xl shadow-black/50" title="WhatsApp · +${this.escapeHtml(String(config.whatsapp.phone || '').replace(/[^0-9]/g, ''))}">
              <span class="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
                <span class="relative inline-flex rounded-full h-3.5 w-3.5 border-2 border-neutral-950 bg-emerald-500"></span>
              </span>
              <div class="w-6 h-6 text-emerald-400 flex items-center justify-center">
                <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm0 18.04c-1.53 0-3.03-.41-4.34-1.19l-.31-.18-3.23.85.86-3.15-.2-.32a8.04 8.04 0 01-1.24-4.29c0-4.43 3.61-8.04 8.04-8.04 2.15 0 4.17.84 5.69 2.36a8.02 8.02 0 012.35 5.68c0 4.43-3.61 8.04-8.04 8.04zm4.4-6.02c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z"/></svg>
              </div>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  },

  openFullscreenPreviewModal() {
    this.syncInputsToDraft();
    const cfg = this.draftConfig;

    let modal = document.getElementById('cms-fullscreen-preview-modal');
    if (modal) modal.remove();

    modal = document.createElement('div');
    modal.id = 'cms-fullscreen-preview-modal';
    modal.className = 'fixed inset-0 z-[100] bg-white overflow-y-auto';

    modal.innerHTML = `
      <div class="sticky top-0 z-[110] bg-neutral-950 text-white border-b border-white/15 px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3 shadow-lg">
        <div class="flex items-center gap-3 text-xs">
          <span class="px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-300 border border-amber-400/30 font-semibold">
            Vista Previa de Borrador (sin publicar)
          </span>
          <span class="hidden md:inline text-neutral-400">Así se verá la página pública completa al guardar tus cambios.</span>
        </div>
        <div class="flex items-center gap-2.5">
          <button type="button" id="cms-fs-close-btn" class="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors">
            ← Volver al editor
          </button>
          <button type="button" id="cms-fs-publish-btn" class="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-colors">
            Publicar cambios ahora
          </button>
        </div>
      </div>
      <div class="relative">
        ${this.renderLivePreviewContent(cfg)}
      </div>
    `;

    document.body.appendChild(modal);

    const closeBtn = document.getElementById('cms-fs-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', () => modal.remove());

    const fsPublishBtn = document.getElementById('cms-fs-publish-btn');
    if (fsPublishBtn) {
      fsPublishBtn.addEventListener('click', async () => {
        fsPublishBtn.disabled = true;
        await this.publishDraftChanges();
        modal.remove();
      });
    }
  },

  async publishDraftChanges() {
    this.syncInputsToDraft();
    const publishBtn = document.getElementById('cms-publish-btn');
    if (publishBtn) publishBtn.disabled = true;

    try {
      await store.saveSiteConfig(this.cloneConfig(this.draftConfig));
      this.clearSavedDraft();
      this.updateDirtyBadge();
      store.logActivity("Publicó cambios visuales mediante el CMS de Configuración Web");
      toast.show({
        title: "Cambios publicados",
        message: "El sitio web público se ha actualizado inmediatamente con los nuevos contenidos.",
        type: "success"
      });
    } catch (err) {
      toast.show({
        title: "Error al publicar cambios",
        message: err.message || "No se pudo guardar la configuración en el servidor.",
        type: "error"
      });
    } finally {
      if (publishBtn) publishBtn.disabled = false;
    }
  },

  updateDirtyBadge() {
    const badge = document.getElementById('cms-dirty-badge');
    if (!badge) return;
    if (this.hasPendingDraftChanges()) {
      badge.classList.remove('hidden');
      badge.classList.add('inline-flex');
    } else {
      badge.classList.add('hidden');
      badge.classList.remove('inline-flex');
    }
  },

  mount() {
    adminLayout.mount();
    this.writePreviewIframe(this.draftConfig);

    // Tabs navigation
    document.querySelectorAll('.cms-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.syncInputsToDraft();
        this.activeTab = btn.getAttribute('data-tab');
        this.refreshInspectorAndPreview();
      });
    });

    // Device switchers
    const devDesktop = document.getElementById('prev-device-desktop');
    const devTablet = document.getElementById('prev-device-tablet');
    const devMobile = document.getElementById('prev-device-mobile');

    if (devDesktop) devDesktop.addEventListener('click', () => { this.syncInputsToDraft(); this.previewDevice = 'desktop'; this.refreshInspectorAndPreview(); });
    if (devTablet) devTablet.addEventListener('click', () => { this.syncInputsToDraft(); this.previewDevice = 'tablet'; this.refreshInspectorAndPreview(); });
    if (devMobile) devMobile.addEventListener('click', () => { this.syncInputsToDraft(); this.previewDevice = 'mobile'; this.refreshInspectorAndPreview(); });

    // Fullscreen Preview button
    const fsBtn = document.getElementById('cms-fullscreen-preview-btn');
    if (fsBtn) {
      fsBtn.addEventListener('click', () => this.openFullscreenPreviewModal());
    }

    // Live preview update on typing
    this.bindLiveFormInputs();

    // Reorder & visibility handlers
    this.bindSectionsControls();

    // Action: Save Draft
    const saveDraftBtn = document.getElementById('cms-save-draft-btn');
    if (saveDraftBtn) {
      saveDraftBtn.addEventListener('click', () => {
        this.syncInputsToDraft();
        this.persistDraft();
        this.updateDirtyBadge();
        toast.show({
          title: "Borrador guardado",
          message: "Tus cambios quedaron guardados como borrador local sin publicar todavía.",
          type: "info"
        });
      });
    }

    // Action: Publish changes
    const publishBtn = document.getElementById('cms-publish-btn');
    if (publishBtn) {
      publishBtn.addEventListener('click', () => this.publishDraftChanges());
    }

    // Action: Reset to defaults (preserves maintenance and googleSuite settings)
    const resetBtn = document.getElementById('cms-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm("¿Deseas restaurar los textos, beneficios, banner y orden de secciones de Inicio a los valores predeterminados?")) {
          const currentLive = store.getSiteConfig() || {};
          const defaults = store.getDefaultSiteConfig();
          this.draftConfig = {
            ...defaults,
            maintenance: currentLive.maintenance || defaults.maintenance
          };
          this.persistDraft();
          this.refreshInspectorAndPreview();
          toast.show({
            title: "Borrador restablecido",
            message: "Se cargaron los textos originales en el editor. Pulsa 'Publicar cambios' cuando estés listo.",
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
            this.persistDraft();
            this.refreshInspectorAndPreview();
            toast.show({
              title: "Imagen subida al servidor",
              message: "Ya puedes verla en la vista previa. Pulsa 'Publicar cambios' para aplicarla en Inicio.",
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

    const brandsTitle = document.getElementById('field-brands-title');
    if (brandsTitle) config.home.brandsTitle = brandsTitle.value;

    const quoteTitle = document.getElementById('field-quotecta-title');
    if (quoteTitle) config.home.quoteCtaTitle = quoteTitle.value;

    const quoteText = document.getElementById('field-quotecta-text');
    if (quoteText) config.home.quoteCtaText = quoteText.value;

    const finalTitle = document.getElementById('field-finalcta-title');
    if (finalTitle) config.home.finalCtaTitle = finalTitle.value;

    const finalText = document.getElementById('field-finalcta-text');
    if (finalText) config.home.finalCtaText = finalText.value;

    // Company (sincroniza location/hours usados en sitio y footer)
    const compLegal = document.getElementById('field-comp-legal');
    if (compLegal) {
      config.company.legalName = compLegal.value;
      config.company.name = compLegal.value || config.company.name;
    }

    const compRuc = document.getElementById('field-comp-ruc');
    if (compRuc) config.company.ruc = compRuc.value;

    const compAddr = document.getElementById('field-comp-addr');
    if (compAddr) {
      config.company.location = compAddr.value;
      config.company.address = compAddr.value;
    }

    const compPhone = document.getElementById('field-comp-phone');
    if (compPhone) config.company.phone = compPhone.value;

    const compEmail = document.getElementById('field-comp-email');
    if (compEmail) config.company.email = compEmail.value;

    const compSched = document.getElementById('field-comp-sched');
    if (compSched) {
      config.company.hours = compSched.value;
      config.company.schedule = compSched.value;
    }

    this.persistDraft();
  },

  bindSectionsControls() {
    const config = this.draftConfig;
    if (!config) return;

    document.querySelectorAll('[data-move-up]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-move-up');
        const idx = config.home.sectionsOrder.indexOf(key);
        if (idx > 0) {
          const temp = config.home.sectionsOrder[idx - 1];
          config.home.sectionsOrder[idx - 1] = key;
          config.home.sectionsOrder[idx] = temp;
          this.persistDraft();
          this.refreshInspectorAndPreview();
        }
      });
    });

    document.querySelectorAll('[data-move-down]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-move-down');
        const idx = config.home.sectionsOrder.indexOf(key);
        if (idx < config.home.sectionsOrder.length - 1) {
          const temp = config.home.sectionsOrder[idx + 1];
          config.home.sectionsOrder[idx + 1] = key;
          config.home.sectionsOrder[idx] = temp;
          this.persistDraft();
          this.refreshInspectorAndPreview();
        }
      });
    });

    document.querySelectorAll('[data-sec-vis]').forEach(chk => {
      chk.addEventListener('change', () => {
        const key = chk.getAttribute('data-sec-vis');
        config.home.sectionsVisibility[key] = chk.checked;
        this.persistDraft();
        this.updatePreviewOnly();
        this.refreshInspectorAndPreview();
      });
    });
  },

  writePreviewIframe(config) {
    const iframe = document.getElementById('cms-preview-iframe');
    if (!iframe || !iframe.contentDocument) return;

    const baseHref = window.location.href.split('#')[0].split('?')[0];
    const stylesAbsUrl = new URL('css/styles.css', baseHref).href;
    const bodyHtml = this.renderLivePreviewContent(config);

    let parentStyles = '';
    document.querySelectorAll('head style').forEach(st => {
      parentStyles += `<style>${st.textContent || ''}</style>\n`;
    });

    const doc = iframe.contentDocument;
    doc.open();
    doc.write(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <base href="${this.escapeHtml(baseHref)}">
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${this.escapeHtml(stylesAbsUrl)}">
  ${parentStyles}
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    if (window.tailwind) {
      tailwind.config = {
        darkMode: 'class',
        theme: {
          extend: {
            fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'], mono: ['"JetBrains Mono"', 'monospace'] }
          }
        }
      };
    }
  </script>
  <style>html, body { margin: 0; padding: 0; overflow-x: hidden; background: #ffffff; }</style>
</head>
<body>
  <div id="cms-iframe-root">${bodyHtml}</div>
</body>
</html>`);
    doc.close();

    const syncHeight = () => {
      try {
        const rootEl = doc.getElementById('cms-iframe-root');
        if (rootEl && iframe) {
          const h = Math.max(520, rootEl.scrollHeight || doc.body.scrollHeight || 520);
          iframe.style.height = `${h}px`;
        }
      } catch (_) {}
    };
    setTimeout(syncHeight, 80);
    setTimeout(syncHeight, 350);
    setTimeout(syncHeight, 900);
    iframe.onload = syncHeight;
  },

  updatePreviewOnly() {
    const iframe = document.getElementById('cms-preview-iframe');
    if (iframe && iframe.contentDocument) {
      const rootEl = iframe.contentDocument.getElementById('cms-iframe-root');
      if (rootEl) {
        rootEl.innerHTML = this.renderLivePreviewContent(this.draftConfig);
        setTimeout(() => {
          try {
            const h = Math.max(520, rootEl.scrollHeight || 520);
            iframe.style.height = `${h}px`;
          } catch (_) {}
        }, 60);
      } else {
        this.writePreviewIframe(this.draftConfig);
      }
    }
    this.updateDirtyBadge();
  },

  refreshInspectorAndPreview() {
    const appRoot = document.getElementById('app-root');
    if (appRoot) {
      appRoot.innerHTML = this.render();
      this.mount();
    }
  },

  escapeHtml(str) {
    return store.escapeHtml(str);
  }
};
