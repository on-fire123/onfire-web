/**
 * ONFIRE - VISTAS COMPLEMENTARIAS DEL PANEL ADMINISTRATIVO (Modo Claro SaaS)
 * Interfaces para Leads, Mensajes, Blog/Contenido, Medios, SEO, Reportes, Usuarios y Registro de Actividad.
 */

import { store } from '../store.js';
import { adminLayout, adminIcon } from './adminLayout.js';
import { toast } from '../components/toast.js';

// ==========================================
// 1. LEADS Y CONTACTOS
// ==========================================
export const adminLeadsView = {
  render() {
    const storeLeads = store.getLeads();
    const leads = store.isBackendMode
      ? storeLeads
      : (storeLeads && storeLeads.length ? storeLeads : [
          { id: "LED-101", date: "21/10/2026", name: "Ing. Xavier Morales", company: "Almacenes De Prati", email: "xmorales@deprati.com.ec", phone: "0994567890", topic: "Revisión de lazo analógico CAD-150", source: "Formulario de Contacto", status: "Nuevo" },
          { id: "LED-102", date: "20/10/2026", name: "Arq. Mónica Cevallos", company: "Inmobiliaria Samborondón", email: "mcevallos@isamborondon.ec", phone: "0981234567", topic: "Asesoría para edificio de 14 pisos", source: "Botón WhatsApp Hero", status: "Contactado" },
          { id: "LED-103", date: "19/10/2026", name: "Carlos Quintana", company: "Industrias Lácteas Toni", email: "cquintana@toni.ec", phone: "0993456781", topic: "Detección por aspiración para cámaras frías", source: "Página de Soluciones", status: "En Proceso" }
        ]);

    const contentHtml = `
      <div class="space-y-6">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Leads &amp; Contactos Comerciales</h1>
            <p class="text-xs text-neutral-500">Prospectos captados a través de formularios web y solicitudes de asesoría técnica.</p>
          </div>
          <button id="btn-export-leads" class="px-3.5 py-2 rounded-xl bg-white border border-neutral-200 text-neutral-700 text-xs font-semibold hover:bg-neutral-100 shadow-xs inline-flex items-center gap-1.5">
            ${adminIcon('download', 'w-3.5 h-3.5 text-neutral-500')}
            <span>Exportar Leads</span>
          </button>
        </div>

        <div class="bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-[#f8fafc] text-neutral-500 uppercase text-[10px] font-bold tracking-wider border-b border-neutral-200">
                <tr>
                  <th class="px-4 py-3.5">Fecha</th>
                  <th class="px-4 py-3.5">Nombre / Contacto</th>
                  <th class="px-4 py-3.5">Empresa</th>
                  <th class="px-4 py-3.5">Interés Técnico</th>
                  <th class="px-4 py-3.5">Origen</th>
                  <th class="px-4 py-3.5">Estado</th>
                  <th class="px-4 py-3.5 text-right">Contactar</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-100">
                ${leads.length > 0 ? leads.map(l => `
                  <tr class="hover:bg-[#f8fafc] transition-colors">
                    <td class="px-4 py-3 text-neutral-500 font-mono">${store.escapeHtml(l.date)}</td>
                    <td class="px-4 py-3 font-bold text-neutral-900">${store.escapeHtml(l.name)}<span class="text-[10px] text-neutral-500 block font-normal">${store.escapeHtml(l.email)}</span></td>
                    <td class="px-4 py-3 text-neutral-800 font-semibold">${store.escapeHtml(l.company)}</td>
                    <td class="px-4 py-3 text-neutral-600">${store.escapeHtml(l.topic)}</td>
                    <td class="px-4 py-3 text-neutral-500 text-[11px]">${store.escapeHtml(l.source)}</td>
                    <td class="px-4 py-3">
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${l.status === 'Nuevo' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}">
                        ${store.escapeHtml(l.status)}
                      </span>
                    </td>
                    <td class="px-4 py-3 text-right">
                      <a href="https://wa.me/${String(l.phone || '').replace(/[^0-9]/g, '')}?text=Hola%20${encodeURIComponent(l.name)},%20te%20saludamos%20de%20OnFire%20Guayaquil" target="_blank" class="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white font-bold text-xs inline-flex items-center gap-1 transition-colors">
                        ${adminIcon('chat', 'w-3.5 h-3.5')}
                        <span>WhatsApp</span>
                      </a>
                    </td>
                  </tr>
                `).join('') : `
                  <tr>
                    <td colspan="7" class="px-4 py-10 text-center text-neutral-400">No hay leads registrados todavía.</td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    return adminLayout.render(contentHtml, 'leads');
  },
  mount() {
    adminLayout.mount();
    const btn = document.getElementById('btn-export-leads');
    if (btn) btn.addEventListener('click', () => {
      const list = store.getLeads();
      store.downloadCsv(
        'leads-onfire.csv',
        ['ID', 'Fecha', 'Nombre', 'Empresa', 'Email', 'Teléfono', 'Interés', 'Origen', 'Estado'],
        list.map(l => [l.id, l.date, l.name, l.company, l.email, l.phone, l.topic, l.source, l.status])
      );
      toast.show({ title: "Leads exportados", message: "Descarga leads-onfire.csv generada con éxito.", type: "success" });
    });
  }
};

