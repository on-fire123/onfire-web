/**
 * ONFIRE ECUADOR - CLIENTE HTTP PARA BACKEND PHP/MYSQL EN HOSTINGER
 * Se activa automáticamente cuando el sitio corre bajo http:// o https://.
 */

export const apiClient = {
  baseUrl: './api',

  isHttpProtocol() {
    if (typeof window === 'undefined') return false;
    return window.location.protocol === 'http:' || window.location.protocol === 'https:';
  },

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}/${endpoint}`;
    const fetchOpts = {
      method: options.method || 'GET',
      credentials: 'include',
      headers: {
        ...(options.body && !(options.body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers || {})
      },
      body: options.body && !(options.body instanceof FormData) && typeof options.body !== 'string'
        ? JSON.stringify(options.body)
        : options.body
    };

    const res = await fetch(url, fetchOpts);
    const text = await res.text();
    let json = null;
    try {
      json = text ? JSON.parse(text) : {};
    } catch (err) {
      throw new Error(`Respuesta inválida del servidor (${res.status})`);
    }

    if (!res.ok) {
      const msg = (json && (json.message || json.error)) || `Error HTTP ${res.status}`;
      const error = new Error(msg);
      error.status = res.status;
      error.payload = json;
      throw error;
    }

    return json;
  },

  get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  },

  post(endpoint, body) {
    return this.request(endpoint, { method: 'POST', body });
  },

  patch(endpoint, body) {
    return this.request(endpoint, { method: 'PATCH', body });
  },

  del(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  },

  async uploadFile(file, folder = 'media') {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);
    return this.request('upload.php', {
      method: 'POST',
      body: formData
    });
  }
};
