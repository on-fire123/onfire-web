/**
 * ONFIRE - LAYOUT PRINCIPAL DEL DASHBOARD ADMINISTRATIVO
 * Diseño SaaS estilo Figma: Sidebar oscuro colapsable (expandido / rail de íconos),
 * submenú acordeón con línea guía para Sitio Web/CMS, drawer móvil y Topbar limpia.
 */

import { store } from '../store.js';
import { toast } from '../components/toast.js';

const SVG_PATHS = {
  dashboard: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>',
  orders: '<path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>',
  products: '<path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>',
  inventory: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>',
  quotes: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
  customers: '<path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
  leads: '<path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>',
  messages: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>',
  trainings: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>',
  blog: '<path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>',
  media: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>',
  web: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/>',
  seo: '<path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
  reports: '<path stroke-linecap="round" stroke-linejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/>',
  users: '<path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>',
  integrations: '<path stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>',
  activity: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>',
  settings: '<path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>',
  globe: '<path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9"/>',
  plus: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/>',
  download: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>',
  upload: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/>',
  edit: '<path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>',
  trash: '<path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>',
  eye: '<path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>',
  chat: '<path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>',
  refresh: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>',
  check: '<path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>',
  alert: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
  shield: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>',
  'credit-card': '<path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>',
  building: '<path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>',
  document: '<path stroke-linecap="round" stroke-linejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>',
  paperclip: '<path stroke-linecap="round" stroke-linejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"/>',
  printer: '<path stroke-linecap="round" stroke-linejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/>',
  bell: '<path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>',
  copy: '<path stroke-linecap="round" stroke-linejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>',
  send: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>',
  location: '<path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>',
  monitor: '<path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>',
  tablet: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>',
  smartphone: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>',
  megaphone: '<path stroke-linecap="round" stroke-linejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/>',
  'chevron-right': '<path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>',
  'chevron-down': '<path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>',
  menu: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>',
  logout: '<path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>'
};

export function adminIcon(name, className = 'w-4 h-4') {
  const path = SVG_PATHS[name] || SVG_PATHS.dashboard;
  return `<svg class="${className} shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24">${path}</svg>`;
}

const SIDEBAR_COLLAPSE_KEY = 'onfire_admin_sidebar_collapsed';

