/**
 * ONFIRE - GESTOR DE ESTADO CENTRAL Y PERSISTENCIA (STORE)
 * Administra catálogo dinámico, pedidos, cotizaciones, clientes, configuración web (CMS) y autenticación.
 */

import { ONFIRE_DATA } from './data.js';
import { apiClient } from './api.js';
import { authValidators } from './authValidation.js';

// Claves de almacenamiento local
const KEYS = {
  CONFIG: 'onfire_site_config_v2',
  PRODUCTS: 'onfire_products_v2',
  ORDERS: 'onfire_orders_v2',
  QUOTES: 'onfire_quotes_v2',
  CUSTOMERS: 'onfire_customers_v2',
  LEADS: 'onfire_leads_v2',
  MESSAGES: 'onfire_messages_v2',
  TRAININGS: 'onfire_trainings_v2',
  ARTICLES: 'onfire_articles_v2',
  USERS: 'onfire_users_v2',
  AUTH: 'onfire_auth_v2',
  ACTIVITY: 'onfire_activity_v2',
  MEDIA: 'onfire_media_v2',
  TRAINING_REGS: 'onfire_training_regs_v2'
};

// Configuración inicial del sitio web (CMS)
const DEFAULT_SITE_CONFIG = {
  version: 3,
  banner: {
    enabled: true,
    text: "Certificaciones oficiales Bosch AVENAR, capacitación multimarcas y webinars técnicos",
    link: "#/capacitaciones",
    color: "from-red-600 to-orange-600"
  },
  company: { ...ONFIRE_DATA.company },
  home: {
    hero: {
      title: "Protección contra incendios más inteligente",
      subtitle: "Más de una década brindando equipamiento certificado, asesoría NFPA y capacitación oficial Bosch en Ecuador.",
      ctaPrimaryText: "Explorar productos",
      ctaPrimaryUrl: "#/productos",
      ctaSecondaryText: "Solicitar cotización",
      ctaSecondaryUrl: "#/cotizacion",
      ctaAdvisorText: "Hablar con un asesor técnico",
      image: "assets/images/products/detnov-dod-220.jpg",
      systemStatus: "Sistema Activo 24/7",
      normativeBadge: "NFPA 72, 2001 y 101 · EN 54"
    },
    sectionsOrder: [
      'hero',
      'benefits',
      'categories',
      'products',
      'solutions',
      'whyUs',
      'brands',
      'quoteCta',
      'trainings',
      'articles',
      'faq',
      'finalCta'
    ],
    sectionsVisibility: {
      hero: true,
      benefits: true,
      categories: true,
      products: true,
      solutions: true,
      whyUs: true,
      brands: true,
      quoteCta: true,
      trainings: true,
      articles: true,
      faq: true,
      finalCta: true
    },
    benefits: [...ONFIRE_DATA.benefits],
    categoriesTitle: "Encuentra lo que necesitas",
    categoriesSubtitle: "Catálogo Estructurado",
    productsTitle: "Productos destacados",
    productsSubtitle: "Equipamiento Seleccionado",
    solutionsTitle: "Soluciones para empresas y proyectos",
    solutionsSubtitle: "Ingeniería & Proyectos",
    whyUsTitle: "Más que productos: soluciones para proteger lo que importa",
    brandsTitle: "Marcas y tecnologías",
    quoteCtaTitle: "¿Tienes un proyecto o necesitas una solución especializada?",
    quoteCtaText: "Cuéntanos qué necesitas y nuestro equipo podrá conocer mejor tu requerimiento. Evaluamos planos, compatibilidad de lazos y selección de tecnología.",
    finalCtaTitle: "Protege hoy lo que has construido",
    finalCtaText: "Encuentra productos, tecnología y soluciones especializadas para fortalecer la protección contra incendios de tu empresa o proyecto."
  },
  theme: {
    primaryColor: '#ef4444',
    secondaryColor: '#f97316',
    bgColor: '#07090e',
    cardRadius: 'rounded-2xl',
    buttonStyle: 'rounded-xl'
  },
  whatsapp: {
    phone: ONFIRE_DATA.company.phoneClean,
    greeting: "Hola 👋 ¿Cómo podemos ayudarte hoy?",
    enabled: true
  },
  maintenance: {
    enabled: false,
    title: "Sitio en Mantenimiento y Actualización",
    message: "Estamos realizando mejoras técnicas en nuestra plataforma para ofrecerte una mejor experiencia. Muy pronto estaremos completamente en línea.",
    etaText: "Atención comercial y cotizaciones disponibles por nuestros canales directos.",
    previewKey: "onfire-preview"
  }
};

// Pedidos demo pre-cargados
const DEFAULT_ORDERS = [
  {
    orderNumber: "ONF-1024",
    date: "20/10/2026 15:42",
    customer: { firstName: "Roberto", lastName: "Alvarado", email: "roberto@electroseg.ec", phone: "0991234567", company: "ElectroSeguridad S.A." },
    shipping: { method: "envio", province: "Guayas", city: "Guayaquil", address: "Av. Juan Tanca Marengo Km 2.5, Bodega 4" },
    tax: { type: "RUC", id: "0992345678001", name: "ElectroSeguridad Cía. Ltda." },
    paymentMethod: "Tarjeta de Crédito / Débito",
    paymentStatus: "Pagado",
    status: "Enviado",
    items: [
      { id: "detnov-dod-220", name: "Detector Óptico de Humo Direccionable DOD-220", brand: "Detnov", price: 68.50, quantity: 6, thumbnail: "assets/images/products/detnov-dod-220.jpg" },
      { id: "detnov-sgd-010", name: "Sirena Óptico-Acústica SGD-010", brand: "Detnov", price: 42.00, quantity: 2, thumbnail: "assets/images/products/detnov-sfd-230.jpg" }
    ],
    subtotal: 495.00,
    shippingCost: 0.00,
    taxes: 74.25,
    total: 569.25
  },
  {
    orderNumber: "ONF-1023",
    date: "19/10/2026 11:20",
    customer: { firstName: "Andrea", lastName: "Vega", email: "andrea.vega@constructora.ec", phone: "0984567890", company: "Constructora del Litoral" },
    shipping: { method: "retiro", province: "Guayas", city: "Guayaquil", address: "Retiro en Oficina OnFire Guayaquil" },
    tax: { type: "RUC", id: "0998765432001", name: "Constructora del Litoral S.A." },
    paymentMethod: "Transferencia Bancaria",
    paymentStatus: "Pagado",
    status: "Preparando",
    items: [
      { id: "detnov-cad-150-1-mini", name: "Central Analógica Direccionable CAD-150-1-MINI", brand: "Detnov", price: 640.00, quantity: 1, thumbnail: "assets/images/products/detnov-cad-150-mini.jpg" },
      { id: "detnov-pcd-100", name: "Pulsador Manual Rearmable PCD-100", brand: "Detnov", price: 26.50, quantity: 4, thumbnail: "assets/images/products/detnov-pcd-100.jpg" }
    ],
    subtotal: 746.00,
    shippingCost: 0.00,
    taxes: 111.90,
    total: 857.90
  },
  {
    orderNumber: "ONF-1022",
    date: "18/10/2026 09:15",
    customer: { firstName: "Carlos", lastName: "Morales", email: "cmorales@logistica.com.ec", phone: "0993456781", company: "Parque Logístico San Jorge" },
    shipping: { method: "envio", province: "Guayas", city: "Daule", address: "Km 10.5 Vía a Samborondón" },
    tax: { type: "RUC", id: "0991238947001", name: "Logística San Jorge S.A." },
    paymentMethod: "Tarjeta de Crédito / Débito",
    paymentStatus: "Pagado",
    status: "Entregado",
    items: [
      { id: "detnov-dod-220", name: "Detector Óptico de Humo DOD-220", brand: "Detnov", price: 68.50, quantity: 12, thumbnail: "assets/images/products/detnov-dod-220.jpg" }
    ],
    subtotal: 822.00,
    shippingCost: 0.00,
    taxes: 123.30,
    total: 945.30
  },
  {
    orderNumber: "ONF-1021",
    date: "17/10/2026 16:50",
    customer: { firstName: "Patricio", lastName: "Salgado", email: "patricio.s@industrias.ec", phone: "0987654312", company: "Alimentos del Guayas" },
    shipping: { method: "envio", province: "Guayas", city: "Guayaquil", address: "Vía a Daule Km 7.5" },
    tax: { type: "RUC", id: "0993847261001", name: "Alimentos del Guayas C.A." },
    paymentMethod: "Transferencia Bancaria",
    paymentStatus: "Pago pendiente",
    status: "Nuevo",
    items: [
      { id: "detnov-mad-401", name: "Módulo de Entrada Técnica MAD-401", brand: "Detnov", price: 38.00, quantity: 4, thumbnail: "assets/images/products/detnov-mad-401.jpg" },
      { id: "detnov-sgd-010", name: "Sirena SGD-010", brand: "Detnov", price: 42.00, quantity: 3, thumbnail: "assets/images/products/detnov-sfd-230.jpg" }
    ],
    subtotal: 278.00,
    shippingCost: 0.00,
    taxes: 41.70,
    total: 319.70
  }
];

