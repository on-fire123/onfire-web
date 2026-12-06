/**
 * ONFIRE - ENRUTADOR CLIENT-SIDE BASADO EN HASH (#/) CON CONTROL DE ROLES
 * Gestiona rutas públicas, portal de clientes y panel administrativo con guards de seguridad.
 */

import { ONFIRE_DATA } from './data.js';
import { store } from './store.js';
import { headerComponent } from './components/header.js';
import { footerComponent } from './components/footer.js';
import { whatsappWidget } from './components/whatsapp.js';

// Vistas públicas
import { homeView } from './views/homeView.js';
import { productsView } from './views/productsView.js';
import { productDetailView } from './views/productDetailView.js';
import { solutionsView } from './views/solutionsView.js';
import { quoteView } from './views/quoteView.js';
import { servicesView } from './views/servicesView.js';
import { trainingsView } from './views/trainingsView.js';
import { aboutView } from './views/aboutView.js';
import { contactView } from './views/contactView.js';
import { cartView } from './views/cartView.js';
import { checkoutView } from './views/checkoutView.js';
import { confirmationView } from './views/confirmationView.js';

// Vistas de Autenticación & Cliente
import { loginView } from './views/loginView.js';
import { registerView } from './views/registerView.js';
import { customerPortalView } from './views/customerPortalView.js';

// Vistas Administrativas
import { adminDashboardView } from './views/adminDashboardView.js';
import { adminWebConfigView } from './views/adminWebConfigView.js';
import { adminProductsView } from './views/adminProductsView.js';
import { adminQuotesView } from './views/adminQuotesView.js';
import { adminOrdersView } from './views/adminOrdersView.js';
import { adminCustomersView } from './views/adminCustomersView.js';
import { adminInventoryView } from './views/adminInventoryView.js';
import { adminTrainingsView } from './views/adminTrainingsView.js';
import { adminIntegrationsView } from './views/adminIntegrationsView.js';
import { adminSettingsView } from './views/adminSettingsView.js';
import {
  adminLeadsView,
  adminMessagesView,
  adminContentView,
  adminMediaView,
  adminSeoView,
  adminReportsView,
  adminUsersView,
  adminActivityView
} from './views/adminMiscViews.js';

