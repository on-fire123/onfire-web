/**
 * ONFIRE - GESTIÓN DE PRODUCTOS (ADMIN)
 * Catálogo completo, filtrado por marcas/categorías, control de precios/stock y modal de alta/edición
 */

import { ONFIRE_DATA } from '../data.js';
import { store } from '../store.js';
import { adminLayout, adminIcon } from './adminLayout.js';
import { toast } from '../components/toast.js';

export const adminProductsView = {
  currentFilterCategory: 'all',
  searchQuery: '',

  render() {
    const products = store.getProducts();

    // Check URL params for action=new or search=...
    const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
    if (urlParams.has('search')) {
      this.searchQuery = urlParams.get('search');
    }

    // Filter
    const filtered = products.filter(p => {
      const matchCat = this.currentFilterCategory === 'all' || 
        p.category === this.currentFilterCategory ||
        (p.categoryName && p.categoryName.toLowerCase().includes(this.currentFilterCategory.toLowerCase()));
      const matchSearch = !this.searchQuery || 
        p.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        (p.sku && p.sku.toLowerCase().includes(this.searchQuery.toLowerCase())) ||
        (p.id && p.id.toLowerCase().includes(this.searchQuery.toLowerCase())) ||
        (p.brand && p.brand.toLowerCase().includes(this.searchQuery.toLowerCase()));
      return matchCat && matchSearch;
    });

    const contentHtml = `
      <div class="space-y-6">
        
        <!-- Header & Action Row -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Catálogo de Productos</h1>
            <p class="text-xs text-neutral-500">Administra equipamiento certificado, precios en dólares (Ecuador) y niveles de inventario.</p>
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button id="btn-export-products" class="px-3 py-2 rounded-xl bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-200 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 shadow-xs whitespace-nowrap">
              ${adminIcon('download', 'w-3.5 h-3.5 text-neutral-500')}
              <span>Exportar CSV</span>
            </button>
            <button id="btn-new-product" class="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition-all whitespace-nowrap">
              <span>+ Nuevo Producto</span>
            </button>
          </div>
        </div>

        <!-- Filter & Search Toolbar -->
        <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <div class="w-full md:w-80 relative">
            <input type="text" id="products-search-input" value="${this.searchQuery}" placeholder="Buscar por SKU, nombre, modelo..." class="w-full pl-9 pr-4 py-2 rounded-xl bg-[#f4f5f7] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
            <svg class="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>

          <div class="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <span class="text-neutral-500 text-[11px] font-semibold">Categoría:</span>
            <select id="products-category-filter" class="px-3 py-2 rounded-xl bg-[#f4f5f7] border border-neutral-200 text-neutral-800 focus:outline-none focus:bg-white focus:border-red-500">
              <option value="all" ${this.currentFilterCategory === 'all' ? 'selected' : ''}>Todas las categorías</option>
              ${ONFIRE_DATA.categories.map(c => `
                <option value="${c.id}" ${this.currentFilterCategory === c.id ? 'selected' : ''}>${c.name}</option>
              `).join('')}
            </select>
          </div>
        </div>

        <!-- Products Table -->
        <div class="bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-[#f8fafc] text-neutral-500 uppercase text-[10px] font-bold tracking-wider border-b border-neutral-200">
                <tr>
                  <th class="px-3.5 py-3">Equipo / Producto</th>
                  <th class="px-3.5 py-3 hidden 2xl:table-cell">SKU / Modelo</th>
                  <th class="px-3.5 py-3 hidden xl:table-cell">Marca</th>
                  <th class="px-3.5 py-3 hidden xl:table-cell">Categoría</th>
                  <th class="px-3.5 py-3">Precio USD</th>
                  <th class="px-3.5 py-3">Stock</th>
                  <th class="px-3.5 py-3">Estado</th>
                  <th class="px-3.5 py-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-100">
                ${filtered.length === 0 ? `
                  <tr>
                    <td colspan="8" class="text-center py-12 text-neutral-500">
                      No se encontraron productos con los criterios de búsqueda seleccionados.
                    </td>
                  </tr>
                ` : filtered.map(p => {
                  const stock = p.stock !== undefined ? p.stock : 24;
                  const isLow = stock > 0 && stock <= 5;
                  const isOut = stock === 0;

                  return `
                    <tr class="hover:bg-[#f8fafc] transition-colors group">
                      <td class="px-3.5 py-3">
                        <div class="flex items-center gap-3">
                          <div class="w-10 h-10 rounded-xl bg-[#f4f5f7] border border-neutral-200/70 p-1 flex items-center justify-center flex-shrink-0">
                            <img src="${p.thumbnail || 'assets/images/products/detnov-dod-220.jpg'}" alt="${p.name}" class="w-8 h-8 object-contain" />
                          </div>
                          <div class="min-w-0">
                            <span class="font-bold text-neutral-900 block group-hover:text-red-600 transition-colors leading-snug">${p.name}</span>
                            <span class="text-[10px] text-neutral-500 block">
                              <span class="xl:hidden font-semibold text-neutral-700">${p.brand} · </span>
                              <span class="2xl:hidden font-mono">${p.sku || p.id} · </span>
                              ${p.type || 'Equipo Certificado'}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td class="px-3.5 py-3 font-mono font-semibold text-neutral-700 hidden 2xl:table-cell">
                        ${p.sku || p.id}
                      </td>
                      <td class="px-3.5 py-3 font-bold text-neutral-800 hidden xl:table-cell">
                        ${p.brand}
                      </td>
                      <td class="px-3.5 py-3 text-neutral-500 hidden xl:table-cell">
                        ${p.categoryName || p.category}
                      </td>
                      <td class="px-3.5 py-3 font-black text-neutral-900 whitespace-nowrap">
                        ${p.price != null ? `$${Number(p.price).toFixed(2)}` : '<span class="text-orange-600 text-[11px] font-semibold">Cotización</span>'}
                      </td>
                      <td class="px-3.5 py-3 font-mono font-bold whitespace-nowrap ${isOut ? 'text-red-600' : isLow ? 'text-amber-600' : 'text-neutral-800'}">
                        ${stock} un.
                      </td>
                      <td class="px-3.5 py-3">
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap ${
                          isOut
                            ? 'bg-red-50 text-red-700 border border-red-200'
                            : isLow
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        }">
                          ${isOut ? 'Agotado' : isLow ? 'Crítico' : 'Disponible'}
                        </span>
                      </td>
                      <td class="px-3.5 py-3 text-right whitespace-nowrap">
                        <div class="flex items-center justify-end gap-1.5">
                          <button data-edit-prod="${p.id}" class="p-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 transition-colors" title="Editar producto">
                            ${adminIcon('edit', 'w-3.5 h-3.5')}
                          </button>
                          <button data-delete-prod="${p.id}" data-name="${p.name}" class="p-1.5 rounded-lg bg-[#f4f5f7] hover:bg-red-50 text-neutral-700 hover:text-red-600 transition-colors" title="Eliminar producto">
                            ${adminIcon('trash', 'w-3.5 h-3.5')}
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <div class="p-4 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
            <span>Mostrando ${filtered.length} de ${products.length} productos registrados</span>
            <span class="text-[11px]">Moneda oficial: Dólares Americanos (USD)</span>
          </div>
        </div>

        <!-- Product Modal Container (Hidden) -->
        <div id="product-modal-backdrop" class="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 hidden">
          <div class="w-full max-w-xl rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto text-neutral-900">
            <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
              <h3 id="modal-product-title" class="text-base font-bold text-neutral-900">Nuevo Producto</h3>
              <button id="modal-product-close" class="text-neutral-400 hover:text-neutral-900">✕</button>
            </div>

            <form id="product-form" class="space-y-4 text-xs">
              <input type="hidden" id="prod-id" />

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div class="sm:col-span-2">
                  <label class="block font-semibold text-neutral-700 mb-1">Nombre del Producto / Equipo *</label>
                  <input type="text" id="prod-name" required placeholder="Ej: Detector Térmico Analógico DTD-210" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500 text-xs" />
                </div>

                <div>
                  <label class="block font-semibold text-neutral-700 mb-1">SKU / Código *</label>
                  <input type="text" id="prod-sku" required placeholder="DET-DTD210" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500 text-xs" />
                </div>

                <div>
                  <label class="block font-semibold text-neutral-700 mb-1">Marca *</label>
                  <select id="prod-brand" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs">
                    <option value="Detnov">Detnov</option>
                    <option value="Bosch">Bosch</option>
                    <option value="Jade Bird">Jade Bird</option>
                    <option value="Securiton">Securiton</option>
                    <option value="DSPA">DSPA</option>
                    <option value="Chemori">Chemori</option>
                    <option value="OnFire">OnFire</option>
                    <option value="FirePro">FirePro</option>
                    <option value="Kidde">Kidde</option>
                  </select>
                </div>

                <div>
                  <label class="block font-semibold text-neutral-700 mb-1">Categoría *</label>
                  <select id="prod-category" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs">
                    ${ONFIRE_DATA.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
                  </select>
                </div>

                <div>
                  <label class="block font-semibold text-neutral-700 mb-1">Precio USD (Vacío = Cotización)</label>
                  <input type="number" step="0.01" id="prod-price" placeholder="65.00 o vacío para cotización" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500 text-xs" />
                </div>

                <div>
                  <label class="block font-semibold text-neutral-700 mb-1">Stock Inicial *</label>
                  <input type="number" id="prod-stock" required value="20" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500 text-xs" />
                </div>

                <div>
                  <label class="block font-semibold text-neutral-700 mb-1">Imagen del Producto (Preset o Subir)</label>
                  <select id="prod-img" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs">
                    <option value="assets/images/products/detnov-dod-220.jpg">Detector DOD-220</option>
                    <option value="assets/images/products/detnov-cad-150-mini.jpg">Central CAD-150</option>
                    <option value="assets/images/products/dspa-5-1.png">Generador DSPA</option>
                    <option value="assets/images/products/detnov-sfd-230.jpg">Sirena SGD-010</option>
                    <option value="assets/images/products/detnov-pcd-100.jpg">Pulsador PCD-100</option>
                    <option value="assets/images/products/securiton-asd-535.png">Aspiración ASD-535</option>
                  </select>
                  <input type="text" id="prod-img-custom" placeholder="O ruta/URL subida (ej: uploads/products/...)" class="w-full mt-1.5 px-3 py-1.5 rounded-lg bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-[11px]" />
                  <input type="file" id="prod-img-file" accept=".jpg,.jpeg,.png,.webp,.svg" class="w-full mt-1.5 text-[11px] file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:bg-neutral-900 file:text-white file:font-semibold hover:file:bg-red-600 text-neutral-500" />
                </div>

                <div class="sm:col-span-2">
                  <label class="block font-semibold text-neutral-700 mb-1">Ficha Técnica PDF (Opcional)</label>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input type="text" id="prod-datasheet-url" placeholder="uploads/datasheets/ficha.pdf" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
                    <input type="file" id="prod-datasheet-file" accept=".pdf" class="w-full text-[11px] file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-red-600 file:text-white file:font-semibold text-neutral-500" />
                  </div>
                </div>

                <div class="sm:col-span-2">
                  <label class="block font-semibold text-neutral-700 mb-1">Descripción Técnica Breve</label>
                  <textarea id="prod-desc" rows="3" placeholder="Dispositivo certificado bajo normativa EN54..." class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500 text-xs"></textarea>
                </div>

                <div class="sm:col-span-2 flex items-center gap-2">
                  <input type="checkbox" id="prod-featured" class="rounded border-neutral-300 text-red-600 focus:ring-0" />
                  <label for="prod-featured" class="text-neutral-700 font-semibold cursor-pointer">Destacar en la página de inicio (Home)</label>
                </div>
              </div>

              <div class="pt-4 border-t border-neutral-100 flex items-center justify-end gap-2">
                <button type="button" id="modal-cancel-btn" class="px-4 py-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 font-semibold text-xs">
                  Cancelar
                </button>
                <button type="submit" class="px-5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-sm">
                  Guardar Producto
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    `;

    return adminLayout.render(contentHtml, 'productos');
  },

  mount() {
    adminLayout.mount();

    // Check if opened with action=new
    const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
    if (urlParams.get('action') === 'new') {
      this.openProductModal();
    }

    // Search input
    const searchInput = document.getElementById('products-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        this.reload();
      });
    }

    // Category filter
    const catFilter = document.getElementById('products-category-filter');
    if (catFilter) {
      catFilter.addEventListener('change', (e) => {
        this.currentFilterCategory = e.target.value;
        this.reload();
      });
    }

    // New product button
    const newBtn = document.getElementById('btn-new-product');
    if (newBtn) {
      newBtn.addEventListener('click', () => this.openProductModal());
    }

    // Export CSV
    const exportBtn = document.getElementById('btn-export-products');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const prods = store.getProducts();
        store.downloadCsv(
          'catalogo-onfire.csv',
          ['ID', 'SKU', 'Nombre', 'Marca', 'Categoría', 'Precio USD', 'Stock', 'Tipo'],
          prods.map(p => [p.id, p.sku || p.id, p.name, p.brand, p.category, p.price != null ? p.price : 'Cotización', p.stock ?? 0, p.type])
        );
        toast.show({
          title: "Catálogo exportado",
          message: "Se descargó el archivo catalogo-onfire.csv con las existencias actuales.",
          type: "success"
        });
      });
    }

    // Edit product buttons
    document.querySelectorAll('[data-edit-prod]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-edit-prod');
        const prod = store.getProductById(id);
        if (prod) this.openProductModal(prod);
      });
    });

    // Delete product buttons
    document.querySelectorAll('[data-delete-prod]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-delete-prod');
        const name = btn.getAttribute('data-name');
        if (confirm(`¿Estás seguro de que deseas eliminar el producto '${name}'?`)) {
          store.deleteProduct(id);
          toast.show({
            title: "Producto eliminado",
            message: `El producto ${name} ha sido retirado del catálogo.`,
            type: "info"
          });
          this.reload();
        }
      });
    });

    // Modal close & form submission
    const modalBackdrop = document.getElementById('product-modal-backdrop');
    const modalClose = document.getElementById('modal-product-close');
    const modalCancel = document.getElementById('modal-cancel-btn');
    const form = document.getElementById('product-form');

    const closeModal = () => modalBackdrop && modalBackdrop.classList.add('hidden');
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalCancel) modalCancel.addEventListener('click', closeModal);

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('prod-id').value;
        const name = document.getElementById('prod-name').value;
        const sku = document.getElementById('prod-sku').value;
        const brand = document.getElementById('prod-brand').value;
        const category = document.getElementById('prod-category').value;
        const price = parseFloat(document.getElementById('prod-price').value);
        const stock = parseInt(document.getElementById('prod-stock').value, 10);
        const imgPreset = document.getElementById('prod-img').value;
        const imgCustom = document.getElementById('prod-img-custom')?.value.trim() || '';
        const imgFileInput = document.getElementById('prod-img-file');
        const dsUrlInput = document.getElementById('prod-datasheet-url');
        const dsFileInput = document.getElementById('prod-datasheet-file');
        const desc = document.getElementById('prod-desc').value;
        const featured = document.getElementById('prod-featured').checked;

        let finalImg = imgCustom || imgPreset;
        if (imgFileInput && imgFileInput.files && imgFileInput.files[0]) {
          try {
            const upImg = await store.uploadFile(imgFileInput.files[0], 'products');
            if (upImg && upImg.url) finalImg = upImg.url;
          } catch (err) {
            toast.show({ title: "Error al subir imagen", message: err.message, type: "error" });
            return;
          }
        }

        let finalDatasheet = dsUrlInput?.value.trim() || '';
        if (dsFileInput && dsFileInput.files && dsFileInput.files[0]) {
          try {
            const upDs = await store.uploadFile(dsFileInput.files[0], 'datasheets');
            if (upDs && upDs.url) finalDatasheet = upDs.url;
          } catch (err) {
            toast.show({ title: "Error al subir PDF", message: err.message, type: "error" });
            return;
          }
        }

        const catObj = ONFIRE_DATA.categories.find(c => c.id === category || c.name === category);
        const rawPrice = document.getElementById('prod-price').value;
        const parsedPrice = rawPrice !== '' ? parseFloat(rawPrice) : null;
        const finalPrice = (parsedPrice !== null && !Number.isNaN(parsedPrice) && parsedPrice > 0) ? parsedPrice : null;

        const prodData = {
          name,
          sku,
          brand,
          category: catObj ? catObj.id : category,
          categoryName: catObj ? catObj.name : category,
          type: finalPrice !== null ? 'direct_sale' : 'quote',
          price: finalPrice,
          stock,
          thumbnail: finalImg,
          datasheetUrl: finalDatasheet || null,
          description: desc,
          featured
        };

        if (id) {
          prodData.id = id;
        }

        store.saveProduct(prodData);
        closeModal();

        toast.show({
          title: id ? "Producto actualizado" : "Producto creado",
          message: `El producto '${name}' ha sido guardado exitosamente.`,
          type: "success"
        });

        this.reload();
      });
    }
  },

  openProductModal(prod = null) {
    const backdrop = document.getElementById('product-modal-backdrop');
    const title = document.getElementById('modal-product-title');
    const idInput = document.getElementById('prod-id');
    const nameInput = document.getElementById('prod-name');
    const skuInput = document.getElementById('prod-sku');
    const brandInput = document.getElementById('prod-brand');
    const catInput = document.getElementById('prod-category');
    const priceInput = document.getElementById('prod-price');
    const stockInput = document.getElementById('prod-stock');
    const imgInput = document.getElementById('prod-img');
    const imgCustomInput = document.getElementById('prod-img-custom');
    const imgFileInput = document.getElementById('prod-img-file');
    const dsUrlInput = document.getElementById('prod-datasheet-url');
    const dsFileInput = document.getElementById('prod-datasheet-file');
    const descInput = document.getElementById('prod-desc');
    const featInput = document.getElementById('prod-featured');

    if (!backdrop) return;
    if (imgFileInput) imgFileInput.value = '';
    if (dsFileInput) dsFileInput.value = '';

    if (prod) {
      title.textContent = `Editar Producto: ${prod.name}`;
      idInput.value = prod.id;
      nameInput.value = prod.name;
      skuInput.value = prod.sku || prod.id;
      brandInput.value = prod.brand;
      const catMatch = ONFIRE_DATA.categories.find(c => c.id === prod.category || c.name === prod.category);
      catInput.value = catMatch ? catMatch.id : (ONFIRE_DATA.categories[0]?.id || 'deteccion');
      priceInput.value = prod.price !== null && prod.price !== undefined ? prod.price : '';
      stockInput.value = prod.stock !== undefined ? prod.stock : 20;
      const thumb = prod.thumbnail || 'assets/images/products/detnov-dod-220.jpg';
      const hasOption = Array.from(imgInput.options).some(o => o.value === thumb);
      imgInput.value = hasOption ? thumb : 'assets/images/products/detnov-dod-220.jpg';
      if (imgCustomInput) imgCustomInput.value = hasOption ? '' : thumb;
      if (dsUrlInput) dsUrlInput.value = prod.datasheetUrl || '';
      descInput.value = prod.description || '';
      featInput.checked = !!prod.featured;
    } else {
      title.textContent = "Nuevo Producto";
      idInput.value = '';
      nameInput.value = '';
      skuInput.value = 'ONF-' + Math.floor(100 + Math.random() * 900);
      brandInput.value = 'Detnov';
      catInput.value = 'deteccion';
      priceInput.value = '85.00';
      stockInput.value = '15';
      imgInput.value = 'assets/images/products/detnov-dod-220.jpg';
      if (imgCustomInput) imgCustomInput.value = '';
      if (dsUrlInput) dsUrlInput.value = '';
      descInput.value = 'Equipo certificado para protección contra incendios en Guayaquil.';
      featInput.checked = false;
    }

    backdrop.classList.remove('hidden');
  },

  reload() {
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = this.render();
      this.mount();
    }
  }
};