export const adminLayout = {
  isCollapsed() {
    try {
      return localStorage.getItem(SIDEBAR_COLLAPSE_KEY) === '1';
    } catch {
      return false;
    }
  },

  render(contentHtml, activeSection = 'dashboard') {
    const user = store.getCurrentUser();
    const ordersCount = store.getOrders().length;
    const quotesCount = store.getQuotes().length;
    const recentNotifs = store.getActivity().slice(0, 4);
    const unreadMsgsCount = store.getMessages().filter(m => m.unread).length;
    const newLeadsCount = store.getLeads().filter(l => (l.status || 'Nuevo') === 'Nuevo').length;
    const pendingQuotesCount = store.getQuotes().filter(q => (q.stage || 'nueva') === 'nueva').length;
    const lowStockCount = store.getProducts().filter(p => (p.stock !== undefined ? p.stock : 20) <= 5).length;
    const followUpsList = store.getUpcomingFollowUps();
    const overdueFollowUps = followUpsList.filter(f => f.isOverdue).length;
    const myAssignments = store.getMyAssignments();

    const alertItems = [
      myAssignments.length > 0 ? {
        label: `👤 ${myAssignments.length} solicitud(es) asignada(s) a ti`,
        href: myAssignments[0].href,
        tone: 'text-neutral-900'
      } : null,
      followUpsList.length > 0 ? {
        label: overdueFollowUps > 0
          ? `${overdueFollowUps} seguimiento(s) vencido(s) · ${followUpsList.length} total`
          : `${followUpsList.length} recordatorio(s) de seguimiento programado(s)`,
        href: followUpsList[0].href,
        tone: overdueFollowUps > 0 ? 'text-red-600' : 'text-blue-600'
      } : null,
      unreadMsgsCount > 0 ? { label: `${unreadMsgsCount} mensaje(s) sin leer`, href: '#/admin/mensajes', tone: 'text-red-600' } : null,
      newLeadsCount > 0 ? { label: `${newLeadsCount} lead(s) nuevo(s) por contactar`, href: '#/admin/leads', tone: 'text-amber-600' } : null,
      pendingQuotesCount > 0 ? { label: `${pendingQuotesCount} cotización(es) nuevas en Kanban`, href: '#/admin/cotizaciones', tone: 'text-blue-600' } : null,
      lowStockCount > 0 ? { label: `${lowStockCount} producto(s) con stock bajo (≤5)`, href: '#/admin/inventario', tone: 'text-orange-600' } : null
    ].filter(Boolean);
    const hasUnreadAlerts = alertItems.length > 0;
    const collapsed = this.isCollapsed();

    const webSubItems = [
      { id: 'configuracion-web', label: 'Configuración Web (CMS)', path: '/admin/configuracion-web' },
      { id: 'seo', label: 'SEO & Metadatos', path: '/admin/seo' },
      { id: 'contenido', label: 'Blog / Técnico', path: '/admin/contenido' },
      { id: 'medios', label: 'Archivos & Medios', path: '/admin/medios' }
    ];
    const isWebGroupActive = webSubItems.some(s => s.id === activeSection);

    const primaryItems = [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', path: '/admin' },
      { id: 'pedidos', label: 'Pedidos', icon: 'orders', path: '/admin/pedidos', badge: ordersCount > 0 ? String(ordersCount) : null },
      { id: 'productos', label: 'Productos', icon: 'products', path: '/admin/productos' },
      { id: 'inventario', label: 'Inventario', icon: 'inventory', path: '/admin/inventario', badge: lowStockCount > 0 ? String(lowStockCount) : null, badgeAccent: lowStockCount > 0 },
      { id: 'cotizaciones', label: 'Cotizaciones', icon: 'quotes', path: '/admin/cotizaciones', badge: quotesCount > 0 ? String(quotesCount) : null, badgeAccent: true }
    ];

    const crmItems = [
      { id: 'clientes', label: 'Clientes', icon: 'customers', path: '/admin/clientes' },
      { id: 'leads', label: 'Contactos / Leads', icon: 'leads', path: '/admin/leads', badge: newLeadsCount > 0 ? String(newLeadsCount) : null, badgeAccent: true },
      { id: 'mensajes', label: 'Mensajes', icon: 'messages', path: '/admin/mensajes', badge: unreadMsgsCount > 0 ? String(unreadMsgsCount) : null, badgeAccent: true },
      { id: 'capacitaciones', label: 'Capacitaciones', icon: 'trainings', path: '/admin/capacitaciones' }
    ];

    const systemItems = [
      { id: 'integraciones', label: 'Integraciones', icon: 'integrations', path: '/admin/integraciones' },
      { id: 'reportes', label: 'Reportes', icon: 'reports', path: '/admin/reportes' },
      { id: 'usuarios', label: 'Usuarios', icon: 'users', path: '/admin/usuarios' },
      { id: 'actividad', label: 'Actividad', icon: 'activity', path: '/admin/actividad' },
      { id: 'configuracion', label: 'Configuración', icon: 'settings', path: '/admin/configuracion' }
    ];

    const renderNavLink = (item) => {
      const isActive = activeSection === item.id;
      return `
        <a href="#${item.path}" title="${item.label}" class="admin-nav-item relative flex items-center ${collapsed ? 'lg:justify-center' : 'justify-between'} px-3 py-2.5 rounded-xl font-medium transition-all ${
          isActive
            ? 'bg-red-600 text-white font-semibold shadow-sm'
            : 'text-neutral-300 hover:bg-white/[0.06] hover:text-white'
        }">
          <div class="flex items-center gap-3 min-w-0">
            ${adminIcon(item.icon, 'w-4 h-4')}
            <span class="sidebar-label truncate ${collapsed ? 'lg:hidden' : ''}">${item.label}</span>
          </div>
          ${item.badge ? `
            <span class="nav-badge ${collapsed ? 'lg:absolute lg:top-1 lg:right-1 lg:px-1 lg:text-[9px]' : ''} px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
              isActive
                ? 'bg-white/20 text-white'
                : item.badgeAccent
                ? 'bg-amber-500/20 text-amber-300'
                : 'bg-white/[0.09] text-neutral-300'
            }">${item.badge}</span>
          ` : (isActive ? `<span class="sidebar-label ${collapsed ? 'lg:hidden' : ''}">${adminIcon('chevron-right', 'w-3.5 h-3.5 opacity-80')}</span>` : '')}
        </a>
      `;
    };

    return `
      <div class="min-h-screen bg-[#f4f6f9] text-neutral-900 flex flex-col lg:flex-row antialiased selection:bg-red-500 selection:text-white">

        <!-- Mobile Drawer Backdrop -->
        <div id="admin-mobile-backdrop" class="hidden fixed inset-0 bg-black/55 backdrop-blur-[1px] z-30 lg:hidden"></div>

        <!-- SIDEBAR IZQUIERDO (Figma Fazil-inspired: dark, collapsible icon rail, mobile slide-out drawer) -->
        <aside id="admin-sidebar" class="fixed inset-y-0 left-0 z-40 w-64 ${collapsed ? 'lg:w-[74px]' : 'lg:w-64'} bg-[#14161a] text-neutral-300 border-r border-white/[0.07] flex flex-col flex-shrink-0 transform -translate-x-full lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen transition-all duration-200">

          <!-- Brand Header + Collapse Toggle -->
          <div class="h-16 px-4 border-b border-white/[0.06] flex items-center ${collapsed ? 'lg:justify-center' : 'justify-between'} gap-2">
            <a href="#/admin" class="flex items-center gap-2.5 min-w-0 ${collapsed ? 'lg:hidden' : ''}">
              <img src="assets/images/logo-emblem-dark.png" alt="OnFire Protect" class="w-8 h-8 object-contain shrink-0" />
              <div class="sidebar-label min-w-0">
                <span class="text-base font-extrabold text-white tracking-tight block leading-none">ON <span class="text-red-500">FIRE</span></span>
                <span class="text-[10px] font-medium text-neutral-500 block mt-0.5">Consola Admin</span>
              </div>
            </a>

            <button id="admin-sidebar-collapse-btn" type="button" class="w-8 h-8 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] flex items-center justify-center text-neutral-300 hover:text-white transition-colors shrink-0" title="Colapsar / Expandir menú">
              ${adminIcon('menu', 'w-4 h-4')}
            </button>
          </div>

          <!-- Navigation Links -->
          <nav id="admin-nav-links" class="flex-1 overflow-y-auto px-3 py-3 pb-5 space-y-3.5 text-xs">
            <div class="space-y-0.5">
              ${primaryItems.map(renderNavLink).join('')}
            </div>

            <div class="space-y-0.5">
              <span class="sidebar-label ${collapsed ? 'lg:hidden' : ''} text-[10px] font-semibold uppercase tracking-wider text-neutral-500 px-3 block pb-1">Clientes &amp; Formación</span>
              ${crmItems.map(renderNavLink).join('')}
            </div>

            <!-- Accordion Group: Sitio Web & CMS (Vertical Tree Connector) -->
            <div class="space-y-0.5">
              <span class="sidebar-label ${collapsed ? 'lg:hidden' : ''} text-[10px] font-semibold uppercase tracking-wider text-neutral-500 px-3 block pb-1">Sitio Web</span>
              <button type="button" id="admin-web-group-btn" title="Sitio Web &amp; CMS" class="admin-nav-item w-full flex items-center ${collapsed ? 'lg:justify-center' : 'justify-between'} px-3 py-2.5 rounded-xl font-medium transition-all ${
                isWebGroupActive
                  ? 'bg-white/[0.08] text-white font-semibold'
                  : 'text-neutral-300 hover:bg-white/[0.06] hover:text-white'
              }">
                <div class="flex items-center gap-3 min-w-0">
                  <span class="${isWebGroupActive ? 'text-red-400' : 'text-neutral-400'}">${adminIcon('web', 'w-4 h-4')}</span>
                  <span class="sidebar-label truncate ${collapsed ? 'lg:hidden' : ''}">Sitio Web (CMS)</span>
                </div>
                <span id="admin-web-chevron" class="sidebar-label ${collapsed ? 'lg:hidden' : ''} text-neutral-400 transition-transform duration-200 ${isWebGroupActive ? 'rotate-180' : ''}">
                  ${adminIcon('chevron-down', 'w-3.5 h-3.5')}
                </span>
              </button>

              <div id="admin-web-submenu" class="sidebar-label ${collapsed ? 'lg:hidden' : ''} ${isWebGroupActive ? '' : 'hidden'} ml-5 mt-1 pl-4 border-l border-white/15 space-y-1">
                ${webSubItems.map(sub => {
                  const subActive = activeSection === sub.id;
                  return `
                    <a href="#${sub.path}" class="relative flex items-center py-1.5 text-xs transition-colors ${subActive ? 'font-semibold text-white' : 'text-neutral-400 hover:text-white'}">
                      <span class="rounded-full ring-4 ring-[#14161a] absolute ${subActive ? 'w-2 h-2 bg-red-500 -left-[21px]' : 'w-1.5 h-1.5 bg-neutral-600 -left-[20px]'}"></span>
                      <span class="truncate">${sub.label}</span>
                    </a>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="space-y-0.5">
              <span class="sidebar-label ${collapsed ? 'lg:hidden' : ''} text-[10px] font-semibold uppercase tracking-wider text-neutral-500 px-3 block pb-1">Sistema</span>
              ${systemItems.map(renderNavLink).join('')}
            </div>
          </nav>

          <!-- Sidebar Footer: User Profile & Logout -->
          <div class="p-3 border-t border-white/[0.06]">
            <div class="flex items-center ${collapsed ? 'lg:justify-center' : 'justify-between'} p-2 rounded-xl bg-white/[0.04] border border-white/[0.06]">
              <div class="flex items-center gap-2.5 min-w-0 ${collapsed ? 'lg:hidden' : ''}">
                <div class="w-8 h-8 rounded-lg bg-red-600/20 text-red-400 border border-red-500/30 flex items-center justify-center font-bold text-xs shrink-0">
                  ${user ? user.avatar : 'AD'}
                </div>
                <div class="sidebar-label min-w-0">
                  <span class="text-xs font-semibold text-white block truncate">${user ? user.name : 'Administrador'}</span>
                  <span class="text-[10px] text-neutral-500 block truncate">${user ? user.roleTitle : 'Admin'}</span>
                </div>
              </div>
              <button id="admin-sidebar-logout" class="p-1.5 rounded-lg text-neutral-400 hover:text-red-400 hover:bg-white/[0.06] transition-colors shrink-0" title="Cerrar sesión">
                ${adminIcon('logout', 'w-4 h-4')}
              </button>
            </div>
          </div>
        </aside>

        <!-- MAIN AREA -->
        <div class="flex-1 flex flex-col min-w-0 bg-[#f4f6f9]">

          <!-- TOPBAR ADMIN (Responsive) -->
          <header class="h-16 bg-white border-b border-neutral-200/80 px-4 sm:px-8 flex items-center justify-between gap-3 sticky top-0 z-20">
            <div class="flex items-center gap-2.5 flex-1 min-w-0">
              <button id="admin-mobile-open-btn" type="button" class="lg:hidden p-2 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200/70 border border-neutral-200 text-neutral-700 shrink-0" aria-label="Abrir menú">
                ${adminIcon('menu', 'w-4 h-4')}
              </button>

              <!-- Global Search Bar -->
              <div class="flex-1 max-w-md relative hidden sm:block">
                <input type="text" id="admin-global-search" autocomplete="off" placeholder="Buscar pedidos, cotizaciones, clientes, leads, SKU..." class="w-full text-xs pl-9 pr-4 py-2 rounded-xl bg-[#f4f5f7] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500 transition-colors" />
                <span class="text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2">${adminIcon('seo', 'w-4 h-4')}</span>
                <div id="admin-global-search-results" class="hidden absolute left-0 right-0 top-full mt-1.5 bg-white border border-neutral-200 rounded-2xl shadow-xl p-2 z-50 max-h-80 overflow-y-auto space-y-1 text-xs"></div>
              </div>
            </div>

            <!-- Right Controls -->
            <div class="flex items-center gap-2 sm:gap-3 ml-auto">
              <a href="#/" target="_blank" class="px-3 py-1.5 rounded-xl bg-white hover:bg-[#f4f5f7] border border-neutral-200 text-neutral-700 hover:text-neutral-900 font-semibold text-xs inline-flex items-center gap-1.5 transition-colors">
                ${adminIcon('globe', 'w-3.5 h-3.5 text-neutral-500')}
                <span class="hidden sm:inline">Ver sitio</span>
              </a>

              <!-- Notifications Bell -->
              <div class="relative">
                <button id="admin-notif-btn" class="p-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200/70 border border-neutral-200 text-neutral-600 hover:text-neutral-900 relative transition-colors" title="Notificaciones">
                  ${adminIcon('bell', 'w-4 h-4')}
                  ${hasUnreadAlerts ? `<span class="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-white"></span>` : ''}
                </button>

                <div id="admin-notif-dropdown" class="hidden absolute right-0 mt-2 w-80 rounded-2xl bg-white border border-neutral-200 shadow-xl p-3 z-50 space-y-2.5">
                  <div class="flex items-center justify-between pb-2 border-b border-neutral-100 text-xs">
                    <span class="font-bold text-neutral-900">Alertas y Actividad</span>
                    <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${hasUnreadAlerts ? 'bg-red-50 text-red-700' : 'bg-neutral-100 text-neutral-500'}">${alertItems.length} pendiente(s)</span>
                  </div>
                  ${alertItems.length > 0 ? `
                    <div class="space-y-1 text-xs">
                      ${alertItems.map(al => `
                        <a href="${al.href}" class="block p-2 rounded-xl bg-red-50/40 hover:bg-neutral-100 border border-neutral-200/70 transition-colors">
                          <span class="${al.tone} font-bold text-[11px] block">${al.label} →</span>
                        </a>
                      `).join('')}
                    </div>
                  ` : ''}
                  <div class="space-y-1.5 text-xs">
                    ${recentNotifs.length > 0 ? recentNotifs.map(n => `
                      <div class="p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200/70">
                        <span class="text-neutral-900 font-bold block text-[11px]">${store.escapeHtml(n.admin)} · <span class="text-neutral-400 font-normal">${store.escapeHtml(n.date)}</span></span>
                        <span class="text-neutral-600 text-[11px] block mt-0.5">${store.escapeHtml(n.action)}</span>
                      </div>
                    `).join('') : `
                      <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200/70 text-center text-neutral-500 text-[11px]">
                        No hay notificaciones recientes.
                      </div>
                    `}
                  </div>
                </div>
              </div>

              <!-- Action: + Nuevo Dropdown -->
              <div class="relative">
                <button id="admin-quick-add-btn" class="px-3.5 py-1.5 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-semibold text-xs shadow-xs inline-flex items-center gap-1.5 transition-colors">
                  ${adminIcon('plus', 'w-3.5 h-3.5')}
                  <span>Nuevo</span>
                </button>

                <div id="admin-quick-add-menu" class="hidden absolute right-0 mt-2 w-52 rounded-2xl bg-white border border-neutral-200 shadow-xl p-1.5 z-50 space-y-0.5 text-xs">
                  <a href="#/admin/productos?action=new" class="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#f4f5f7] text-neutral-700 hover:text-neutral-900 font-medium">
                    <span class="text-neutral-500">${adminIcon('products', 'w-4 h-4')}</span><span>Nuevo producto</span>
                  </a>
                  <a href="#/admin/cotizaciones?action=new" class="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#f4f5f7] text-neutral-700 hover:text-neutral-900 font-medium">
                    <span class="text-neutral-500">${adminIcon('quotes', 'w-4 h-4')}</span><span>Nueva cotización</span>
                  </a>
                  <a href="#/admin/leads?action=new" class="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#f4f5f7] text-neutral-700 hover:text-neutral-900 font-medium">
                    <span class="text-neutral-500">${adminIcon('leads', 'w-4 h-4')}</span><span>Nuevo lead</span>
                  </a>
                  <a href="#/admin/clientes?action=new" class="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#f4f5f7] text-neutral-700 hover:text-neutral-900 font-medium">
                    <span class="text-neutral-500">${adminIcon('customers', 'w-4 h-4')}</span><span>Nuevo cliente</span>
                  </a>
                  <a href="#/admin/capacitaciones?action=new" class="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#f4f5f7] text-neutral-700 hover:text-neutral-900 font-medium">
                    <span class="text-neutral-500">${adminIcon('trainings', 'w-4 h-4')}</span><span>Nueva capacitación</span>
                  </a>
                  <a href="#/admin/contenido?action=new" class="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#f4f5f7] text-neutral-700 hover:text-neutral-900 font-medium">
                    <span class="text-neutral-500">${adminIcon('blog', 'w-4 h-4')}</span><span>Nuevo artículo</span>
                  </a>
                  <a href="#/admin/usuarios?action=new" class="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#f4f5f7] text-neutral-700 hover:text-neutral-900 font-medium">
                    <span class="text-neutral-500">${adminIcon('users', 'w-4 h-4')}</span><span>Nuevo usuario</span>
                  </a>
                </div>
              </div>
            </div>
          </header>

          <!-- MAIN CONTENT WRAPPER -->
          <main class="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto text-neutral-900">
            ${contentHtml}
          </main>

        </div>
      </div>
    `;
  },

  mount() {
    const sidebar = document.getElementById('admin-sidebar');
    const backdrop = document.getElementById('admin-mobile-backdrop');
    const openMobileBtn = document.getElementById('admin-mobile-open-btn');
    const collapseBtn = document.getElementById('admin-sidebar-collapse-btn');

    const closeMobileDrawer = () => {
      if (!sidebar || !backdrop) return;
      sidebar.classList.add('-translate-x-full');
      sidebar.classList.remove('translate-x-0');
      backdrop.classList.add('hidden');
    };

    const openMobileDrawer = () => {
      if (!sidebar || !backdrop) return;
      sidebar.classList.remove('-translate-x-full');
      sidebar.classList.add('translate-x-0');
      backdrop.classList.remove('hidden');
    };

    if (openMobileBtn) openMobileBtn.addEventListener('click', openMobileDrawer);
    if (backdrop) backdrop.addEventListener('click', closeMobileDrawer);

    if (collapseBtn && sidebar) {
      collapseBtn.addEventListener('click', () => {
        if (window.innerWidth < 1024) {
          closeMobileDrawer();
          return;
        }
        const nextCollapsed = !this.isCollapsed();
        try { localStorage.setItem(SIDEBAR_COLLAPSE_KEY, nextCollapsed ? '1' : '0'); } catch {}
        sidebar.classList.toggle('lg:w-[74px]', nextCollapsed);
        sidebar.classList.toggle('lg:w-64', !nextCollapsed);
        sidebar.querySelectorAll('.sidebar-label').forEach(el => el.classList.toggle('lg:hidden', nextCollapsed));
        sidebar.querySelectorAll('.admin-nav-item').forEach(el => {
          el.classList.toggle('lg:justify-center', nextCollapsed);
          el.classList.toggle('justify-between', !nextCollapsed);
        });
        sidebar.querySelectorAll('.nav-badge').forEach(el => {
          ['lg:absolute', 'lg:top-1', 'lg:right-1', 'lg:px-1', 'lg:text-[9px]'].forEach(c => el.classList.toggle(c, nextCollapsed));
        });
      });
    }

    // Accordion Sitio Web
    const webBtn = document.getElementById('admin-web-group-btn');
    const webSub = document.getElementById('admin-web-submenu');
    const webChev = document.getElementById('admin-web-chevron');
    if (webBtn && webSub) {
      webBtn.addEventListener('click', () => {
        if (window.innerWidth >= 1024 && this.isCollapsed()) {
          window.location.hash = '#/admin/configuracion-web';
          return;
        }
        webSub.classList.toggle('hidden');
        if (webChev) webChev.classList.toggle('rotate-180');
      });
    }

    // Close mobile drawer when navigating
    if (sidebar) {
      sidebar.querySelectorAll('a[href^="#/admin"]').forEach(link => {
        link.addEventListener('click', () => {
          if (window.innerWidth < 1024) closeMobileDrawer();
        });
      });
    }

    // Notifications toggle
    const notifBtn = document.getElementById('admin-notif-btn');
    const notifDrop = document.getElementById('admin-notif-dropdown');
    if (notifBtn && notifDrop) {
      notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notifDrop.classList.toggle('hidden');
      });
      document.addEventListener('click', () => notifDrop.classList.add('hidden'));
    }

    // + Nuevo menu toggle
    const addBtn = document.getElementById('admin-quick-add-btn');
    const addMenu = document.getElementById('admin-quick-add-menu');
    if (addBtn && addMenu) {
      addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        addMenu.classList.toggle('hidden');
      });
      document.addEventListener('click', () => addMenu.classList.add('hidden'));
    }

    // Sidebar logout
    const logoutBtn = document.getElementById('admin-sidebar-logout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        store.logout();
        toast.show({
          title: 'Sesión cerrada',
          message: 'Has salido del panel administrativo.',
          type: 'info'
        });
        window.location.hash = '#/login';
      });
    }

    // Unified Global Search (live dropdown + Enter navigation)
    const searchInput = document.getElementById('admin-global-search');
    const searchPanel = document.getElementById('admin-global-search-results');
    if (searchInput && searchPanel) {
      const findMatches = (rawQuery) => {
        const q = rawQuery.trim().toLowerCase();
        if (!q) return [];
        const matches = [];
        store.getOrders().forEach(o => {
          const cust = `${o.customer?.firstName || ''} ${o.customer?.lastName || ''} ${o.customer?.company || ''}`.trim();
          if (`#${o.orderNumber} ${cust}`.toLowerCase().includes(q)) {
            matches.push({ kind: 'Pedido', title: `#${o.orderNumber} · ${cust || 'Cliente'}`, sub: `$${Number(o.total || 0).toFixed(2)} · ${o.status}`, href: `#/admin/pedidos?order=${encodeURIComponent(o.orderNumber)}` });
          }
        });
        store.getQuotes().forEach(qt => {
          if (`${qt.code} ${qt.company} ${qt.contact} ${qt.solution}`.toLowerCase().includes(q)) {
            matches.push({ kind: 'Cotización', title: `${qt.code} · ${qt.company}`, sub: `${qt.contact} · ${qt.status || qt.stage}`, href: `#/admin/cotizaciones` });
          }
        });
        store.getCustomers().forEach(c => {
          if (`${c.name} ${c.company} ${c.email} ${c.city}`.toLowerCase().includes(q)) {
            matches.push({ kind: 'Cliente', title: `${c.name}`, sub: `${c.company || c.email} · ${c.city || 'Ecuador'}`, href: `#/admin/clientes` });
          }
        });
        store.getLeads().forEach(l => {
          if (`${l.name} ${l.company} ${l.email} ${l.topic}`.toLowerCase().includes(q)) {
            matches.push({ kind: 'Lead', title: `${l.name}`, sub: `${l.topic || l.company} · ${l.status}`, href: `#/admin/leads` });
          }
        });
        store.getProducts().forEach(p => {
          if (`${p.name} ${p.sku} ${p.brand}`.toLowerCase().includes(q)) {
            matches.push({ kind: 'Producto', title: `${p.name}`, sub: `${p.brand} · ${p.sku || p.id}`, href: `#/admin/productos?search=${encodeURIComponent(rawQuery.trim())}` });
          }
        });
        return matches.slice(0, 8);
      };

      const renderMatches = () => {
        const list = findMatches(searchInput.value);
        if (!searchInput.value.trim()) {
          searchPanel.classList.add('hidden');
          return;
        }
        searchPanel.innerHTML = list.length > 0 ? list.map(item => `
          <a href="${item.href}" class="flex items-center justify-between gap-2 p-2 rounded-xl hover:bg-[#f4f5f7] transition-colors">
            <div class="min-w-0">
              <span class="font-bold text-neutral-900 block truncate">${store.escapeHtml(item.title)}</span>
              <span class="text-[11px] text-neutral-500 block truncate">${store.escapeHtml(item.sub)}</span>
            </div>
            <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-neutral-100 text-neutral-600 shrink-0">${store.escapeHtml(item.kind)}</span>
          </a>
        `).join('') : `
          <div class="p-3 text-center text-neutral-400">Sin coincidencias en pedidos, clientes, leads o catálogo.</div>
        `;
        searchPanel.classList.remove('hidden');
      };

      searchInput.addEventListener('input', renderMatches);
      searchInput.addEventListener('focus', renderMatches);
      searchInput.addEventListener('click', (e) => e.stopPropagation());
      document.addEventListener('click', () => searchPanel.classList.add('hidden'));
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const val = searchInput.value.trim();
          if (!val) return;
          const matches = findMatches(val);
          searchPanel.classList.add('hidden');
          window.location.hash = matches.length > 0
            ? matches[0].href
            : `#/admin/productos?search=${encodeURIComponent(val)}`;
        }
      });
    }
  }
};