// ==========================================
// 2. MENSAJES Y BUZÓN
// ==========================================
export const adminMessagesView = {
  render() {
    const storeMsgs = store.getMessages();
    const msgs = store.isBackendMode
      ? storeMsgs
      : (storeMsgs && storeMsgs.length ? storeMsgs : [
          { id: "MSG-01", from: "Ing. Pablo Rivas", email: "pablo.rivas@constructora.ec", subject: "Disponibilidad de centrales Detnov CAD-150-1-MINI", date: "Hoy, 10:45 AM", unread: true },
          { id: "MSG-02", from: "Lcda. Sonia Hurtado", email: "shurtado@hospital.gob.ec", subject: "Certificados de homologación para hospital en Guayaquil", date: "Ayer, 16:20 PM", unread: false },
          { id: "MSG-03", from: "Téc. Manuel Guamán", email: "manuel@seguridadtotal.ec", subject: "Próximas fechas para taller de extinción por aerosol", date: "18 Oct 2026", unread: false }
        ]);

    const contentHtml = `
      <div class="space-y-6">
        <div>
          <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Buzón de Mensajes</h1>
          <p class="text-xs text-neutral-500">Consultas directas recibidas desde la página de contacto de OnFire.</p>
        </div>

        <div class="space-y-3">
          ${msgs.length > 0 ? msgs.map(m => `
            <div class="p-4 rounded-2xl bg-white border ${m.unread ? 'border-red-300' : 'border-neutral-200/80'} flex items-center justify-between gap-4 transition-all hover:border-neutral-300 shadow-xs">
              <div class="flex items-center gap-3 min-w-0">
                <span class="w-2.5 h-2.5 rounded-full ${m.unread ? 'bg-red-500 animate-pulse' : 'bg-neutral-300'}"></span>
                <div class="min-w-0">
                  <div class="flex items-center gap-2">
                    <span class="font-bold text-neutral-900 text-xs">${store.escapeHtml(m.from)}</span>
                    <span class="text-[10px] text-neutral-500">(${store.escapeHtml(m.email)})</span>
                  </div>
                  <p class="text-xs text-neutral-600 font-medium truncate mt-0.5">${store.escapeHtml(m.subject)}</p>
                  ${m.message ? `<p class="text-[11px] text-neutral-400 truncate mt-0.5">${store.escapeHtml(m.message)}</p>` : ''}
                </div>
              </div>

              <div class="flex items-center gap-3 flex-shrink-0">
                <span class="text-[11px] text-neutral-400 font-mono">${store.escapeHtml(m.date)}</span>
              </div>
            </div>
          `).join('') : `
            <div class="p-10 rounded-2xl bg-white border border-neutral-200/80 text-center text-xs text-neutral-400 shadow-xs">
              No hay mensajes recibidos en el buzón todavía.
            </div>
          `}
        </div>
      </div>
    `;

    return adminLayout.render(contentHtml, 'mensajes');
  },
  mount() {
    adminLayout.mount();
  }
};

