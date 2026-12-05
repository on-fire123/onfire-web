/**
 * ONFIRE - ENRUTADOR CLIENT-SIDE BASADO EN HASH (#/) CON CONTROL DE ROLES
 * Gestiona rutas públicas, portal de clientes y panel administrativo con guards de seguridad.
 */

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

      this.appContainer.innerHTML = `
        ${headerHtml}
        <main id="view-content" class="min-h-screen">
          ${viewHtml}
        </main>
        ${footerHtml}
      `;

      headerComponent.mount();
      if (matchedRoute.view.mount) {
        matchedRoute.view.mount(mergedParams);
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

export const router = new Router();