// Cotizaciones demo (Pipeline)
const DEFAULT_QUOTES = [
  {
    code: "COT-2026-8812",
    client: "Ing. Esteban Paredes",
    company: "Data Center Pacífico",
    email: "eparedes@dcpacifico.ec",
    phone: "0998877665",
    city: "Guayaquil",
    requestType: "Extinción",
    solution: "Supresión por Aerosol Condensado DSPA",
    description: "Requerimos protección focalizada para 6 tableros eléctricos principales de distribución y 4 racks de servidores críticos sin utilizar agua ni tuberías.",
    status: "En evaluación", // Nueva, Contactada, En evaluación, Preparando propuesta, Cotización enviada, Negociación, Ganada, Perdida
    stage: "evaluacion",
    assignedTo: "Ing. Especialista OnFire",
    estimatedValue: 4800,
    date: "20/10/2026",
    preferWhatsapp: true,
    hasAttachment: true,
    attachmentName: "Plano_Tableros_DataCenter.pdf",
    notes: [
      { author: "Admin", text: "Se revisó plano. Se recomiendan 6 generadores DSPA 11-1 y 1 DSPA 5-1 de respaldo.", date: "20/10/2026 16:00" }
    ]
  },
  {
    code: "COT-2026-8811",
    client: "Arq. Mónica Ramos",
    company: "Torre Corporativa Plaza 100",
    email: "mramos@arquitectos.ec",
    phone: "0994433221",
    city: "Guayaquil",
    requestType: "Proyecto",
    solution: "Central CAD-150-2 Lazos",
    description: "Ampliación de sistema de detección en 4 pisos de oficinas nuevas con 180 puntos direccionables y enlace a central existente.",
    status: "Cotización enviada",
    stage: "propuesta",
    assignedTo: "Lourdes Chávez",
    estimatedValue: 6200,
    date: "19/10/2026",
    preferWhatsapp: true,
    hasAttachment: true,
    attachmentName: "Especificaciones_Pisos_Plaza100.pdf",
    notes: [
      { author: "Lourdes Ch.", text: "Propuesta formal enviada en PDF al correo del cliente.", date: "19/10/2026 14:30" }
    ]
  },
  {
    code: "COT-2026-8810",
    client: "Carlos Villacís",
    company: "Distribuidora Farmacéutica del Sur",
    email: "cvillacis@farma.ec",
    phone: "0981122334",
    city: "Guayaquil",
    requestType: "Detección",
    solution: "Detección Inteligente y Temprana",
    description: "Detección térmica y óptica para bodega climatizada de medicamentos con certificación de cuerpo de bomberos.",
    status: "Negociación",
    stage: "negociacion",
    assignedTo: "Ing. Especialista OnFire",
    estimatedValue: 3950,
    date: "18/10/2026",
    preferWhatsapp: true,
    hasAttachment: false,
    notes: [
      { author: "Admin", text: "Reunión técnica programada por Teams para definir fecha de entrega.", date: "19/10/2026 10:00" }
    ]
  },
  {
    code: "COT-2026-8809",
    client: "Gabriel Ortiz",
    company: "Molinos del Guayas",
    email: "gortiz@molinos.ec",
    phone: "0997766554",
    city: "Durán",
    requestType: "Extinción",
    solution: "Generador Portátil DSPA 5-1",
    description: "Suministro de 2 generadores portátiles de primera intervención DSPA 5-1 para brigada interna de emergencia.",
    status: "Ganada",
    stage: "ganada",
    assignedTo: "Lourdes Chávez",
    estimatedValue: 2400,
    date: "16/10/2026",
    preferWhatsapp: false,
    hasAttachment: false,
    notes: [
      { author: "Lourdes Ch.", text: "Orden de compra recibida. Factura en proceso de emisión.", date: "17/10/2026 12:00" }
    ]
  },
  {
    code: "COT-2026-8808",
    client: "Lucía Cárdenas",
    company: "Hotel Boutique Malecón",
    email: "gerencia@hotelmalecon.ec",
    phone: "0985544332",
    city: "Guayaquil",
    requestType: "Alarmas",
    solution: "Sistemas de Alarma y Evacuación",
    description: "Actualización de pulsadores manuales y sirenas acústicas en pasillos y recepción.",
    status: "Contactada",
    stage: "contactada",
    assignedTo: "Equipo Comercial",
    estimatedValue: 1850,
    date: "20/10/2026",
    preferWhatsapp: true,
    hasAttachment: false,
    notes: [
      { author: "Admin", text: "Contactado por WhatsApp. Solicitó visita de inspección mañana.", date: "20/10/2026 17:15" }
    ]
  },
  {
    code: "COT-2026-8807",
    client: "Fernando Rivas",
    company: "Plásticos Industriales S.A.",
    email: "frivas@plasticos.ec",
    phone: "0992233445",
    city: "Guayaquil",
    requestType: "Proyecto",
    solution: "Ingeniería Integral Contra Incendios",
    description: "Estudio de carga de fuego y selección de detección para nave de inyección de polímeros.",
    status: "Nueva",
    stage: "nueva",
    assignedTo: "Por asignar",
    estimatedValue: 5500,
    date: "21/10/2026",
    preferWhatsapp: true,
    hasAttachment: true,
    attachmentName: "Distribucion_Planta.pdf",
    notes: []
  }
];

// Clientes 360° demo
const DEFAULT_CUSTOMERS = [
  {
    id: "CLI-001",
    name: "Roberto Alvarado",
    company: "ElectroSeguridad S.A.",
    email: "roberto@electroseg.ec",
    phone: "0991234567",
    city: "Guayaquil",
    address: "Av. Juan Tanca Marengo Km 2.5, Bodega 4",
    status: "Activo",
    type: "Integrador",
    ordersCount: 4,
    totalSpent: 2840.50,
    lastOrder: "20/10/2026",
    quotesCount: 2,
    trainingsCount: 2,
    notes: "Cliente recurrente con descuentos de integrador. Excelente cumplimiento de pagos."
  },
  {
    id: "CLI-002",
    name: "Andrea Vega",
    company: "Constructora del Litoral S.A.",
    email: "andrea.vega@constructora.ec",
    phone: "0984567890",
    city: "Guayaquil",
    address: "Km 1.5 Vía a Samborondón, Edificio Torre del Sol",
    status: "Activo",
    type: "Constructora",
    ordersCount: 2,
    totalSpent: 1650.00,
    lastOrder: "19/10/2026",
    quotesCount: 3,
    trainingsCount: 1,
    notes: "Gestiona proyectos residenciales y corporativos en Samborondón y Guayaquil."
  },
  {
    id: "CLI-003",
    name: "Carlos Morales",
    company: "Parque Logístico San Jorge",
    email: "cmorales@logistica.com.ec",
    phone: "0993456781",
    city: "Daule",
    address: "Km 10.5 Vía a Samborondón",
    status: "Activo",
    type: "Industrial",
    ordersCount: 3,
    totalSpent: 3120.00,
    lastOrder: "18/10/2026",
    quotesCount: 1,
    trainingsCount: 0,
    notes: "Complejo de bodegas con normativas de aseguradoras internacionales."
  },
  {
    id: "CLI-004",
    name: "Patricio Salgado",
    company: "Alimentos del Guayas C.A.",
    email: "patricio.s@industrias.ec",
    phone: "0987654312",
    city: "Guayaquil",
    address: "Vía a Daule Km 7.5",
    status: "Activo",
    type: "Empresa",
    ordersCount: 1,
    totalSpent: 319.70,
    lastOrder: "17/10/2026",
    quotesCount: 2,
    trainingsCount: 1,
    notes: "Interesados en extinción DSPA para tableros eléctricos de planta procesadora."
  }
];

// Usuarios para autenticación demo
const DEFAULT_USERS = [
  {
    id: "usr-admin",
    name: "Lourdes Chávez",
    role: "ADMIN",
    email: "admin@onfire.ec",
    password: "admin", // Demo simplificada
    avatar: "LC",
    roleTitle: "Administrador General",
    status: "Activo",
    lastLogin: "21/10/2026 07:15"
  },
  {
    id: "usr-client",
    name: "Roberto Alvarado",
    role: "CLIENTE",
    email: "cliente@empresa.ec",
    password: "cliente",
    company: "ElectroSeguridad S.A.",
    phone: "0991234567",
    avatar: "RA",
    roleTitle: "Cliente Registrado",
    status: "Activo",
    lastLogin: "20/10/2026 15:30"
  }
];

// Registro de actividad
const DEFAULT_ACTIVITY = [
  { id: "act-1", admin: "Lourdes Chávez", action: "Publicó cambios en Página de Inicio (Hero)", date: "21/10/2026 07:10", ip: "190.152.14.88" },
  { id: "act-2", admin: "Sistema", action: "Nuevo pedido #ONF-1024 registrado por Roberto Alvarado", date: "20/10/2026 15:42", ip: "186.42.110.12" },
  { id: "act-3", admin: "Lourdes Chávez", action: "Actualizó estado de cotización COT-2026-8809 a 'Ganada'", date: "20/10/2026 12:00", ip: "190.152.14.88" },
  { id: "act-4", admin: "Lourdes Chávez", action: "Creó nueva capacitación técnica 'Supresión DSPA'", date: "19/10/2026 16:20", ip: "190.152.14.88" }
];

class OnFireStore {
  constructor() {
    this.subscribers = [];
    this.isBackendMode = false;
    this.memoryState = {
      user: null,
      authProviders: { googleClientId: '' },
      googleSuite: { googleClientId: '', ga4MeasurementId: '', googleMapsApiKey: '', geminiEnabled: false },
      config: null,
      products: null,
      orders: [],
      quotes: [],
      customers: [],
      users: [],
      trainings: null,
      myTrainings: [],
      leads: [],
      messages: [],
      media: [],
      activity: []
    };
    this.init();
  }

  async hydrateFromBackend() {
    if (!apiClient.isHttpProtocol()) {
      return false;
    }
    try {
      const res = await apiClient.get('bootstrap.php');
      if (res && res.success) {
        this.isBackendMode = true;
        this.memoryState = {
          user: res.user || null,
          authProviders: res.authProviders || { googleClientId: '' },
          googleSuite: res.googleSuite || {
            googleClientId: (res.authProviders && res.authProviders.googleClientId) || '',
            ga4MeasurementId: '',
            googleMapsApiKey: '',
            geminiEnabled: false
          },
          config: res.config || DEFAULT_SITE_CONFIG,
          products: Array.isArray(res.products) && res.products.length ? res.products : ONFIRE_DATA.products,
          orders: Array.isArray(res.orders) ? res.orders : [],
          quotes: Array.isArray(res.quotes) ? res.quotes : [],
          customers: Array.isArray(res.customers) ? res.customers : [],
          users: Array.isArray(res.users) ? res.users : [],
          trainings: Array.isArray(res.trainings) && res.trainings.length ? res.trainings : ONFIRE_DATA.trainings,
          myTrainings: Array.isArray(res.myTrainings) ? res.myTrainings : [],
          leads: Array.isArray(res.leads) ? res.leads : [],
          messages: Array.isArray(res.messages) ? res.messages : [],
          media: Array.isArray(res.media) ? res.media : [],
          activity: Array.isArray(res.activity) ? res.activity : []
        };
        this.notify('backend:hydrated', this.memoryState);
        this.initGoogleAnalytics();
        return true;
      }
    } catch (err) {
      console.warn('Backend PHP no disponible, operando en modo local:', err.message);
    }
    return false;
  }

