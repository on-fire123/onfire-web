/**
 * ONFIRE - GESTIÓN DE PEDIDOS Y FACTURACIÓN (ADMIN)
 * Seguimiento de órdenes online, estados de despacho, comprobantes SRI y detalle de clientes
 */

import { store } from '../store.js';
import { apiClient } from '../api.js';
import { adminLayout, adminIcon, openPrintableDocument } from './adminLayout.js';
import { toast } from '../components/toast.js';

export const adminOrdersView = {
  currentStatusFilter: 'all',
  searchQuery: '',

  render() {
    const orders = store.getOrders();

    const filtered = orders.filter(o => {
      const matchStatus = this.currentStatusFilter === 'all' || o.status === this.currentStatusFilter;
      const matchSearch = !this.searchQuery ||
        o.orderNumber.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        o.customer.firstName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        o.customer.lastName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        (o.customer.company && o.customer.company.toLowerCase().includes(this.searchQuery.toLowerCase()));
      return matchStatus && matchSearch;
    });

    const totalSales = orders.reduce((acc, o) => acc + (o.total || 0), 0);

    const contentHtml = `
      <div class="space-y-6">
        
        <!-- Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Pedidos y Despacho</h1>
              <span class="px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-100 text-neutral-600 border border-neutral-200/80 tabular-nums">
                ${orders.length} órdenes
              </span>
            </div>
            <p class="text-xs text-neutral-500">Control de compras en línea, despachos en Guayaquil / nivel nacional y facturación SRI.</p>
          </div>

          <div class="flex items-center gap-2">
            <button id="btn-export-orders" class="px-3.5 py-2 rounded-xl bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-200 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 shadow-xs">
              ${adminIcon('download', 'w-3.5 h-3.5 text-neutral-500')}
              <span>Exportar reporte</span>
            </button>
          </div>
        </div>

        <!-- KPI Strip -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">Facturación Total</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">$${totalSales.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">Por Preparar</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">
              ${(() => { const n = orders.filter(o => o.status === 'Preparando').length; return `${n} ${n === 1 ? 'pedido' : 'pedidos'}`; })()}
            </span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">En Tránsito / Enviados</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">
              ${(() => { const n = orders.filter(o => o.status === 'Enviado').length; return `${n} ${n === 1 ? 'pedido' : 'pedidos'}`; })()}
            </span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">Completados</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">
              ${(() => { const n = orders.filter(o => o.status === 'Entregado').length; return `${n} ${n === 1 ? 'entregado' : 'entregados'}`; })()}
            </span>
          </div>
        </div>

        <!-- Filter & Search Toolbar -->
        <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <div class="w-full md:w-80 relative">
            <input type="text" id="orders-search-input" value="${this.searchQuery}" placeholder="Buscar por # pedido, cliente, empresa..." class="w-full pl-9 pr-4 py-2 rounded-xl bg-[#f4f5f7] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
            <svg class="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>

          <div class="flex items-center gap-1.5 bg-[#f4f5f7] p-1 rounded-xl border border-neutral-200 text-xs overflow-x-auto w-full md:w-auto">
            ${['all', 'Preparando', 'Enviado', 'Entregado'].map(st => `
              <button data-order-status-filter="${st}" class="px-3 py-1.5 rounded-lg font-bold transition-all ${
                this.currentStatusFilter === st
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-500 hover:text-neutral-900'
              }">
                ${st === 'all' ? 'Todos' : st}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Orders Table -->
        <div class="bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-[#f8fafc] text-neutral-500 uppercase text-[10px] font-bold tracking-wider border-b border-neutral-200">
                <tr>
                  <th class="px-3.5 py-3">Pedido #</th>
                  <th class="px-3.5 py-3 hidden xl:table-cell">Fecha</th>
                  <th class="px-3.5 py-3">Cliente / Empresa</th>
                  <th class="px-3.5 py-3 hidden xl:table-cell">Entrega</th>
                  <th class="px-3.5 py-3">Pago</th>
                  <th class="px-3.5 py-3">Total</th>
                  <th class="px-3.5 py-3">Estado Despacho</th>
                  <th class="px-3.5 py-3 text-right">Detalle</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-100">
                ${filtered.map(o => {
                  const statusColors = {
                    'Preparando': 'bg-amber-50 text-amber-700 border-amber-200',
                    'Enviado': 'bg-blue-50 text-blue-700 border-blue-200',
                    'Entregado': 'bg-emerald-50 text-emerald-700 border-emerald-200',
                    'Cancelado': 'bg-red-50 text-red-700 border-red-200'
                  };
                  const deliveryLabel = o.shipping.method === 'retiro' ? 'Retiro en Oficina' : `${o.shipping.city || 'Guayaquil'}`;

                  return `
                    <tr class="hover:bg-[#f8fafc] transition-colors">
                      <td class="px-3.5 py-3 whitespace-nowrap">
                        <span class="font-mono font-bold text-red-600 block">#${o.orderNumber}</span>
                        <span class="text-[10px] text-neutral-500 xl:hidden block">${o.date}</span>
                      </td>
                      <td class="px-3.5 py-3 text-neutral-500 hidden xl:table-cell whitespace-nowrap">
                        ${o.date}
                      </td>
                      <td class="px-3.5 py-3">
                        <span class="font-bold text-neutral-900 block">${o.customer.firstName} ${o.customer.lastName}</span>
                        <span class="text-[10px] text-neutral-500">${o.customer.company || 'Particular'}</span>
                      </td>
                      <td class="px-3.5 py-3 text-neutral-700 hidden xl:table-cell">
                        ${deliveryLabel}
                      </td>
                      <td class="px-3.5 py-3">
                        <span class="text-[10px] text-neutral-700 block font-medium">${o.paymentMethod}</span>
                        <span class="text-[9px] text-emerald-600 font-bold">● ${o.paymentStatus || 'Pagado'}</span>
                        <span class="text-[10px] text-neutral-500 xl:hidden block">${deliveryLabel}</span>
                      </td>
                      <td class="px-3.5 py-3 font-mono font-black text-neutral-900 whitespace-nowrap">
                        $${o.total.toFixed(2)}
                      </td>
                      <td class="px-3.5 py-3">
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold border whitespace-nowrap ${statusColors[o.status] || 'bg-neutral-100 text-neutral-700 border-neutral-200'}">
                          ${o.status}
                        </span>
                      </td>
                      <td class="px-3.5 py-3 text-right whitespace-nowrap">
                        <button data-view-order="${o.orderNumber}" class="px-2.5 py-1 rounded-lg bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-700 hover:text-white font-semibold text-[11px] transition-colors whitespace-nowrap">
                          Ver orden ↗
                        </button>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Order Detail Modal -->
        <div id="order-modal-backdrop" class="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 hidden">
          <div id="order-modal-content" class="w-full max-w-xl rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto text-neutral-900">
            <!-- Dynamic Modal Content -->
          </div>
        </div>

      </div>
    `;

    return adminLayout.render(contentHtml, 'pedidos');
  },

  mount() {
    adminLayout.mount();

    // Status filter buttons
    document.querySelectorAll('[data-order-status-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.currentStatusFilter = btn.getAttribute('data-order-status-filter');
        this.reload();
      });
    });

    // Search input
    const search = document.getElementById('orders-search-input');
    if (search) {
      search.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        this.reload();
      });
    }

    // View Order Detail
    document.querySelectorAll('[data-view-order]').forEach(btn => {
      btn.addEventListener('click', () => {
        const num = btn.getAttribute('data-view-order');
        const orders = store.getOrders();
        const found = orders.find(o => o.orderNumber === num);
        if (found) this.openOrderDetailModal(found);
      });
    });

    const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
    const targetOrder = urlParams.get('order');
    if (targetOrder) {
      window.history.replaceState(null, '', '#/admin/pedidos');
      const found = store.getOrders().find(o => o.orderNumber === targetOrder);
      if (found) setTimeout(() => this.openOrderDetailModal(found), 40);
    }

    // Export button
    const exportBtn = document.getElementById('btn-export-orders');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const orders = store.getOrders();
        store.downloadCsv(
          'pedidos-onfire.csv',
          ['Pedido', 'Fecha', 'Cliente', 'Empresa', 'Email', 'Subtotal', 'IVA', 'Total USD', 'Método', 'Estado'],
          orders.map(o => [
            o.orderNumber,
            o.date,
            `${o.customer?.firstName || ''} ${o.customer?.lastName || ''}`.trim(),
            o.customer?.company || '',
            o.customer?.email || '',
            o.subtotal,
            o.taxes,
            o.total,
            o.paymentMethod,
            o.status
          ])
        );
        toast.show({
          title: "Reporte generado",
          message: "Se descargó pedidos-onfire.csv con desglose de impuestos SRI.",
          type: "success"
        });
      });
    }
  },

  openOrderDetailModal(o) {
    const backdrop = document.getElementById('order-modal-backdrop');
    const container = document.getElementById('order-modal-content');
    if (!backdrop || !container) return;

    container.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
        <div>
          <span class="text-red-600 font-mono font-bold text-xs">Pedido #${o.orderNumber}</span>
          <h3 class="text-base font-bold text-neutral-900">${o.customer.firstName} ${o.customer.lastName}</h3>
        </div>
        <button id="modal-order-close" class="text-neutral-400 hover:text-neutral-900">✕</button>
      </div>

      <!-- Order Status Changer & Tracking -->
      <div class="p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-2.5 text-xs">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="font-bold text-neutral-900 block">Estado del Despacho:</span>
            <span class="text-[10px] text-neutral-500">Notifica al cliente por correo; al pasar a Cancelado devuelve el stock a bodega.</span>
          </div>
          <select id="modal-order-status-select" class="px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-900 text-xs font-bold">
            <option value="Nuevo" ${o.status === 'Nuevo' ? 'selected' : ''}>Nuevo</option>
            <option value="Preparando" ${o.status === 'Preparando' ? 'selected' : ''}>Preparando</option>
            <option value="Enviado" ${o.status === 'Enviado' ? 'selected' : ''}>Enviado</option>
            <option value="Entregado" ${o.status === 'Entregado' ? 'selected' : ''}>Entregado</option>
            <option value="Cancelado" ${o.status === 'Cancelado' ? 'selected' : ''}>Cancelado</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center gap-2 pt-2 border-t border-neutral-200/70">
          <label for="modal-order-tracking" class="text-[11px] font-semibold text-neutral-700 shrink-0">Guía / Courier (opcional):</label>
          <input type="text" id="modal-order-tracking" value="${store.escapeHtml(o.trackingCode || '')}" placeholder="Ej. Servientrega #884210 o Retiro Oficina" class="flex-1 px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-900 text-xs" />
        </div>
      </div>

      <!-- Products in Order -->
      <div class="space-y-2 text-xs">
        <span class="font-bold text-neutral-900 block">Equipos Comprados:</span>
        <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-2">
          ${(o.items || []).map(it => `
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="text-neutral-500 font-mono">${it.quantity}x</span>
                <span class="text-neutral-900 font-medium">${it.name}</span>
              </div>
              <span class="font-mono font-bold text-neutral-800">$${(it.price * it.quantity).toFixed(2)}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Financial Totals -->
      <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 text-xs space-y-1">
        <div class="flex justify-between text-neutral-500">
          <span>Subtotal 0%:</span>
          <span class="font-mono text-neutral-800">$${(o.subtotal || 0).toFixed(2)}</span>
        </div>
        <div class="flex justify-between text-neutral-500">
          <span>IVA 15% (Ecuador):</span>
          <span class="font-mono text-neutral-800">$${(o.taxes || 0).toFixed(2)}</span>
        </div>
        <div class="flex justify-between text-neutral-900 font-bold text-sm pt-1 border-t border-neutral-200">
          <span>Total Pagado:</span>
          <span class="text-emerald-600 font-mono">$${(o.total || 0).toFixed(2)} USD</span>
        </div>
      </div>

      <!-- Customer & Shipping Data -->
      <div class="grid grid-cols-2 gap-3 text-xs">
        <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200">
          <span class="text-neutral-400 font-bold block text-[10px] uppercase">Datos de Facturación SRI</span>
          <p class="text-neutral-900 mt-1 font-semibold">${o.tax ? o.tax.name : o.customer.company || 'Consumidor Final'}</p>
          <p class="text-neutral-500 text-[11px]">${o.tax ? `${o.tax.type}: ${o.tax.id}` : ''}</p>
        </div>
        <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200">
          <span class="text-neutral-400 font-bold block text-[10px] uppercase">Dirección de Envío</span>
          <p class="text-neutral-900 mt-1 font-semibold">${o.shipping.city || 'Guayaquil'}, ${o.shipping.province || 'Guayas'}</p>
          <p class="text-neutral-500 text-[11px] line-clamp-2">${o.shipping.address || 'Retiro en Bodega'}</p>
        </div>
      </div>

      <div class="pt-4 border-t border-neutral-100 flex items-center justify-between gap-2 flex-wrap">
        <div class="flex flex-wrap items-center gap-2">
          <button id="modal-print-order-pdf" type="button" class="px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold inline-flex items-center gap-1.5">
            <span>🖨️ Imprimir / PDF</span>
          </button>
          <button id="modal-print-invoice" class="px-3 py-1.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 text-xs font-semibold inline-flex items-center gap-1.5">
            ${adminIcon('document', 'w-3.5 h-3.5 text-neutral-600')}
            <span>Factura SRI</span>
          </button>
          ${o.receiptUrl ? `
            <a href="${store.protectedMediaUrl(o.receiptUrl)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors">
              ${adminIcon('paperclip', 'w-3.5 h-3.5')}
              <span>Ver Comprobante</span>
            </a>
          ` : ''}
        </div>
        <button id="modal-save-order-status" class="px-5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-xs shadow-sm">
          Guardar Cambios
        </button>
      </div>
    `;

    backdrop.classList.remove('hidden');

    const closeBtn = document.getElementById('modal-order-close');
    if (closeBtn) closeBtn.addEventListener('click', () => backdrop.classList.add('hidden'));

    const printOrderBtn = document.getElementById('modal-print-order-pdf');
    if (printOrderBtn) {
      printOrderBtn.addEventListener('click', () => {
        const custName = `${o.customer?.firstName || ''} ${o.customer?.lastName || ''}`.trim() || 'Cliente';
        const trackVal = document.getElementById('modal-order-tracking')?.value.trim() || o.trackingCode || '';
        const ok = openPrintableDocument({
          title: `Pedido #${o.orderNumber}`,
          subtitle: `Fecha: ${o.date || ''}`,
          docBadge: `Estado: ${o.status}`,
          clientTitle: 'Cliente y Facturación',
          clientLines: [
            custName,
            o.customer?.company ? `Empresa: ${o.customer.company}` : '',
            o.customer?.email || '',
            o.customer?.phone ? `Tel: ${o.customer.phone}` : '',
            o.tax?.id ? `${o.tax.type || 'ID'}: ${o.tax.id} (${o.tax.name || custName})` : ''
          ],
          metaRows: [
            { label: 'Método de Pago', value: `${o.paymentMethod || 'Transferencia'} (${o.paymentStatus || ''})` },
            { label: 'Entrega', value: `${o.shipping?.address || 'Retiro Oficina'}, ${o.shipping?.city || 'Guayaquil'}` },
            trackVal ? { label: 'Guía / Courier', value: trackVal } : null
          ],
          items: (o.items || []).map(it => ({
            name: it.name,
            qty: Number(it.quantity || 1),
            unit: Number(it.price || 0),
            total: Number(it.price || 0) * Number(it.quantity || 1)
          })),
          totals: [
            { label: 'Subtotal', value: `$${Number(o.subtotal || 0).toFixed(2)} USD` },
            { label: 'Envío', value: `$${Number(o.shippingCost || 0).toFixed(2)} USD` },
            { label: 'IVA 15%', value: `$${Number(o.taxes || 0).toFixed(2)} USD` },
            { label: 'TOTAL', value: `$${Number(o.total || 0).toFixed(2)} USD` }
          ]
        });
        if (!ok) toast.show({ title: "Ventana bloqueada", message: "Permite ventanas emergentes para imprimir el resumen.", type: "info" });
      });
    }

    const saveBtn = document.getElementById('modal-save-order-status');
    const select = document.getElementById('modal-order-status-select');
    const trackInput = document.getElementById('modal-order-tracking');
    if (saveBtn && select) {
      saveBtn.addEventListener('click', async () => {
        saveBtn.disabled = true;
        try {
          const trackingCode = trackInput ? trackInput.value.trim() : null;
          const res = await store.updateOrderStatus(o.orderNumber, select.value, null, trackingCode);
          backdrop.classList.add('hidden');
          const extras = [];
          if (res?.stockRestored) extras.push('Stock devuelto a Bodega Guayaquil');
          if (res?.statusMail?.sent && res.statusMail.email) extras.push(`Aviso enviado a ${res.statusMail.email}`);
          toast.show({
            title: "Estado actualizado",
            message: `Pedido #${o.orderNumber} pasó a '${select.value}'.${extras.length ? ' ' + extras.join(' · ') + '.' : ''}`,
            type: "success"
          });
          this.reload();
        } catch (err) {
          toast.show({ title: "Error", message: err.message || "No se pudo actualizar el pedido.", type: "error" });
        } finally {
          saveBtn.disabled = false;
        }
      });
    }

    const printBtn = document.getElementById('modal-print-invoice');
    if (printBtn) {
      printBtn.addEventListener('click', async () => {
        if (!store.isBackendMode) {
          toast.show({
            title: "Comprobante Electrónico SRI",
            message: "Disponible en servidor PHP/MySQL para generar XML y RIDE oficial.",
            type: "info"
          });
          return;
        }
        printBtn.disabled = true;
        printBtn.innerHTML = '<span>Generando RIDE...</span>';
        try {
          const data = await apiClient.get(`sri.php?action=invoice&orderNumber=${encodeURIComponent(o.orderNumber)}`);
          this.openSriRidePreview(data);
        } catch (err) {
          toast.show({ title: "Error SRI", message: err.message || "No se pudo generar el comprobante.", type: "error" });
        } finally {
          printBtn.disabled = false;
          printBtn.innerHTML = `${adminIcon('document', 'w-3.5 h-3.5 text-neutral-600')}<span>Ver Factura SRI</span>`;
        }
      });
    }
  },

  openSriRidePreview(data) {
    const { order, company, sri, xml } = data;
    const esc = (s) => store.escapeHtml(String(s || ''));
    const win = window.open('', '_blank', 'width=860,height=920');
    if (!win) {
      toast.show({ title: "Ventana bloqueada", message: "Permite ventanas emergentes para ver el RIDE SRI.", type: "info" });
      return;
    }

    const itemsRows = (order.items || []).map(i => `
      <tr>
        <td style="padding:8px;border-bottom:1px solid #e5e7eb;font-family:monospace;">${esc(i.id)}</td>
        <td style="padding:8px;border-bottom:1px solid #e5e7eb;">${esc(i.name)}</td>
        <td style="padding:8px;border-bottom:1px solid #e5e7eb;text-align:center;">${Number(i.quantity || 1)}</td>
        <td style="padding:8px;border-bottom:1px solid #e5e7eb;text-align:right;">$${Number(i.price || 0).toFixed(2)}</td>
        <td style="padding:8px;border-bottom:1px solid #e5e7eb;text-align:right;font-weight:bold;">$${(Number(i.price || 0) * Number(i.quantity || 1)).toFixed(2)}</td>
      </tr>
    `).join('');

    const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>RIDE SRI ${esc(sri.sequential)}</title>
      <style>
        body{font-family:Arial,sans-serif;background:#f4f6f9;margin:0;padding:24px;color:#111827;font-size:12px;}
        .sheet{max-width:780px;margin:0 auto;background:#fff;padding:28px;border:1px solid #d1d5db;border-radius:10px;}
        .grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:18px;}
        .box{border:1px solid #d1d5db;border-radius:8px;padding:14px;}
        .btn-bar{max-width:780px;margin:0 auto 14px;display:flex;gap:10px;justify-content:flex-end;}
        .btn{padding:9px 14px;border:none;border-radius:8px;font-weight:bold;cursor:pointer;font-size:12px;}
        .btn-print{background:#111827;color:#fff;} .btn-xml{background:#2563eb;color:#fff;}
        @media print{.btn-bar{display:none;}body{background:#fff;padding:0;}.sheet{border:none;}}
      </style></head><body>
      <div class="btn-bar">
        <button class="btn btn-xml" id="dl-xml">⬇️ Descargar XML SRI (v1.1.0)</button>
        <button class="btn btn-print" onclick="window.print()">🖨️ Imprimir / Guardar PDF</button>
      </div>
      <div class="sheet">
        <div class="grid">
          <div class="box">
            <h2 style="margin:0 0 6px;font-size:16px;">${esc(company.legalName || company.name || 'OnFire Ecuador')}</h2>
            <p style="margin:2px 0;"><strong>RUC:</strong> ${esc(company.ruc || '0992345678001')}</p>
            <p style="margin:2px 0;"><strong>Dir. Matriz:</strong> ${esc(company.address || 'Guayaquil, Ecuador')}</p>
            <p style="margin:2px 0;"><strong>Obligado a llevar contabilidad:</strong> ${esc(sri.accountingRequired || 'SI')}</p>
          </div>
          <div class="box">
            <div style="font-size:14px;font-weight:bold;margin-bottom:4px;">FACTURA ELECTRÓNICA No. ${esc(sri.sequential)}</div>
            <p style="margin:2px 0;"><strong>Ambiente:</strong> ${esc(sri.environmentLabel)}</p>
            <p style="margin:2px 0;"><strong>Emisión:</strong> NORMAL · <strong>Fecha:</strong> ${esc(order.date)}</p>
            <p style="margin:6px 0 2px;"><strong>CLAVE DE ACCESO (49 dígitos · Mód. 11):</strong></p>
            <div style="font-family:monospace;font-size:10.5px;background:#f8fafc;padding:6px;border-radius:4px;word-break:break-all;">${esc(sri.accessKey)}</div>
          </div>
        </div>
        <div class="box" style="margin-bottom:18px;">
          <p style="margin:2px 0;"><strong>Razón Social / Comprador:</strong> ${esc(order.tax?.name || order.customer?.company || 'Consumidor Final')}</p>
          <p style="margin:2px 0;"><strong>${esc(order.tax?.type || 'Identificación')}:</strong> ${esc(order.tax?.id || '9999999999999')} &nbsp;|&nbsp; <strong>Correo:</strong> ${esc(order.customer?.email || '')}</p>
          <p style="margin:2px 0;"><strong>Pedido Web:</strong> #${esc(order.orderNumber)} &nbsp;|&nbsp; <strong>Forma de pago:</strong> ${esc(order.paymentMethod)}</p>
        </div>
        <table style="width:100%;border-collapse:collapse;margin-bottom:18px;">
          <thead><tr style="background:#f3f4f6;text-align:left;">
            <th style="padding:8px;">Código</th><th style="padding:8px;">Descripción</th><th style="padding:8px;text-align:center;">Cant.</th><th style="padding:8px;text-align:right;">P. Unit</th><th style="padding:8px;text-align:right;">Total</th>
          </tr></thead>
          <tbody>${itemsRows}</tbody>
        </table>
        <div style="max-width:260px;margin-left:auto;border:1px solid #e5e7eb;border-radius:8px;padding:12px;">
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>Subtotal 15%:</span><span>$${Number(order.subtotal || 0).toFixed(2)}</span></div>
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>Envío (0%):</span><span>$${Number(order.shippingCost || 0).toFixed(2)}</span></div>
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span>IVA 15%:</span><span>$${Number(order.taxes || 0).toFixed(2)}</span></div>
          <div style="display:flex;justify-content:space-between;border-top:1px solid #d1d5db;padding-top:6px;font-weight:bold;font-size:14px;"><span>IMPORTE TOTAL:</span><span>$${Number(order.total || 0).toFixed(2)} USD</span></div>
        </div>
      </div>
      <script>
        document.getElementById('dl-xml').addEventListener('click', function() {
          var blob = new Blob([${JSON.stringify(xml)}], { type: 'application/xml' });
          var a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'FAC-${esc(sri.sequential)}.xml';
          a.click();
        });
      </script></body></html>`;

    win.document.open();
    win.document.write(html);
    win.document.close();
  },

  reload() {
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = this.render();
      this.mount();
    }
  }
};