class Router {
  constructor() {
    this.appContainer = null;
    this.currentView = null;
    this.routes = [
      // Públicas
      { pattern: /^\/?$/, view: homeView, title: 'OnFire | Protección y Sistemas Contra Incendios · Guayaquil, Ecuador' },
      { pattern: /^\/productos$/, view: productsView, title: 'Catálogo de Productos | OnFire' },
      { pattern: /^\/producto\/([a-zA-Z0-9\-_]+)$/, view: productDetailView, paramKeys: ['id'], title: 'Ficha de Producto | OnFire' },
      { pattern: /^\/soluciones$/, view: solutionsView, title: 'Soluciones para Empresas y Proyectos | OnFire' },
      { pattern: /^\/cotizacion$/, view: quoteView, title: 'Solicitar Cotización | OnFire' },
      { pattern: /^\/servicios$/, view: servicesView, title: 'Servicios Especializados | OnFire' },
      { pattern: /^\/capacitaciones$/, view: trainingsView, title: 'Capacitaciones y Certificaciones | OnFire' },
      { pattern: /^\/nosotros$/, view: aboutView, title: 'Quiénes Somos | OnFire' },
      { pattern: /^\/contacto$/, view: contactView, title: 'Contacto Comercial | OnFire' },
      { pattern: /^\/carrito$/, view: cartView, title: 'Carrito de Compra | OnFire' },
      { pattern: /^\/checkout$/, view: checkoutView, title: 'Finalizar Pedido | OnFire' },
      { pattern: /^\/confirmacion$/, view: confirmationView, title: '¡Pedido Recibido! | OnFire' },

      // Autenticación & Portal Cliente
      { pattern: /^\/login$/, view: loginView, title: 'Acceso a Cuenta | OnFire', standalone: true },
      { pattern: /^\/registro$/, view: registerView, title: 'Registro de Cliente | OnFire', standalone: true },
      { pattern: /^\/cuenta$/, view: customerPortalView, title: 'Portal de Cliente | OnFire', standalone: true, authRequired: true },

      // Administración (SaaS Shell)
      { pattern: /^\/admin$/, view: adminDashboardView, title: 'Panel de Control | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/configuracion-web$/, view: adminWebConfigView, title: 'Configuración Web (CMS) | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/productos$/, view: adminProductsView, title: 'Gestión de Productos | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/cotizaciones$/, view: adminQuotesView, title: 'Pipeline de Cotizaciones | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/pedidos$/, view: adminOrdersView, title: 'Gestión de Pedidos | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/clientes$/, view: adminCustomersView, title: 'Directorio de Clientes | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/inventario$/, view: adminInventoryView, title: 'Inventario y Bodegas | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/capacitaciones$/, view: adminTrainingsView, title: 'Capacitaciones Técnicas | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/integraciones$/, view: adminIntegrationsView, title: 'Integraciones & APIs | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/configuracion$/, view: adminSettingsView, title: 'Configuración General | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/leads$/, view: adminLeadsView, title: 'Contactos y Leads | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/mensajes$/, view: adminMessagesView, title: 'Buzón de Mensajes | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/contenido$/, view: adminContentView, title: 'Artículos Técnicos & Blog | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/medios$/, view: adminMediaView, title: 'Archivos y Medios | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/seo$/, view: adminSeoView, title: 'SEO y Posicionamiento | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/reportes$/, view: adminReportsView, title: 'Reportes y Métricas | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/usuarios$/, view: adminUsersView, title: 'Usuarios y Permisos | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/actividad$/, view: adminActivityView, title: 'Registro de Actividad | OnFire Admin', adminOnly: true }
    ];
  }

  init(containerId = 'app-root') {
    this.appContainer = document.getElementById(containerId);
    window.addEventListener('hashchange', () => this.handleRoute());
    this.handleRoute();
  }

  parseHash() {
    let hash = window.location.hash.slice(1) || '/';
    const [pathWithSlash, queryString] = hash.split('?');
    const path = pathWithSlash.startsWith('/') ? pathWithSlash : '/' + pathWithSlash;

    const queryParams = {};
    if (queryString) {
      const pairs = queryString.split('&');
      for (const pair of pairs) {
        const [k, v] = pair.split('=');
        if (k) queryParams[decodeURIComponent(k)] = decodeURIComponent(v || '');
      }
    }

    return { path, queryParams };
  }

  handleRoute() {
    const { path, queryParams } = this.parseHash();
    const user = store.getCurrentUser();

    // 1. ROUTE GUARD: Admin routes
    if (path.startsWith('/admin')) {
      if (!user || user.role !== 'ADMIN') {
        window.location.hash = `#/login?redirect=${encodeURIComponent(path)}`;
        return;
      }
    }

    // 2. ROUTE GUARD: Customer account
    if (path === '/cuenta' && !user) {
      window.location.hash = `#/login?redirect=/cuenta`;
      return;
    }

    // Match route
    let matchedRoute = null;
    let pathParams = {};

    for (const r of this.routes) {
      const match = path.match(r.pattern);
      if (match) {
        matchedRoute = r;
        if (r.paramKeys) {
          r.paramKeys.forEach((key, idx) => {
            pathParams[key] = match[idx + 1];
          });
        }
        break;
      }
    }

    if (!matchedRoute) {
      matchedRoute = this.routes[0];
    }

    const mergedParams = { ...queryParams, ...pathParams };
    let pageTitle = matchedRoute.title || 'OnFire | Protección Contra Incendios';
    const siteCfg = store.getSiteConfig();
    if (matchedRoute.view === homeView && siteCfg && siteCfg.seo && siteCfg.seo.title) {
      pageTitle = siteCfg.seo.title;
    } else if (matchedRoute.view === productDetailView && mergedParams.id) {
      const prod = store.getProductById(mergedParams.id);
      if (prod && prod.name) {
        pageTitle = `${prod.name} | OnFire`;
      }
    }
    if (siteCfg && siteCfg.seo && siteCfg.seo.description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', siteCfg.seo.description);
    }
    document.title = pageTitle;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', pageTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && siteCfg && siteCfg.seo && siteCfg.seo.description) {
      ogDesc.setAttribute('content', siteCfg.seo.description);
    }
    store.trackPageView(path, pageTitle);
    whatsappWidget.syncVisibility(path);

    const isMaintenanceOn = store.isMaintenanceActive();
    const hasBypass = store.hasMaintenanceBypass(mergedParams);
    const isExemptRoute = path.startsWith('/admin') || path === '/login';

    if (isMaintenanceOn && !hasBypass && !isExemptRoute) {
      document.title = `${(siteCfg.maintenance && siteCfg.maintenance.title) || 'En Mantenimiento'} | OnFire Protect`;
      whatsappWidget.syncVisibility(path);
      this.appContainer.innerHTML = this.renderMaintenanceScreen(siteCfg);
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    // RENDER LOGIC
    if (matchedRoute.adminOnly) {
      // Vista Admin: Layout completo administrado por adminLayout
      const viewHtml = matchedRoute.view.render(mergedParams);
      this.appContainer.innerHTML = `
        <div id="app" class="min-h-screen bg-[#eef1f6]">
          ${viewHtml}
        </div>
      `;
      if (matchedRoute.view.mount) {
        matchedRoute.view.mount(mergedParams);
      }
    } else if (matchedRoute.standalone) {
      // Vista de Login, Registro o Portal Cliente (Slate Claro)
      const viewHtml = matchedRoute.view.render(mergedParams);
      this.appContainer.innerHTML = `
        <div id="app" class="min-h-screen bg-[#eef1f6] text-neutral-900">
          ${viewHtml}
        </div>
      `;
      if (matchedRoute.view.mount) {
        matchedRoute.view.mount(mergedParams);
      }
    } else {
      // Vistas Públicas generales (Header + Content + Footer)
      const headerHtml = headerComponent.render(path);
      const viewHtml = matchedRoute.view.render(mergedParams);
      const footerHtml = footerComponent.render();
      const previewBadgeHtml = (isMaintenanceOn && hasBypass) ? this.renderAdminPreviewPill(user) : '';

      this.appContainer.innerHTML = `
        ${headerHtml}
        <main id="view-content" class="min-h-screen">
          ${viewHtml}
        </main>
        ${footerHtml}
        ${previewBadgeHtml}
      `;

      headerComponent.mount();
      if (matchedRoute.view.mount) {
        matchedRoute.view.mount(mergedParams);
      }
      const exitPreviewBtn = document.getElementById('btn-exit-maint-preview');
      if (exitPreviewBtn) {
        exitPreviewBtn.addEventListener('click', () => {
          store.clearMaintenanceBypass();
          window.history.replaceState(null, '', window.location.pathname + window.location.hash);
          this.handleRoute();
        });
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  renderAdminPreviewPill(user) {
    const isAdmin = user && user.role === 'ADMIN';
    return `
      <div class="fixed bottom-5 left-5 z-40 max-w-xs sm:max-w-sm rounded-2xl bg-neutral-950/95 border border-neutral-800 shadow-2xl px-3.5 py-2.5 flex items-center gap-3 text-[11px] text-neutral-200 backdrop-blur-md">
        <span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0"></span>
        <div class="leading-tight">
          <span class="font-bold text-white block">Modo Mantenimiento activo</span>
          <span class="text-neutral-400 text-[10px]">${isAdmin ? 'Solo visible para Admin/Vista previa' : 'Navegando con enlace de vista previa'}</span>
        </div>
        ${isAdmin ? `
          <a href="#/admin/configuracion" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold shrink-0 transition-colors">
            Configurar
          </a>
        ` : `
          <button type="button" id="btn-exit-maint-preview" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-red-600 text-white font-semibold shrink-0 transition-colors">
            Salir
          </button>
        `}
      </div>
    `;
  }

  renderMaintenanceScreen(siteCfg) {
    const m = (siteCfg && siteCfg.maintenance) || {};
    const title = store.escapeHtml(m.title || 'Sitio en Mantenimiento y Actualización');
    const message = store.escapeHtml(m.message || 'Estamos realizando mejoras técnicas en nuestra plataforma para ofrecerte una mejor experiencia. Muy pronto estaremos completamente en línea.');
    const eta = store.escapeHtml(m.etaText || 'Atención comercial y cotizaciones disponibles por nuestros canales directos.');
    const waPhone = ((siteCfg && siteCfg.whatsapp && siteCfg.whatsapp.phone) || ONFIRE_DATA.company.phoneClean).replace(/[^0-9]/g, '');
    const trustLogos = ONFIRE_DATA.brands.filter(b => b.logo).slice(0, 6);

    return `
      <div class="min-h-screen bg-white text-neutral-900 grid grid-cols-1 lg:grid-cols-12">

        <!-- Left Column: Crisp Editorial Content & Trust Signals (7 cols) -->
        <div class="lg:col-span-7 flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16 lg:py-12">
          <!-- Top Brand Bar -->
          <div class="flex items-center justify-between gap-4">
            <div class="inline-flex items-center gap-2.5">
              <img src="assets/images/logo-emblem.png" alt="OnFire Protect" class="w-9 h-9 object-contain shrink-0" />
              <div class="flex flex-col">
                <span class="text-base font-black text-neutral-900 tracking-tight leading-none">ON <span class="text-red-600">FIRE</span></span>
                <span class="text-[8px] uppercase tracking-[0.26em] font-bold text-neutral-500 mt-0.5">PROTECT</span>
              </div>
            </div>
            <span class="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-neutral-100 border border-neutral-200/80 text-[11px] font-medium text-neutral-700">
              <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
              Mantenimiento programado
            </span>
          </div>

          <!-- Main Copy & Actions -->
          <div class="my-10 lg:my-12 max-w-xl space-y-6">
            <div class="space-y-3">
              <p class="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                Ingeniería y Sistemas Contra Incendios · Ecuador
              </p>
              <h1 class="text-3xl sm:text-[40px] font-extrabold text-neutral-900 tracking-tight leading-[1.12]">
                ${title}
              </h1>
              <p class="text-sm sm:text-[15px] text-neutral-600 leading-relaxed">
                ${message}
              </p>
            </div>

            <!-- Structured Metadata Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-neutral-200/80 text-xs">
              <div>
                <span class="text-neutral-400 font-medium block mb-0.5">Oficina Central Guayaquil</span>
                <span class="text-neutral-900 font-semibold block">${store.escapeHtml(ONFIRE_DATA.company.location)}</span>
                <span class="text-neutral-500 text-[11px]">${store.escapeHtml(ONFIRE_DATA.company.hours)}</span>
              </div>
              <div>
                <span class="text-neutral-400 font-medium block mb-0.5">Estado de Atención</span>
                <span class="text-neutral-900 font-semibold block">Canales directos operativos</span>
                <span class="text-neutral-500 text-[11px]">${eta}</span>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a href="https://wa.me/${waPhone}?text=${encodeURIComponent('Hola OnFire Protect, me comunico desde su sitio web en mantenimiento.')}" target="_blank" rel="noopener noreferrer" class="px-5 py-3 rounded-xl bg-neutral-900 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors inline-flex items-center justify-center gap-2">
                <svg class="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2z"/></svg>
                <span>WhatsApp ${store.escapeHtml(ONFIRE_DATA.company.phone)}</span>
              </a>
              <a href="mailto:${store.escapeHtml(ONFIRE_DATA.company.email)}" class="px-5 py-3 rounded-xl bg-white hover:bg-neutral-50 border border-neutral-200 hover:border-neutral-300 text-neutral-800 font-semibold text-xs transition-colors inline-flex items-center justify-center gap-2">
                <svg class="w-4 h-4 text-neutral-500 shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                <span>${store.escapeHtml(ONFIRE_DATA.company.email)}</span>
              </a>
            </div>
          </div>

          <!-- Partner Credibility Logos Strip -->
          <div class="pt-6 border-t border-neutral-100 space-y-3">
            <span class="text-[10px] font-bold uppercase tracking-widest text-neutral-400 block">
              Marcas &amp; Tecnologías Certificadas EN 54 / NFPA 72
            </span>
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-3 items-center">
              ${trustLogos.map(b => `
                <div class="h-9 px-2 rounded-lg bg-[#f8fafc] border border-neutral-200/70 flex items-center justify-center">
                  <img src="${b.logo}" alt="${store.escapeHtml(b.name)}" class="max-h-5 max-w-full w-auto object-contain grayscale opacity-80" />
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Right Column: Architectural Status & Hardware Anchor (5 cols) -->
        <div class="lg:col-span-5 bg-[#0b0e14] text-white border-t lg:border-t-0 lg:border-l border-neutral-800/80 flex flex-col justify-between px-6 py-8 sm:px-10 lg:px-12 lg:py-12">
          <div class="flex items-center justify-between text-[11px] text-neutral-400">
            <span class="font-mono uppercase tracking-wider">OnFire · Guayaquil</span>
            <a href="https://www.google.com/maps/search/?api=1&query=Av.+Costanera+C.C.+San+Antonio%2C+Guayaquil%2C+Ecuador" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">
              Ver ubicación ↗
            </a>
          </div>

          <!-- Clean Hardware + Operational Card -->
          <div class="my-8 space-y-4">
            <div class="rounded-2xl bg-[#131722] border border-white/10 p-6 space-y-5">
              <div class="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <span class="text-[10px] font-semibold uppercase tracking-wider text-neutral-400 block">Equipamiento Certificado</span>
                  <span class="text-sm font-bold text-white">Detección, Alarma y Supresión</span>
                </div>
                <img src="assets/images/logo-emblem-dark.png" alt="OnFire" class="w-8 h-8 object-contain shrink-0" />
              </div>

              <div class="rounded-xl bg-white p-5 flex items-center justify-center">
                <img src="assets/images/prod-cad-150-mini.svg" alt="Central de Detección Detnov EN 54" class="h-32 w-auto object-contain" />
              </div>

              <div class="space-y-2.5 text-xs pt-1">
                <div class="flex items-center justify-between py-1.5 border-b border-white/5">
                  <span class="text-neutral-400">Cotizaciones de proyecto</span>
                  <span class="text-emerald-400 font-semibold flex items-center gap-1.5">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    Atención activa
                  </span>
                </div>
                <div class="flex items-center justify-between py-1.5 border-b border-white/5">
                  <span class="text-neutral-400">Asesoría técnica EN 54 / NFPA</span>
                  <span class="text-neutral-200 font-medium">Guayaquil y nacional</span>
                </div>
                <div class="flex items-center justify-between py-1.5">
                  <span class="text-neutral-400">Despacho y soporte</span>
                  <span class="text-neutral-200 font-medium">${store.escapeHtml(ONFIRE_DATA.company.email)}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Discreet Admin Access Footer -->
          <div class="pt-5 border-t border-white/10 flex items-center justify-between text-[11px] text-neutral-500">
            <span>© ${new Date().getFullYear()} OnFire Protect Ecuador</span>
            <a href="#/login" class="text-neutral-400 hover:text-white font-medium transition-colors">
              Acceso Administrador →
            </a>
          </div>
        </div>

      </div>
    `;
  }
}

export const router = new Router();