  init() {
    // Si no existen en localStorage, cargar los valores por defecto
    const existingCfg = this.load(KEYS.CONFIG);
    if (!existingCfg) {
      this.save(KEYS.CONFIG, DEFAULT_SITE_CONFIG);
    } else if ((existingCfg.version || 2) < 3 && existingCfg.home && existingCfg.home.hero) {
      // Migrar textos por defecto largos de v2 a v3 sin pisar ediciones personalizadas
      if (existingCfg.home.hero.title === "Tecnología y soluciones para una protección contra incendios más inteligente") {
        existingCfg.home.hero.title = DEFAULT_SITE_CONFIG.home.hero.title;
        existingCfg.home.hero.subtitle = DEFAULT_SITE_CONFIG.home.hero.subtitle;
        existingCfg.home.hero.normativeBadge = DEFAULT_SITE_CONFIG.home.hero.normativeBadge;
      }
      existingCfg.version = 3;
      this.save(KEYS.CONFIG, existingCfg);
    }
    if (!localStorage.getItem(KEYS.PRODUCTS)) {
      this.save(KEYS.PRODUCTS, ONFIRE_DATA.products);
    }
    if (!localStorage.getItem(KEYS.ORDERS)) {
      this.save(KEYS.ORDERS, DEFAULT_ORDERS);
    }
    if (!localStorage.getItem(KEYS.QUOTES)) {
      this.save(KEYS.QUOTES, DEFAULT_QUOTES);
    }
    if (!localStorage.getItem(KEYS.CUSTOMERS)) {
      this.save(KEYS.CUSTOMERS, DEFAULT_CUSTOMERS);
    }
    if (!localStorage.getItem(KEYS.USERS)) {
      this.save(KEYS.USERS, DEFAULT_USERS);
    }
    if (!localStorage.getItem(KEYS.ACTIVITY)) {
      this.save(KEYS.ACTIVITY, DEFAULT_ACTIVITY);
    }
    if (!localStorage.getItem(KEYS.TRAININGS)) {
      this.save(KEYS.TRAININGS, ONFIRE_DATA.trainings);
    }
  }