function describeAssigneeNotification(name) {
  const clean = String(name || '').trim();
  if (!clean || clean === 'Por asignar') {
    return { cls: 'text-neutral-500', text: 'Al asignar a un responsable se enviará un aviso automático a su correo de usuario.' };
  }
  const entry = (store.getTeamAssigneeDirectory() || []).find(e => e.name.toLowerCase() === clean.toLowerCase());
  if (entry && entry.email) {
    return { cls: 'text-emerald-700 font-medium', text: `Aviso automático por correo → ${entry.email}` };
  }
  return { cls: 'text-amber-700', text: 'Sin cuenta vinculada en Usuarios. Ingresa un correo abajo o crea su usuario Admin para avisos automáticos.' };
}

export function renderNotifyEmailField(prefix, selectedName = 'Por asignar') {
  const info = describeAssigneeNotification(selectedName);
  return `
    <div class="p-2.5 rounded-xl bg-white border border-neutral-200/80 space-y-1.5 text-[11px]">
      <div id="${prefix}-notify-hint" class="${info.cls}">✉️ ${store.escapeHtml(info.text)}</div>
      <div class="flex flex-col sm:flex-row sm:items-center gap-1.5">
        <label for="${prefix}-notify-email" class="text-[11px] font-semibold text-neutral-600 shrink-0">Correo adicional / respaldo (opcional):</label>
        <input type="email" id="${prefix}-notify-email" placeholder="asesor@onfireprotect.com" class="flex-1 px-2.5 py-1 rounded-lg bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:border-red-500 outline-none" />
      </div>
    </div>
  `;
}

