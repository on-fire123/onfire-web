/**
 * ONFIRE - LAYOUT PRINCIPAL DEL DASHBOARD ADMINISTRATIVO
 * Sidebar colapsable, Topbar con buscador, notificaciones, botón 'Ver sitio' y menú '+ Nuevo'
 */

import { store } from '../store.js';
import { toast } from '../components/toast.js';

export const adminLayout = {
  render(contentHtml, activeSection = 'dashboard') {
    const user = store.getCurrentUser();
    const config = store.getSiteConfig();
    const ordersCount = store.getOrders().length;
    const quotesCount = store.getQuotes().length;
    const recentNotifs = store.getActivity().slice(0, 3);

    const menuGroups = [
      {
        title: "Principal",
        items: [
          { id: "dashboard", label: "Dashboard", icon: "📊", path: "/admin" }
        ]
      },
      {
        title: "Comercio",
        items: [
          { id: "pedidos", label: "Pedidos", icon: "🛒", path: "/admin/pedidos", badge: ordersCount > 0 ? String(ordersCount) : null },
          { id: "productos", label: "Productos", icon: "📦", path: "/admin/productos" },
          { id: "inventario", label: "Inventario", icon: "📈", path: "/admin/inventario" },
          { id: "cotizaciones", label: "Cotizaciones", icon: "📋", path: "/admin/cotizaciones", badge: quotesCount > 0 ? String(quotesCount) : null, badgeColor: "bg-orange-500/20 text-orange-400" }
        ]
      },
      {
        title: "Clientes & Leads",
        items: [
          { id: "clientes", label: "Clientes", icon: "👥", path: "/admin/clientes" },
          { id: "leads", label: "Contactos / Leads", icon: "🎯", path: "/admin/leads" },
          { id: "mensajes", label: "Mensajes", icon: "✉️", path: "/admin/mensajes" }
        ]
      },
      {
        title: "Contenido",
        items: [
          { id: "capacitaciones", label: "Capacitaciones", icon: "🎓", path: "/admin/capacitaciones" },
          { id: "contenido", label: "Blog / Técnico", icon: "📝", path: "/admin/contenido" },
          { id: "medios", label: "Archivos & Medios", icon: "🖼️", path: "/admin/medios" }
        ]
      },
      {
        title: "Sitio Web",
        items: [
          { id: "configuracion-web", label: "Configuración Web", icon: "⚡", path: "/admin/configuracion-web", highlight: true },
          { id: "seo", label: "SEO & Metadatos", icon: "🔍", path: "/admin/seo" }
        ]
      },
      {
        title: "Administración",
        items: [
          { id: "reportes", label: "Reportes", icon: "📉", path: "/admin/reportes" },
          { id: "usuarios", label: "Usuarios", icon: "👤", path: "/admin/usuarios" },
          { id: "integraciones", label: "Integraciones", icon: "🔌", path: "/admin/integraciones" },
          { id: "actividad", label: "Registro Actividad", icon: "📜", path: "/admin/actividad" },
          { id: "configuracion", label: "Configuración", icon: "⚙️", path: "/admin/configuracion" }
        ]
      }
    ];

    return `
      <div class="min-h-screen bg-[#eef1f6] text-neutral-900 flex flex-col lg:flex-row antialiased selection:bg-red-500 selection:text-white">
        
        <!-- SIDEBAR IZQUIERDO -->
        <aside id="admin-sidebar" class="w-full lg:w-64 bg-neutral-950 border-r border-neutral-800/80 flex flex-col flex-shrink-0 z-30 lg:h-screen lg:sticky lg:top-0">
          
          <!-- Sidebar Brand Header -->
          <div class="p-4 sm:p-5 border-b border-neutral-800/80 flex items-center justify-between">
            <a href="#/admin" class="flex items-center gap-2.5 group">
              <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-red-600 to-orange-500 flex items-center justify-center text-white shadow-lg shadow-red-950/50 group-hover:scale-105 transition-transform">
                <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2C8.5 6 6 8.5 6 12.5a6 6 0 0012 0C18 8.5 15.5 6 12 2zm0 16a3.5 3.5 0 01-3.5-3.5c0-1.8 1.4-3.3 3.5-5.5 2.1 2.2 3.5 3.7 3.5 5.5A3.5 3.5 0 0112 18z"/></svg>
              </div>
              <div class="flex flex-col">
                <span class="text-lg font-black text-white tracking-tight">ON<span class="text-red-500">FIRE</span></span>
                <span class="text-[9px] uppercase font-bold tracking-widest text-neutral-500 -mt-1">ADMIN CONSOLE</span>
              </div>
            </a>
            <button id="admin-mobile-toggle" class="lg:hidden p-1.5 rounded-lg text-neutral-400 hover:text-white">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
            </button>
          </div>

          <!-- Quick Website CMS Trigger Banner -->
          <div class="p-3">
            <a href="#/admin/configuracion-web" class="flex items-center justify-between p-3 rounded-2xl bg-gradient-to-r from-red-950/60 via-red-900/30 to-orange-950/40 border border-red-500/50 hover:border-red-400 text-white transition-all shadow-md group">
              <div class="flex items-center gap-2.5">
                <span class="w-7 h-7 rounded-lg bg-red-600 flex items-center justify-center text-sm shadow">⚡</span>
                <div>
                  <span class="text-xs font-bold block leading-tight text-white group-hover:text-red-300 transition-colors">Configuración Web</span>
                  <span class="text-[10px] text-neutral-400">CMS Visual en Vivo</span>
                </div>
              </div>
              <span class="text-xs text-red-400 group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>

          <!-- Navigation Links Area (Scrollable) -->
          <nav id="admin-nav-links" class="flex-1 overflow-y-auto px-3 py-2 space-y-4 text-xs">
            ${menuGroups.map(group => `
              <div class="space-y-1">
                <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-500 px-3 block mb-1">
                  ${group.title}
                </span>
                ${group.items.map(item => {
                  const isActive = activeSection === item.id;
                  return `
                    <a href="#${item.path}" class="flex items-center justify-between px-3 py-2 rounded-xl font-medium transition-all ${
                      item.highlight && !isActive
                        ? 'text-red-300 hover:text-white hover:bg-red-950/30 border border-red-500/20'
                        : isActive
                        ? 'bg-neutral-800 text-white font-bold border border-neutral-700 shadow-sm'
                        : 'text-neutral-400 hover:text-white hover:bg-neutral-900/70'
                    }">
                      <div class="flex items-center gap-2.5 truncate">
                        <span class="text-sm">${item.icon}</span>
                        <span class="truncate">${item.label}</span>
                      </div>
                      ${item.badge ? `
                        <span class="px-1.5 py-0.2 rounded-full text-[10px] font-bold ${item.badgeColor || 'bg-neutral-800 text-neutral-300'}">
                          ${item.badge}
                        </span>
                      ` : ''}
                    </a>
                  `;
                }).join('')}
              </div>
            `).join('')}
          </nav>

          <!-- Sidebar Footer: Admin Profile & Logout -->
          <div class="p-3 border-t border-neutral-800/80 bg-neutral-950/80">
            <div class="flex items-center justify-between p-2 rounded-xl bg-neutral-900/80 border border-neutral-800">
              <div class="flex items-center gap-2.5 min-w-0">
                <div class="w-8 h-8 rounded-lg bg-red-600/30 text-red-400 border border-red-500/40 flex items-center justify-center font-bold text-xs">
                  ${user ? user.avatar : 'AD'}
                </div>
                <div class="min-w-0">
                  <span class="text-xs font-bold text-white block truncate">${user ? user.name : 'Administrador'}</span>
                  <span class="text-[10px] text-neutral-500 block truncate">${user ? user.roleTitle : 'Admin'}</span>
                </div>
              </div>
              <button id="admin-sidebar-logout" class="p-1.5 rounded-lg text-neutral-500 hover:text-red-400 hover:bg-neutral-800 transition-colors" title="Cerrar sesión">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
              </button>
            </div>
          </div>
        </aside>

        <!-- MAIN AREA -->
        <div class="flex-1 flex flex-col min-w-0 bg-[#eef1f6]">
          
          <!-- TOPBAR ADMIN (White) -->
          <header class="h-16 bg-white border-b border-neutral-200/80 px-4 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-20 shadow-xs">
            
            <!-- Global Search Bar -->
            <div class="flex-1 max-w-md relative hidden sm:block">
              <input type="text" id="admin-global-search" placeholder="Buscar pedidos, cotizaciones, clientes, SKU..." class="w-full text-xs pl-9 pr-4 py-2 rounded-xl bg-[#f4f5f7] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500 transition-colors" />
              <svg class="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>

            <!-- Right Controls: View Site, Notifications, + Nuevo -->
            <div class="flex items-center gap-2.5 sm:gap-3.5 ml-auto">
              
              <!-- Ver Sitio Público Button -->
              <a href="#/" target="_blank" class="px-3 py-1.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200/70 border border-neutral-200 text-neutral-700 hover:text-neutral-900 font-semibold text-xs flex items-center gap-1.5 transition-colors">
                <span>🌐 Ver sitio</span>
                <span class="text-[10px] text-neutral-400">↗</span>
              </a>

              <!-- Notifications Bell -->
              <div class="relative">
                <button id="admin-notif-btn" class="p-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200/70 border border-neutral-200 text-neutral-600 hover:text-neutral-900 relative transition-colors" title="Notificaciones">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
                  <span class="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
                </button>

                <!-- Notifications Dropdown -->
                <div id="admin-notif-dropdown" class="hidden absolute right-0 mt-2 w-80 rounded-2xl bg-white border border-neutral-200 shadow-xl p-3 z-50 space-y-2">
                  <div class="flex items-center justify-between pb-2 border-b border-neutral-100 text-xs">
                    <span class="font-bold text-neutral-900">Notificaciones</span>
                    <button class="text-[10px] text-neutral-400 hover:text-neutral-900">Marcar leídas</button>
                  </div>
                  <div class="space-y-1.5 text-xs">
                    ${recentNotifs.length > 0 ? recentNotifs.map(n => `
                      <div class="p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200/70">
                        <span class="text-red-600 font-bold block">${store.escapeHtml(n.admin)} · ${store.escapeHtml(n.date)}</span>
                        <span class="text-neutral-600 text-[11px]">${store.escapeHtml(n.action)}</span>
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
                <button id="admin-quick-add-btn" class="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition-all">
                  <span>+ Nuevo</span>
                  <span class="text-[10px]">▼</span>
                </button>

                <div id="admin-quick-add-menu" class="hidden absolute right-0 mt-2 w-52 rounded-2xl bg-white border border-neutral-200 shadow-xl p-2 z-50 space-y-1 text-xs">
                  <a href="#/admin/productos?action=new" class="flex items-center gap-2 p-2 rounded-xl hover:bg-[#f4f5f7] text-neutral-700 hover:text-neutral-900 font-medium">
                    <span>📦</span><span>Nuevo producto</span>
                  </a>
                  <a href="#/admin/cotizaciones?action=new" class="flex items-center gap-2 p-2 rounded-xl hover:bg-[#f4f5f7] text-neutral-700 hover:text-neutral-900 font-medium">
                    <span>📋</span><span>Nueva cotización</span>
                  </a>
                  <a href="#/admin/capacitaciones?action=new" class="flex items-center gap-2 p-2 rounded-xl hover:bg-[#f4f5f7] text-neutral-700 hover:text-neutral-900 font-medium">
                    <span>🎓</span><span>Nueva capacitación</span>
                  </a>
                  <a href="#/admin/clientes?action=new" class="flex items-center gap-2 p-2 rounded-xl hover:bg-[#f4f5f7] text-neutral-700 hover:text-neutral-900 font-medium">
                    <span>👤</span><span>Nuevo cliente</span>
                  </a>
                  <a href="#/admin/contenido?action=new" class="flex items-center gap-2 p-2 rounded-xl hover:bg-[#f4f5f7] text-neutral-700 hover:text-neutral-900 font-medium">
                    <span>📝</span><span>Nuevo artículo</span>
                  </a>
                </div>
              </div>

            </div>
          </header>

          <!-- MAIN CONTENT WRAPPER -->
          <main class="flex-1 p-4 sm:p-8 overflow-y-auto text-neutral-900">
            ${contentHtml}
          </main>

        </div>
      </div>
    `;
  },

  mount() {
    // Mobile sidebar toggle
    const toggle = document.getElementById('admin-mobile-toggle');
    const nav = document.getElementById('admin-nav-links');
    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        nav.classList.toggle('hidden');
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
          title: "Sesión cerrada",
          message: "Has salido del panel administrativo.",
          type: "info"
        });
        window.location.hash = '#/login';
      });
    }

    // Global Search trigger
    const searchInput = document.getElementById('admin-global-search');
    if (searchInput) {
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const val = searchInput.value.trim();
          if (val) {
            window.location.hash = `#/admin/productos?search=${encodeURIComponent(val)}`;
          }
        }
      });
    }
  }
};
