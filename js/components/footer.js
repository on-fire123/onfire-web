/**
 * ONFIRE - FOOTER CORPORATIVO
 * Estructura completa, canales oficiales en Guayaquil, enlaces a soluciones y políticas
 */

import { ONFIRE_DATA } from '../data.js';
import { store } from '../store.js';
import { modals } from './modals.js';

const LEGAL_TOPICS = {
  privacidad: {
    title: 'Políticas de Privacidad',
    badge: 'Protección de Datos · OnFire Protect',
    body: 'OnFire Protect protege los datos personales y empresariales suministrados a través de nuestros formularios y canales de atención, utilizándolos exclusivamente para la gestión de cotizaciones, soporte comercial y comunicaciones técnicas autorizadas.'
  },
  terminos: {
    title: 'Términos Comerciales',
    badge: 'Condiciones de Venta',
    body: 'Todas las adquisiciones y cotizaciones están sujetas a validación de disponibilidad y condiciones de despacho en Guayaquil y a nivel nacional. Los precios reflejan dólares de los Estados Unidos (USD) más IVA vigente.'
  },
  envios: {
    title: 'Políticas de Entrega y Retiro',
    badge: 'Logística Ecuador',
    body: 'Entregas directas en Guayaquil coordinadas en 24 a 48 horas hábiles o retiro sin costo en Mucho Lote 2, Av. Costanera C.C. San Antonio, Local 29. Despachos a nivel nacional a través de transporte calificado.'
  },
  garantia: {
    title: 'Garantía y Respaldo Técnico',
    badge: 'Soporte de Fabricante',
    body: 'Equipos con respaldo oficial de fábrica contra defectos de manufactura. Para solicitar revisión técnica, diagnóstico o recambio comuníquese con nuestro equipo al correo soporte@onfireprotect.com.'
  }
};

