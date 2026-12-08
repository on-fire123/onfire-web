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
    this.initScrollTopButton();
    window.addEventListener('hashchange', () => this.handleRoute());
    this.handleRoute();
  }

  initScrollTopButton() {
    if (typeof document === 'undefined' || document.getElementById('onfire-scroll-top-btn')) return;

    const btn = document.createElement('button');
    btn.id = 'onfire-scroll-top-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Regresar arriba');
    btn.title = 'Regresar arriba';
    btn.className = 'hidden fixed bottom-24 right-6 z-30 w-10 h-10 rounded-xl bg-white/95 hover:bg-neutral-950 text-neutral-800 hover:text-white border border-neutral-300/80 shadow-lg backdrop-blur-md items-center justify-center transition-all duration-200 cursor-pointer';
    btn.innerHTML = `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7"/></svg>`;

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.body.appendChild(btn);

    const updateBtn = () => {
      const { path } = this.parseHash();
      const isPublic = !path.startsWith('/admin') && path !== '/login' && path !== '/registro';
      const isMaintenanceBlocked = store.isMaintenanceActive() && !store.hasMaintenanceBypass() && isPublic;
      const waBtn = document.getElementById('wa-toggle-btn');
      const waPillVisible = waBtn && !waBtn.classList.contains('hidden') && !waBtn.closest('#onfire-whatsapp-widget')?.classList.contains('hidden');

      btn.classList.toggle('bottom-24', Boolean(waPillVisible));
      btn.classList.toggle('bottom-6', !waPillVisible);

      if (isPublic && !isMaintenanceBlocked && window.scrollY > 300) {
        btn.classList.remove('hidden');
        btn.classList.add('inline-flex');
      } else {
        btn.classList.add('hidden');
        btn.classList.remove('inline-flex');
      }
    };

    this._updateScrollTopBtn = updateBtn;
    window.addEventListener('scroll', updateBtn, { passive: true });
    updateBtn();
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
      footerComponent.mount();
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
    if (this._updateScrollTopBtn) this._updateScrollTopBtn();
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
    const priorityBrands = ['Bosch', 'Securiton', 'Detnov', 'Apollo', 'Hochiki', 'Kidde'];
    const trustLogos = priorityBrands
      .map(name => ONFIRE_DATA.brands.find(b => b.name === name))
      .filter(Boolean);

    return `
      <div class="min-h-screen bg-[#fcfcfd] text-neutral-900 flex flex-col justify-between border-t-[3px] border-red-600">

        <!-- Architectural Top Bar -->
        <header class="w-full border-b border-neutral-200/90 bg-white">
          <div class="max-w-5xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-4">
            <div class="inline-flex items-center gap-3">
              <img src="assets/images/logo-emblem.png" alt="OnFire Protect" class="w-8 h-8 object-contain shrink-0" />
              <div class="flex flex-col">
                <span class="text-[15px] font-black text-neutral-950 tracking-tight leading-none">ON <span class="text-red-600">FIRE</span></span>
                <span class="text-[8px] uppercase tracking-[0.26em] font-bold text-neutral-500 mt-0.5">PROTECT</span>
              </div>
            </div>
          </div>
        </header>

        <!-- Main Swiss Editorial Body -->
        <main class="w-full max-w-5xl mx-auto px-6 sm:px-10 py-6 sm:py-8 space-y-7">

          <!-- Hero Notice -->
          <section class="max-w-3xl">
            <div class="inline-flex items-center gap-2.5 text-xs font-medium text-neutral-500 mb-3">
              <span class="w-2 h-2 bg-red-600 inline-block shrink-0"></span>
              <span>Aviso de actualización técnica</span>
            </div>

            <h1 class="text-3xl sm:text-[42px] font-extrabold text-neutral-950 tracking-[-0.03em] leading-[1.06]">
              ${title}
            </h1>

            <p class="mt-3 text-sm sm:text-base text-neutral-600 leading-[1.6] max-w-2xl font-normal">
              ${message}
            </p>

            <div class="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a href="https://wa.me/${waPhone}?text=${encodeURIComponent('Hola OnFire Protect, me comunico desde su sitio web en mantenimiento.')}" target="_blank" rel="noopener noreferrer" class="px-5 py-3 rounded-md bg-neutral-950 hover:bg-neutral-800 text-white font-semibold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2.5">
                <svg class="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 00-8.44 15.08L2.05 22l5.06-1.33A9.91 9.91 0 1012.04 2zm0 18.08a8.18 8.18 0 01-4.17-1.14l-.3-.18-3.09.81.82-3.01-.19-.31a8.18 8.18 0 1115.11-4.35 8.19 8.19 0 01-8.18 8.18zm4.48-6.13c-.24-.12-1.45-.72-1.67-.8-.23-.08-.39-.12-.55.12-.17.24-.64.8-.78.96-.14.17-.29.19-.53.07-.25-.12-1.03-.38-1.97-1.22-.73-.65-1.22-1.45-1.36-1.7-.14-.24-.01-.37.11-.5.11-.11.24-.28.37-.43.12-.14.16-.24.24-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.24-.86.84-.86 2.04 0 1.21.88 2.38 1 2.54.13.17 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.54.1.47-.07 1.45-.59 1.66-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.47-.29z"/></svg>
                <span>Escribir por WhatsApp</span>
              </a>
              <a href="mailto:${store.escapeHtml(ONFIRE_DATA.company.email)}" class="px-5 py-3 rounded-md bg-white hover:bg-neutral-50 border border-neutral-300 hover:border-neutral-400 text-neutral-900 font-medium text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2.5">
                <svg class="w-4 h-4 text-neutral-500 shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                <span>${store.escapeHtml(ONFIRE_DATA.company.email)}</span>
              </a>
            </div>
          </section>

          <!-- 3-Column Architectural Hairline Ledger -->
          <section class="border-y border-neutral-200 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-200">
            <div class="py-5 md:pr-8">
              <p class="text-xs font-medium text-neutral-400 mb-1">Oficina matriz</p>
              <p class="text-sm font-semibold text-neutral-900 leading-snug">Mucho Lote 2, C.C. San Antonio Local 29</p>
              <p class="text-xs text-neutral-500 mt-0.5">Av. Costanera · Guayaquil, Ecuador</p>
              <a href="https://www.google.com/maps/search/?api=1&query=Av.+Costanera+C.C.+San+Antonio%2C+Guayaquil%2C+Ecuador" target="_blank" rel="noopener noreferrer" class="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700 underline underline-offset-4 decoration-red-600/30 hover:decoration-red-600 transition-colors">
                <span>Abrir en Google Maps</span>
              </a>
            </div>

            <div class="py-5 md:px-8">
              <p class="text-xs font-medium text-neutral-400 mb-1">Horario de atención</p>
              <p class="text-sm font-semibold text-neutral-900 leading-snug">${store.escapeHtml(ONFIRE_DATA.company.hours)}</p>
              <p class="text-xs text-neutral-500 mt-0.5">Asesoría en proyectos y suministro</p>
            </div>

            <div class="py-5 md:pl-8">
              <p class="text-xs font-medium text-neutral-400 mb-1">Canales operativos</p>
              <p class="text-sm font-semibold text-neutral-900 leading-snug">Cotizaciones y soporte técnico</p>
              <p class="text-xs text-neutral-500 mt-0.5 leading-relaxed">${eta}</p>
            </div>
          </section>

          <!-- Unboxed Certified Partner Logos -->
          <section class="space-y-3.5">
            <p class="text-xs font-medium text-neutral-500">
              Respaldo en sistemas certificados EN 54 y NFPA 72
            </p>
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-x-8 gap-y-4 items-center">
              ${trustLogos.map(b => `
                <div class="flex items-center justify-start sm:justify-center h-9">
                  <img src="${b.logo}" alt="${store.escapeHtml(b.name)}" class="max-h-6 sm:max-h-7 w-auto max-w-full object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-200" />
                </div>
              `).join('')}
            </div>
          </section>

        </main>

        <!-- Minimal Corporate Footer -->
        <footer class="w-full border-t border-neutral-200/90 bg-white">
          <div class="max-w-5xl mx-auto px-6 sm:px-10 py-4 flex items-center justify-between text-xs text-neutral-500">
            <span>© ${new Date().getFullYear()} OnFire Protect Ecuador. Todos los derechos reservados.</span>
          </div>
        </footer>

      </div>
    `;
  }
}

export const router = new Router();