export function bindNotifyEmailField(prefix, selectId) {
  const sel = document.getElementById(selectId);
  const hint = document.getElementById(`${prefix}-notify-hint`);
  if (!sel || !hint) return;
  sel.addEventListener('change', () => {
    const info = describeAssigneeNotification(sel.value);
    hint.className = info.cls;
    hint.textContent = `✉️ ${info.text}`;
  });
}

export function buildAssignmentToast(baseMessage, apiRes) {
  const mail = apiRes && apiRes.assignmentMail ? apiRes.assignmentMail : null;
  if (mail && mail.sent && mail.email) {
    return `${baseMessage} Aviso enviado por correo a ${mail.email}.`;
  }
  if (mail && mail.reason === 'no_recipient' || (mail && mail.reason === 'no-email')) {
    return `${baseMessage} Sin correo enviado (configura su usuario en Sistema → Usuarios o usa correo adicional).`;
  }
  return baseMessage;
}

export function openPrintableDocument({ title, subtitle = '', docBadge = '', metaRows = [], clientTitle = 'Cliente / Destinatario', clientLines = [], items = [], totals = [], notesHtml = '' }) {
  const esc = (s) => store.escapeHtml(String(s || ''));
  const cfg = store.getSiteConfig() || {};
  const comp = cfg.company || {};
  const win = window.open('', '_blank', 'width=860,height=920');
  if (!win) return false;

  const itemsHtml = items.length > 0 ? `
    <table style="width:100%;border-collapse:collapse;margin:16px 0;font-size:12px;">
      <thead>
        <tr style="background:#f8fafc;border-bottom:2px solid #e5e7eb;text-align:left;color:#4b5563;">
          <th style="padding:8px;">Concepto / Producto</th>
          <th style="padding:8px;text-align:center;">Cant.</th>
          <th style="padding:8px;text-align:right;">P. Unit.</th>
          <th style="padding:8px;text-align:right;">Subtotal</th>
        </tr>
      </thead>
      <tbody>
        ${items.map(it => `
          <tr style="border-bottom:1px solid #e5e7eb;">
            <td style="padding:8px;font-weight:600;color:#111827;">${esc(it.name)}</td>
            <td style="padding:8px;text-align:center;">${Number(it.qty || 1)}</td>
            <td style="padding:8px;text-align:right;font-family:monospace;">$${Number(it.unit || 0).toFixed(2)}</td>
            <td style="padding:8px;text-align:right;font-family:monospace;font-weight:bold;">$${Number(it.total || 0).toFixed(2)}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  ` : '';

  const totalsHtml = totals.length > 0 ? `
    <div style="margin-left:auto;max-width:290px;background:#f8fafc;border:1px solid #e5e7eb;border-radius:10px;padding:12px;font-size:12px;">
      ${totals.map((t, idx) => `
        <div style="display:flex;justify-content:space-between;padding:4px 0;${idx === totals.length - 1 ? 'border-top:1px solid #d1d5db;margin-top:6px;padding-top:8px;font-weight:bold;font-size:14px;color:#dc2626;' : 'color:#374151;'}">
          <span>${esc(t.label)}</span>
          <span style="font-family:monospace;">${esc(t.value)}</span>
        </div>
      `).join('')}
    </div>
  ` : '';

  win.document.write(`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>${esc(title)}</title>
    <style>
      body{font-family:Arial,sans-serif;background:#f4f6f9;margin:0;padding:24px;color:#111827;font-size:12px;}
      .sheet{max-width:780px;margin:0 auto;background:#fff;padding:30px;border:1px solid #d1d5db;border-radius:12px;}
      .bar{max-width:780px;margin:0 auto 14px;display:flex;justify-content:flex-end;}
      .btn{padding:10px 16px;border:none;border-radius:8px;background:#111827;color:#fff;font-weight:bold;cursor:pointer;font-size:12px;}
      @media print{.bar{display:none;}body{background:#fff;padding:0;}.sheet{border:none;padding:12px;}}
    </style></head><body>
    <div class="bar"><button class="btn" onclick="window.print()">🖨️ Imprimir / Guardar PDF</button></div>
    <div class="sheet">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #dc2626;padding-bottom:16px;margin-bottom:18px;gap:16px;">
        <div>
          <div style="font-size:18px;font-weight:900;color:#111827;">ONFIRE PROTECT ECUADOR</div>
          <div style="color:#4b5563;margin-top:4px;line-height:1.5;">
            ${esc(comp.legalName || 'OnFire Protección Contra Incendios')}<br>
            ${comp.ruc ? 'RUC: ' + esc(comp.ruc) + '<br>' : ''}
            ${esc(comp.location || 'Av. Costanera C.C. San Antonio · Guayaquil, Ecuador')}<br>
            Tel: ${esc(comp.phone || '+593 98 992 1290')} · ${esc(comp.email || 'soporte@onfireprotect.com')}
          </div>
        </div>
        <div style="text-align:right;">
          ${docBadge ? `<div style="display:inline-block;padding:4px 10px;border-radius:999px;background:#fef2f2;border:1px solid #fecaca;color:#dc2626;font-weight:bold;font-size:11px;margin-bottom:6px;">${esc(docBadge)}</div>` : ''}
          <div style="font-size:16px;font-weight:800;">${esc(title)}</div>
          ${subtitle ? `<div style="color:#6b7280;margin-top:2px;">${esc(subtitle)}</div>` : ''}
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:16px;">
        <div style="background:#f8fafc;border:1px solid #e5e7eb;border-radius:10px;padding:12px;">
          <div style="font-size:10px;font-weight:bold;color:#6b7280;text-transform:uppercase;margin-bottom:6px;">${esc(clientTitle)}</div>
          ${clientLines.filter(Boolean).map(l => `<div style="margin-bottom:3px;">${esc(l)}</div>`).join('')}
        </div>
        <div style="background:#f8fafc;border:1px solid #e5e7eb;border-radius:10px;padding:12px;">
          <div style="font-size:10px;font-weight:bold;color:#6b7280;text-transform:uppercase;margin-bottom:6px;">Detalles del Documento</div>
          ${metaRows.filter(r => r && r.value).map(r => `<div style="margin-bottom:3px;"><strong>${esc(r.label)}:</strong> ${esc(r.value)}</div>`).join('')}
        </div>
      </div>
      ${itemsHtml}
      ${notesHtml ? `<div style="background:#f8fafc;border:1px solid #e5e7eb;border-radius:10px;padding:14px;margin:14px 0;line-height:1.55;">${notesHtml}</div>` : ''}
      ${totalsHtml}
    </div></body></html>`);
  win.document.close();
  return true;
}
