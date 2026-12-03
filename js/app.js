/**
 * ONFIRE - APLICACIÓN PRINCIPAL (ENTRY POINT)
 * Inicializa Router, Estado de Carrito, WhatsApp Flotante y Servicios Globales
 */

import { router } from './router.js';
import { store } from './store.js';
import { whatsappWidget } from './components/whatsapp.js';
import { cartStore } from './cart.js';

async function startApp() {
  // Hidratar estado desde backend PHP/MySQL si corre en Hostinger (http/https)
  await store.hydrateFromBackend();

  // Initialize router
  router.init('app-root');

  console.log('%c🔥 ONFIRE PROTECT | GUAYAQUIL, ECUADOR', 'color: #ef4444; font-weight: bold; font-size: 14px;');
  console.log(
    `%cPlataforma ${store.isBackendMode ? 'conectada a MySQL/PHP en producción' : 'inicializada en modo local'}.`,
    'color: #94a3b8; font-size: 11px;'
  );
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startApp);
} else {
  startApp();
}