// ==========================================
// 3. BLOG / CONTENIDO TÉCNICO
// ==========================================
export const adminContentView = {
  render() {
    const articles = store.getArticles();

    const contentHtml = `
      <div class="space-y-6">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Artículos Técnicos &amp; Blog</h1>
            <p class="text-xs text-neutral-500">Publicaciones de ingeniería contra incendios para posicionamiento y autoridad de OnFire.</p>
          </div>
          <button id="btn-new-article" class="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-xs shadow-sm">
            + Redactar Artículo
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${articles.map(a => `
            <div class="p-5 rounded-2xl bg-white border border-neutral-200/80 space-y-3 shadow-xs flex flex-col justify-between">
              <div>
                <span class="text-[10px] font-bold text-red-600 uppercase tracking-wider block mb-1">${store.escapeHtml(a.category)}</span>
                <h3 class="text-sm font-bold text-neutral-900 leading-snug">${store.escapeHtml(a.title)}</h3>
              </div>
              <div class="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
                <span>${store.escapeHtml(a.date || 'Publicado')}</span>
                <span class="text-neutral-600 font-mono">${store.escapeHtml(a.readTime || a.reads || 'Publicado')}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    return adminLayout.render(contentHtml, 'contenido');
  },
  mount() {
    adminLayout.mount();
    const btn = document.getElementById('btn-new-article');
    if (btn) {
      btn.addEventListener('click', () => {
        const title = prompt("Título del artículo técnico:", "Guía de diseño de lazos direccionables EN 54");
        if (!title || !title.trim()) return;
        const category = prompt("Categoría:", "Ingeniería & Normativa") || "Ingeniería & Normativa";
        const content = prompt("Contenido / resumen técnico:", "Documento técnico elaborado por el equipo de ingeniería de OnFire Guayaquil.") || "";
        store.saveArticle({ title: title.trim(), category: category.trim(), content });
        toast.show({ title: "Artículo publicado", message: `'${title}' se guardó correctamente.`, type: "success" });
        const app = document.getElementById('app');
        if (app) { app.innerHTML = this.render(); this.mount(); }
      });
      const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
      if (urlParams.get('action') === 'new') {
        window.history.replaceState(null, '', '#/admin/contenido');
        setTimeout(() => btn.click(), 50);
      }
    }
  }
};

// ==========================================
// 4. BIBLIOTECA DE MEDIOS Y ARCHIVOS
// ==========================================
export const adminMediaView = {
  render() {
    const mediaFiles = store.getMedia();

    const contentHtml = `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Biblioteca de Medios</h1>
            <p class="text-xs text-neutral-500">Sube imágenes reales (JPG, PNG, WEBP, SVG) o fichas PDF al servidor en Hostinger.</p>
          </div>
          <div>
            <input type="file" id="media-upload-input" class="hidden" accept=".jpg,.jpeg,.png,.webp,.svg,.pdf" />
            <button id="btn-upload-media" class="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-semibold text-xs shadow-xs inline-flex items-center gap-1.5 transition-colors">
              ${adminIcon('upload', 'w-3.5 h-3.5')}
              <span>Subir Archivo Real</span>
            </button>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          ${mediaFiles.map(m => {
            const isPdf = (m.type || '').toUpperCase() === 'PDF' || (m.path || '').toLowerCase().endsWith('.pdf');
            return `
              <div class="p-3 rounded-2xl bg-white border border-neutral-200/80 flex flex-col items-center text-center space-y-2 hover:border-neutral-300 transition-colors group shadow-xs">
                <div class="w-20 h-20 rounded-xl bg-[#f4f5f7] p-2 flex items-center justify-center overflow-hidden">
                  ${isPdf
                    ? `<span class="text-2xl font-black text-red-600">PDF</span>`
                    : `<img src="${store.safeUrl(m.path, 'assets/images/products/detnov-dod-220.jpg')}" alt="${store.escapeHtml(m.name)}" class="w-16 h-16 object-contain group-hover:scale-110 transition-transform" />`
                  }
                </div>
                <div class="w-full">
                  <span class="font-mono text-[11px] text-neutral-900 font-medium block truncate" title="${store.escapeHtml(m.name)}">${store.escapeHtml(m.name)}</span>
                  <span class="text-[10px] text-neutral-500">${store.escapeHtml(m.size || '')} · ${store.escapeHtml(m.folder || 'media')}</span>
                </div>
                <div class="flex items-center gap-1 pt-1">
                  <button data-copy-media="${store.escapeHtml(m.path)}" class="px-2 py-1 rounded-lg bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-700 hover:text-white text-[10px] font-semibold transition-colors">
                    Copiar ruta
                  </button>
                  ${m.id && m.folder !== 'assets' ? `
                    <button data-delete-media="${store.escapeHtml(m.id)}" class="px-2 py-1 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white text-[10px] font-semibold transition-colors" title="Eliminar">
                      ✕
                    </button>
                  ` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    return adminLayout.render(contentHtml, 'medios');
  },
  mount() {
    adminLayout.mount();
    const btn = document.getElementById('btn-upload-media');
    const fileInput = document.getElementById('media-upload-input');

    if (btn && fileInput) {
      btn.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        btn.disabled = true;
        btn.textContent = 'Subiendo...';
        try {
          const res = await store.uploadFile(file, 'media');
          if (res && res.success) {
            toast.show({
              title: "Archivo subido",
              message: `${file.name} guardado en ${res.url}`,
              type: "success"
            });
            const app = document.getElementById('app');
            if (app) {
              app.innerHTML = this.render();
              this.mount();
            }
          }
        } catch (err) {
          toast.show({ title: "Error al subir", message: err.message, type: "error" });
        } finally {
          btn.disabled = false;
          btn.innerHTML = `${adminIcon('upload', 'w-3.5 h-3.5')}<span>Subir Archivo Real</span>`;
        }
      });
    }

    document.querySelectorAll('[data-copy-media]').forEach(copyBtn => {
      copyBtn.addEventListener('click', () => {
        const path = copyBtn.getAttribute('data-copy-media');
        if (navigator.clipboard && path) {
          navigator.clipboard.writeText(path);
        }
        toast.show({ title: "Ruta copiada", message: path, type: "info" });
      });
    });

    document.querySelectorAll('[data-delete-media]').forEach(delBtn => {
      delBtn.addEventListener('click', async () => {
        const id = delBtn.getAttribute('data-delete-media');
        if (!id || !confirm('¿Eliminar este archivo del servidor?')) return;
        try {
          await store.deleteMedia(id);
          toast.show({ title: "Archivo eliminado", message: "El archivo fue retirado del servidor.", type: "info" });
          const app = document.getElementById('app');
          if (app) {
            app.innerHTML = this.render();
            this.mount();
          }
        } catch (err) {
          toast.show({ title: "Error", message: err.message, type: "error" });
        }
      });
    });
  }
};

