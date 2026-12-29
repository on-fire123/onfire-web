/**
 * ONFIRE - VISTA DE LA PÁGINA PRINCIPAL (HOME)
 * Diseño pulcro, arquitectura visual moderna (contraste Obsidian / Blanco),
 * jerarquía de tarjetas limpia e integración reactiva con CMS (Configuración Web).
 */

import { ONFIRE_DATA } from '../data.js';
import { store } from '../store.js';
import { cartStore } from '../cart.js';
import { toast } from '../components/toast.js';
import { whatsappWidget } from '../components/whatsapp.js';
import { modals } from '../components/modals.js';

export const homeView = {
  productSlideIndex: 0,

  render(overrideConfig = null) {
    const config = (overrideConfig && overrideConfig.home) ? overrideConfig : store.getSiteConfig();
    const allProducts = store.getProducts();
    const featured = allProducts.filter(p => p.featured);
    const featuredProducts = featured.length >= 4
      ? featured.slice(0, 8)
      : [...featured, ...allProducts.filter(p => !p.featured)].slice(0, 8);

    const categories = ONFIRE_DATA.categories;
    const solutions = ONFIRE_DATA.solutions;
    const articles = store.getArticles().slice(0, 3);
    const trainings = store.getTrainings().slice(0, 3);

    const sectionRenderers = {
      hero: () => this.renderHero(config),
      benefits: () => this.renderBenefits(config),
      categories: () => this.renderCategories(config, categories),
      products: () => this.renderProducts(config, featuredProducts),
      solutions: () => this.renderSolutions(config, solutions),
      whyUs: () => this.renderWhyUs(config),
      brands: () => this.renderBrands(config),
      quoteCta: () => this.renderQuoteCta(config),
      trainings: () => this.renderTrainings(config, trainings),
      articles: () => this.renderArticles(config, articles),
      faq: () => this.renderFaq(config),
      finalCta: () => this.renderFinalCta(config)
    };

    const sectionsOrder = config.home.sectionsOrder || [
      'hero', 'benefits', 'categories', 'products', 'solutions', 'whyUs', 'brands', 'quoteCta', 'trainings', 'articles', 'faq', 'finalCta'
    ];

    const visibility = config.home.sectionsVisibility || {};

    const renderedSections = sectionsOrder
      .filter(secKey => visibility[secKey] !== false && sectionRenderers[secKey])
      .map(secKey => sectionRenderers[secKey]())
      .join('\n');

    return `
      <div class="w-full overflow-x-hidden">
        ${renderedSections}
      </div>
    `;
  },

  // ==========================================
  // 1. HERO SECTION (Soft Slate + White Pedestal)
  // ==========================================
  renderHero(config) {
    const hero = config.home.hero;

    return `
      <section class="bg-[#eef1f6] text-neutral-900 pt-32 pb-16 sm:pt-36 sm:pb-20 border-b border-neutral-200/70">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            <!-- Left Column: Crisp Editorial Copy & Unified Rounded-XL CTAs -->
            <div class="lg:col-span-6 space-y-5 text-center lg:text-left">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-neutral-200/90 text-[11px] font-semibold text-neutral-700 shadow-2xs mx-auto lg:mx-0">
                <span class="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                <span>Certificadores Bosch · Distribuidor Oficial Jade Bird</span>
              </div>

              <h1 class="text-3xl sm:text-5xl font-extrabold text-neutral-900 tracking-tight leading-[1.1] max-w-lg mx-auto lg:mx-0">
                ${this.formatTitle(hero.title)}
              </h1>

              <p class="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-md mx-auto lg:mx-0 font-normal">
                ${this.escape(hero.subtitle)}
              </p>

              <!-- 2 Clean Unified CTAs -->
              <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
                <a href="${store.safeUrl(hero.ctaPrimaryUrl, '#/productos')}" class="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm tracking-wide shadow-md shadow-red-600/20 transition-all duration-200 flex items-center justify-center gap-2">
                  <span>${this.escape(hero.ctaPrimaryText || 'Explorar productos')}</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </a>
                <a href="${store.safeUrl(hero.ctaSecondaryUrl, '#/cotizacion')}" class="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white hover:bg-neutral-900 text-neutral-900 hover:text-white border border-neutral-300/80 font-semibold text-xs sm:text-sm shadow-xs transition-all flex items-center justify-center">
                  <span>${this.escape(hero.ctaSecondaryText || 'Solicitar cotización')}</span>
                </a>
              </div>

              <!-- Quick Technical Search Bar -->
              <form id="hero-quick-search-form" class="pt-1 max-w-md mx-auto lg:mx-0">
                <div class="flex items-center gap-2 p-1.5 rounded-xl bg-white border border-neutral-200/90 shadow-xs focus-within:border-red-500 transition-colors">
                  <svg class="w-4 h-4 text-neutral-400 ml-2.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                  <input type="text" id="hero-quick-search-input" placeholder="Buscar por modelo, marca o norma (Bosch, Jade Bird, DSPA)..." class="flex-1 min-w-0 bg-transparent text-xs text-neutral-900 placeholder-neutral-400 focus:outline-none py-1.5" />
                  <button type="submit" class="px-3.5 py-2 rounded-lg bg-neutral-900 hover:bg-red-600 text-white text-[11px] font-bold transition-colors shrink-0 cursor-pointer">
                    Buscar
                  </button>
                </div>
              </form>
            </div>

            <!-- Right Column: Crisp Pure-White Product Pedestal -->
            <div class="lg:col-span-6">
              <div class="relative mx-auto max-w-md lg:max-w-lg rounded-3xl bg-white border border-neutral-200/80 shadow-sm aspect-[5/4] p-10 sm:p-12 flex items-center justify-center overflow-hidden">
                <img src="${store.safeUrl(hero.image, 'assets/images/products/detnov-dod-220.jpg')}" alt="Equipo OnFire Protect" class="w-56 h-56 sm:w-64 sm:h-64 object-contain transition-transform duration-500 hover:scale-105" />

                <div class="absolute bottom-5 left-6 right-6 flex items-center justify-between text-[11px] text-neutral-500">
                  <span class="inline-flex items-center gap-1.5 font-semibold text-neutral-700">
                    <span class="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                    <span>+10 años de experiencia</span>
                  </span>
                  <span class="font-mono text-[10px] font-semibold text-neutral-500">${this.escape(hero.normativeBadge || 'NFPA 72, 2001 y 101 · EN 54')}</span>
                </div>
              </div>
            </div>

          </div>

          <!-- 3-Way Buyer Intent Selector ("¿Qué necesitas resolver hoy?") -->
          <div class="mt-10 pt-8 border-t border-neutral-200/80">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span class="text-[11px] font-bold uppercase tracking-widest text-neutral-500">¿Qué necesitas resolver hoy?</span>
              <span class="text-[11px] text-neutral-400">Acceso directo por perfil</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a href="#/productos" class="group p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200/80 hover:border-neutral-300 shadow-2xs hover:shadow-md transition-all flex items-start justify-between gap-3">
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-red-600 block">Tienda &amp; Kits</span>
                  <h3 class="text-sm font-extrabold text-neutral-900 group-hover:text-red-600 transition-colors mt-0.5">Comprar equipos certificados</h3>
                  <p class="text-xs text-neutral-500 mt-1">Detnov, DSPA, Bosch, Jade Bird y kits listos por escenario.</p>
                </div>
                <span class="text-neutral-400 group-hover:text-red-600 group-hover:translate-x-0.5 transition-all font-bold shrink-0">→</span>
              </a>

              <button type="button" id="hero-intent-calc-btn" class="text-left group p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200/80 hover:border-red-300 shadow-2xs hover:shadow-md transition-all flex items-start justify-between gap-3 cursor-pointer">
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-orange-600 block">Herramienta Gratuita</span>
                  <h3 class="text-sm font-extrabold text-neutral-900 group-hover:text-red-600 transition-colors mt-0.5">Calcular y cotizar tu proyecto</h3>
                  <p class="text-xs text-neutral-500 mt-1">Estima sensores, paneles o supresión según m² o tablero.</p>
                </div>
                <span class="text-neutral-400 group-hover:text-red-600 group-hover:translate-x-0.5 transition-all font-bold shrink-0">↓</span>
              </button>

              <a href="#/capacitaciones" class="group p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200/80 hover:border-neutral-300 shadow-2xs hover:shadow-md transition-all flex items-start justify-between gap-3">
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block">Academia OnFire</span>
                  <h3 class="text-sm font-extrabold text-neutral-900 group-hover:text-red-600 transition-colors mt-0.5">Certificarme Bosch / Jade Bird</h3>
                  <p class="text-xs text-neutral-500 mt-1">Cursos oficiales AVENAR 2000–8000 y webinars con el Ing. Paúl Chávez.</p>
                </div>
                <span class="text-neutral-400 group-hover:text-red-600 group-hover:translate-x-0.5 transition-all font-bold shrink-0">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  // ==========================================
  // 2. BENEFICIOS (Minimalist Trust Bar - White)
  // ==========================================
  renderBenefits(config) {
    const benefits = config.home.benefits || ONFIRE_DATA.benefits;
    const icons = [
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M5 13l4 4L19 7"/></svg>`
    ];

    return `
      <section class="bg-white text-neutral-900 border-b border-neutral-200/70 py-10 sm:py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x lg:divide-neutral-200/70">
            ${benefits.map((b, i) => `
              <div class="${i > 0 ? 'lg:pl-8' : ''} flex items-start gap-3.5">
                <div class="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center flex-shrink-0">
                  ${icons[i % icons.length]}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-neutral-900 leading-snug">${this.escape(b.title)}</h3>
                  <p class="text-xs text-neutral-500 leading-relaxed mt-1">${this.escape(b.description)}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  },

  // ==========================================
  // 3. CATEGORÍAS (Clean Bento Grid - White)
  // ==========================================
  renderCategories(config, categories) {
    const catIcons = [
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>`
    ];

    return `
      <section class="bg-white text-neutral-900 py-14 sm:py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-red-600 block mb-2">
                ${this.escape(config.home.categoriesSubtitle || 'Catálogo Estructurado')}
              </span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                ${this.escape(config.home.categoriesTitle || 'Encuentra lo que necesitas')}
              </h2>
            </div>
            <a href="#/productos" class="text-xs font-bold text-neutral-600 hover:text-red-600 transition-colors inline-flex items-center gap-1.5 group">
              <span>Ver todas las categorías</span>
              <span class="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            ${categories.map((cat, idx) => `
              <a href="#/productos?cat=${cat.id}" class="group p-6 rounded-2xl bg-[#f8fafc] hover:bg-white border border-neutral-200/70 hover:border-neutral-300 hover:shadow-lg hover:shadow-neutral-900/[0.04] transition-all duration-200 flex items-start gap-4">
                <div class="w-11 h-11 rounded-xl bg-white border border-neutral-200/80 text-neutral-700 group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600 flex items-center justify-center flex-shrink-0 transition-colors shadow-xs">
                  ${catIcons[idx % catIcons.length]}
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between gap-2">
                    <h3 class="text-sm font-bold text-neutral-900 group-hover:text-red-600 transition-colors truncate">
                      ${cat.name}
                    </h3>
                    <span class="text-neutral-300 group-hover:text-red-500 group-hover:translate-x-0.5 transition-all text-sm">→</span>
                  </div>
                  <p class="text-xs text-neutral-500 leading-relaxed mt-1 line-clamp-2">
                    ${cat.shortDesc}
                  </p>
                </div>
              </a>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  },

  // ==========================================
  // 4. PRODUCTOS DESTACADOS (Jerarquía Minimalista UI)
  // Inspirado en tarjeta UI limpia: espacio blanco, foco visual y 1 CTA claro
  // ==========================================
  renderProducts(config, featuredProducts) {
    this._featuredCache = featuredProducts;
    const totalSlides = Math.max(1, Math.ceil(featuredProducts.length / 4));
    if (this.productSlideIndex >= totalSlides) this.productSlideIndex = 0;

    return `
      <section class="bg-[#eef1f6] text-neutral-900 py-14 sm:py-20 border-y border-neutral-200/60">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <!-- Section Header + Clean Carousel Arrows -->
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-red-600 block mb-2">
                ${this.escape(config.home.productsSubtitle || 'Equipamiento Seleccionado')}
              </span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                ${this.escape(config.home.productsTitle || 'Productos destacados')}
              </h2>
            </div>

            <div class="flex items-center gap-3">
              ${totalSlides > 1 ? `
                <div class="flex items-center gap-1.5 mr-2">
                  <button id="home-prod-prev" type="button" class="w-9 h-9 rounded-full bg-white border border-neutral-300/80 hover:border-neutral-900 text-neutral-700 hover:text-neutral-900 flex items-center justify-center transition-colors shadow-xs" aria-label="Productos anteriores">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
                  </button>
                  <button id="home-prod-next" type="button" class="w-9 h-9 rounded-full bg-white border border-neutral-300/80 hover:border-neutral-900 text-neutral-700 hover:text-neutral-900 flex items-center justify-center transition-colors shadow-xs" aria-label="Siguientes productos">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                  </button>
                </div>
              ` : ''}
              <a href="#/productos" class="px-4 py-2 rounded-full bg-white hover:bg-neutral-900 text-neutral-900 hover:text-white border border-neutral-300/70 text-xs font-bold transition-colors whitespace-nowrap shadow-xs">
                Ver catálogo →
              </a>
            </div>
          </div>

          <!-- 4-Column Clean Product Row -->
          <div id="home-products-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            ${this.renderProductCardsSlice(featuredProducts, this.productSlideIndex)}
          </div>

        </div>
      </section>

      ${this.renderProtectionCalculator()}
    `;
  },

  renderProtectionCalculator() {
    return `
      <section id="home-protection-calculator" class="scroll-mt-24 sm:scroll-mt-28 bg-[#07090e] text-white py-14 sm:py-20 relative overflow-hidden">
        <div class="absolute -left-24 -top-24 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-red-500 block mb-2">Herramienta de Pre-Dimensionamiento</span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Calculadora Orientativa de Protección</h2>
              <p class="text-xs sm:text-sm text-neutral-400 mt-2 max-w-2xl">
                Selecciona tu tipo de instalación y tamaño aproximado para obtener una referencia técnica preliminar de equipos y normativa NFPA / EN 54.
              </p>
            </div>
            <span class="text-[11px] font-mono text-neutral-400 bg-white/[0.04] border border-white/10 px-3 py-1.5 rounded-lg shrink-0">
              Estimación sin registro · Guayaquil, Ecuador
            </span>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <!-- Controls (6 cols) -->
            <div class="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-[#0f131a] border border-white/10 space-y-6 flex flex-col justify-between">
              <div class="space-y-5">
                <div>
                  <label class="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2.5">1. Tipo de área a proteger</label>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button type="button" class="calc-space-btn text-left p-3 rounded-xl border border-red-500 bg-red-950/35 text-white transition-all cursor-pointer" data-space="oficina">
                      <span class="text-xs font-bold block">Oficina / Local Comercial</span>
                      <span class="text-[11px] text-neutral-400">Detección óptica y evacuación</span>
                    </button>
                    <button type="button" class="calc-space-btn text-left p-3 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-neutral-200 transition-all cursor-pointer" data-space="bodega">
                      <span class="text-xs font-bold block">Bodega / Nave Industrial</span>
                      <span class="text-[11px] text-neutral-400">Cobertura amplia o aspiración</span>
                    </button>
                    <button type="button" class="calc-space-btn text-left p-3 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-neutral-200 transition-all cursor-pointer" data-space="tablero">
                      <span class="text-xs font-bold block">Tablero Eléctrico / Rack TI</span>
                      <span class="text-[11px] text-neutral-400">Supresión automática sin tuberías</span>
                    </button>
                    <button type="button" class="calc-space-btn text-left p-3 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-neutral-200 transition-all cursor-pointer" data-space="datacenter">
                      <span class="text-xs font-bold block">Sala Crítica / Servidores</span>
                      <span class="text-[11px] text-neutral-400">Agente limpio FM-200 / FK 5-1-12</span>
                    </button>
                  </div>
                </div>

                <div>
                  <div class="flex items-center justify-between mb-2">
                    <label for="calc-size-range" id="calc-size-label" class="text-xs font-bold uppercase tracking-wider text-neutral-300">2. Superficie aproximada (m²)</label>
                    <span id="calc-size-badge" class="text-sm font-extrabold text-red-400 font-mono">120 m²</span>
                  </div>
                  <input type="range" id="calc-size-range" min="20" max="2000" step="10" value="120" class="w-full accent-red-500 cursor-pointer" />
                  <div class="flex justify-between text-[10px] text-neutral-500 mt-1" id="calc-size-ticks">
                    <span>20 m²</span>
                    <span>500 m²</span>
                    <span>1,000 m²</span>
                    <span>2,000 m²</span>
                  </div>
                </div>
              </div>

              <div class="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-[11px] text-neutral-400 leading-relaxed">
                <strong class="text-neutral-200">Nota técnica:</strong> Los resultados son una guía referencial de anteproyecto; el diseño definitivo depende de altura de losa, vigas, compartimentación y revisión de planos.
              </div>
            </div>

            <!-- Live Result Card (6 cols) -->
            <div class="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-white text-neutral-900 shadow-2xl flex flex-col justify-between space-y-5">
              <div class="space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-neutral-100">
                  <div>
                    <span class="text-[10px] font-bold uppercase tracking-widest text-red-600 block">Resultado Estimado</span>
                    <h3 id="calc-res-title" class="text-lg font-extrabold text-neutral-900">Arquitectura Direccionable NFPA 72 / EN 54</h3>
                  </div>
                  <span id="calc-res-norm" class="px-2.5 py-1 rounded-full bg-red-50 text-red-700 font-mono text-[10px] font-bold">NFPA 72 · NFPA 101</span>
                </div>

                <div id="calc-res-metrics" class="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <!-- Populated dynamically -->
                </div>

                <div class="p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200/80 text-xs text-neutral-600 leading-relaxed" id="calc-res-rec">
                  <!-- Populated dynamically -->
                </div>
              </div>

              <div class="pt-2 flex flex-col sm:flex-row gap-3">
                <a href="#/cotizacion" id="calc-to-quote-btn" class="flex-1 py-3.5 px-5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs text-center shadow-md shadow-red-600/20 transition-all">
                  Enviar cálculo a Cotización →
                </a>
                <button type="button" id="calc-to-wa-btn" class="py-3.5 px-5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs transition-colors cursor-pointer">
                  Consultar por WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  renderProductCardsSlice(featuredProducts, slideIndex) {
    const start = slideIndex * 4;
    const visible = featuredProducts.slice(start, start + 4);

    return visible.map(p => {
      const isAvailable = p.stock > 0 || p.inStock === true || p.availability === 'Disponible';
      const stockLabel = p.availability || (isAvailable ? 'Disponible' : 'Bajo pedido');

      return `
      <div class="group bg-white rounded-2xl p-4 border border-neutral-200/80 hover:border-neutral-300 shadow-xs hover:shadow-lg hover:shadow-neutral-900/[0.06] transition-all duration-200 flex flex-col justify-between">
        <div>
          <!-- Clean Soft-Neutral Image Stage -->
          <a href="#/producto/${p.id}" class="block rounded-xl bg-[#f4f5f7] aspect-[4/3] p-5 flex items-center justify-center overflow-hidden transition-colors duration-300 group-hover:bg-[#eceef2]">
            <img src="${p.thumbnail || 'assets/images/products/detnov-dod-220.jpg'}" alt="${this.escape(p.name)}" class="max-h-32 w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105" />
          </a>

          <!-- Scannable Minimalist Details -->
          <div class="pt-4 space-y-1.5">
            <div class="flex items-center justify-between text-[11px]">
              <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-neutral-100 text-neutral-700">${this.escape(p.brand)}</span>
              <span class="text-[10px] font-semibold ${isAvailable ? 'text-emerald-600' : 'text-neutral-400'}">
                ${this.escape(stockLabel)}
              </span>
            </div>

            <h3 class="text-[14px] font-bold text-neutral-900 group-hover:text-red-600 transition-colors leading-snug line-clamp-2 min-h-[2.4rem]">
              <a href="#/producto/${p.id}">${this.escape(p.name)}</a>
            </h3>

            <div class="pt-0.5 flex items-baseline justify-between">
              ${p.type === 'direct_sale' && p.price != null ? `
                <span class="text-base font-extrabold text-neutral-900">$${Number(p.price).toFixed(2)} <span class="text-[11px] font-medium text-neutral-400">USD</span></span>
              ` : `
                <span class="text-xs font-bold text-neutral-700">Bajo cotización técnica</span>
              `}
              <a href="#/producto/${p.id}" class="text-[11px] font-semibold text-neutral-400 hover:text-neutral-900 transition-colors">
                Ficha →
              </a>
            </div>
          </div>
        </div>

        <!-- 1 Clear Primary CTA -->
        <div class="pt-3.5">
          ${p.type === 'direct_sale' ? `
            <button type="button" class="add-to-cart-quick w-full py-2.5 px-4 rounded-xl bg-neutral-100 hover:bg-red-600 group-hover:bg-neutral-900 group-hover:hover:bg-red-600 text-neutral-900 group-hover:text-white font-bold text-xs transition-all duration-200 cursor-pointer" data-id="${p.id}">
              Agregar al carrito
            </button>
          ` : `
            <a href="#/cotizacion?producto=${p.id}" class="block w-full py-2.5 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-900 text-neutral-800 hover:text-white font-bold text-xs text-center transition-all duration-200">
              Solicitar cotización
            </a>
          `}
        </div>
      </div>
    `}).join('');
  },

  // ==========================================
  // 5. SOLUCIONES (Clean White Cards on Soft Slate)
  // ==========================================
  renderSolutions(config, solutions) {
    const solIcons = [
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`
    ];

    return `
      <section class="bg-white text-neutral-900 py-14 sm:py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div class="max-w-2xl">
              <span class="text-xs font-bold uppercase tracking-widest text-red-600 block mb-2">
                ${this.escape(config.home.solutionsSubtitle || 'Ingeniería & Proyectos')}
              </span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                ${this.escape(config.home.solutionsTitle || 'Soluciones para empresas y proyectos')}
              </h2>
              <p class="text-sm text-neutral-500 mt-2 leading-relaxed">
                Arquitecturas certificadas para prevención, detección temprana y supresión automática sin interrumpir tu operación.
              </p>
            </div>
            <a href="#/soluciones" class="text-xs font-bold text-neutral-900 hover:text-red-600 transition-colors whitespace-nowrap">
              Explorar soluciones →
            </a>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${solutions.map((sol, idx) => `
              <div class="group p-7 rounded-2xl bg-[#f5f7fa] hover:bg-white border border-neutral-200/70 hover:border-neutral-300 hover:shadow-lg hover:shadow-neutral-900/[0.04] transition-all duration-200 flex flex-col justify-between">
                <div>
                  <div class="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center mb-5">
                    ${solIcons[idx % solIcons.length]}
                  </div>
                  <h3 class="text-base font-bold text-neutral-900 group-hover:text-red-600 transition-colors mb-1.5">
                    ${sol.title}
                  </h3>
                  <p class="text-xs text-neutral-500 leading-relaxed mb-6 line-clamp-2">
                    ${sol.summary}
                  </p>
                </div>
                <div class="flex items-center justify-between pt-4 border-t border-neutral-100">
                  <a href="#/soluciones" class="text-xs font-bold text-neutral-900 hover:text-red-600 transition-colors">
                    Conocer más →
                  </a>
                  <a href="#/cotizacion?solucion=${sol.id}" class="text-[11px] font-semibold text-neutral-400 hover:text-neutral-900 transition-colors">
                    Cotizar
                  </a>
                </div>
              </div>
            `).join('')}
          </div>

        </div>
      </section>
    `;
  },

  // ==========================================
  // 6. ¿POR QUÉ ONFIRE? (Split Editorial Limpio)
  // ==========================================
  renderWhyUs(config) {
    return `
      <section class="bg-[#eef1f6] text-neutral-900 py-14 sm:py-20 border-y border-neutral-200/60">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            <div class="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
              <span class="text-xs font-bold uppercase tracking-widest text-red-600 block">
                Confianza &amp; Respaldo
              </span>
              <h2 class="text-2xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight">
                ${this.escape(config.home.whyUsTitle || 'Más que productos: soluciones para proteger lo que importa')}
              </h2>
              <p class="text-sm text-neutral-600 leading-relaxed">
                Acompañamos a empresas, industrias y constructoras en Ecuador desde la ingeniería conceptual hasta el mantenimiento certificado.
              </p>
              <div class="pt-2">
                <a href="#/nosotros" class="inline-flex items-center gap-2 text-xs font-bold text-neutral-900 hover:text-red-600 transition-colors">
                  <span>Conocer nuestra empresa</span>
                  <span>→</span>
                </a>
              </div>
            </div>

            <div class="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-xs divide-y divide-neutral-100">
              ${ONFIRE_DATA.whyChooseUs.map((item, idx) => `
                <div class="py-4 first:pt-0 last:pb-0 flex items-start gap-5 group">
                  <span class="text-xs font-mono font-bold text-red-600 pt-0.5 w-6 flex-shrink-0">
                    0${idx + 1}
                  </span>
                  <div>
                    <h3 class="text-sm font-bold text-neutral-900 group-hover:text-red-600 transition-colors">
                      ${item.title}
                    </h3>
                    <p class="text-xs text-neutral-500 leading-relaxed mt-1">
                      ${item.desc}
                    </p>
                  </div>
                </div>
              `).join('')}
            </div>

          </div>
        </div>
      </section>
    `;
  },

  // ==========================================
  // 7. MARCAS (Clean Partner Strip)
  // ==========================================
  renderBrands(config) {
    return `
      <section class="bg-white text-neutral-900 py-14 sm:py-16 border-y border-neutral-100">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-widest text-neutral-400 block">Alianzas Certificadas</span>
              <h3 class="text-lg sm:text-xl font-extrabold text-neutral-900 mt-1">
                ${this.escape(config.home.brandsTitle || 'Marcas y tecnologías')}
              </h3>
            </div>
            <p class="text-xs text-neutral-500 max-w-md">
              Fabricantes internacionales líderes en detección temprana, alarma y supresión contra incendios.
            </p>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4">
            ${ONFIRE_DATA.brands.map(brand => `
              <div class="group rounded-2xl bg-[#f8fafc] hover:bg-white border border-neutral-200/70 hover:border-neutral-300 px-4 py-4 flex flex-col items-center justify-center text-center transition-all hover:shadow-xs min-h-[96px]">
                ${brand.logo ? `
                  <img src="${brand.logo}" alt="${this.escape(brand.name)}" class="h-9 sm:h-11 max-w-[140px] w-auto object-contain transition-transform duration-300 group-hover:scale-105" />
                ` : `
                  <div class="text-base font-black text-neutral-900 tracking-wider">${this.escape(brand.name.toUpperCase())}</div>
                `}
                <span class="text-[10px] font-medium text-neutral-400 uppercase tracking-wider mt-2 block">${this.escape(brand.origin)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  },

  // ==========================================
  // 8. CTA DE COTIZACIÓN (Obsidian Full-Bleed Contrast)
  // ==========================================
  renderQuoteCta(config) {
    return `
      <section class="relative bg-[#07090e] text-white py-20 sm:py-24 overflow-hidden">
        <div class="absolute -right-20 -bottom-20 w-96 h-96 bg-red-600/12 rounded-full blur-3xl pointer-events-none"></div>

        <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-8 space-y-3 text-center lg:text-left">
            <span class="text-[11px] font-bold uppercase tracking-widest text-red-500">Atención Personalizada</span>
            <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
              ${this.escape(config.home.quoteCtaTitle || '¿Tienes un proyecto o necesitas una solución especializada?')}
            </h2>
            <p class="text-sm text-neutral-400 max-w-xl leading-relaxed mx-auto lg:mx-0">
              ${this.escape(config.home.quoteCtaText || 'Cuéntanos qué necesitas y nuestro equipo evaluará planos, compatibilidad de lazos y selección óptima de tecnología.')}
            </p>
          </div>

          <div class="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
            <a href="#/cotizacion" class="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm text-center shadow-lg shadow-red-950/40 transition-all">
              Solicitar cotización
            </a>
            <button id="cta-whatsapp-btn" class="w-full py-3.5 px-6 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-neutral-200 hover:text-white font-semibold text-xs sm:text-sm border border-white/10 transition-all flex items-center justify-center gap-2">
              <svg class="w-4 h-4 fill-emerald-400" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2z"/></svg>
              <span>Hablar por WhatsApp</span>
            </button>
          </div>
        </div>
      </section>
    `;
  },

  // ==========================================
  // 9. CAPACITACIONES (Clean White Surface)
  // ==========================================
  renderTrainings(config, trainings) {
    return `
      <section class="bg-white text-neutral-900 py-14 sm:py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-red-600 block mb-2">Cultura Técnica</span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">Capacitación y conocimiento</h2>
            </div>
            <a href="#/capacitaciones" class="text-xs font-bold text-neutral-600 hover:text-red-600 transition-colors">
              Ver todas las capacitaciones →
            </a>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            ${trainings.map(t => {
              const localTr = ONFIRE_DATA.trainings.find(x => x.id === t.id) || {};
              const merged = { ...localTr, ...t, summary: t.summary || localTr.summary || t.description || '', cost: t.cost || localTr.cost };
              const costLabel = merged.cost || (Number(merged.price) > 0 ? `$${Number(merged.price).toFixed(2)} USD` : 'Acceso / Consultar');
              return `
              <div class="rounded-2xl bg-[#f5f7fa] border border-neutral-200/70 hover:border-neutral-300 hover:bg-white hover:shadow-md transition-all p-6 flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between gap-2 mb-4 text-[11px]">
                    <span class="font-bold text-red-600 bg-red-50 px-2.5 py-1 rounded-full truncate max-w-[58%]">
                      ${this.escape(merged.modality || 'Guayaquil')}
                    </span>
                    <span class="text-neutral-400 font-medium text-right">${this.escape(merged.date || 'Consultar fechas')}</span>
                  </div>
                  <h3 class="text-base font-bold text-neutral-900 mb-2 leading-snug">${this.escape(merged.title)}</h3>
                  <p class="text-xs text-neutral-500 line-clamp-2 leading-relaxed mb-6">${this.escape(merged.summary)}</p>
                </div>

                <div class="pt-4 border-t border-neutral-200/60 flex items-center justify-between gap-2">
                  <span class="text-xs font-bold text-neutral-900">${this.escape(costLabel)}</span>
                  <button class="open-training-modal-btn px-4 py-2 rounded-full bg-neutral-900 hover:bg-red-600 text-white font-bold text-xs transition-colors shrink-0" data-id="${merged.id}">
                    Inscribirme
                  </button>
                </div>
              </div>`;
            }).join('')}
          </div>
        </div>
      </section>
    `;
  },

  // ==========================================
  // 10. ARTÍCULOS TÉCNICOS (Soft Slate Surface)
  // ==========================================
  renderArticles(config, articles) {
    return `
      <section class="bg-[#eef1f6] text-neutral-900 py-14 sm:py-20 border-y border-neutral-200/60">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-red-600 block mb-2">Ingeniería &amp; Normativa</span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">Contenido técnico</h2>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
            ${articles.map(art => `
              <article class="group flex flex-col justify-between p-6 rounded-2xl bg-white border border-neutral-200/80 hover:border-neutral-300 hover:shadow-md transition-all">
                <div>
                  <div class="flex items-center justify-between text-[11px] text-neutral-400 mb-3">
                    <span class="font-bold text-red-600 uppercase tracking-wider">${art.category}</span>
                    <span>${art.readTime}</span>
                  </div>
                  <h3 class="text-base font-bold text-neutral-900 group-hover:text-red-600 transition-colors mb-2 leading-snug">${this.escape(art.title)}</h3>
                  <p class="text-xs text-neutral-500 leading-relaxed line-clamp-2 mb-5">${this.escape(art.summary || String(art.content || '').replace(/\*\*/g, ''))}</p>
                </div>
                <div>
                  <button class="open-article-modal-btn text-xs font-bold text-neutral-900 hover:text-red-600 transition-colors inline-flex items-center gap-1" data-id="${art.id}">
                    <span>Leer artículo</span>
                    <span>→</span>
                  </button>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  },

  // ==========================================
  // 11. FAQ (Minimalist Hairline Accordion)
  // ==========================================
  renderFaq(config) {
    return `
      <section class="bg-white text-neutral-900 py-14 sm:py-20 border-t border-neutral-100">
        <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-12">
            <span class="text-xs font-bold uppercase tracking-widest text-red-600 block mb-2">Resolución de Dudas</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">Preguntas frecuentes</h2>
          </div>

          <div class="divide-y divide-neutral-200 border-t border-b border-neutral-200" id="home-faq-accordion">
            ${ONFIRE_DATA.faqs.map((faq, idx) => `
              <div class="faq-item">
                <button class="faq-trigger w-full py-5 text-left flex items-center justify-between gap-4 focus:outline-none group" aria-expanded="${idx === 0}">
                  <span class="text-sm font-bold text-neutral-900 group-hover:text-red-600 transition-colors">${faq.question}</span>
                  <span class="faq-icon text-neutral-400 transition-transform duration-200 text-xl font-light leading-none ${idx === 0 ? 'rotate-45 text-red-600' : ''}">+</span>
                </button>
                <div class="faq-content pb-5 text-xs sm:text-sm text-neutral-500 leading-relaxed ${idx === 0 ? 'block' : 'hidden'}">
                  ${faq.answer}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  },

  // ==========================================
  // 12. CTA FINAL (Clean Obsidian Transition)
  // ==========================================
  renderFinalCta(config) {
    return `
      <section class="bg-[#07090e] text-white py-20 sm:py-28 relative overflow-hidden">
        <div class="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_50%_100%,rgba(239,68,68,0.16),transparent)] pointer-events-none"></div>

        <div class="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            ${this.escape(config.home.finalCtaTitle || 'Protege hoy lo que has construido')}
          </h2>
          <p class="text-sm text-neutral-400 leading-relaxed max-w-xl mx-auto">
            ${this.escape(config.home.finalCtaText || 'Encuentra productos, tecnología y soluciones especializadas para fortalecer la protección contra incendios de tu empresa o proyecto.')}
          </p>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
            <a href="#/productos" class="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-950/40 transition-all">
              Explorar productos
            </a>
            <a href="#/cotizacion" class="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-neutral-200 hover:text-white font-semibold text-xs sm:text-sm border border-white/10 transition-all">
              Solicitar cotización
            </a>
          </div>
        </div>
      </section>
    `;
  },

  bindProductAddEvents() {
    document.querySelectorAll('.add-to-cart-quick').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        const product = store.getProductById(id) || ONFIRE_DATA.products.find(p => p.id === id);
        if (product) {
          cartStore.addItem(product, 1);
          modals.openCartDrawer();
          toast.show({
            title: 'Producto añadido',
            message: `${product.name} se agregó a tu carrito de compra.`,
            type: 'success'
          });
        }
      });
    });
  },

  mount() {
    this.bindProductAddEvents();

    // Product Carousel Prev / Next controls
    const prevBtn = document.getElementById('home-prod-prev');
    const nextBtn = document.getElementById('home-prod-next');
    const grid = document.getElementById('home-products-grid');

    if (prevBtn && nextBtn && grid && this._featuredCache) {
      const totalSlides = Math.max(1, Math.ceil(this._featuredCache.length / 4));
      prevBtn.addEventListener('click', () => {
        this.productSlideIndex = (this.productSlideIndex - 1 + totalSlides) % totalSlides;
        grid.innerHTML = this.renderProductCardsSlice(this._featuredCache, this.productSlideIndex);
        this.bindProductAddEvents();
      });
      nextBtn.addEventListener('click', () => {
        this.productSlideIndex = (this.productSlideIndex + 1) % totalSlides;
        grid.innerHTML = this.renderProductCardsSlice(this._featuredCache, this.productSlideIndex);
        this.bindProductAddEvents();
      });
    }

    // Hero quick search form
    const heroSearchForm = document.getElementById('hero-quick-search-form');
    const heroSearchInput = document.getElementById('hero-quick-search-input');
    if (heroSearchForm && heroSearchInput) {
      heroSearchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        modals.openSearchModal(heroSearchInput.value.trim());
      });
    }

    // Intent strip scroll to calculator
    const intentCalcBtn = document.getElementById('hero-intent-calc-btn');
    if (intentCalcBtn) {
      intentCalcBtn.addEventListener('click', () => {
        document.getElementById('home-protection-calculator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    // Interactive Protection Calculator state & wiring
    this.mountCalculator();

    // Hero advisor button triggers WhatsApp widget
    const advisorBtn = document.getElementById('hero-advisor-btn');
    if (advisorBtn) {
      advisorBtn.addEventListener('click', () => {
        whatsappWidget.openWithTopic('Necesito asesoría técnica', 'Hola, me comunico desde la sección principal de OnFire.');
      });
    }

    // CTA WhatsApp button
    const ctaWaBtn = document.getElementById('cta-whatsapp-btn');
    if (ctaWaBtn) {
      ctaWaBtn.addEventListener('click', () => {
        whatsappWidget.openWithTopic('Solicitar cotización', 'Hola, tengo un requerimiento para cotizar un proyecto.');
      });
    }

    // Training modal triggers
    document.querySelectorAll('.open-training-modal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const training = store.getTrainings().find(t => t.id === id) || ONFIRE_DATA.trainings.find(t => t.id === id);
        if (training) modals.openTrainingModal(training);
      });
    });

    // Clean Technical Article Modal (reads live edited/created CMS articles first)
    document.querySelectorAll('.open-article-modal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const art = store.getArticles().find(a => a.id === id) || ONFIRE_DATA.articles.find(a => a.id === id);
        if (art) this.openArticleReaderModal(art);
      });
    });

    // FAQ Accordion logic
    const faqContainer = document.getElementById('home-faq-accordion');
    if (faqContainer) {
      const items = faqContainer.querySelectorAll('.faq-item');
      items.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        const content = item.querySelector('.faq-content');
        const icon = item.querySelector('.faq-icon');

        trigger.addEventListener('click', () => {
          const isOpen = !content.classList.contains('hidden');
          items.forEach(i => {
            i.querySelector('.faq-content').classList.add('hidden');
            i.querySelector('.faq-icon').classList.remove('rotate-45', 'text-red-600');
          });
          if (!isOpen) {
            content.classList.remove('hidden');
            icon.classList.add('rotate-45', 'text-red-600');
          }
        });
      });
    }
  },

  computeProtectionEstimate(space, size) {
    const val = Math.max(1, Number(size) || 1);
    if (space === 'tablero') {
      const generators = Math.max(1, Math.ceil(val / 1.07));
      return {
        title: 'Supresión Focalizada sin Tuberías (DSPA)',
        norm: 'NFPA 2010 · NFPA 2001',
        unitLabel: `${val} m³`,
        metrics: [
          { label: 'Generadores DSPA 11-1', value: `${generators} ud.` },
          { label: 'Activación térmica', value: 'Incluida' },
          { label: 'Mantenimiento', value: 'Sin presurizar' }
        ],
        recommendation: `Para un recinto o tablero cerrado de ${val} m³ se estiman ${generators} generador(es) DSPA 11-1 (~1.07 m³ máx. c/u) con activación eléctrica supervisada, sin dañar componentes electrónicos.`,
        summaryText: `Cálculo orientativo Tablero/Rack (${val} m³): ${generators} generador(es) DSPA 11-1 + disparo supervisado bajo NFPA 2010.`
      };
    }
    if (space === 'datacenter') {
      const cylinders = Math.max(1, Math.ceil(val / 65));
      const detectors = Math.max(2, Math.ceil(val / 25));
      return {
        title: 'Extinción con Agente Limpio + Detección Cruzada',
        norm: 'NFPA 2001 · EN 54',
        unitLabel: `${val} m²`,
        metrics: [
          { label: 'Bancos FM-200 / FK 5-1-12', value: `${cylinders} sist.` },
          { label: 'Detectores cruzados', value: `${detectors} ud.` },
          { label: 'Opcional ASD', value: 'Securiton' }
        ],
        recommendation: `Para sala crítica de ${val} m² se recomienda detección cruzada (${detectors} puntos o aspiración Securiton ASD) vinculada a descarga automática limpia FM-200 / FK 5-1-12 bajo norma NFPA 2001.`,
        summaryText: `Cálculo orientativo Sala Crítica (${val} m²): ${detectors} detectores en lazo cruzado + sistema agente limpio FM-200 / FK 5-1-12 (NFPA 2001).`
      };
    }
    if (space === 'bodega') {
      const detectors = Math.max(2, Math.ceil(val / 50));
      const stations = Math.max(2, Math.ceil(val / 450));
      const sirens = Math.max(2, Math.ceil(val / 350));
      const panel = detectors > 40 ? 'Bosch AVENAR / Jade Bird' : (detectors > 16 ? 'Detnov CAD-150-2' : 'Detnov CAD-150-1-MINI');
      return {
        title: 'Detección Industrial y Evacuación NFPA 72',
        norm: 'NFPA 72 · NFPA 101',
        unitLabel: `${val} m²`,
        metrics: [
          { label: 'Detectores / Aspiración', value: `${detectors} pts` },
          { label: 'Pulsadores + Sirenas', value: `${stations} / ${sirens}` },
          { label: 'Central sugerida', value: panel }
        ],
        recommendation: `Para nave/bodega de ${val} m² se estiman ${detectors} puntos de detección (ópticos, térmicos o Securiton ASD si supera 8 m de altura), ${stations} pulsadores, ${sirens} sirenas de 102 dB y panel ${panel}.`,
        summaryText: `Cálculo orientativo Bodega (${val} m²): ${detectors} puntos detección, ${stations} pulsadores, ${sirens} sirenas, central sugerida ${panel}.`
      };
    }
    const detectors = Math.max(2, Math.ceil(val / 40));
    const stations = Math.max(1, Math.ceil(val / 250));
    const sirens = Math.max(1, Math.ceil(val / 200));
    const panel = detectors > 24 ? 'Bosch AVENAR / Jade Bird' : 'Detnov CAD-150-1-MINI';
    return {
      title: 'Detección Direccionable Comercial / Oficina',
      norm: 'NFPA 72 · EN 54',
      unitLabel: `${val} m²`,
      metrics: [
        { label: 'Detectores DOD-220', value: `${detectors} ud.` },
        { label: 'Pulsadores / Sirenas', value: `${stations} / ${sirens}` },
        { label: 'Central sugerida', value: panel }
      ],
      recommendation: `Para oficina o local comercial de ${val} m² se estiman ${detectors} detectores ópticos DOD-220, ${stations} pulsador(es) PCD-100, ${sirens} sirena(s) SGD-010 y central ${panel}.`,
      summaryText: `Cálculo orientativo Oficina/Local (${val} m²): ${detectors} detectores DOD-220, ${stations} pulsadores, ${sirens} sirenas y panel ${panel}.`
    };
  },

  mountCalculator() {
    const spaceBtns = document.querySelectorAll('.calc-space-btn');
    const range = document.getElementById('calc-size-range');
    if (!range || spaceBtns.length === 0) return;

    let activeSpace = 'oficina';
    let lastEstimate = null;

    const configureRange = (space) => {
      const labelEl = document.getElementById('calc-size-label');
      const ticksEl = document.getElementById('calc-size-ticks');
      if (space === 'tablero') {
        range.min = '1';
        range.max = '15';
        range.step = '0.5';
        range.value = '2';
        if (labelEl) labelEl.textContent = '2. Volumen del tablero o gabinete (m³)';
        if (ticksEl) ticksEl.innerHTML = '<span>1 m³</span><span>5 m³</span><span>10 m³</span><span>15 m³</span>';
      } else {
        range.min = '20';
        range.max = space === 'bodega' ? '3000' : '1500';
        range.step = '10';
        range.value = space === 'bodega' ? '600' : '120';
        if (labelEl) labelEl.textContent = '2. Superficie aproximada (m²)';
        if (ticksEl) {
          ticksEl.innerHTML = space === 'bodega'
            ? '<span>20 m²</span><span>800 m²</span><span>1,800 m²</span><span>3,000 m²</span>'
            : '<span>20 m²</span><span>400 m²</span><span>900 m²</span><span>1,500 m²</span>';
        }
      }
    };

    const renderResult = () => {
      const est = this.computeProtectionEstimate(activeSpace, range.value);
      lastEstimate = est;
      const badge = document.getElementById('calc-size-badge');
      const title = document.getElementById('calc-res-title');
      const norm = document.getElementById('calc-res-norm');
      const metrics = document.getElementById('calc-res-metrics');
      const rec = document.getElementById('calc-res-rec');
      const quoteLink = document.getElementById('calc-to-quote-btn');

      if (badge) badge.textContent = est.unitLabel;
      if (title) title.textContent = est.title;
      if (norm) norm.textContent = est.norm;
      if (rec) rec.textContent = est.recommendation;
      if (quoteLink) quoteLink.href = `#/cotizacion?calc=${encodeURIComponent(est.summaryText)}`;
      if (metrics) {
        metrics.innerHTML = est.metrics.map(m => `
          <div class="p-3 rounded-xl bg-[#f5f7fa] border border-neutral-200/80">
            <span class="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 block">${this.escape(m.label)}</span>
            <span class="text-sm sm:text-base font-extrabold text-neutral-900 mt-0.5 block">${this.escape(m.value)}</span>
          </div>
        `).join('');
      }
    };

    spaceBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        activeSpace = btn.getAttribute('data-space') || 'oficina';
        spaceBtns.forEach(b => {
          b.className = 'calc-space-btn text-left p-3 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-neutral-200 transition-all cursor-pointer';
        });
        btn.className = 'calc-space-btn text-left p-3 rounded-xl border border-red-500 bg-red-950/35 text-white transition-all cursor-pointer';
        configureRange(activeSpace);
        renderResult();
      });
    });

    range.addEventListener('input', renderResult);

    const waBtn = document.getElementById('calc-to-wa-btn');
    if (waBtn) {
      waBtn.addEventListener('click', () => {
        if (lastEstimate) {
          whatsappWidget.openWithTopic('Solicitar cotización', `Hola OnFire Protect, hice una estimación en su calculadora web: ${lastEstimate.summaryText}`);
        }
      });
    }

    renderResult();
  },

  formatArticleHtml(rawContent) {
    const escaped = this.escape(String(rawContent || ''));
    const blocks = escaped.split(/\n{2,}/).map(b => b.trim()).filter(Boolean);
    return blocks.map(block => {
      const lines = block.split('\n');
      const formattedLines = lines.map(line => {
        const bolded = line.replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-neutral-900">$1</strong>');
        if (/^\s*[\*\-•]\s+/.test(bolded)) {
          const cleanBullet = bolded.replace(/^\s*[\*\-•]\s+/, '');
          return `<div class="flex items-start gap-2 pl-1"><span class="text-red-600 font-bold leading-relaxed">•</span><span>${cleanBullet}</span></div>`;
        }
        return bolded;
      });
      return `<div class="space-y-1.5">${formattedLines.join('<br>')}</div>`;
    }).join('');
  },

  openArticleReaderModal(art) {
    let modal = document.getElementById('onfire-article-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'onfire-article-modal';
      document.body.appendChild(modal);
    }
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm';
    modal.innerHTML = `
      <div class="w-full max-w-2xl bg-white text-neutral-900 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div class="p-6 sm:p-8 space-y-4">
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-bold uppercase tracking-widest text-red-600">${this.escape(art.category)} · ${this.escape(art.readTime || 'Lectura técnica')}</span>
            <button id="close-article-modal" class="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 flex items-center justify-center font-bold transition-colors">✕</button>
          </div>
          <h3 class="text-xl sm:text-2xl font-extrabold text-neutral-900 leading-tight">${this.escape(art.title)}</h3>
          <div class="text-sm text-neutral-600 leading-relaxed space-y-3 max-h-[60vh] overflow-y-auto pr-1">${this.formatArticleHtml(art.content)}</div>
          <div class="pt-4 border-t border-neutral-100 flex items-center justify-between">
            <span class="text-xs text-neutral-400">OnFire Ingeniería · Guayaquil</span>
            <a href="#/cotizacion" id="article-cta-link" class="px-5 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors">Consultar con ingeniería →</a>
          </div>
        </div>
      </div>
    `;
    const close = () => modal.remove();
    modal.querySelector('#close-article-modal').addEventListener('click', close);
    modal.querySelector('#article-cta-link').addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  },

  formatTitle(titleStr) {
    if (!titleStr) return '';
    if (titleStr.includes('más inteligente')) {
      const parts = titleStr.split('más inteligente');
      return `${this.escape(parts[0])}<span class="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-amber-500"> más inteligente</span>${this.escape(parts[1] || '')}`;
    }
    const words = titleStr.split(' ');
    if (words.length > 2) {
      const lastWords = words.slice(-2).join(' ');
      const start = words.slice(0, -2).join(' ');
      return `${this.escape(start)} <span class="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-amber-500">${this.escape(lastWords)}</span>`;
    }
    return this.escape(titleStr);
  },

  escape(str) {
    return store.escapeHtml(str);
  }
};