export class FooterComponent {
  render(overrideConfig = null) {
    const cfg = (overrideConfig && overrideConfig.company) ? overrideConfig : (store.getSiteConfig() || {});
    const company = { ...ONFIRE_DATA.company, ...(cfg.company || {}) };
    const waPhone = String(
      (cfg.whatsapp && cfg.whatsapp.phone) || company.phoneClean || ONFIRE_DATA.company.phoneClean
    ).replace(/[^0-9]/g, '') || ONFIRE_DATA.company.phoneClean;
    const companyLocation = company.location || company.address || ONFIRE_DATA.company.location;
    const companyPhone = company.phone || ONFIRE_DATA.company.phone;
    const companyEmail = company.email || ONFIRE_DATA.company.email;
    const socialConfig = company.social || {};
    const socialItems = [
      { key: 'linkedin', title: 'LinkedIn', path: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28z' },
      { key: 'instagram', title: 'Instagram', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z' },
      { key: 'facebook', title: 'Facebook', path: 'M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H7v-3h3V9.5C10 6.46 11.82 5 14.44 5c1.25 0 2.56.22 2.56.22v2.81h-1.44c-1.5 0-1.97.93-1.97 1.89V12h3.16l-.5 3h-2.66v6.8c4.56-.93 8-4.96 8-9.8z' },
      { key: 'youtube', title: 'YouTube', path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' }
    ].map(item => ({ ...item, url: String(socialConfig[item.key] || '').trim() }))
     .filter(item => /^https?:\/\//i.test(item.url));
    const socialHtml = socialItems.length > 0 ? `
              <!-- Social Links -->
              <div class="flex items-center gap-2.5 pt-2">
                ${socialItems.map(item => `
                  <a href="${store.safeUrl(item.url, '#')}" target="_blank" rel="noopener noreferrer" class="w-8 h-8 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white transition-colors" title="${store.escapeHtml(item.title)}">
                    <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="${item.path}"/></svg>
                  </a>
                `).join('')}
              </div>` : '';

    return `
      <footer class="bg-neutral-950 border-t border-neutral-900 text-neutral-400 text-xs sm:text-sm relative overflow-hidden">
        <!-- Subtle Top Glow Gradient -->
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent"></div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-neutral-900">
            
            <!-- Brand & Info Column -->
            <div class="lg:col-span-2 space-y-4">
              <a href="#/" class="flex items-center gap-3">
                <img src="assets/images/logo-emblem-dark.png" alt="OnFire Protect" class="w-10 h-10 object-contain shrink-0" />
                <div class="flex flex-col">
                  <span class="text-xl font-black text-white tracking-tight leading-none">ON <span class="text-red-500">FIRE</span></span>
                  <span class="text-[9px] uppercase tracking-[0.26em] font-semibold text-neutral-400 mt-1">PROTECT</span>
                </div>
              </a>
              <p class="text-neutral-400 text-xs leading-relaxed max-w-sm">
                Productos, tecnología y soluciones para protección contra incendios. Conectamos equipamiento certificado, ingeniería aplicada y asesoría para empresas y proyectos.
              </p>
              
              <!-- Location & Contact Badges -->
              <div class="space-y-2 pt-1 text-xs">
                <div class="flex items-center gap-2 text-neutral-300">
                  <span class="w-4 h-4 text-red-500 flex items-center justify-center shrink-0">📍</span>
                  <span>${store.escapeHtml(companyLocation)}</span>
                </div>
                <div class="flex items-center gap-2 text-neutral-300">
                  <span class="w-4 h-4 text-emerald-400 flex items-center justify-center">💬</span>
                  <a href="https://wa.me/${waPhone}" target="_blank" class="hover:text-white transition-colors">
                    Atención directa WhatsApp: ${store.escapeHtml(companyPhone)}
                  </a>
                </div>
                <div class="flex items-center gap-2 text-neutral-300">
                  <span class="w-4 h-4 text-blue-400 flex items-center justify-center shrink-0">✉️</span>
                  <a href="mailto:${store.escapeHtml(companyEmail)}" class="hover:text-white transition-colors">${store.escapeHtml(companyEmail)}</a>
                </div>
              </div>
              ${socialHtml}
            </div>

            <!-- Column: Productos -->
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-white mb-4">Productos</h4>
              <ul class="space-y-2.5 text-xs">
                <li><a href="#/productos?cat=deteccion" class="hover:text-red-400 transition-colors">Detección de incendios</a></li>
                <li><a href="#/productos?cat=centrales" class="hover:text-red-400 transition-colors">Centrales y paneles</a></li>
                <li><a href="#/productos?cat=alarmas" class="hover:text-red-400 transition-colors">Sirenas y notificación</a></li>
                <li><a href="#/productos?cat=extincion" class="hover:text-red-400 transition-colors">Extinción por aerosol DSPA</a></li>
                <li><a href="#/productos?cat=equipos" class="hover:text-red-400 transition-colors">Pulsadores y accesorios</a></li>
                <li><a href="#/productos" class="text-red-400 hover:text-red-300 font-semibold transition-colors">Ver todo el catálogo →</a></li>
              </ul>
            </div>

            <!-- Column: Soluciones -->
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-white mb-4">Soluciones</h4>
              <ul class="space-y-2.5 text-xs">
                <li><a href="#/soluciones" class="hover:text-red-400 transition-colors">Detección inteligente</a></li>
                <li><a href="#/soluciones" class="hover:text-red-400 transition-colors">Alarma y evacuación</a></li>
                <li><a href="#/soluciones" class="hover:text-red-400 transition-colors">Supresión por aerosol DSPA</a></li>
                <li><a href="#/soluciones" class="hover:text-red-400 transition-colors">Proyectos empresariales</a></li>
                <li><a href="#/servicios" class="hover:text-red-400 transition-colors">Asesoría especializada</a></li>
                <li><a href="#/servicios" class="hover:text-red-400 transition-colors">Soporte y comisionamiento</a></li>
              </ul>
            </div>

            <!-- Column: Empresa & Ayuda -->
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-white mb-4">OnFire</h4>
              <ul class="space-y-2.5 text-xs">
                <li><a href="#/nosotros" class="hover:text-red-400 transition-colors">Quiénes somos</a></li>
                <li><a href="#/capacitaciones" class="hover:text-red-400 transition-colors">Capacitaciones y webinars</a></li>
                <li><a href="#/cotizacion" class="hover:text-red-400 transition-colors">Solicitar cotización</a></li>
                <li><a href="#/contacto" class="hover:text-red-400 transition-colors">Contacto comercial</a></li>
                <li><a href="#/" class="hover:text-red-400 transition-colors">Preguntas frecuentes</a></li>
                <li><a href="https://wa.me/${ONFIRE_DATA.company.phoneClean}" target="_blank" class="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">WhatsApp Soporte →</a></li>
              </ul>
            </div>
          </div>

          <!-- Bottom Bar -->
          <div class="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
            <div>
              © 2026 OnFire. Todos los derechos reservados. Guayaquil, Ecuador.
            </div>
            <div class="flex flex-wrap items-center gap-4 sm:gap-6">
              <button type="button" data-legal-topic="privacidad" class="footer-legal-btn py-2 hover:text-neutral-200 transition-colors">
                Privacidad
              </button>
              <button type="button" data-legal-topic="terminos" class="footer-legal-btn py-2 hover:text-neutral-200 transition-colors">
                Términos
              </button>
              <button type="button" data-legal-topic="envios" class="footer-legal-btn py-2 hover:text-neutral-200 transition-colors">
                Envíos
              </button>
              <button type="button" data-legal-topic="garantia" class="footer-legal-btn py-2 hover:text-neutral-200 transition-colors">
                Garantía
              </button>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  mount() {
    document.querySelectorAll('.footer-legal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-legal-topic');
        const info = LEGAL_TOPICS[key];
        if (info) modals.openInfoModal(info);
      });
    });
  }
}

export const footerComponent = new FooterComponent();
