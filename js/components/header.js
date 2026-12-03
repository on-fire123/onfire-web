/**
 * ONFIRE - HEADER CORPORATIVO STICKY
 * Navegación completa, buscador, contador reactivo de carrito, CTA cotización y menú responsive
 */

import { cartStore } from '../cart.js';
import { store } from '../store.js';
import { modals } from './modals.js';

export class HeaderComponent {
  constructor() {
    this.container = null;
    this.isScrolled = false;
    this.mobileOpen = false;
  }

  render(activeRoute = '/') {
    const navItems = [
      { path: '/', label: 'Inicio' },
      { path: '/productos', label: 'Productos' },
      { path: '/soluciones', label: 'Soluciones' },
      { path: '/servicios', label: 'Servicios' },
      { path: '/capacitaciones', label: 'Capacitaciones' },
      { path: '/nosotros', label: 'Nosotros' },
      { path: '/contacto', label: 'Contacto' }
    ];

    const cartCount = cartStore.getCount();
    const config = store.getSiteConfig();
    const user = store.getCurrentUser();

    return `
      ${config.banner && config.banner.enabled ? `
        <div class="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r ${store.escapeHtml(config.banner.color || 'from-red-600 to-orange-600')} text-white text-[11px] py-1.5 px-4 text-center font-semibold tracking-wide">
          <a href="${store.safeUrl(config.banner.link, '#/capacitaciones')}" class="hover:underline inline-flex items-center justify-center gap-1.5">
            <span>${store.escapeHtml(config.banner.text)}</span>
            <span class="text-[10px] opacity-80">↗</span>
          </a>
        </div>
      ` : ''}

      <header id="main-header" class="fixed ${config.banner && config.banner.enabled ? 'top-7' : 'top-0'} left-0 right-0 z-40 transition-all duration-300 ${this.isScrolled ? 'py-2.5 bg-[#07090e]/95 border-b border-white/[0.08] shadow-xl backdrop-blur-xl' : 'py-3.5 bg-[#07090e]/95 border-b border-white/[0.06] backdrop-blur-xl'}">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between gap-4">
            
            <!-- Logo OnFire -->
            <a href="#/" class="group flex items-center gap-2.5 select-none flex-shrink-0">
              <div class="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-red-600 via-red-500 to-orange-500 flex items-center justify-center shadow-lg shadow-red-950/40 group-hover:scale-105 transition-transform duration-300">
                <svg class="w-5 h-5 text-white drop-shadow" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.5 6 6 8.5 6 12.5a6 6 0 0012 0C18 8.5 15.5 6 12 2zm0 16a3.5 3.5 0 01-3.5-3.5c0-1.8 1.4-3.3 3.5-5.5 2.1 2.2 3.5 3.7 3.5 5.5A3.5 3.5 0 0112 18z"/>
                </svg>
              </div>
              <div class="flex flex-col">
                <div class="flex items-center tracking-tight font-black text-xl text-white">
                  <span>ON</span>
                  <span class="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-amber-500">FIRE</span>
                </div>
                <span class="text-[9px] uppercase tracking-[0.16em] font-medium text-neutral-400 -mt-1">
                  Protección &amp; Sistemas
                </span>
              </div>
            </a>

            <!-- Desktop Navigation Links -->
            <nav class="hidden lg:flex items-center gap-1 xl:gap-2">
              ${navItems.map(item => {
                const isActive = activeRoute === item.path || (item.path !== '/' && activeRoute.startsWith(item.path));
                return `
                  <a href="#${item.path}" class="relative px-3 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-neutral-300 hover:text-white'
                  }">
                    ${item.label}
                    ${isActive ? '<span class="absolute -bottom-0.5 left-3 right-3 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 rounded-full"></span>' : ''}
                  </a>
                `;
              }).join('')}
            </nav>

            <!-- Right Actions Area -->
            <div class="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
              <!-- Search Icon Trigger -->
              <button id="header-search-btn" class="p-2 rounded-xl text-neutral-300 hover:text-white hover:bg-white/[0.06] border border-white/[0.08] transition-all" title="Buscar productos y soluciones">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </button>

              <!-- Cart Icon Trigger with Counter -->
              <button id="header-cart-btn" class="relative p-2 rounded-xl text-neutral-300 hover:text-white hover:bg-white/[0.06] border border-white/[0.08] transition-all" title="Ver carrito">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                <span id="header-cart-count" class="${cartCount > 0 ? 'scale-100' : 'scale-0'} absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center border-2 border-[#07090e] transition-transform duration-200">
                  ${cartCount}
                </span>
              </button>

              <!-- User Auth / Admin Button -->
              ${user ? (
                user.role === 'ADMIN' ? `
                  <a href="#/admin" class="px-3 py-2 rounded-xl bg-red-950/60 hover:bg-red-900/70 text-red-200 hover:text-white border border-red-500/40 text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 transition-all" title="Consola Administrativa">
                    <span>⚡ Admin</span>
                  </a>
                ` : `
                  <a href="#/cuenta" class="px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-neutral-200 hover:text-white border border-white/[0.08] text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 transition-all" title="Portal del Cliente">
                    <span>👤 ${user.name.split(' ')[0]}</span>
                  </a>
                `
              ) : `
                <a href="#/login" class="px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-neutral-200 hover:text-white border border-white/[0.08] text-xs font-medium whitespace-nowrap flex items-center gap-1.5 transition-all" title="Iniciar sesión">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                  <span class="hidden sm:inline">Acceder</span>
                </a>
              `}

              <!-- Highlighted CTA: Solicitar cotización -->
              <a href="#/cotizacion" class="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-semibold text-xs whitespace-nowrap shadow-md shadow-red-950/30 transition-all duration-200 hover:brightness-110">
                <span>Solicitar cotización</span>
                <svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </a>

              <!-- Mobile Hamburger Toggle -->
              <button id="mobile-menu-toggle" class="lg:hidden p-2 rounded-xl text-neutral-300 hover:text-white bg-white/[0.05] border border-white/[0.08] hover:bg-white/[0.1] transition-colors" aria-label="Menú principal">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Mobile Drawer Menu -->
        <div id="mobile-drawer" class="lg:hidden hidden fixed inset-x-0 top-full bg-neutral-950/98 border-b border-neutral-800 p-6 shadow-2xl backdrop-blur-2xl transition-all duration-300">
          <nav class="flex flex-col space-y-2">
            ${navItems.map(item => {
              const isActive = activeRoute === item.path || (item.path !== '/' && activeRoute.startsWith(item.path));
              return `
                <a href="#${item.path}" class="mobile-nav-link px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between ${
                  isActive
                    ? 'text-white bg-neutral-900 border border-neutral-800 text-red-400'
                    : 'text-neutral-300 hover:text-white hover:bg-neutral-900/60'
                }">
                  <span>${item.label}</span>
                  ${isActive ? '<span class="w-2 h-2 rounded-full bg-red-500"></span>' : '<span class="text-neutral-600">→</span>'}
                </a>
              `;
            }).join('')}
            <div class="pt-4 border-t border-neutral-800 flex flex-col gap-2.5">
              <a href="#/cotizacion" class="mobile-nav-link w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-center text-sm shadow-lg shadow-red-950/40">
                Solicitar cotización
              </a>
              <a href="#/carrito" class="mobile-nav-link w-full py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white font-semibold text-center text-xs flex items-center justify-center gap-2">
                <svg class="w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                <span>Ver Carrito (${cartCount})</span>
              </a>
            </div>
          </nav>
        </div>
      </header>
    `;
  }

  mount() {
    // Scroll listener for sticky header reduction
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY > 20;
      if (scrolled !== this.isScrolled) {
        this.isScrolled = scrolled;
        const header = document.getElementById('main-header');
        if (header) {
          if (this.isScrolled) {
            header.classList.remove('py-3.5');
            header.classList.add('py-2.5', 'shadow-xl');
          } else {
            header.classList.add('py-3.5');
            header.classList.remove('py-2.5', 'shadow-xl');
          }
        }
      }
    });

    // Cart Store Subscription for dynamic counter update
    cartStore.subscribe((state) => {
      const badge = document.getElementById('header-cart-count');
      if (badge) {
        badge.textContent = state.count;
        if (state.count > 0) {
          badge.classList.remove('scale-0');
          badge.classList.add('scale-100');
          // Add quick bounce
          badge.classList.add('animate-bounce');
          setTimeout(() => badge.classList.remove('animate-bounce'), 800);
        } else {
          badge.classList.remove('scale-100');
          badge.classList.add('scale-0');
        }
      }
    });

    this.bindEvents();
  }

  bindEvents() {
    // Search button
    const searchBtn = document.getElementById('header-search-btn');
    if (searchBtn) {
      searchBtn.addEventListener('click', () => modals.openSearchModal());
    }

    // Cart button
    const cartBtn = document.getElementById('header-cart-btn');
    if (cartBtn) {
      cartBtn.addEventListener('click', () => modals.openCartDrawer());
    }

    // Mobile Hamburger
    const toggle = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (toggle && drawer) {
      toggle.addEventListener('click', () => {
        this.mobileOpen = !this.mobileOpen;
        if (this.mobileOpen) {
          drawer.classList.remove('hidden');
        } else {
          drawer.classList.add('hidden');
        }
      });

      drawer.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
          this.mobileOpen = false;
          drawer.classList.add('hidden');
        });
      });
    }
  }
}

export const headerComponent = new HeaderComponent();