// ==========================================
// 5. SEO Y METADATOS
// ==========================================
export const adminSeoView = {
  render() {
    const config = store.getSiteConfig();
    const seo = config.seo || {
      title: "OnFire | Sistemas Contra Incendios y Detección en Guayaquil, Ecuador",
      description: "Protección y sistemas contra incendios en Guayaquil, Ecuador. Equipos certificados Detnov, Securiton, DSPA, asesoría técnica y capacitaciones para empresas.",
      keywords: "sistemas contra incendios Guayaquil, detectores Detnov Ecuador, centrales direccionables, supresion DSPA, NFPA 72 Ecuador"
    };

    const contentHtml = `
      <div class="space-y-6 max-w-3xl">
        <div>
          <h1 class="text-xl sm:text-2xl font-black text-neutral-900">SEO &amp; Posicionamiento en Google</h1>
          <p class="text-xs text-neutral-500">Optimización de palabras clave para búsquedas orgánicas en Guayaquil y Ecuador.</p>
        </div>

        <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 space-y-4 shadow-xs">
          <div class="space-y-3 text-xs">
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título SEO Principal (Title Tag)</label>
              <input type="text" id="seo-title" value="${store.escapeHtml(seo.title)}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:outline-none focus:border-red-500" />
              <span class="text-[10px] text-neutral-500">60 - 70 caracteres recomendados</span>
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Meta Descripción (Snippet Google)</label>
              <textarea id="seo-desc" rows="3" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:outline-none focus:border-red-500">${store.escapeHtml(seo.description)}</textarea>
              <span class="text-[10px] text-neutral-500">150 - 160 caracteres recomendados</span>
            </div>

            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Palabras Clave Principales (Keywords)</label>
              <input type="text" id="seo-keywords" value="${store.escapeHtml(seo.keywords)}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:outline-none focus:border-red-500" />
            </div>
          </div>

          <!-- Google SERP Card Preview -->
          <div class="p-4 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-1">
            <span class="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block mb-1">Vista Previa en Google Ecuador</span>
            <div class="text-[11px] text-neutral-500 flex items-center gap-1.5">
              <span>${window.location.origin && window.location.origin !== 'null' ? window.location.origin : 'https://onfireprotect.com'}</span>
            </div>
            <h4 id="seo-preview-title" class="text-sm font-semibold text-blue-700">
              ${store.escapeHtml(seo.title)}
            </h4>
            <p id="seo-preview-desc" class="text-xs text-neutral-600 line-clamp-2">
              ${store.escapeHtml(seo.description)}
            </p>
          </div>

          <!-- Technical SEO & Indexability Status -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-[11px]">
            <a href="sitemap.xml" target="_blank" class="p-3 rounded-xl bg-[#f8fafc] hover:bg-neutral-100 border border-neutral-200 transition-colors">
              <span class="font-bold text-neutral-900 block">Sitemap XML Dinámico ↗</span>
              <span class="text-neutral-500">Rutas y catálogo Live DB</span>
            </a>
            <a href="robots.txt" target="_blank" class="p-3 rounded-xl bg-[#f8fafc] hover:bg-neutral-100 border border-neutral-200 transition-colors">
              <span class="font-bold text-neutral-900 block">Robots.txt ↗</span>
              <span class="text-neutral-500">Indexación Googlebot</span>
            </a>
            <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200">
              <span class="font-bold text-neutral-900 block">OpenGraph + Schema.org</span>
              <span class="text-emerald-600 font-semibold">Activo en HTML</span>
            </div>
          </div>

          <div class="pt-2">
            <button id="btn-save-seo" class="px-5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-xs shadow-sm">
              Guardar Metadatos SEO
            </button>
          </div>
        </div>
      </div>
    `;

    return adminLayout.render(contentHtml, 'seo');
  },
  mount() {
    adminLayout.mount();
    const titleInput = document.getElementById('seo-title');
    const descInput = document.getElementById('seo-desc');
    const kwInput = document.getElementById('seo-keywords');
    const prevTitle = document.getElementById('seo-preview-title');
    const prevDesc = document.getElementById('seo-preview-desc');

    if (titleInput && prevTitle) {
      titleInput.addEventListener('input', () => { prevTitle.textContent = titleInput.value; });
    }
    if (descInput && prevDesc) {
      descInput.addEventListener('input', () => { prevDesc.textContent = descInput.value; });
    }

    const btn = document.getElementById('btn-save-seo');
    if (btn) btn.addEventListener('click', () => {
      const cfg = JSON.parse(JSON.stringify(store.getSiteConfig()));
      cfg.seo = {
        title: titleInput ? titleInput.value.trim() : '',
        description: descInput ? descInput.value.trim() : '',
        keywords: kwInput ? kwInput.value.trim() : ''
      };
      store.saveSiteConfig(cfg);
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && cfg.seo.description) metaDesc.setAttribute('content', cfg.seo.description);
      toast.show({ title: "SEO guardado", message: "Metadatos guardados en la configuración del sitio.", type: "success" });
    });
  }
};

