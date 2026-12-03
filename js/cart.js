/**
 * ONFIRE - GESTOR REACTIVO DE CARRITO DE COMPRAS
 * Manejo en frontend con persistencia en localStorage y sistema de suscripción/eventos
 */

const STORAGE_KEY = 'onfire_cart_v1';
const LAST_ORDER_KEY = 'onfire_last_order_v1';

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

    const qty = Math.max(1, parseInt(quantity, 10) || 1);
    const existingIndex = this.items.findIndex(item => item.id === product.id);

    if (existingIndex > -1) {
      this.items[existingIndex].quantity += qty;
    } else {
      this.items.push({
        id: product.id,
        slug: product.slug,
        name: product.name,
        brand: product.brand,
        price: product.price,
        thumbnail: product.thumbnail,
        categoryName: product.categoryName,
        quantity: qty
      });
    }

    this.saveCart();
    return { success: true, count: this.getCount() };
  }

  updateQuantity(productId, quantity) {
    const qty = parseInt(quantity, 10);
    const index = this.items.findIndex(item => item.id === productId);

    if (index > -1) {
      if (qty <= 0) {
        this.items.splice(index, 1);
      } else {
        this.items[index].quantity = qty;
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
