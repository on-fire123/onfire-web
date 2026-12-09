/**
 * ONFIRE - GESTOR REACTIVO DE CARRITO DE COMPRAS
 * Manejo en frontend con persistencia en localStorage y sistema de suscripción/eventos
 */

const STORAGE_KEY = 'onfire_cart_v1';
const LAST_ORDER_KEY = 'onfire_last_order_v1';
const QUOTE_LIST_KEY = 'onfire_quote_list_v1';

class CartStore {
  constructor() {
    this.items = this.loadCart();
    this.listeners = [];
  }

  loadCart() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.warn('Error al cargar carrito desde localStorage:', e);
      return [];
    }
  }

  saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items));
    } catch (e) {
      console.warn('Error al guardar carrito en localStorage:', e);
    }
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(fn => {
      try {
        fn(this.getState());
      } catch (err) {
        console.error('Error en suscriptor de carrito:', err);
      }
    });
    // Also dispatch DOM event for components
    window.dispatchEvent(new CustomEvent('onfire:cart-updated', { detail: this.getState() }));
  }

  addItem(product, quantity = 1) {
    if (!product || product.type !== 'direct_sale') {
      return { success: false, reason: 'Este producto se gestiona bajo cotización.' };
    }

    const price = Number(product.price);
    if (!Number.isFinite(price) || price <= 0) {
      return { success: false, reason: 'Este producto no tiene un precio válido de venta directa.' };
    }

    const maxAllowed = (typeof product.stock === 'number' && product.stock > 0) ? Math.min(999, product.stock) : 999;
    const requested = Math.max(1, Math.min(999, parseInt(quantity, 10) || 1));
    const existingIndex = this.items.findIndex(item => item.id === product.id);

    if (existingIndex > -1) {
      const nextQty = Math.min(maxAllowed, this.items[existingIndex].quantity + requested);
      this.items[existingIndex].quantity = nextQty;
      this.items[existingIndex].stock = product.stock;
    } else {
      this.items.push({
        id: product.id,
        slug: product.slug,
        name: product.name,
        brand: product.brand,
        price: price,
        stock: product.stock,
        thumbnail: product.thumbnail,
        categoryName: product.categoryName,
        quantity: Math.min(maxAllowed, requested)
      });
    }

    this.saveCart();
    return { success: true, count: this.getCount() };
  }

  updateQuantity(productId, quantity) {
    const qty = parseInt(quantity, 10);
    const index = this.items.findIndex(item => item.id === productId);

    if (index > -1) {
      if (!Number.isFinite(qty) || qty <= 0) {
        this.items.splice(index, 1);
      } else {
        const stockCap = (typeof this.items[index].stock === 'number' && this.items[index].stock > 0) ? Math.min(999, this.items[index].stock) : 999;
        this.items[index].quantity = Math.min(stockCap, qty);
      }
      this.saveCart();
    }
  }

  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.saveCart();
  }

  clearCart() {
    this.items = [];
    this.saveCart();
  }

  getItems() {
    return [...this.items];
  }

  getCount() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  getSubtotal() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  getShippingCost(deliveryMethod = 'envio') {
    if (this.items.length === 0) return 0;
    if (deliveryMethod === 'retiro') return 0;
    // Envío en Guayaquil / Ecuador: Gratis a partir de $200, sino $5.00 estándar
    return this.getSubtotal() >= 200 ? 0 : 5.00;
  }

  getTaxes() {
    // Ecuador IVA 15% informativo o desglose comercial
    return this.getSubtotal() * 0.15;
  }

  getTotal(deliveryMethod = 'envio') {
    return this.getSubtotal() + this.getShippingCost(deliveryMethod) + this.getTaxes();
  }

  getState() {
    return {
      items: this.getItems(),
      count: this.getCount(),
      subtotal: this.getSubtotal(),
      shipping: this.getShippingCost(),
      taxes: this.getTaxes(),
      total: this.getTotal()
    };
  }

  saveOrder(orderDetails) {
    try {
      localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(orderDetails));
    } catch (e) {
      console.warn('Error al guardar último pedido:', e);
    }
  }

  getLastOrder() {
    try {
      const saved = localStorage.getItem(LAST_ORDER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  }
}

export const cartStore = new CartStore();

/**
 * Store ligero para acumular varios productos "Bajo cotización" antes de enviar al formulario CRM.
 */
class QuoteListStore {
  constructor() {
    this.items = this.load();
    this.listeners = [];
  }

  load() {
    try {
      const saved = localStorage.getItem(QUOTE_LIST_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  }

  save() {
    try {
      localStorage.setItem(QUOTE_LIST_KEY, JSON.stringify(this.items));
    } catch (e) {
      console.warn('Error al guardar lista de cotización:', e);
    }
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(fn => fn(this.getItems()));
  }

  getItems() {
    return [...this.items];
  }

  getCount() {
    return this.items.length;
  }

  hasItem(id) {
    return this.items.some(item => item.id === id);
  }

  addItem(product) {
    if (!product || this.hasItem(product.id)) return false;
    this.items.push({
      id: product.id,
      name: product.name,
      brand: product.brand || 'OnFire',
      category: product.category || 'Ingeniería',
      thumbnail: product.thumbnail || ''
    });
    this.save();
    return true;
  }

  removeItem(id) {
    this.items = this.items.filter(item => item.id !== id);
    this.save();
  }

  toggleItem(product) {
    if (!product) return false;
    if (this.hasItem(product.id)) {
      this.removeItem(product.id);
      return false;
    }
    this.addItem(product);
    return true;
  }

  clear() {
    this.items = [];
    this.save();
  }
}

export const quoteListStore = new QuoteListStore();

const COMPARE_KEY = 'onfire_compare_v1';

/**
 * Store ligero para comparar hasta 3 equipos técnicos lado a lado en el catálogo.
 */
class CompareStore {
  constructor() {
    this.items = this.load();
  }

  load() {
    try {
      const saved = localStorage.getItem(COMPARE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  }

  save() {
    try {
      localStorage.setItem(COMPARE_KEY, JSON.stringify(this.items));
    } catch (e) { /* ignore storage errors */ }
  }

  getItems() {
    return [...this.items];
  }

  getCount() {
    return this.items.length;
  }

  hasItem(id) {
    return this.items.some(i => i.id === id);
  }

  toggleItem(product) {
    if (!product) return { added: false, maxReached: false };
    if (this.hasItem(product.id)) {
      this.items = this.items.filter(i => i.id !== product.id);
      this.save();
      return { added: false, maxReached: false, count: this.items.length };
    }
    if (this.items.length >= 3) {
      return { added: false, maxReached: true, count: this.items.length };
    }
    this.items.push(product);
    this.save();
    return { added: true, maxReached: false, count: this.items.length };
  }

  removeItem(id) {
    this.items = this.items.filter(i => i.id !== id);
    this.save();
  }

  clear() {
    this.items = [];
    this.save();
  }
}

export const compareStore = new CompareStore();