// ==========================================
// 6. REPORTES Y MÉTRICAS (DINÁMICOS DESDE BD)
// ==========================================
export const adminReportsView = {
  render() {
    const orders = store.getOrders();
    const quotes = store.getQuotes();
    const products = store.getProducts();

    const validOrders = orders.filter(o => o.status !== 'Cancelado');
    const totalRevenue = validOrders.reduce((acc, o) => acc + (Number(o.total) || 0), 0);
    const avgTicket = validOrders.length > 0 ? totalRevenue / validOrders.length : 0;

    const wonCount = quotes.filter(q => q.stage === 'ganada').length;
    const approvalRate = quotes.length > 0 ? Math.round((wonCount / quotes.length) * 1000) / 10 : 0;

    // Agregar ventas reales por producto desde pedidos reales
    const salesByProduct = {};
    validOrders.forEach(o => {
      (o.items || []).forEach(it => {
        const key = it.name || it.id;
        if (!salesByProduct[key]) salesByProduct[key] = { name: it.name, sold: 0, total: 0 };
        const qty = Number(it.quantity) || 1;
        salesByProduct[key].sold += qty;
        salesByProduct[key].total += qty * (Number(it.price) || 0);
      });
    });

    const topProducts = Object.values(salesByProduct).sort((a, b) => b.total - a.total).slice(0, 5);
    const maxProdTotal = topProducts.length > 0 ? Math.max(...topProducts.map(p => p.total), 1) : 1;

    // Marca predominante por pedidos reales o catálogo actual
    const brandCounts = {};
    products.forEach(p => {
      brandCounts[p.brand] = (brandCounts[p.brand] || 0) + 1;
    });
    const topBrandEntry = Object.entries(brandCounts).sort((a, b) => b[1] - a[1])[0] || ['Detnov', 0];
    const topBrandPct = products.length > 0 ? Math.round((topBrandEntry[1] / products.length) * 100) : 0;

    const contentHtml = `
      <div class="space-y-6">
        <div>
          <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Reportes &amp; Desempeño Comercial</h1>
          <p class="text-xs text-neutral-500">Métricas reales consolidadas de ventas, cotizaciones aprobadas y rotación de equipamiento.</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold block">Ticket Promedio por Pedido</span>
            <span class="text-2xl font-black text-neutral-900 tabular-nums mt-1 block">$${avgTicket.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD</span>
            <span class="text-[10px] text-neutral-500 mt-1 block">Basado en ${validOrders.length} pedidos válidos</span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold block">Tasa de Aprobación de Cotizaciones</span>
            <span class="text-2xl font-black text-neutral-900 tabular-nums mt-1 block">${approvalRate}%</span>
            <span class="text-[10px] text-neutral-500 mt-1 block">${wonCount} ganadas de ${quotes.length} solicitudes</span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold block">Marca Principal en Catálogo</span>
            <span class="text-2xl font-black text-neutral-900 tabular-nums mt-1 block">${store.escapeHtml(topBrandEntry[0])} (${topBrandPct}%)</span>
            <span class="text-[10px] text-neutral-500 mt-1 block">${products.length} equipos activos</span>
          </div>
        </div>

        <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 space-y-4 shadow-xs">
          <h3 class="text-sm font-bold text-neutral-900">Equipos con Mayor Facturación</h3>
          ${topProducts.length > 0 ? `
            <div class="space-y-3 text-xs">
              ${topProducts.map(item => {
                const pct = Math.max(8, Math.round((item.total / maxProdTotal) * 100));
                return `
                  <div class="space-y-1">
                    <div class="flex justify-between text-xs">
                      <span class="text-neutral-900 font-medium">${store.escapeHtml(item.name)} (${item.sold} un.)</span>
                      <span class="font-mono font-bold text-neutral-700">$${item.total.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD</span>
                    </div>
                    <div class="w-full h-2 rounded-full bg-[#eef1f6] overflow-hidden">
                      <div class="h-full bg-gradient-to-r from-red-600 to-orange-500 rounded-full" style="width: ${pct}%"></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `
            <div class="p-8 rounded-xl bg-[#f8fafc] border border-dashed border-neutral-200 text-center text-xs text-neutral-400">
              Aún no hay ventas completadas para generar el ranking de equipos.
            </div>
          `}
        </div>
      </div>
    `;

    return adminLayout.render(contentHtml, 'reportes');
  },
  mount() {
    adminLayout.mount();
  }
};

// ==========================================
// 7. GESTIÓN DE USUARIOS (REAL MYSQL)
// ==========================================
export const adminUsersView = {
  render() {
    const users = store.getUsers();

    const contentHtml = `
      <div class="space-y-6">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Usuarios y Permisos</h1>
            <p class="text-xs text-neutral-500">Control de acceso al panel administrativo y cuentas de clientes registradas.</p>
          </div>
          <button id="btn-new-user" class="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-xs shadow-sm">
            + Nuevo Usuario
          </button>
        </div>

        <div class="bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-[#f8fafc] text-neutral-500 uppercase text-[10px] font-bold tracking-wider border-b border-neutral-200">
                <tr>
                  <th class="px-4 py-3.5">Nombre</th>
                  <th class="px-4 py-3.5">Correo Electrónico</th>
                  <th class="px-4 py-3.5">Rol de Acceso</th>
                  <th class="px-4 py-3.5">Empresa</th>
                  <th class="px-4 py-3.5">Estado</th>
                  <th class="px-4 py-3.5 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-100">
                ${users.map(u => `
                  <tr class="hover:bg-[#f8fafc] transition-colors">
                    <td class="px-4 py-3 font-bold text-neutral-900">${store.escapeHtml(u.name)}</td>
                    <td class="px-4 py-3 text-neutral-600 font-mono">${store.escapeHtml(u.email)}</td>
                    <td class="px-4 py-3">
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${u.role === 'ADMIN' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-blue-50 text-blue-700 border border-blue-200'}">
                        ${store.escapeHtml(u.role)} (${store.escapeHtml(u.roleTitle || u.role)})
                      </span>
                    </td>
                    <td class="px-4 py-3 text-neutral-600">${store.escapeHtml(u.company || 'OnFire')}</td>
                    <td class="px-4 py-3">
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${u.status === 'Inactivo' ? 'bg-neutral-100 text-neutral-500 border border-neutral-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}">
                        ${store.escapeHtml(u.status || 'Activo')}
                      </span>
                    </td>
                    <td class="px-4 py-3 text-right">
                      <button data-toggle-user="${store.escapeHtml(u.id)}" data-next-status="${u.status === 'Inactivo' ? 'Activo' : 'Inactivo'}" class="px-2.5 py-1 rounded-lg bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-700 hover:text-white text-[11px] font-semibold transition-colors">
                        ${u.status === 'Inactivo' ? 'Activar' : 'Desactivar'}
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    return adminLayout.render(contentHtml, 'usuarios');
  },
  mount() {
    adminLayout.mount();
    const btn = document.getElementById('btn-new-user');
    if (btn) btn.addEventListener('click', async () => {
      const name = prompt("Nombre completo del usuario:", "Equipo Operaciones OnFire");
      if (!name || !name.trim()) return;
      const email = prompt("Correo electrónico:", "operaciones@onfire.ec");
      if (!email || !email.trim()) return;
      const roleInput = (prompt("Rol (ADMIN o CLIENTE):", "ADMIN") || "CLIENTE").trim().toUpperCase();
      const role = roleInput === 'ADMIN' ? 'ADMIN' : 'CLIENTE';
      const password = prompt("Contraseña inicial (mínimo 6 caracteres):", "OnFire2026!");
      if (!password || password.length < 6) return;

      try {
        await store.createUser({ name: name.trim(), email: email.trim(), role, password, company: 'OnFire' });
        toast.show({ title: "Usuario creado", message: `Acceso habilitado para ${email}.`, type: "success" });
        const app = document.getElementById('app');
        if (app) { app.innerHTML = this.render(); this.mount(); }
      } catch (err) {
        toast.show({ title: "Error", message: err.message || "No se pudo crear el usuario.", type: "error" });
      }
    });

    document.querySelectorAll('[data-toggle-user]').forEach(toggleBtn => {
      toggleBtn.addEventListener('click', async () => {
        const id = toggleBtn.getAttribute('data-toggle-user');
        const nextStatus = toggleBtn.getAttribute('data-next-status');
        try {
          await store.toggleUserStatus(id, nextStatus);
          toast.show({ title: "Estado actualizado", message: `Usuario marcado como ${nextStatus}.`, type: "info" });
          const app = document.getElementById('app');
          if (app) { app.innerHTML = this.render(); this.mount(); }
        } catch (err) {
          toast.show({ title: "No permitido", message: err.message, type: "error" });
        }
      });
    });
  }
};

// ==========================================
// 8. REGISTRO DE ACTIVIDAD (AUDIT TRAIL)
// ==========================================
export const adminActivityView = {
  render() {
    const activity = store.getActivity();

    const contentHtml = `
      <div class="space-y-6">
        <div>
          <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Registro de Actividad &amp; Auditoría</h1>
          <p class="text-xs text-neutral-500">Trazabilidad de cambios realizados por administradores y acciones del sistema.</p>
        </div>

        <div class="bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-[#f8fafc] text-neutral-500 uppercase text-[10px] font-bold tracking-wider border-b border-neutral-200">
                <tr>
                  <th class="px-4 py-3.5">Fecha y Hora</th>
                  <th class="px-4 py-3.5">Usuario / Responsable</th>
                  <th class="px-4 py-3.5">Acción Realizada</th>
                  <th class="px-4 py-3.5">IP Origen</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-100">
                ${activity.map(a => `
                  <tr class="hover:bg-[#f8fafc] transition-colors">
                    <td class="px-4 py-3 text-neutral-500 font-mono text-[11px]">${a.date}</td>
                    <td class="px-4 py-3 font-bold text-neutral-900">${a.admin}</td>
                    <td class="px-4 py-3 text-neutral-700">${a.action}</td>
                    <td class="px-4 py-3 text-neutral-400 font-mono text-[11px]">${a.ip || '190.152.14.88'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    return adminLayout.render(contentHtml, 'actividad');
  },
  mount() {
    adminLayout.mount();
  }
};
