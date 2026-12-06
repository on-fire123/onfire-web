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
    const message = store.escapeHtml(m.message || 'Estamos realizando mejoras técnicas en nuestra plataforma. Muy pronto estaremos completamente en línea.');
    const eta = store.escapeHtml(m.etaText || 'Atención comercial y cotizaciones disponibles por nuestros canales directos.');
    const waPhone = ((siteCfg && siteCfg.whatsapp && siteCfg.whatsapp.phone) || ONFIRE_DATA.company.phoneClean).replace(/[^0-9]/g, '');

    return `
      <div class="min-h-screen bg-[#07090e] text-white flex flex-col justify-between px-4 py-8 sm:px-6 relative overflow-hidden">
        <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(239,68,68,0.14),transparent)] pointer-events-none"></div>

        <header class="relative max-w-4xl w-full mx-auto flex items-center justify-between">
          <div class="inline-flex items-center gap-2.5">
            <img src="assets/images/logo-emblem-dark.png" alt="OnFire Protect" class="w-10 h-10 object-contain shrink-0" />
            <div class="flex flex-col">
              <span class="text-lg font-black text-white tracking-tight leading-none">ON <span class="text-red-500">FIRE</span></span>
              <span class="text-[8px] uppercase tracking-[0.26em] font-bold text-neutral-400 mt-0.5">PROTECT</span>
            </div>
          </div>
          <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-medium text-neutral-300">
            <span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            En actualización
          </span>
        </header>

        <main class="relative max-w-xl w-full mx-auto my-12 text-center space-y-6">
          <div class="mx-auto w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center">
            <img src="assets/images/logo-emblem-dark.png" alt="OnFire Protect" class="w-9 h-9 object-contain" />
          </div>

          <div class="space-y-3">
            <h1 class="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              ${title}
            </h1>
            <p class="text-sm sm:text-base text-neutral-300 leading-relaxed">
              ${message}
            </p>
          </div>

          <!-- Subtle Animated Loading Indicator -->
          <div class="max-w-xs mx-auto space-y-2 pt-1">
            <div class="h-1.5 w-full rounded-full bg-neutral-800 overflow-hidden">
              <div class="h-full w-2/3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 animate-pulse"></div>
            </div>
            <p class="text-[11px] text-neutral-400">${eta}</p>
          </div>

          <div class="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a href="https://wa.me/${waPhone}?text=${encodeURIComponent('Hola OnFire Protect, necesito información comercial.')}" target="_blank" rel="noopener noreferrer" class="w-full sm:w-auto px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors inline-flex items-center justify-center gap-2">
              <span>WhatsApp ${store.escapeHtml(ONFIRE_DATA.company.phone)}</span>
            </a>
            <a href="mailto:${store.escapeHtml(ONFIRE_DATA.company.email)}" class="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-white font-semibold text-xs transition-colors inline-flex items-center justify-center gap-2">
              <span>${store.escapeHtml(ONFIRE_DATA.company.email)}</span>
            </a>
          </div>
        </main>

        <footer class="relative max-w-4xl w-full mx-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-neutral-500">
          <span>${store.escapeHtml(ONFIRE_DATA.company.location)}</span>
          <a href="#/login" class="text-neutral-400 hover:text-white font-medium transition-colors">
            Acceso Administrador →
          </a>
        </footer>
      </div>
    `;
  }
}

export const router = new Router();