  load(key, fallback = null) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch (e) {
      console.warn(`Error al leer clave ${key} de localStorage:`, e);
      return fallback;
    }
  }

  save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      this.notify(key, value);
    } catch (e) {
      console.warn(`Error al guardar clave ${key} en localStorage:`, e);
    }
  }

  subscribe(callback) {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter(fn => fn !== callback);
    };
  }

  notify(key, data) {
    this.subscribers.forEach(fn => {
      try { fn(key, data); } catch (err) { console.error('Error en suscriptor store:', err); }
    });
    window.dispatchEvent(new CustomEvent('onfire:store-updated', { detail: { key, data } }));
  }

  // ==========================================
  // CONFIGURACIÓN WEB (CMS)
  // ==========================================
  getSiteConfig() {
    if (this.isBackendMode && this.memoryState.config) {
      return this.memoryState.config;
    }
    return this.load(KEYS.CONFIG, DEFAULT_SITE_CONFIG);
  }

  saveSiteConfig(newConfig) {
    if (this.isBackendMode) {
      this.memoryState.config = newConfig;
      this.notify(KEYS.CONFIG, newConfig);
      return apiClient.post('config.php', { config: newConfig })
        .then(async (res) => {
          await this.hydrateFromBackend();
          return res;
        });
    }
    this.save(KEYS.CONFIG, newConfig);
    this.logActivity("Actualizó la configuración web del sitio");
    return Promise.resolve(true);
  }

  getDefaultSiteConfig() {
    return JSON.parse(JSON.stringify(DEFAULT_SITE_CONFIG));
  }

  // ==========================================
  // PRODUCTOS
  // ==========================================
  getProducts() {
    if (this.isBackendMode && Array.isArray(this.memoryState.products)) {
      return this.memoryState.products;
    }
    return this.load(KEYS.PRODUCTS, ONFIRE_DATA.products);
  }

  getProductById(id) {
    const products = this.getProducts();
    return products.find(p => p.id === id || p.slug === id) || null;
  }

  saveProduct(productData) {
    if (this.isBackendMode) {
      const products = [...this.getProducts()];
      const idx = products.findIndex(p => p.id === productData.id);
      if (idx > -1) {
        products[idx] = { ...products[idx], ...productData };
      } else {
        const assignedId = productData.id || ('prod-' + Date.now() + '-' + Math.floor(100 + Math.random() * 900));
        productData.id = assignedId;
        productData.slug = productData.slug || assignedId;
        products.unshift({ thumbnail: 'assets/images/products/detnov-dod-220.jpg', ...productData });
      }
      this.memoryState.products = products;
      this.notify(KEYS.PRODUCTS, products);

      apiClient.post('products.php', { ...productData, isNew: idx === -1 })
        .then(res => {
          if (res && res.product) {
            this.hydrateFromBackend();
          }
        })
        .catch(err => console.error('Error guardando producto:', err));
      return true;
    }

    let products = this.getProducts();
    const existingIndex = products.findIndex(p => p.id === productData.id);

    if (existingIndex > -1) {
      products[existingIndex] = { ...products[existingIndex], ...productData };
      this.logActivity(`Actualizó producto: ${productData.name}`);
    } else {
      // Nuevo producto
      const newId = productData.id || 'prod-' + Date.now();
      const newProd = {
        id: newId,
        slug: productData.slug || newId,
        thumbnail: productData.thumbnail || "assets/images/products/detnov-dod-220.jpg",
        gallery: [productData.thumbnail || "assets/images/products/detnov-dod-220.jpg"],
        features: productData.features || ["Equipo certificado para protección contra incendios."],
        specifications: productData.specifications || [{ label: "Marca", value: productData.brand || "Detnov" }],
        applications: productData.applications || ["Edificaciones comerciales e industriales"],
        ...productData
      };
      products.unshift(newProd);
      this.logActivity(`Creó nuevo producto: ${newProd.name}`);
    }

    this.save(KEYS.PRODUCTS, products);
    return true;
  }

  deleteProduct(id) {
    if (this.isBackendMode) {
      this.memoryState.products = this.getProducts().filter(prod => prod.id !== id);
      this.notify(KEYS.PRODUCTS, this.memoryState.products);
      apiClient.del(`products.php?id=${encodeURIComponent(id)}`)
        .then(() => this.hydrateFromBackend())
        .catch(err => console.error('Error eliminando producto:', err));
      return true;
    }

    let products = this.getProducts();
    const p = products.find(prod => prod.id === id);
    products = products.filter(prod => prod.id !== id);
    this.save(KEYS.PRODUCTS, products);
    if (p) this.logActivity(`Eliminó producto: ${p.name}`);
    return true;
  }

  // ==========================================
  // PEDIDOS
  // ==========================================
  getOrders() {
    if (this.isBackendMode) {
      return this.memoryState.orders || [];
    }
    return this.load(KEYS.ORDERS, DEFAULT_ORDERS);
  }

  async addOrder(order) {
    if (this.isBackendMode) {
      const res = await apiClient.post('orders.php', order);
      if (res && res.order) {
        order.orderNumber = res.order.orderNumber || order.orderNumber;
        order.total = res.order.total ?? order.total;
        order.shippingCost = res.order.shippingCost ?? order.shippingCost;
      }
      await this.hydrateFromBackend();
      return true;
    }

    const orders = this.getOrders();
    orders.unshift(order);
    this.save(KEYS.ORDERS, orders);
    this.logActivity(`Nuevo pedido recibido: #${order.orderNumber} por $${order.total.toFixed(2)} USD`);

    // Sincronizar / crear cliente si no existe
    this.syncCustomerFromOrder(order);
    return true;
  }

  async updateOrderStatus(orderNumber, newStatus, newPaymentStatus = null, trackingCode = null) {
    if (this.isBackendMode) {
      const orders = [...(this.memoryState.orders || [])];
      const idx = orders.findIndex(o => o.orderNumber === orderNumber);
      if (idx > -1) {
        orders[idx].status = newStatus;
        if (newPaymentStatus) orders[idx].paymentStatus = newPaymentStatus;
        if (trackingCode !== null) orders[idx].trackingCode = trackingCode;
        this.memoryState.orders = orders;
        this.notify(KEYS.ORDERS, orders);
      }
      const payload = { orderNumber, status: newStatus, paymentStatus: newPaymentStatus };
      if (trackingCode !== null) payload.trackingCode = trackingCode;
      const res = await apiClient.patch('orders.php', payload);
      await this.hydrateFromBackend();
      return res || { success: true };
    }

    const orders = this.getOrders();
    const idx = orders.findIndex(o => o.orderNumber === orderNumber);
    if (idx > -1) {
      const prevStatus = orders[idx].status;
      orders[idx].status = newStatus;
      if (newPaymentStatus) orders[idx].paymentStatus = newPaymentStatus;
      if (trackingCode !== null) orders[idx].trackingCode = trackingCode;
      let restored = false;
      if (newStatus === 'Cancelado' && prevStatus !== 'Cancelado' && !orders[idx].stockRestored) {
        const prods = this.getProducts();
        (orders[idx].items || []).forEach(it => {
          const p = prods.find(item => item.id === it.id);
          if (p) {
            p.stock = (p.stock !== undefined ? Number(p.stock) : 20) + Math.max(1, Number(it.quantity) || 1);
            p.inStock = true;
          }
        });
        this.save(KEYS.PRODUCTS, prods);
        orders[idx].stockRestored = true;
        restored = true;
      }
      this.save(KEYS.ORDERS, orders);
      this.logActivity(`Actualizó estado del pedido #${orderNumber} a '${newStatus}'`);
      return { success: true, stockRestored: restored };
    }
    return { success: false };
  }

  // ==========================================
  // COTIZACIONES
  // ==========================================
  getQuotes() {
    if (this.isBackendMode) {
      return this.memoryState.quotes || [];
    }
    return this.load(KEYS.QUOTES, DEFAULT_QUOTES);
  }

  async addQuote(quote) {
    if (this.isBackendMode) {
      const res = await apiClient.post('quotes.php', quote);
      const savedQuote = (res && res.quote) ? res.quote : quote;
      this.memoryState.quotes = [savedQuote, ...(this.memoryState.quotes || [])];
      this.notify(KEYS.QUOTES, this.memoryState.quotes);
      await this.hydrateFromBackend();
      return res || { success: true, quote: savedQuote };
    }

    const quotes = this.getQuotes();
    quotes.unshift(quote);
    this.save(KEYS.QUOTES, quotes);
    this.logActivity(`Nueva solicitud de cotización recibida: #${quote.code} (${quote.company})`);
    return { success: true, quote };
  }

  updateQuote(code, patch = {}) {
    if (this.isBackendMode) {
      const quotes = [...(this.memoryState.quotes || [])];
      const idx = quotes.findIndex(q => q.code === code);
      if (idx > -1) {
        quotes[idx] = { ...quotes[idx], ...patch };
        this.memoryState.quotes = quotes;
        this.notify(KEYS.QUOTES, quotes);
      }
      return apiClient.patch('quotes.php', { code, ...patch })
        .then(res => {
          this.hydrateFromBackend();
          return res;
        })
        .catch(err => {
          console.error('Error actualizando cotización:', err);
          throw err;
        });
    }

    const quotes = this.getQuotes();
    const idx = quotes.findIndex(q => q.code === code);
    if (idx > -1) {
      quotes[idx] = { ...quotes[idx], ...patch };
      this.save(KEYS.QUOTES, quotes);
      const statusLabel = patch.status || quotes[idx].status;
      this.logActivity(`Actualizó cotización #${code} (${statusLabel}${patch.assignedTo ? ' · ' + patch.assignedTo : ''})`);
      return Promise.resolve({ success: true });
    }
    return Promise.resolve({ success: false });
  }

  updateQuoteStatus(code, newStatus, newStage = null) {
    const patch = { status: newStatus };
    if (newStage) patch.stage = newStage;
    return this.updateQuote(code, patch);
  }

  getTeamAssignees() {
    const adminUsers = (this.getUsers() || [])
      .filter(u => u.role === 'ADMIN' && u.status !== 'Inactivo')
      .map(u => String(u.name || '').trim())
      .filter(Boolean);
    const defaults = ['Lourdes Chávez', 'Ing. Paúl Chávez', 'Asesor Comercial Guayaquil'];
    return [...new Set([...adminUsers, ...defaults])];
  }

  getTeamAssigneeDirectory() {
    const map = new Map();
    (this.getUsers() || [])
      .filter(u => u.role === 'ADMIN' && u.status !== 'Inactivo')
      .forEach(u => {
        const name = String(u.name || '').trim();
        if (name) map.set(name.toLowerCase(), { name, email: u.email || '', hasAccount: true });
      });
    ['Lourdes Chávez', 'Ing. Paúl Chávez', 'Asesor Comercial Guayaquil'].forEach(name => {
      if (!map.has(name.toLowerCase())) {
        map.set(name.toLowerCase(), { name, email: '', hasAccount: false });
      }
    });
    return Array.from(map.values());
  }

  getMyAssignments(targetName = null) {
    const user = this.getCurrentUser();
    const rawName = String(targetName || (user && user.name) || '').trim().toLowerCase();
    if (!rawName) return [];
    const items = [];
    (this.getQuotes() || []).forEach(q => {
      if (String(q.assignedTo || '').trim().toLowerCase() === rawName && !['ganada', 'declinada'].includes(q.stage || '')) {
        items.push({ kind: 'Cotización', refId: q.code, title: q.company || q.code, contact: q.client || q.contact, status: q.status, followUpAt: q.followUpAt, href: '#/admin/cotizaciones?mine=1' });
      }
    });
    (this.getLeads() || []).forEach(l => {
      if (String(l.assignedTo || '').trim().toLowerCase() === rawName && !['Convertido', 'Descartado'].includes(l.status || '')) {
        items.push({ kind: 'Lead', refId: l.id, title: l.name, contact: l.company || l.email, status: l.status, followUpAt: l.followUpAt, href: '#/admin/leads?mine=1' });
      }
    });
    (this.getMessages() || []).forEach(m => {
      if (String(m.assignedTo || '').trim().toLowerCase() === rawName && !['Convertido', 'Archivado'].includes(m.status || '')) {
        items.push({ kind: 'Mensaje', refId: m.id, title: m.from, contact: m.subject || m.email, status: m.status, followUpAt: m.followUpAt, href: '#/admin/mensajes?mine=1' });
      }
    });
    return items;
  }

  getUpcomingFollowUps() {
    const nowMs = Date.now();
    const items = [];
    const pushItem = (kind, refId, title, contact, assignedTo, followUpAt, followUpNote, followUpDone, href) => {
      if (!followUpAt || followUpDone) return;
      const ts = Date.parse(followUpAt);
      if (Number.isNaN(ts)) return;
      items.push({
        kind,
        refId,
        title,
        contact,
        assignedTo: assignedTo || 'Por asignar',
        followUpAt,
        followUpNote: followUpNote || '',
        ts,
        isOverdue: ts < nowMs,
        href
      });
    };

    (this.getQuotes() || []).forEach(q => {
      pushItem('Cotización', q.code, q.company || q.code, q.client || q.contact, q.assignedTo, q.followUpAt, q.followUpNote, q.followUpDone, '#/admin/cotizaciones');
    });
    (this.getLeads() || []).forEach(l => {
      pushItem('Lead', l.id, l.name, l.company || l.email, l.assignedTo, l.followUpAt, l.followUpNote, l.followUpDone, '#/admin/leads');
    });
    (this.getMessages() || []).forEach(m => {
      pushItem('Mensaje', m.id, m.from, m.company || m.email, m.assignedTo, m.followUpAt, m.followUpNote, m.followUpDone, '#/admin/mensajes');
    });

    items.sort((a, b) => a.ts - b.ts);
    return items;
  }

  addQuoteNote(code, noteText, author = "Admin") {
    if (this.isBackendMode) {
      const quotes = [...(this.memoryState.quotes || [])];
      const idx = quotes.findIndex(q => q.code === code);
      if (idx > -1) {
        if (!quotes[idx].notes) quotes[idx].notes = [];
        quotes[idx].notes.unshift({ author, text: noteText, date: new Date().toLocaleDateString('es-EC') });
        this.memoryState.quotes = quotes;
        this.notify(KEYS.QUOTES, quotes);
      }
      apiClient.patch('quotes.php', { code, noteText, author })
        .then(() => this.hydrateFromBackend())
        .catch(err => console.error('Error agregando nota:', err));
      return true;
    }

    const quotes = this.getQuotes();
    const idx = quotes.findIndex(q => q.code === code);
    if (idx > -1) {
      if (!quotes[idx].notes) quotes[idx].notes = [];
      quotes[idx].notes.unshift({
        author,
        text: noteText,
        date: new Date().toLocaleDateString('es-EC') + ' ' + new Date().toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit' })
      });
      this.save(KEYS.QUOTES, quotes);
      return true;
    }
    return false;
  }

  // ==========================================
  // CLIENTES
  // ==========================================
  getCustomers() {
    if (this.isBackendMode) {
      return this.memoryState.customers || [];
    }
    return this.load(KEYS.CUSTOMERS, DEFAULT_CUSTOMERS);
  }

  async syncCustomersFromBackend() {
    if (!this.isBackendMode) return this.getCustomers();
    try {
      const res = await apiClient.get('customers.php');
      if (res && res.success && Array.isArray(res.customers)) {
        this.memoryState.customers = res.customers;
        this.notify(KEYS.CUSTOMERS, res.customers);
        return res.customers;
      }
    } catch (err) {
      console.warn('No se pudo sincronizar clientes en tiempo real:', err.message);
    }
    return this.getCustomers();
  }

  saveCustomer(custData) {
    if (this.isBackendMode) {
      const existing = [...(this.memoryState.customers || [])];
      const idx = existing.findIndex(c => c.email && custData.email && c.email.toLowerCase() === custData.email.toLowerCase());
      if (idx > -1) {
        existing[idx] = { ...existing[idx], ...custData };
      } else {
        existing.unshift(custData);
      }
      this.memoryState.customers = existing;
      this.notify(KEYS.CUSTOMERS, existing);
      apiClient.post('customers.php', custData)
        .then(() => this.syncCustomersFromBackend())
        .catch(err => console.error('Error guardando cliente:', err));
      return true;
    }
    const list = this.getCustomers();
    list.unshift(custData);
    this.save(KEYS.CUSTOMERS, list);
    this.logActivity(`Registró cliente CRM: ${custData.name}`);
    return true;
  }

  syncCustomerFromOrder(order) {
    const customers = this.getCustomers();
    const email = order.customer.email.toLowerCase();
    const existing = customers.find(c => c.email.toLowerCase() === email);

    if (existing) {
      existing.ordersCount = (existing.ordersCount || 0) + 1;
      existing.totalSpent = (existing.totalSpent || 0) + (order.total || 0);
      existing.lastOrder = order.date.split(' ')[0];
    } else {
      customers.unshift({
        id: "CLI-" + Math.floor(100 + Math.random() * 900),
        name: `${order.customer.firstName} ${order.customer.lastName}`,
        company: order.customer.company || "Particular",
        email: order.customer.email,
        phone: order.customer.phone,
        city: order.shipping.city || "Guayaquil",
        address: order.shipping.address || "",
        status: "Activo",
        type: "Cliente Online",
        ordersCount: 1,
        totalSpent: order.total || 0,
        lastOrder: order.date.split(' ')[0],
        quotesCount: 0,
        trainingsCount: 0,
        notes: "Registrado automáticamente a través de compra en línea."
      });
    }

    this.save(KEYS.CUSTOMERS, customers);
  }

  // ==========================================
  // CAPACITACIONES
  // ==========================================
  getTrainings() {
    if (this.isBackendMode && Array.isArray(this.memoryState.trainings)) {
      return this.memoryState.trainings;
    }
    return this.load(KEYS.TRAININGS, ONFIRE_DATA.trainings);
  }

  saveTraining(trainingData) {
    if (this.isBackendMode) {
      apiClient.post('trainings.php', trainingData)
        .then(() => this.hydrateFromBackend())
        .catch(err => console.error('Error guardando capacitación:', err));
    }
    const trainings = this.getTrainings();
    const idx = trainings.findIndex(t => t.id === trainingData.id);
    if (idx > -1) {
      trainings[idx] = { ...trainings[idx], ...trainingData };
      if (!this.isBackendMode) this.logActivity(`Actualizó capacitación: ${trainingData.title}`);
    } else {
      trainingData.id = trainingData.id || 'cap-' + Date.now();
      trainings.unshift(trainingData);
      if (!this.isBackendMode) this.logActivity(`Creó nueva capacitación: ${trainingData.title}`);
    }
    if (this.isBackendMode) {
      this.memoryState.trainings = trainings;
      this.notify(KEYS.TRAININGS, trainings);
    } else {
      this.save(KEYS.TRAININGS, trainings);
    }
  }

  registerTraining(regData) {
    if (this.isBackendMode) {
      return apiClient.post('trainings.php?action=register', regData)
        .then(res => {
          this.hydrateFromBackend();
          return res;
        })
        .catch(err => ({
          success: false,
          field: err.payload?.field || null,
          message: err.message || 'No se pudo completar la inscripción.'
        }));
    }
    const trainings = this.getTrainings();
    const idx = trainings.findIndex(t => t.id === regData.trainingId);
    const regs = this.load(KEYS.TRAINING_REGS, []);
    const cleanEmail = String(regData.email || '').trim().toLowerCase();
    if (cleanEmail && regs.some(r => r.trainingId === regData.trainingId && String(r.email || '').toLowerCase() === cleanEmail)) {
      return Promise.resolve({ success: false, field: 'email', message: 'Este correo ya está inscrito en esta capacitación.' });
    }
    if (idx > -1) {
      if ((trainings[idx].statusType || 'open') !== 'open') {
        return Promise.resolve({ success: false, message: 'Las inscripciones para esta actividad no están abiertas.' });
      }
      if ((trainings[idx].enrolled || 0) >= (trainings[idx].capacity || 999)) {
        return Promise.resolve({ success: false, message: 'Los cupos para esta capacitación están completos.' });
      }
      trainings[idx].enrolled = (trainings[idx].enrolled || 0) + 1;
      this.save(KEYS.TRAININGS, trainings);
    }
    regs.unshift({
      ...regData,
      email: cleanEmail,
      registeredAt: new Date().toLocaleDateString('es-EC') + ' ' + new Date().toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit' })
    });
    this.save(KEYS.TRAINING_REGS, regs);
    return Promise.resolve({ success: true });
  }

  getMyTrainings(email) {
    if (this.isBackendMode) {
      return Array.isArray(this.memoryState.myTrainings) ? this.memoryState.myTrainings : [];
    }
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail) return [];
    const regs = this.load(KEYS.TRAINING_REGS, []);
    const allTr = this.getTrainings();
    return regs
      .filter(r => String(r.email || '').toLowerCase() === cleanEmail)
      .map(r => {
        const base = allTr.find(t => t.id === r.trainingId) || {};
        return {
          ...base,
          id: r.trainingId,
          title: base.title || r.trainingTitle || 'Capacitación OnFire',
          date: base.date || 'Consultar fechas',
          time: base.time || '',
          modality: base.modality || 'Guayaquil',
          duration: base.duration || '',
          registeredAt: r.registeredAt || ''
        };
      });
  }

  protectedMediaUrl(path) {
    const raw = String(path || '').trim();
    if (!raw) return '#';
    if (this.isBackendMode && /^uploads\/(receipts|quotes)\//.test(raw)) {
      return `./api/media.php?action=download&path=${encodeURIComponent(raw)}`;
    }
    return this.safeUrl(raw, '#');
  }

  async getTrainingRegistrations(trainingId) {
    if (this.isBackendMode) {
      const res = await apiClient.get(`trainings.php?action=registrations&trainingId=${encodeURIComponent(trainingId)}`);
      return res.registrations || [];
    }
    return [];
  }

  getArticles() {
    const cfg = this.getSiteConfig();
    if (cfg && Array.isArray(cfg.articles) && cfg.articles.length > 0) {
      return cfg.articles;
    }
    return ONFIRE_DATA.articles || [];
  }

  saveArticle(article) {
    const cfg = JSON.parse(JSON.stringify(this.getSiteConfig()));
    const current = [...this.getArticles()];
    const existingIdx = article.id ? current.findIndex(a => a.id === article.id) : -1;
    const newArt = {
      id: article.id || 'art-' + Date.now(),
      title: article.title,
      category: article.category || 'Ingeniería & Normativa',
      date: article.date || new Date().toLocaleDateString('es-EC', { month: 'long', year: 'numeric' }),
      reads: article.reads || '0 lecturas',
      readTime: article.readTime || '5 min lectura',
      content: article.content || article.summary || 'Artículo técnico publicado por OnFire Ingeniería.',
      status: 'Publicado'
    };
    if (existingIdx > -1) {
      current[existingIdx] = { ...current[existingIdx], ...newArt };
      cfg.articles = current;
    } else {
      cfg.articles = [newArt, ...current];
    }
    return this.saveSiteConfig(cfg);
  }

  deleteArticle(articleId) {
    const cfg = JSON.parse(JSON.stringify(this.getSiteConfig()));
    cfg.articles = this.getArticles().filter(a => a.id !== articleId);
    return this.saveSiteConfig(cfg);
  }

  async createUser(userData) {
    if (this.isBackendMode) {
      const res = await apiClient.post('users.php', userData);
      await this.hydrateFromBackend();
      return res;
    }
    const users = this.getUsers();
    const newUser = {
      id: 'usr-' + Date.now(),
      name: userData.name,
      email: userData.email.trim().toLowerCase(),
      role: userData.role || 'CLIENTE',
      roleTitle: userData.role === 'ADMIN' ? 'Administrador' : 'Cliente Registrado',
      company: userData.company || 'OnFire',
      phone: userData.phone || '',
      password: userData.password || 'OnFire2026!',
      avatar: (userData.name || 'OF').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase(),
      status: 'Activo',
      lastLogin: ''
    };
    users.unshift(newUser);
    this.save(KEYS.USERS, users);
    return { success: true, user: newUser };
  }

  async toggleUserStatus(userId, nextStatus) {
    if (this.isBackendMode) {
      const res = await apiClient.patch('users.php', { id: userId, status: nextStatus });
      await this.hydrateFromBackend();
      return res;
    }
    const users = this.getUsers();
    const idx = users.findIndex(u => u.id === userId);
    if (idx > -1) {
      users[idx].status = nextStatus;
      this.save(KEYS.USERS, users);
    }
    return { success: true };
  }

  async replyLeadMessage(id, replySubject, replyBody) {
    if (this.isBackendMode) {
      const res = await apiClient.patch('leads.php', {
        id,
        action: 'reply_email',
        replySubject,
        replyBody
      });
      await this.hydrateFromBackend();
      return res;
    }
    const stamp = new Date().toLocaleString('es-EC');
    const appendLine = (txt) => `${txt ? txt + '\n\n' : ''}[Respuesta enviada ${stamp} — ${replySubject}]:\n${replyBody}`;
    const msgs = this.getMessages().map(m => m.id === id ? { ...m, status: 'Respondido', unread: false, message: appendLine(m.message) } : m);
    this.save(KEYS.MESSAGES, msgs);
    const leads = this.getLeads().map(l => l.id === id ? { ...l, status: 'Respondido', unread: false } : l);
    this.save(KEYS.LEADS, leads);
    return { success: true, replyMail: { sent: true, email: (msgs.find(m => m.id === id) || {}).email || '' } };
  }

  async sendDueFollowUpReminders() {
    if (this.isBackendMode) {
      return await apiClient.post('mail.php?action=send_due_reminders', {});
    }
    const list = this.getUpcomingFollowUps();
    return { success: true, checked: list.length, sent: 0, demo: true };
  }

  async updateProfile(profileData) {
    if (this.isBackendMode) {
      const res = await apiClient.post('auth.php?action=update_profile', profileData);
      if (res && res.user) {
        this.memoryState.user = res.user;
        this.notify(KEYS.AUTH, res.user);
      }
      return res;
    }
    const user = this.getCurrentUser();
    if (user) {
      user.name = profileData.name;
      user.company = profileData.company;
      user.phone = profileData.phone;
      this.save(KEYS.AUTH, user);
    }
    return { success: true, user };
  }

  async changePassword(currentPassword, newPassword, confirmPassword) {
    if (this.isBackendMode || apiClient.isHttpProtocol()) {
      return apiClient.post('auth.php?action=change_password', { currentPassword, newPassword, confirmPassword })
        .catch(err => ({
          success: false,
          field: err.payload?.field || null,
          message: err.message || 'No se pudo actualizar la contraseña.'
        }));
    }
    const current = this.getCurrentUser();
    if (!current) return { success: false, message: 'Debes iniciar sesión.' };
    const users = this.getUsers();
    const idx = users.findIndex(u => u.email.toLowerCase() === current.email.toLowerCase());
    if (idx === -1 || users[idx].password !== currentPassword) {
      return { success: false, field: 'currentPassword', message: 'La contraseña actual no es correcta.' };
    }
    if (newPassword !== confirmPassword) {
      return { success: false, field: 'confirmPassword', message: 'Las nuevas contraseñas no coinciden.' };
    }
    const parts = String(current.name || '').split(/\s+/);
    const evalRes = authValidators.evaluatePassword(newPassword, {
      firstName: parts[0] || '',
      lastName: parts[1] || '',
      email: current.email
    });
    if (!evalRes.valid) {
      return { success: false, field: 'newPassword', message: evalRes.message };
    }
    if (currentPassword === newPassword) {
      return { success: false, field: 'newPassword', message: 'La nueva contraseña debe ser diferente a la actual.' };
    }
    users[idx].password = newPassword;
    this.save(KEYS.USERS, users);
    this.logActivity('Cambió su contraseña personal', current.name);
    return { success: true, message: 'Tu contraseña se actualizó correctamente.' };
  }

  downloadCsv(filename, headers, rows) {
    const esc = (val) => '"' + String(val ?? '').replace(/"/g, '""') + '"';
    const csvLines = [headers.map(esc).join(',')].concat(rows.map(r => r.map(esc).join(',')));
    const blob = new Blob(['\uFEFF' + csvLines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // ==========================================
  // LEADS, MENSAJES & MEDIOS (ARCHIVOS)
  // ==========================================
  getLeads() {
    if (this.isBackendMode) {
      return this.memoryState.leads || [];
    }
    return this.load(KEYS.LEADS, []);
  }

  getMessages() {
    if (this.isBackendMode) {
      return this.memoryState.messages || [];
    }
    return this.load(KEYS.MESSAGES, []);
  }

  submitContactMessage(contactData) {
    if (this.isBackendMode) {
      return apiClient.post('leads.php', contactData)
        .then(res => {
          this.hydrateFromBackend();
          return res;
        });
    }
    const msgs = this.getMessages();
    const newMsg = {
      id: 'MSG-' + Date.now(),
      from: contactData.name,
      company: contactData.company || '',
      email: contactData.email,
      phone: contactData.phone || '',
      reason: contactData.reason || 'Consulta Comercial',
      subject: contactData.reason || contactData.topic,
      message: contactData.message,
      status: 'Nuevo',
      date: new Date().toLocaleDateString('es-EC'),
      unread: true
    };
    msgs.unshift(newMsg);
    this.save(KEYS.MESSAGES, msgs);
    if (['Compras', 'Cotizaciones', 'Capacitaciones', 'Consulta Comercial'].includes(newMsg.reason)) {
      const leads = this.getLeads();
      leads.unshift({
        id: 'LED-' + Date.now(),
        date: newMsg.date,
        name: contactData.name,
        company: contactData.company || 'Particular',
        email: contactData.email,
        phone: contactData.phone || '',
        topic: contactData.topic || newMsg.reason,
        source: contactData.source || 'Formulario de Contacto',
        status: 'Nuevo'
      });
      this.save(KEYS.LEADS, leads);
    }
    return Promise.resolve({ success: true });
  }

  async createLead(leadData) {
    if (this.isBackendMode) {
      return apiClient.post('leads.php', { ...leadData, kind: 'lead' })
        .then(res => {
          this.hydrateFromBackend();
          return res;
        });
    }
    const leads = this.getLeads();
    const newLead = {
      id: 'LED-' + Date.now(),
      date: new Date().toLocaleDateString('es-EC'),
      name: leadData.name,
      company: leadData.company || 'Particular',
      email: leadData.email,
      phone: leadData.phone || '',
      topic: leadData.topic || 'Asesoría técnica contra incendios',
      source: leadData.source || 'Registro Manual Admin',
      status: 'Nuevo'
    };
    leads.unshift(newLead);
    this.save(KEYS.LEADS, leads);
    return { success: true, id: newLead.id };
  }

  async updateLeadMessage(id, patch = {}) {
    if (this.isBackendMode) {
      const updateList = (list) => (list || []).map(item => item.id === id ? { ...item, ...patch } : item);
      this.memoryState.messages = updateList(this.memoryState.messages);
      this.memoryState.leads = updateList(this.memoryState.leads);
      this.notify(KEYS.MESSAGES, this.memoryState.messages);
      this.notify(KEYS.LEADS, this.memoryState.leads);
      return apiClient.patch('leads.php', { id, ...patch }).then(res => {
        this.hydrateFromBackend();
        return res;
      });
    }
    const msgs = this.getMessages().map(m => m.id === id ? { ...m, ...patch } : m);
    this.save(KEYS.MESSAGES, msgs);
    const leads = this.getLeads().map(l => l.id === id ? { ...l, ...patch } : l);
    this.save(KEYS.LEADS, leads);
    return { success: true };
  }

  async replyLeadMessage(id, replySubject, replyBody) {
    if (this.isBackendMode) {
      const res = await apiClient.patch('leads.php', {
        id,
        action: 'reply_email',
        replySubject,
        replyBody
      });
      await this.hydrateFromBackend();
      return res;
    }
    const stamp = new Date().toLocaleString('es-EC');
    const appendLine = (txt) => `${txt ? txt + '\n\n' : ''}[Respuesta enviada ${stamp} — ${replySubject}]:\n${replyBody}`;
    const msgs = this.getMessages().map(m => m.id === id ? { ...m, status: 'Respondido', unread: false, message: appendLine(m.message) } : m);
    this.save(KEYS.MESSAGES, msgs);
    const leads = this.getLeads().map(l => l.id === id ? { ...l, status: 'Respondido', unread: false } : l);
    this.save(KEYS.LEADS, leads);
    return { success: true, replyMail: { sent: true, email: (msgs.find(m => m.id === id) || {}).email || '' } };
  }

  async sendDueFollowUpReminders() {
    if (this.isBackendMode) {
      return await apiClient.post('mail.php?action=send_due_reminders', {});
    }
    const list = this.getUpcomingFollowUps();
    return { success: true, checked: list.length, sent: 0, demo: true };
  }

  async deleteLeadMessage(id) {
    if (this.isBackendMode) {
      this.memoryState.messages = (this.memoryState.messages || []).filter(m => m.id !== id);
      this.memoryState.leads = (this.memoryState.leads || []).filter(l => l.id !== id);
      this.notify(KEYS.MESSAGES, this.memoryState.messages);
      this.notify(KEYS.LEADS, this.memoryState.leads);
      return apiClient.del(`leads.php?id=${encodeURIComponent(id)}`).then(res => {
        this.hydrateFromBackend();
        return res;
      });
    }
    this.save(KEYS.MESSAGES, this.getMessages().filter(m => m.id !== id));
    this.save(KEYS.LEADS, this.getLeads().filter(l => l.id !== id));
    return { success: true };
  }

  async replyLeadMessage(id, replySubject, replyBody) {
    if (this.isBackendMode) {
      const res = await apiClient.patch('leads.php', {
        id,
        action: 'reply_email',
        replySubject,
        replyBody
      });
      await this.hydrateFromBackend();
      return res;
    }
    const stamp = new Date().toLocaleString('es-EC');
    const appendLine = (txt) => `${txt ? txt + '\n\n' : ''}[Respuesta enviada ${stamp} — ${replySubject}]:\n${replyBody}`;
    const msgs = this.getMessages().map(m => m.id === id ? { ...m, status: 'Respondido', unread: false, message: appendLine(m.message) } : m);
    this.save(KEYS.MESSAGES, msgs);
    const leads = this.getLeads().map(l => l.id === id ? { ...l, status: 'Respondido', unread: false } : l);
    this.save(KEYS.LEADS, leads);
    return { success: true, replyMail: { sent: true, email: (msgs.find(m => m.id === id) || {}).email || '' } };
  }

  async sendDueFollowUpReminders() {
    if (this.isBackendMode) {
      return await apiClient.post('mail.php?action=send_due_reminders', {});
    }
    const list = this.getUpcomingFollowUps();
    return { success: true, checked: list.length, sent: 0, demo: true };
  }

  getMedia() {
    if (this.isBackendMode) {
      return this.memoryState.media || [];
    }
    return this.load(KEYS.MEDIA, [
      { id: "m-1", name: "detnov-dod-220.jpg", type: "JPG", size: "63 KB", path: "assets/images/products/detnov-dod-220.jpg", folder: "assets" },
      { id: "m-2", name: "detnov-cad-150-mini.jpg", type: "JPG", size: "51 KB", path: "assets/images/products/detnov-cad-150-mini.jpg", folder: "assets" },
      { id: "m-3", name: "dspa-5-1.png", type: "PNG", size: "365 KB", path: "assets/images/products/dspa-5-1.png", folder: "assets" },
      { id: "m-4", name: "detnov-sfd-230.jpg", type: "JPG", size: "70 KB", path: "assets/images/products/detnov-sfd-230.jpg", folder: "assets" },
      { id: "m-5", name: "detnov-pcd-100.jpg", type: "JPG", size: "190 KB", path: "assets/images/products/detnov-pcd-100.jpg", folder: "assets" }
    ]);
  }

  async uploadFile(file, folder = 'media') {
    if (!file) return { success: false, error: 'Archivo vacío' };
    if (this.isBackendMode) {
      const res = await apiClient.uploadFile(file, folder);
      if (res && res.file && ['media', 'products', 'datasheets'].includes(folder)) {
        this.memoryState.media = [res.file, ...(this.memoryState.media || [])];
        this.notify(KEYS.MEDIA, this.memoryState.media);
      }
      return res;
    }
    // Fallback local en file:/// para demostración offline
    const fakeUrl = 'uploads/' + folder + '/' + file.name.replace(/\s+/g, '_');
    const localFile = {
      id: 'med-' + Date.now(),
      name: file.name,
      fileName: file.name,
      type: (file.name.split('.').pop() || 'FILE').toUpperCase(),
      size: Math.max(1, Math.round(file.size / 1024)) + ' KB',
      path: fakeUrl,
      folder
    };
    const media = this.getMedia();
    media.unshift(localFile);
    this.save(KEYS.MEDIA, media);
    return { success: true, url: fakeUrl, file: localFile };
  }

  async deleteMedia(id) {
    if (this.isBackendMode) {
      await apiClient.del(`media.php?id=${encodeURIComponent(id)}`);
      this.memoryState.media = (this.memoryState.media || []).filter(m => m.id !== id);
      this.notify(KEYS.MEDIA, this.memoryState.media);
      return true;
    }
    const media = this.getMedia().filter(m => m.id !== id);
    this.save(KEYS.MEDIA, media);
    return true;
  }

  // ==========================================
  // REGISTRO DE ACTIVIDAD
  // ==========================================
  getActivity() {
    if (this.isBackendMode) {
      return this.memoryState.activity || [];
    }
    return this.load(KEYS.ACTIVITY, DEFAULT_ACTIVITY);
  }

  logActivity(actionText, adminName = null) {
    if (this.isBackendMode) {
      return;
    }
    const user = this.getCurrentUser();
    const admin = adminName || (user ? user.name : "Sistema");
    const activity = this.getActivity();
    const now = new Date();
    const dateStr = now.toLocaleDateString('es-EC') + ' ' + now.toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit' });

    activity.unshift({
      id: "act-" + Date.now(),
      admin: admin,
      action: actionText,
      date: dateStr,
      ip: "190.152.14.88"
    });

    // Mantener los últimos 50 eventos
    this.save(KEYS.ACTIVITY, activity.slice(0, 50));
  }

  // ==========================================
  // AUTENTICACIÓN & SESIÓN
  // ==========================================
  getUsers() {
    if (this.isBackendMode) {
      return this.memoryState.users || [];
    }
    return this.load(KEYS.USERS, DEFAULT_USERS);
  }

  getCurrentUser() {
    if (this.isBackendMode || apiClient.isHttpProtocol()) {
      return this.memoryState.user || null;
    }
    return this.load(KEYS.AUTH, null);
  }

  getGoogleSuite() {
    return this.memoryState.googleSuite || {
      googleClientId: this.getGoogleClientId(),
      ga4MeasurementId: '',
      googleMapsApiKey: '',
      geminiEnabled: false
    };
  }

  getGoogleClientId() {
    const suite = this.memoryState.googleSuite;
    return (suite && suite.googleClientId) || (this.memoryState.authProviders && this.memoryState.authProviders.googleClientId) || '';
  }

  isMaintenanceActive() {
    const cfg = this.getSiteConfig();
    return Boolean(cfg && cfg.maintenance && cfg.maintenance.enabled);
  }

  hasMaintenanceBypass(queryParams = {}) {
    const user = this.getCurrentUser();
    if (user && user.role === 'ADMIN') {
      return true;
    }

    const cfg = this.getSiteConfig();
    const expectedKey = String((cfg && cfg.maintenance && cfg.maintenance.previewKey) || 'onfire-preview').trim();
    if (!expectedKey) return false;

    const searchPreview = typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search || '').get('preview')
      : null;
    const candidate = (queryParams && queryParams.preview) || searchPreview || '';

    try {
      if (candidate && candidate === expectedKey) {
        sessionStorage.setItem('onfire_preview_bypass', expectedKey);
        return true;
      }
      return sessionStorage.getItem('onfire_preview_bypass') === expectedKey;
    } catch (_) {
      return candidate === expectedKey;
    }
  }

  clearMaintenanceBypass() {
    try {
      sessionStorage.removeItem('onfire_preview_bypass');
    } catch (_) {}
  }

  initGoogleAnalytics() {
    const suite = this.getGoogleSuite();
    const id = String(suite.ga4MeasurementId || '').trim();
    if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return;
    if (window._onfireGaInitializedId === id) return;
    window._onfireGaInitializedId = id;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id, { send_page_view: false });

    if (!document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${id}"]`)) {
      const s = document.createElement('script');
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
      document.head.appendChild(s);
    }
  }

  trackPageView(path = '/', title = '') {
    if (typeof window.gtag === 'function' && window._onfireGaInitializedId) {
      window.gtag('event', 'page_view', {
        page_path: path || '/',
        page_title: title || document.title,
        page_location: window.location.href
      });
    }
  }

  trackEvent(eventName, params = {}) {
    if (typeof window.gtag === 'function' && window._onfireGaInitializedId) {
      window.gtag('event', eventName, params);
    }
  }

  loadGoogleMapsScript() {
    const apiKey = String(this.getGoogleSuite().googleMapsApiKey || '').trim();
    if (!apiKey) return Promise.resolve(false);
    if (window.google && window.google.maps && window.google.maps.places) {
      return Promise.resolve(true);
    }
    if (this._googleMapsPromise) return this._googleMapsPromise;

    this._googleMapsPromise = new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&libraries=places&language=es`;
      s.async = true;
      s.defer = true;
      s.onload = () => resolve(Boolean(window.google && window.google.maps && window.google.maps.places));
      s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });
    return this._googleMapsPromise;
  }

  async attachGooglePlacesAutocomplete(inputEl, onPlace = null) {
    if (!inputEl || inputEl.dataset.placesBound === '1') return;
    const hasGoogleKey = String(this.getGoogleSuite().googleMapsApiKey || '').trim() !== '';
    if (hasGoogleKey) {
      const ok = await this.loadGoogleMapsScript();
      if (ok && window.google?.maps?.places) {
        inputEl.dataset.placesBound = '1';
        const ac = new window.google.maps.places.Autocomplete(inputEl, {
          componentRestrictions: { country: 'ec' },
          fields: ['formatted_address', 'address_components', 'name']
        });
        ac.addListener('place_changed', () => {
          const place = ac.getPlace();
          if (!place) return;
          const comps = Array.isArray(place.address_components) ? place.address_components : [];
          const findComp = (type) => (comps.find(c => c.types && c.types.includes(type)) || {}).long_name || '';
          const city = findComp('locality') || findComp('administrative_area_level_2') || '';
          const province = findComp('administrative_area_level_1') || '';
          if (typeof onPlace === 'function') {
            onPlace({
              address: place.formatted_address || inputEl.value,
              city,
              province
            });
          }
        });
        return;
      }
    }

    this.attachFreeEcuadorAutocomplete(inputEl, onPlace);
  }

  attachFreeEcuadorAutocomplete(inputEl, onPlace = null) {
    if (!inputEl || inputEl.dataset.placesBound === '1') return;
    inputEl.dataset.placesBound = '1';

    const parent = inputEl.parentElement;
    if (parent && getComputedStyle(parent).position === 'static') {
      parent.style.position = 'relative';
    }

    const dropdown = document.createElement('div');
    dropdown.className = 'hidden absolute left-0 right-0 top-full mt-1 z-40 rounded-xl bg-white border border-neutral-200 shadow-lg max-h-56 overflow-y-auto divide-y divide-neutral-100';
    parent.appendChild(dropdown);

    const localFallbacks = [
      { label: 'Av. Juan Tanca Marengo · Guayaquil · Guayas', address: 'Av. Juan Tanca Marengo', city: 'Guayaquil', province: 'Guayas' },
      { label: 'Parque Industrial Inmaconsa · Guayaquil · Guayas', address: 'Parque Industrial Inmaconsa', city: 'Guayaquil', province: 'Guayas' },
      { label: 'Vía a Daule Km 8.5 · Guayaquil · Guayas', address: 'Vía a Daule Km 8.5', city: 'Guayaquil', province: 'Guayas' },
      { label: 'Vía a Samborondón · Samborondón · Guayas', address: 'Vía a Samborondón', city: 'Samborondón', province: 'Guayas' },
      { label: 'Av. Francisco de Orellana · Guayaquil · Guayas', address: 'Av. Francisco de Orellana', city: 'Guayaquil', province: 'Guayas' },
      { label: 'Durán Parque Industrial · Durán · Guayas', address: 'Zona Industrial Durán', city: 'Durán', province: 'Guayas' },
      { label: 'Av. Amazonas y Naciones Unidas · Quito · Pichincha', address: 'Av. Amazonas y Naciones Unidas', city: 'Quito', province: 'Pichincha' },
      { label: 'Cuenca Centro / Parque Industrial · Cuenca · Azuay', address: 'Parque Industrial Cuenca', city: 'Cuenca', province: 'Azuay' },
      { label: 'Manta Puerto / Zona Franca · Manta · Manabí', address: 'Av. Malecón / Zona Industrial', city: 'Manta', province: 'Manabí' }
    ];

    let debounceTimer = null;
    const hide = () => dropdown.classList.add('hidden');

    const renderList = (items) => {
      if (!items || !items.length) {
        hide();
        return;
      }
      dropdown.innerHTML = '';
      items.forEach((item) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'w-full text-left px-3.5 py-2.5 text-xs hover:bg-neutral-50 transition-colors flex flex-col gap-0.5';
        const main = document.createElement('span');
        main.className = 'font-semibold text-neutral-900 truncate';
        main.textContent = item.address || item.label;
        const sub = document.createElement('span');
        sub.className = 'text-[10px] text-neutral-500 truncate';
        sub.textContent = [item.city, item.province, 'Ecuador'].filter(Boolean).join(', ');
        btn.appendChild(main);
        btn.appendChild(sub);
        btn.addEventListener('mousedown', (e) => {
          e.preventDefault();
          inputEl.value = item.address || item.city || '';
          hide();
          if (typeof onPlace === 'function') onPlace(item);
        });
        dropdown.appendChild(btn);
      });
      dropdown.classList.remove('hidden');
    };

    inputEl.addEventListener('input', () => {
      const val = inputEl.value.trim();
      clearTimeout(debounceTimer);
      if (val.length < 2) {
        hide();
        return;
      }
      debounceTimer = setTimeout(async () => {
        const needle = val.toLowerCase();
        if (this.isBackendMode) {
          try {
            const res = await apiClient.get('places.php?q=' + encodeURIComponent(val));
            if (res && Array.isArray(res.suggestions) && res.suggestions.length) {
              renderList(res.suggestions);
              return;
            }
          } catch (_) {
            // Usar respaldo local si red temporal falla
          }
        }
        const localMatches = localFallbacks.filter(i => i.label.toLowerCase().includes(needle)).slice(0, 5);
        renderList(localMatches);
      }, 260);
    });

    inputEl.addEventListener('blur', () => setTimeout(hide, 180));
  }

  async askAiAssistant(message, history = []) {
    if (this.isBackendMode) {
      return apiClient.post('ai_assistant.php', { message, history });
    }
    const q = String(message || '').toLowerCase();
    const products = this.getProducts();
    const matches = products.filter(p =>
      q.split(/\s+/).some(w => w.length >= 3 && `${p.name} ${p.brand} ${p.category} ${p.shortDesc || ''}`.toLowerCase().includes(w))
    ).slice(0, 3);

    const lines = ['Orientación técnica OnFire Ecuador (EN 54 / NFPA 72 / DSPA):'];
    if (matches.length) {
      lines.push('\nEquipos recomendados del catálogo:');
      matches.forEach(p => {
        lines.push(`• ${p.name} (${p.brand}) — ${p.price ? `$${Number(p.price).toFixed(2)} USD` : 'Bajo cotización'}`);
      });
    } else {
      lines.push('\n• Para detección en oficinas o bodegas: centrales y detectores Detnov EN 54.');
      lines.push('• Para tableros eléctricos o servidores: generadores de aerosol DSPA sin tuberías.');
    }
    lines.push('\nIndícanos m² del área y tipo de riesgo para preparar tu cotización técnica.');
    return { success: true, mode: 'local-catalog', reply: lines.join('\n') };
  }

  loadGoogleIdentityScript() {
    if (window.google && window.google.accounts && window.google.accounts.oauth2) {
      return Promise.resolve(true);
    }
    if (this._googleGsiPromise) {
      return this._googleGsiPromise;
    }
    this._googleGsiPromise = new Promise((resolve, reject) => {
      const existing = document.querySelector('script[src*="accounts.google.com/gsi/client"]');
      const waitForGsi = () => {
        let tries = 0;
        const timer = setInterval(() => {
          tries++;
          if (window.google && window.google.accounts && window.google.accounts.oauth2) {
            clearInterval(timer);
            resolve(true);
          } else if (tries >= 50) {
            clearInterval(timer);
            this._googleGsiPromise = null;
            reject(new Error('No se pudo inicializar Google Identity Services.'));
          }
        }, 100);
      };

      if (existing) {
        waitForGsi();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = waitForGsi;
      script.onerror = () => {
        this._googleGsiPromise = null;
        reject(new Error('No se pudo cargar Google Sign-In. Revisa tu conexión.'));
      };
      document.head.appendChild(script);
    });
    return this._googleGsiPromise;
  }

  async loginWithGooglePopup() {
    if (!this.isBackendMode) {
      const demoEmail = 'cliente.google@onfire.ec';
      const users = this.getUsers();
      let found = users.find(u => u.email.toLowerCase() === demoEmail);
      if (!found) {
        found = {
          id: 'usr-google-demo',
          name: 'Usuario Google Demo',
          role: 'CLIENTE',
          email: demoEmail,
          company: 'Particular',
          phone: '',
          avatar: 'UG',
          roleTitle: 'Cliente Google',
          status: 'Activo',
          lastLogin: new Date().toLocaleDateString('es-EC')
        };
        users.push(found);
        this.save(KEYS.USERS, users);
      }
      const sessionUser = {
        id: found.id,
        name: found.name,
        email: found.email,
        role: found.role,
        roleTitle: found.roleTitle || 'Cliente Google',
        company: found.company || 'Particular',
        avatar: found.avatar || 'UG',
        loggedInAt: new Date().toISOString()
      };
      this.save(KEYS.AUTH, sessionUser);
      this.logActivity(`Inicio de sesión demo con Google (${sessionUser.email})`, sessionUser.name);
      return { success: true, user: sessionUser };
    }

    const clientId = this.getGoogleClientId();
    if (!clientId) {
      return {
        success: false,
        code: 'GOOGLE_NOT_CONFIGURED',
        message: 'Google Sign-In aún no tiene Client ID configurado. Un administrador puede activarlo en Admin → Integraciones.'
      };
    }

    try {
      await this.loadGoogleIdentityScript();
    } catch (err) {
      return { success: false, message: err.message };
    }

    return new Promise((resolve) => {
      try {
        const tokenClient = window.google.accounts.oauth2.initTokenClient({
          client_id: clientId,
          scope: 'openid email profile',
          callback: async (tokenResp) => {
            if (!tokenResp || !tokenResp.access_token) {
              resolve({ success: false, message: 'No se recibió autorización de Google.' });
              return;
            }
            try {
              const res = await apiClient.post('auth.php?action=google_login', {
                accessToken: tokenResp.access_token
              });
              this.memoryState.user = res.user;
              await this.hydrateFromBackend();
              resolve({ success: true, user: res.user, isNew: !!res.isNew });
            } catch (apiErr) {
              resolve({ success: false, message: apiErr.message || 'No se pudo autenticar con Google.' });
            }
          },
          error_callback: (err) => {
            if (err && err.type === 'popup_closed') {
              resolve({ success: false, cancelled: true, message: 'Ventana de Google cerrada antes de completar.' });
            } else {
              resolve({ success: false, message: 'Error al abrir la ventana emergente de Google.' });
            }
          }
        });
        tokenClient.requestAccessToken({ prompt: 'select_account' });
      } catch (initErr) {
        resolve({ success: false, message: initErr.message || 'No se pudo iniciar Google Sign-In.' });
      }
    });
  }

  login(email, password, remember = true) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const rawPassword = String(password || '');

    if (!cleanEmail || !rawPassword) {
      return Promise.resolve({
        success: false,
        field: !cleanEmail ? 'email' : 'password',
        message: 'Ingresa tu correo electrónico y contraseña.'
      });
    }

    if (this.isBackendMode || apiClient.isHttpProtocol()) {
      return apiClient.post('auth.php?action=login', { email: cleanEmail, password: rawPassword, remember: !!remember })
        .then(async res => {
          this.isBackendMode = true;
          this.memoryState.user = res.user;
          await this.hydrateFromBackend();
          return { success: true, user: res.user };
        })
        .catch(err => ({
          success: false,
          status: err.status || 0,
          field: err.payload?.field || null,
          retryAfterSeconds: err.payload?.retryAfterSeconds || 0,
          message: err.message || 'Credenciales inválidas.'
        }));
    }

    const users = this.getUsers();
    const found = users.find(u => u.email.toLowerCase() === cleanEmail);

    if (!found || found.password !== rawPassword) {
      return {
        success: false,
        message: 'Correo electrónico o contraseña incorrectos.'
      };
    }

    if ((found.status || 'Activo') !== 'Activo') {
      return {
        success: false,
        message: 'Tu cuenta se encuentra inactiva. Contacta soporte.'
      };
    }

    // Crear sesión
    const sessionUser = {
      id: found.id,
      name: found.name,
      email: found.email,
      role: found.role, // "ADMIN" o "CLIENTE"
      roleTitle: found.roleTitle || (found.role === 'ADMIN' ? 'Administrador' : 'Cliente'),
      company: found.company || "OnFire",
      avatar: found.avatar || found.name.split(' ').map(n => n[0]).join('').slice(0, 2),
      loggedInAt: new Date().toISOString()
    };

    this.save(KEYS.AUTH, sessionUser);
    this.logActivity(`Inicio de sesión de ${sessionUser.name} (${sessionUser.role})`, sessionUser.name);
    return { success: true, user: sessionUser };
  }

  registerClient(clientData) {
    const check = authValidators.validateRegisterForm({
      firstName: clientData.firstName,
      lastName: clientData.lastName,
      company: clientData.company,
      phone: clientData.phone,
      email: clientData.email,
      password: clientData.password,
      confirmPassword: clientData.confirmPassword ?? clientData.password,
      acceptTerms: clientData.acceptTerms !== false
    });

    if (!check.valid) {
      const firstErrMsg = check.firstInvalidField ? check.errors[check.firstInvalidField] : 'Revisa los datos ingresados.';
      return Promise.resolve({
        success: false,
        field: check.firstInvalidField,
        errors: check.errors,
        message: firstErrMsg
      });
    }

    const payload = {
      ...check.normalized,
      confirmPassword: check.normalized.password,
      acceptTerms: clientData.acceptTerms !== false
    };

    if (this.isBackendMode || apiClient.isHttpProtocol()) {
      return apiClient.post('auth.php?action=register', payload)
        .then(async res => {
          this.isBackendMode = true;
          this.memoryState.user = res.user;
          await this.hydrateFromBackend();
          return { success: true, user: res.user };
        })
        .catch(err => ({
          success: false,
          status: err.status || 0,
          field: err.payload?.field || null,
          message: err.message || 'No se pudo completar el registro.'
        }));
    }

    const users = this.getUsers();
    const exists = users.find(u => u.email.toLowerCase() === payload.email);

    if (exists) {
      return {
        success: false,
        field: 'email',
        status: 409,
        message: "Este correo ya cuenta con una cuenta registrada."
      };
    }

    const newUser = {
      id: "usr-" + Date.now(),
      name: `${payload.firstName} ${payload.lastName}`.trim(),
      role: "CLIENTE",
      email: payload.email,
      password: payload.password,
      company: payload.company || "Particular",
      phone: payload.phone || "",
      avatar: ((payload.firstName[0] || 'C') + (payload.lastName[0] || 'L')).toUpperCase(),
      roleTitle: "Cliente Registrado",
      status: "Activo",
      lastLogin: new Date().toLocaleDateString('es-EC')
    };

    users.push(newUser);
    this.save(KEYS.USERS, users);

    // Auto login
    this.login(newUser.email, newUser.password);
    return { success: true, user: newUser };
  }

  requestPasswordReset(email) {
    const check = authValidators.validateEmail(email, { allowDisposable: true });
    if (!check.valid) {
      return Promise.resolve({ success: false, field: 'email', message: check.message });
    }
    if (this.isBackendMode || apiClient.isHttpProtocol()) {
      return apiClient.post('auth.php?action=forgot_password', { email: check.value })
        .catch(err => ({
          success: false,
          status: err.status || 0,
          message: err.message || 'No se pudo procesar tu solicitud.'
        }));
    }
    this.logActivity(`Solicitud de recuperación de contraseña para ${check.value}`, 'Portal Auth');
    return Promise.resolve({
      success: true,
      message: `Si ${check.value} está registrado en OnFire, enviaremos instrucciones de recuperación a tu correo.`
    });
  }

  completePasswordReset(email, token, password, confirmPassword) {
    if (this.isBackendMode || apiClient.isHttpProtocol()) {
      return apiClient.post('auth.php?action=reset_password', {
        email,
        token,
        password,
        confirmPassword
      }).catch(err => ({
        success: false,
        field: err.payload?.field || null,
        message: err.message || 'No se pudo restablecer la contraseña.'
      }));
    }
    return Promise.resolve({
      success: false,
      message: 'El enlace de restablecimiento por correo solo aplica cuando está conectado al servidor web.'
    });
  }

  logout() {
    if (this.isBackendMode) {
      this.memoryState.user = null;
      this.memoryState.orders = [];
      this.memoryState.quotes = [];
      this.memoryState.customers = [];
      this.memoryState.users = [];
      this.memoryState.media = [];
      this.memoryState.activity = [];
      apiClient.post('auth.php?action=logout', {}).catch(() => {});
      this.notify(KEYS.AUTH, null);
      return;
    }

    const user = this.getCurrentUser();
    if (user) {
      this.logActivity(`Cierre de sesión de ${user.name}`, user.name);
    }
    localStorage.removeItem(KEYS.AUTH);
    this.notify(KEYS.AUTH, null);
  }

  // ==========================================
  // UTILIDADES DE SEGURIDAD HTML / URL
  // ==========================================
  escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  safeUrl(url, fallback = '#/') {
    if (!url || typeof url !== 'string') return fallback;
    const trimmed = url.trim();
    if (
      trimmed.startsWith('#') ||
      trimmed.startsWith('/') ||
      trimmed.startsWith('assets/') ||
      /^https?:\/\//i.test(trimmed) ||
      /^mailto:/i.test(trimmed) ||
      /^tel:/i.test(trimmed)
    ) {
      return this.escapeHtml(trimmed);
    }
    return fallback;
  }

  // ==========================================
  // RESET DEMO A VALORES DE FÁBRICA
  // ==========================================
  resetToDefaults() {
    this.save(KEYS.CONFIG, DEFAULT_SITE_CONFIG);
    this.save(KEYS.PRODUCTS, ONFIRE_DATA.products);
    this.save(KEYS.ORDERS, DEFAULT_ORDERS);
    this.save(KEYS.QUOTES, DEFAULT_QUOTES);
    this.save(KEYS.CUSTOMERS, DEFAULT_CUSTOMERS);
    this.save(KEYS.USERS, DEFAULT_USERS);
    this.save(KEYS.ACTIVITY, DEFAULT_ACTIVITY);
    this.save(KEYS.TRAININGS, ONFIRE_DATA.trainings);
    this.logActivity("Restableció todos los datos de demostración a valores de fábrica");
    return true;
  }
}

export const store = new OnFireStore();
if (typeof window !== 'undefined') {
  window.store = store;
}
