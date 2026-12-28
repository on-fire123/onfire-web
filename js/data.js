/**
 * ONFIRE - BASE DE DATOS Y CATÁLOGO TÉCNICO
 * Empresa: OnFire (Guayaquil, Ecuador)
 * Especialidad: Protección y sistemas contra incendios, detección, alarma, extinción, capacitación y soluciones técnicas.
 */

export const ONFIRE_DATA = {
  company: {
    name: "OnFire Protect",
    tagline: "Tecnología que protege. Conocimiento que salva.",
    location: "Mucho Lote 2, Av. Costanera C.C. San Antonio, Local 29 · Guayaquil, Ecuador",
    phone: "+593 98 992 1290",
    phoneClean: "593989921290",
    email: "soporte@onfireprotect.com",
    quoteEmail: "soporte@onfireprotect.com",
    hours: "Lunes a Viernes: 08:30 - 17:30",
    addressSummary: "Mucho Lote 2, C.C. San Antonio Local 29 · Guayaquil, Ecuador",
    social: {
      instagram: "https://www.instagram.com/onfire_protect",
      facebook: "https://www.facebook.com/profile.php?id=61575595190791",
      youtube: "https://www.youtube.com/@onfireprotect"
    },
    hubspotReady: true
  },

  categories: [
    {
      id: "deteccion",
      name: "Detección de incendios",
      shortDesc: "Sensores ópticos, térmicos y multicriterio de alta precisión.",
      icon: "flame-kindling",
      badge: "Tecnología Inteligente"
    },
    {
      id: "alarmas",
      name: "Alarmas y notificación",
      shortDesc: "Sirenas óptico-acústicas, luces estroboscópicas y señalización.",
      icon: "bell-ring",
      badge: "EN 54 / NFPA"
    },
    {
      id: "extincion",
      name: "Extinción y supresión",
      shortDesc: "Tecnología de aerosol condensado DSPA y agentes limpios.",
      icon: "shield-alert",
      badge: "Cero Residuos"
    },
    {
      id: "centrales",
      name: "Centrales y paneles",
      shortDesc: "Paneles analógicos direccionables y sistemas modulares de lazo.",
      icon: "cpu",
      badge: "Gestión Centralizada"
    },
    {
      id: "equipos",
      name: "Equipos y accesorios",
      shortDesc: "Pulsadores rearmables, módulos de lazo y fuentes supervisadas.",
      icon: "toggle-right",
      badge: "Accesorios Certificados"
    },
    {
      id: "soluciones",
      name: "Soluciones para proyectos",
      shortDesc: "Sistemas integrales dimensionados para requerimientos corporativos.",
      icon: "layers",
      badge: "Ingeniería a Medida"
    }
  ],

  brands: [
    {
      name: "Bosch",
      origin: "Certificadores Autorizados",
      logo: "assets/images/brands/bosch.png",
      tagline: "Sistemas de alarma inteligente y audioevacuación AVENAR",
      specialty: "Centro de capacitación autorizado Bosch en Ecuador · Paneles AVENAR 2000–8000."
    },
    {
      name: "Securiton",
      origin: "Suiza",
      logo: "assets/images/brands/securiton.png",
      tagline: "Detección temprana por aspiración de humo ASD",
      specialty: "Protección de alta sensibilidad para centros de datos, logística y cuartos limpios."
    },
    {
      name: "Chemori",
      origin: "Internacional",
      logo: "assets/images/brands/chemori.png",
      tagline: "Agentes limpios y sistemas especiales de extinción",
      specialty: "Soluciones certificadas de supresión y protección industrial."
    },
    {
      name: "Jade Bird",
      origin: "Distribuidor Oficial",
      logo: "assets/images/brands/jadebird.png",
      tagline: "Sistemas de detección y alarma contra incendios",
      specialty: "Distribución directa de fábrica en centrales, módulos e instrumentación direccionable."
    },
    {
      name: "Reacton",
      origin: "Reino Unido",
      logo: "assets/images/brands/reacton.png",
      tagline: "Supresión localizada en maquinaria y tableros",
      specialty: "Sistemas automáticos por tubo sensor directo en riesgo específico."
    },
    {
      name: "Apollo",
      origin: "Reino Unido",
      logo: "assets/images/brands/apollo.png",
      tagline: "Detección de incendios de clase mundial",
      specialty: "Detectores, bases y dispositivos certificados EN 54 / UL."
    },
    {
      name: "Kidde",
      origin: "Estados Unidos",
      logo: "assets/images/brands/kidde.png",
      tagline: "Sistemas de protección y agentes de supresión",
      specialty: "Soluciones de seguridad, detección y extinción automática bajo normativas NFPA."
    },
    {
      name: "Hochiki",
      origin: "Japón",
      logo: "assets/images/brands/hochiki.png",
      tagline: "Tecnología en sensores y notificación",
      specialty: "Detección analógica para ambientes de alta exigencia."
    },
    {
      name: "Fire-Lite Alarms",
      origin: "by Honeywell",
      logo: "assets/images/brands/firelite.png",
      tagline: "Paneles y detección direccionable UL / NFPA",
      specialty: "Arquitecturas confiables bajo estándar norteamericano NFPA 72."
    },
    {
      name: "Detnov",
      origin: "España",
      logo: "assets/images/brands/detnov.png",
      tagline: "Sistemas de detección de incendios direccionables y convencionales",
      specialty: "Centrales, detectores ópticos, pulsadores y módulos certificados EN 54."
    },
    {
      name: "Simplex",
      origin: "Johnson Controls",
      logo: null,
      tagline: "Detección y alarma direccionable de alta escala",
      specialty: "Sistemas inteligentes certificados UL / NFPA para infraestructura corporativa e industrial."
    },
    {
      name: "Asenware",
      origin: "Internacional",
      logo: null,
      tagline: "Sistemas integrales de detección y alarma",
      specialty: "Paneles direccionables, detectores y accesorios para proyectos comerciales."
    }
  ],

  products: [
    {
      id: "detnov-dod-220",
      slug: "detector-optico-humo-detnov-dod-220",
      name: "Detector Óptico de Humo Direccionable DOD-220",
      brand: "Detnov",
      category: "deteccion",
      categoryName: "Detección de incendios",
      type: "direct_sale", // direct_sale or quote
      price: 68.50,
      currency: "USD",
      availability: "Disponible",
      inStock: true,
      badge: "Compra directa",
      featured: true,
      thumbnail: "assets/images/products/detnov-dod-220.jpg",
      gallery: [
        "assets/images/products/detnov-dod-220.jpg"
      ],
      shortDescription: "Sensor óptico de humo con doble verificación algorítmica y aislador de cortocircuito integrado.",
      description: "El detector direccionable Detnov DOD-220 incorpora una cámara de análisis óptico optimizada que detecta partículas visibles de combustión con máxima inmunidad a falsas alarmas. Su diseño de bajo perfil facilita una integración arquitectónica limpia en oficinas corporativas, áreas comerciales e instalaciones institucionales.",
      features: [
        "Cámara óptica de detección con compensación automática por acumulación de suciedad.",
        "Aislador de cortocircuito integrado directamente en el lazo direccionable.",
        "Doble LED indicador con visión de 360 grados (rojo en alarma, parpadeo en reposo).",
        "Salida para indicador de acción remoto (piloto exterior).",
        "Conexión sin polaridad que agiliza el montaje y evita errores de conexionado."
      ],
      specifications: [
        { label: "Fabricante", value: "Detnov Security (España)" },
        { label: "Modelo", value: "DOD-220" },
        { label: "Protocolo", value: "Analógico Direccionable Detnov" },
        { label: "Normativa y Certificación", value: "EN 54-7 y EN 54-17 (marcado CE)" },
        { label: "Tensión de alimentación", value: "18 a 32 Vcc (desde el lazo)" },
        { label: "Consumo en reposo", value: "< 300 µA" },
        { label: "Área de cobertura", value: "Hasta 80 m² (según altura y normativa)" },
        { label: "Rango de temperatura", value: "-10 °C a +50 °C" },
        { label: "Grado de protección", value: "IP20 (para interiores)" }
      ],
      applications: [
        "Edificios corporativos y centros de oficinas.",
        "Pasillos de hoteles, clínicas y centros educativos.",
        "Locales comerciales y recintos protegidos bajo EN-54 / NFPA."
      ],
      compatibleWith: "Centrales analógicas Detnov serie CAD-150 (lazo direccionable 18–32 Vcc)",
      techSheetUrl: "#fichatecnica-dod-220"
    },
    {
      id: "detnov-cad-150-1-mini",
      slug: "central-analogica-detnov-cad-150-1-mini",
      name: "Central Analógica Direccionable de 1 Bucle CAD-150-1-MINI",
      brand: "Detnov",
      category: "centrales",
      categoryName: "Centrales y paneles",
      type: "direct_sale",
      price: 640.00,
      currency: "USD",
      availability: "Disponible",
      inStock: true,
      badge: "Compra directa",
      featured: true,
      thumbnail: "assets/images/products/detnov-cad-150-mini.jpg",
      gallery: [
        "assets/images/products/detnov-cad-150-mini.jpg"
      ],
      shortDescription: "Central compacta direccionable para hasta 100/250 elementos con pantalla LCD y memoria histórica.",
      description: "La central CAD-150-1-MINI de Detnov concentra todas las prestaciones de un sistema analógico direccionable en un formato compacto y elegante. Ideal para proyectos pequeños y medianos que demandan supervisión punto a punto sin la complejidad de armarios de gran tamaño.",
      features: [
        "Capacidad de gestión de hasta 250 elementos direccionables en 1 lazo supervisado.",
        "Pantalla gráfica LCD retroiluminada con teclas de navegación y control de zona.",
        "Registro histórico de hasta 4.000 eventos accesibles desde el panel.",
        "2 salidas de sirena supervisadas de 500 mA y 2 salidas de relé libres de tensión.",
        "Auto-búsqueda y auto-direccionamiento de elementos para puesta en marcha rápida.",
        "Gabinete de ABS ignífugo con llave de seguridad frontal."
      ],
      specifications: [
        { label: "Fabricante", value: "Detnov Security" },
        { label: "Modelo", value: "CAD-150-1-MINI" },
        { label: "Lazos disponibles", value: "1 lazo analógico (hasta 250 direcciones)" },
        { label: "Normativa", value: "Certificado EN 54-2 y EN 54-4" },
        { label: "Alimentación de red", value: "110 / 230 Vca 50/60 Hz" },
        { label: "Alimentación auxiliar", value: "2 baterías 12V 7Ah (espacio interno)" },
        { label: "Salidas supervisadas", value: "2 salidas de 24 Vcc (500 mA c/u)" },
        { label: "Dimensiones", value: "433 × 268 × 109 mm" }
      ],
      applications: [
        "Edificios residenciales y de oficinas medianas.",
        "Escuelas, academias y centros médicos.",
        "Almacenes y locales comerciales con supervisión centralizada."
      ],
      techSheetUrl: "#fichatecnica-cad-150-mini"
    },
    {
      id: "detnov-cad-150-2",
      slug: "central-analogica-detnov-cad-150-2-lazos",
      name: "Central Analógica Direccionable de 2 Bucles CAD-150-2",
      brand: "Detnov",
      category: "soluciones",
      categoryName: "Soluciones para proyectos",
      type: "quote", // quote based
      price: null,
      currency: "USD",
      availability: "Bajo cotización",
      inStock: false,
      badge: "Precio bajo cotización",
      featured: true,
      thumbnail: "assets/images/products/detnov-cad-150-2.jpg",
      gallery: [
        "assets/images/products/detnov-cad-150-2.jpg"
      ],
      shortDescription: "Panel modular de 2 bucles analógicos con capacidad de hasta 500 direcciones para proyectos integrales.",
      description: "Diseñada para instalaciones corporativas e industriales con múltiples zonas de riesgo, la CAD-150-2 gestiona hasta 500 elementos de detección, sirenas y módulos de control. Su configuración se adapta a la topología de cableado y los requerimientos de ingeniería de cada proyecto.",
      features: [
        "2 bucles independientes de comunicación analógica supervisada.",
        "Capacidad de gestión de hasta 500 direcciones.",
        "Soporta red de paneles (S-Network) mediante RS-485 o fibra óptica.",
        "Compatible con módulos de integración TCP/IP y Detnov Cloud para monitoreo remoto.",
        "Programación avanzada de maniobras lógicas de causa y efecto."
      ],
      specifications: [
        { label: "Fabricante", value: "Detnov Security" },
        { label: "Modelo", value: "CAD-150-2" },
        { label: "Capacidad", value: "2 bucles (250 direcciones por lazo)" },
        { label: "Histórico", value: "4.000 eventos cronológicos" },
        { label: "Zonas configurables", value: "Hasta 250 zonas lógicas" },
        { label: "Normas", value: "EN 54-2, EN 54-4" },
        { label: "Gabinete", value: "Carcasa de ABS ignífugo con chasis interior metálico" }
      ],
      applications: [
        "Parques logísticos e industrias manufactureras.",
        "Complejos de oficinas y centros comerciales de gran escala.",
        "Infraestructuras que requieren integración con sistemas BMS."
      ],
      techSheetUrl: "#fichatecnica-cad-150-2"
    },
    {
      id: "detnov-pcd-100",
      slug: "pulsador-manual-rearmable-detnov-pcd-100",
      name: "Pulsador Manual de Alarma Rearmable PCD-100",
      brand: "Detnov",
      category: "equipos",
      categoryName: "Equipos y accesorios",
      type: "direct_sale",
      price: 26.50,
      currency: "USD",
      availability: "Disponible",
      inStock: true,
      badge: "Compra directa",
      featured: false,
      thumbnail: "assets/images/products/detnov-pcd-100.jpg",
      gallery: [
        "assets/images/products/detnov-pcd-100.jpg"
      ],
      shortDescription: "Pulsador convencional rearmable con llave de desbloqueo y tapa de protección abatible.",
      description: "El pulsador PCD-100 permite la activación manual inmediata de las alarmas de incendio en caso de conato visible. Su sistema de membrana plástica flexible rearmable mediante llave evita el reemplazo de cristales rotos y el riesgo de cortes durante pruebas o evacuaciones.",
      features: [
        "Elemento rearmable plástico de alta resistencia (no requiere cambio de vidrio).",
        "Indicador visual amarillo de accionamiento cuando ha sido activado.",
        "Llave de rearme y prueba incluida.",
        "Resistencia de alarma integrada de 100 Ω para compatibilidad directa con zonas convencionales y módulos.",
        "Tapa transparente protectora contra activaciones accidentales."
      ],
      specifications: [
        { label: "Fabricante", value: "Detnov Security" },
        { label: "Modelo", value: "PCD-100" },
        { label: "Tipo", value: "Rearmable de uso interior (Tipo A)" },
        { label: "Normativa", value: "Certificado EN 54-11" },
        { label: "Tensión de servicio", value: "9 a 30 Vcc" },
        { label: "Color", value: "Rojo seguridad RAL 3000" },
        { label: "Dimensiones", value: "98 × 98 × 45 mm" }
      ],
      applications: [
        "Rutas y pasillos de evacuación en todo tipo de edificios.",
        "Junto a puertas de salida de emergencia y bocas de incendio.",
        "Áreas industriales, administrativas y de atención al público."
      ],
      techSheetUrl: "#fichatecnica-pcd-100"
    },
    {
      id: "detnov-sgd-010",
      slug: "sirena-con-flash-estroboscopico-detnov-sgd-010",
      name: "Sirena Óptico-Acústica con Luz Estroboscópica SGD-010",
      brand: "Detnov",
      category: "alarmas",
      categoryName: "Alarmas y notificación",
      type: "direct_sale",
      price: 42.00,
      currency: "USD",
      availability: "Disponible",
      inStock: true,
      badge: "Compra directa",
      featured: true,
      thumbnail: "assets/images/products/detnov-sfd-230.jpg",
      gallery: [
        "assets/images/products/detnov-sfd-230.jpg",
        "assets/images/products/detnov-scd-210.jpg"
      ],
      shortDescription: "Dispositivo de aviso sonoro y óptico de alta potencia (102 dB) para señalización de evacuación.",
      description: "La sirena SGD-010 combina un zumbador piezoeléctrico de alta presión acústica con un destellador LED rojo de alta visibilidad. Diseñada para advertir tanto acústica como visualmente en ambientes de alta afluencia o con presencia de ruido ambiental.",
      features: [
        "Presión acústica de hasta 102 dB a 1 metro de distancia con volumen ajustable.",
        "32 tonos de alarma seleccionables mediante microinterruptores internos.",
        "Destellador estroboscópico de tecnología LED de bajo consumo.",
        "Base de fácil conexión con espacio para entrada de tubo o canaleta.",
        "Carcasa de policarbonato autoextinguible resistente a impactos."
      ],
      specifications: [
        { label: "Fabricante", value: "Detnov Security" },
        { label: "Modelo", value: "SGD-010" },
        { label: "Presión sonora", value: "94 a 102 dB(A) a 1 m" },
        { label: "Tensión de operación", value: "18 a 30 Vcc" },
        { label: "Consumo medio", value: "15 - 35 mA según tono y volumen" },
        { label: "Frecuencia de flash", value: "1 Hz (60 destellos por minuto)" },
        { label: "Certificación", value: "EN 54-3 y EN 54-23" }
      ],
      applications: [
        "Naves industriales, plantas de producción y talleres.",
        "Estacionamientos y pasillos de edificios comerciales.",
        "Áreas públicas donde se requiere advertencia visual y sonora."
      ],
      techSheetUrl: "#fichatecnica-sgd-010"
    },
    {
      id: "dspa-5-1",
      slug: "generador-portatil-aerosol-dspa-5-1",
      name: "Generador Portátil de Aerosol Condensado DSPA 5-1",
      brand: "DSPA",
      category: "extincion",
      categoryName: "Extinción y supresión",
      type: "quote",
      price: null,
      currency: "USD",
      availability: "Bajo cotización",
      inStock: false,
      badge: "Precio bajo cotización",
      featured: true,
      thumbnail: "assets/images/products/dspa-5-1.png",
      gallery: [
        "assets/images/products/dspa-5-1.png"
      ],
      shortDescription: "Dispositivo portátil de primera respuesta para abatimiento rápido de incendios en recintos de hasta 110 m³.",
      description: "El DSPA 5-1 es una herramienta portátil diseñada para que brigadas de emergencia y personal de primera respuesta puedan extinguir o abatir rápidamente fuegos en desarrollo sin ingresar a la zona de riesgo térmico. No presurizado, ecológico y seguro para equipos electrónicos.",
      features: [
        "Abatimiento volumétrico 360° en recintos cerrados de hasta 110 m³.",
        "Aerosol condensado libre de agentes fluorados (ODP = 0, GWP = 0).",
        "No consume el oxígeno ambiental y no daña equipamiento sensible.",
        "Contenedor no presurizado: almacenamiento seguro sin riesgo de explosión.",
        "Retardo de descarga mecánico de 8 segundos para lanzamiento seguro."
      ],
      specifications: [
        { label: "Fabricante", value: "DSPA B.V. (Países Bajos)" },
        { label: "Modelo", value: "DSPA 5-1" },
        { label: "Clases de fuego", value: "Clase A (sólidos), B (líquidos), C (eléctricos) y F" },
        { label: "Volumen de cobertura", value: "Hasta 110 m³ (3.900 ft³)" },
        { label: "Tiempo de descarga", value: "25 segundos" },
        { label: "Peso total", value: "4.8 kg" },
        { label: "Masa del compuesto", value: "2.3 kg de sal de potasio sólida" },
        { label: "Aprobaciones", value: "EPA SNAP, BSI, NFPA 2010" }
      ],
      applications: [
        "Brigadas de emergencia industrial e instalaciones de manufactura.",
        "Cuartos de generadores eléctricos y salas de transformadores.",
        "Bodegas de almacenamiento de materiales combustibles y vehículos pesados."
      ],
      techSheetUrl: "#fichatecnica-dspa-5-1"
    },
    {
      id: "dspa-11-1",
      slug: "generador-fijo-ultradelgado-dspa-11-1",
      name: "Generador Fijo de Aerosol para Tableros Eléctricos DSPA 11-1",
      brand: "DSPA",
      category: "extincion",
      categoryName: "Extinción y supresión",
      type: "quote",
      price: null,
      currency: "USD",
      availability: "Bajo cotización",
      inStock: false,
      badge: "Precio bajo cotización",
      featured: true,
      thumbnail: "assets/images/products/dspa-11-1.jpg",
      gallery: [
        "assets/images/products/dspa-11-1.jpg"
      ],
      shortDescription: "Generador ultradelgado de 22 mm para supresión focalizada dentro de tableros eléctricos y racks.",
      description: "El DSPA 11-1 está diseñado para ser instalado directamente en el interior de tableros eléctricos, armarios de automatización y racks de telecomunicaciones. Su factor de forma plano permite proteger el origen del riesgo sin ocupar espacio útil y sin necesidad de red de tuberías.",
      features: [
        "Espesor ultracompacto de solo 22 mm tipo disco para montaje magnético o atornillado.",
        "Activación eléctrica instantánea mediante central de extinción o relé térmico.",
        "Descarga radial 360° en solo 6 a 10 segundos.",
        "No es conductor de la electricidad ni genera residuos corrosivos.",
        "Vida útil de hasta 15 años sin recargas periódicas ni pruebas hidrostáticas."
      ],
      specifications: [
        { label: "Fabricante", value: "DSPA B.V." },
        { label: "Modelo", value: "DSPA 11-1" },
        { label: "Dimensiones", value: "Ø 122 mm × 22 mm de espesor" },
        { label: "Peso total", value: "Aprox. 0.55 kg" },
        { label: "Masa del compuesto", value: "110 g" },
        { label: "Volumen de protección", value: "Hasta ~1.07 m³ según factor de diseño" },
        { label: "Activador", value: "Iniciador eléctrico (1.3 A)" },
        { label: "Normativa", value: "NFPA 2010, ISO 15779, UL 2775" }
      ],
      applications: [
        "Tableros de distribución eléctrica en baja y media tensión.",
        "Racks de servidores, centros de cómputo y cuartos de baterías.",
        "Cuadros de control de ascensores y maquinaria crítica."
      ],
      techSheetUrl: "#fichatecnica-dspa-11-1"
    },
    {
      id: "detnov-mad-401",
      slug: "modulo-entrada-tecnica-detnov-mad-401",
      name: "Módulo Direccionable de 1 Entrada Técnica MAD-401",
      brand: "Detnov",
      category: "equipos",
      categoryName: "Equipos y accesorios",
      type: "direct_sale",
      price: 38.00,
      currency: "USD",
      availability: "Disponible",
      inStock: true,
      badge: "Compra directa",
      featured: false,
      thumbnail: "assets/images/products/detnov-mad-401.jpg",
      gallery: [
        "assets/images/products/detnov-mad-401.jpg"
      ],
      shortDescription: "Módulo de lazo para supervisar contactos libres de potencial externos con aislador de cortocircuito.",
      description: "El módulo MAD-401 supervisa el estado de elementos externos como llaves de corte de rociadores, presostatos de bombas contra incendios, detectores de flujo y puertas cortafuego, comunicando su estado con precisión a la central analógica.",
      features: [
        "Entrada supervisada mediante resistencia de fin de línea.",
        "Aislador de cortocircuito integrado para salvaguardar la integridad del lazo.",
        "LED indicador de tres estados (comunicación, avería y activación).",
        "Alimentación directa a través del lazo analógico (no requiere 24V externos)."
      ],
      specifications: [
        { label: "Fabricante", value: "Detnov Security" },
        { label: "Modelo", value: "MAD-401" },
        { label: "Consumo en reposo", value: "< 300 µA" },
        { label: "Normativa", value: "EN 54-18 y EN 54-17" },
        { label: "Montaje", value: "Caja de superficie o carril DIN estándar" }
      ],
      applications: [
        "Supervisión de válvulas de mariposa de sistemas de rociadores.",
        "Monitoreo de señales de presostatos y bombas de incendio.",
        "Compuertas cortafuego y contactos de ventilación."
      ],
      techSheetUrl: "#fichatecnica-mad-401"
    },
    {
      id: "detnov-dtd-210",
      slug: "detector-termico-detnov-dtd-210",
      name: "Detector Térmico Termovelocimétrico Direccionable DTD-210",
      brand: "Detnov",
      category: "deteccion",
      categoryName: "Detección de incendios",
      type: "direct_sale",
      price: 62.00,
      currency: "USD",
      availability: "Disponible",
      inStock: true,
      badge: "Compra directa",
      featured: false,
      thumbnail: "assets/images/products/detnov-dtd-210.jpg",
      gallery: [
        "assets/images/products/detnov-dtd-210.jpg"
      ],
      shortDescription: "Sensor térmico con respuesta combinada por incremento brusco y umbral térmico estático de 58°C.",
      description: "El DTD-210 está optimizado para ambientes donde la presencia de vapor, humo de cocción o polvo impediría el uso de detectores ópticos convencionales. Su termistor de precisión evalúa constantemente la velocidad de incremento térmico.",
      features: [
        "Doble criterio térmico: termovelocimétrico (incremento rápido) y estático (58 °C).",
        "Aislador de cortocircuito incorporado de serie.",
        "Inmune a aerosoles, vapor de agua y partículas suspendidas.",
        "Diseño estético en armonía con los detectores ópticos de la serie 200."
      ],
      specifications: [
        { label: "Fabricante", value: "Detnov Security" },
        { label: "Modelo", value: "DTD-210" },
        { label: "Clasificación", value: "Clase A1R (EN 54-5)" },
        { label: "Tensión de lazo", value: "18 a 32 Vcc" },
        { label: "Consumo reposo", value: "< 300 µA" }
      ],
      applications: [
        "Cocinas de restaurantes y hoteles.",
        "Salas de calderas y cuartos mecánicos.",
        "Talleres de mantenimiento y áreas con vapores controlados."
      ],
      techSheetUrl: "#fichatecnica-dtd-210"
    },
    {
      id: "detnov-mad-450",
      slug: "sirena-direccionable-con-flash-detnov-mad-450",
      name: "Sirena Direccionable de Bucle con Flash MAD-450",
      brand: "Detnov",
      category: "alarmas",
      categoryName: "Alarmas y notificación",
      type: "direct_sale",
      price: 59.00,
      currency: "USD",
      availability: "Disponible",
      inStock: true,
      badge: "Compra directa",
      featured: false,
      thumbnail: "assets/images/products/detnov-scd-600-wvs-r.png",
      gallery: [
        "assets/images/products/detnov-scd-600-wvs-r.png",
        "assets/images/products/detnov-mad-600-cs.png"
      ],
      shortDescription: "Sirena y destellador de lazo direccionable sin requerir cableado auxiliar de potencia.",
      description: "El dispositivo MAD-450 se conecta y alimenta directamente del lazo analógico de Detnov, reduciendo de manera drástica el tendido de tuberías y cables en proyectos comerciales. Permite sincronización de tonos y patrones de destello.",
      features: [
        "Alimentación y control 100% sobre los 2 hilos del lazo analógico.",
        "Aislador de cortocircuito integrado.",
        "Potencia sonora de hasta 97 dB(A) a 1 m.",
        "Programable individualmente o por grupos de evacuación."
      ],
      specifications: [
        { label: "Fabricante", value: "Detnov Security" },
        { label: "Modelo", value: "MAD-450" },
        { label: "Normativa", value: "EN 54-3, EN 54-23 y EN 54-17" },
        { label: "Sonoridad", value: "85 - 97 dB(A) seleccionable" },
        { label: "Color de carcasa", value: "Rojo seguridad con difusor translúcido" }
      ],
      applications: [
        "Oficinas corporativas y salas de conferencias.",
        "Pasillos y zonas de tránsito con señalización visual y acústica obligatoria."
      ],
      compatibleWith: "Lazos analógicos Detnov serie CAD-150 (alimentación directa desde bucle)",
      techSheetUrl: "#fichatecnica-mad-450"
    },
    {
      id: "bosch-avenar-2000",
      slug: "central-modular-bosch-avenar-2000-8000",
      name: "Central Modular de Detección de Incendios Bosch AVENAR 2000 / 8000",
      brand: "Bosch",
      category: "centrales",
      categoryName: "Centrales y paneles",
      type: "quote",
      price: null,
      currency: "USD",
      availability: "Bajo cotización",
      inStock: false,
      badge: "Certificación Oficial Bosch",
      featured: true,
      thumbnail: "assets/images/products/bosch-avenar-panel.jpg",
      gallery: [
        "assets/images/products/bosch-avenar-panel.jpg",
        "assets/images/products/bosch-avenar-kit.jpg"
      ],
      shortDescription: "Central modular de alta escalabilidad con topología LSN improved, gestión RPS y servicios en la nube.",
      description: "La familia Bosch AVENAR 2000 y 8000 ofrece arquitectura modular para proyectos comerciales, hospitalarios e industriales críticos. Como centro de capacitación y certificadores autorizados Bosch en Ecuador, brindamos suministro, programación RPS y puesta en marcha.",
      features: [
        "Tecnología de lazo LSN improved con alta inmunidad frente a interferencias.",
        "Programación mediante software Bosch RPS y Herramienta de Diseño oficial.",
        "Redes de nodos escalables y conectividad mediante servicios en la nube.",
        "Respaldo directo de certificadores autorizados Bosch en Ecuador."
      ],
      specifications: [
        { label: "Fabricante", value: "Bosch Security Systems" },
        { label: "Línea", value: "AVENAR panel 2000 / 8000" },
        { label: "Topología", value: "LSN improved · Redes de nodos" },
        { label: "Software", value: "Bosch RPS / Herramienta de Diseño" },
        { label: "Normativa", value: "EN 54 / UL / NFPA 72" }
      ],
      applications: [
        "Edificios corporativos, hospitales y aeropuertos.",
        "Plantas industriales y complejos comerciales de gran escala.",
        "Integración con sistemas de audioevacuación y BMS."
      ],
      compatibleWith: "Periféricos Bosch LSN improved, módulos de lazo y software Bosch RPS",
      techSheetUrl: "#fichatecnica-bosch-avenar"
    },
    {
      id: "jade-bird-jbf-control",
      slug: "sistema-direccionable-jade-bird-jbf",
      name: "Sistema Analógico Direccionable Jade Bird (Central y Periféricos)",
      brand: "Jade Bird",
      category: "deteccion",
      categoryName: "Detección de incendios",
      type: "quote",
      price: null,
      currency: "USD",
      availability: "Bajo cotización",
      inStock: false,
      badge: "Distribuidor Oficial",
      featured: true,
      thumbnail: "assets/images/products/jade-bird-2loop.webp",
      gallery: [
        "assets/images/products/jade-bird-2loop.webp"
      ],
      shortDescription: "Solución integral de detección direccionable con distribución directa de fábrica en Ecuador.",
      description: "Como vendedor oficial y distribuidor directo de fábrica de Jade Bird en Ecuador, suministramos centrales direccionables, detectores ópticos/térmicos, módulos de lazo y sirenas certificados para proyectos comerciales e industriales.",
      features: [
        "Distribución directa de fábrica Jade Bird en Ecuador con soporte técnico local.",
        "Arquitectura direccionable escalable para edificios, bodegas y comercios.",
        "Acompañamiento técnico con el representante oficial en Ecuador (Ing. Paúl Chávez).",
        "Disponibilidad de capacitación técnica para integradores."
      ],
      specifications: [
        { label: "Fabricante", value: "Jade Bird Fire Alarm Systems" },
        { label: "Canal", value: "Vendedor oficial / Distribución directa en Ecuador" },
        { label: "Arquitectura", value: "Lazos analógicos direccionables" },
        { label: "Normativa", value: "UL / EN 54 / NFPA 72" }
      ],
      applications: [
        "Proyectos comerciales, oficinas y bodegas logísticas.",
        "Edificios multifamiliares y centros educativos.",
        "Instalaciones ejecutadas por integradores certificados."
      ],
      compatibleWith: "Ecosistema completo de lazo direccionable Jade Bird (sensores, módulos y sirenas)",
      techSheetUrl: "#fichatecnica-jade-bird"
    },
    {
      id: "securiton-asd-535",
      slug: "deteccion-aspiracion-humo-securiton-asd",
      name: "Sistema de Detección Temprana por Aspiración Securiton ASD",
      brand: "Securiton",
      category: "deteccion",
      categoryName: "Detección de incendios",
      type: "quote",
      price: null,
      currency: "USD",
      availability: "Bajo cotización",
      inStock: false,
      badge: "Detección Temprana",
      featured: false,
      thumbnail: "assets/images/products/securiton-asd-535.png",
      gallery: [
        "assets/images/products/securiton-asd-535.png"
      ],
      shortDescription: "Detección de humo por muestreo activo de aire para centros de datos, cámaras frías y naves altas.",
      description: "Los sistemas Securiton ASD aspiran continuamente muestras de aire mediante red de tuberías capilares para detectar combustión incipiente mucho antes de que el humo sea visible, ideales donde detectores puntuales convencionales pierden eficacia.",
      features: [
        "Sensibilidad programable de detección muy temprana (clase A/B/C EN 54-20).",
        "Cobertura en bodegas de gran altura, racks TI y cuartos fríos.",
        "Inmunidad frente a flujos de aire intenso en climatización.",
        "Dimensionamiento hidráulico y capacitación técnica en Ecuador."
      ],
      specifications: [
        { label: "Fabricante", value: "Securiton AG (Suiza)" },
        { label: "Tecnología", value: "Aspiración activa de humo (ASD)" },
        { label: "Normativa", value: "EN 54-20 / NFPA 72" }
      ],
      applications: [
        "Data Centers, salas de servidores y subestaciones.",
        "Bodegas de almacenamiento alto y cámaras frigoríficas.",
        "Atrios, museos y áreas de difícil mantenimiento en altura."
      ],
      compatibleWith: "Integración mediante relés o módulos de monitoreo hacia centrales Bosch, Detnov o Simplex",
      techSheetUrl: "#fichatecnica-securiton-asd"
    },
    {
      id: "chemori-agente-limpio-fm200",
      slug: "sistema-extincion-agente-limpio-fm200-fk5112",
      name: "Sistema de Extinción Automática FM-200 / FK 5-1-12 y CO₂",
      brand: "Chemori",
      category: "extincion",
      categoryName: "Extinción y supresión",
      type: "quote",
      price: null,
      currency: "USD",
      availability: "Bajo cotización",
      inStock: false,
      badge: "NFPA 2001",
      featured: false,
      thumbnail: "assets/images/products/chemori-fm200.webp",
      gallery: [
        "assets/images/products/chemori-fm200.webp"
      ],
      shortDescription: "Ingeniería y suministro de sistemas automáticos con agente limpio FM-200, FK 5-1-12 y CO₂.",
      description: "Sistemas automáticos de inundación total y supresión focalizada diseñados bajo norma NFPA 2001 para extinguir incendios en segundos sin dejar residuos ni dañar equipamiento electrónico de alto valor.",
      features: [
        "Cálculo de concentración y dimensionamiento de cilindros y boquillas bajo NFPA 2001.",
        "Seguro para servidores, salas eléctricas, telecomunicaciones y archivos.",
        "Integración con detección cruzada y panel de control de descarga.",
        "Soporte de ingeniería integral desde el diseño hasta la puesta en marcha."
      ],
      specifications: [
        { label: "Agentes", value: "FM-200 (HFC-227ea) / FK 5-1-12 / CO₂" },
        { label: "Normativa", value: "NFPA 2001 / NFPA 12" },
        { label: "Modalidad", value: "Ingeniería y suministro bajo cotización" }
      ],
      applications: [
        "Data Centers, cuartos eléctricos y subestaciones.",
        "Salas de control industrial, archivos y laboratorios."
      ],
      compatibleWith: "Centrales de detección/extinción y disparo automático supervisado",
      techSheetUrl: "#fichatecnica-agente-limpio"
    },
    {
      id: "onfire-puerta-cortafuego",
      slug: "fabricacion-puerta-cortafuego-nfpa",
      name: "Fabricación de Puertas Cortafuego Certificadas (NFPA 101)",
      brand: "OnFire Protect",
      category: "equipos",
      categoryName: "Equipos y accesorios",
      type: "quote",
      price: null,
      currency: "USD",
      availability: "Bajo cotización",
      inStock: false,
      badge: "Fabricación a medida",
      featured: false,
      thumbnail: "assets/images/about-engineering.jpg",
      gallery: [
        "assets/images/about-engineering.jpg"
      ],
      shortDescription: "Fabricación a medida de puertas cortafuego con barra antipánico para salidas de emergencia y cuartos técnicos.",
      description: "Fabricación especializada de puertas cortafuego orientadas a compartimentación de riesgos y protección de rutas de evacuación bajo criterios de seguridad humana NFPA 101.",
      features: [
        "Fabricación según vanos y especificaciones técnicas de cada obra.",
        "Opción de integración con barra antipánico, cierrapuertas y retenedor electromagnético.",
        "Coordinación e interconexión con control de accesos y central de incendios."
      ],
      specifications: [
        { label: "Fabricación", value: "OnFire Protect · Guayaquil, Ecuador" },
        { label: "Normativa", value: "Criterio NFPA 101 / compartimentación cortafuego" },
        { label: "Accesorios", value: "Barra antipánico, retenedores y sello intumescente" }
      ],
      applications: [
        "Gradas de evacuación y salidas de emergencia.",
        "Cuartos eléctricos, cuartos de bombas y bodegas."
      ],
      compatibleWith: "Sistemas de control de accesos y liberación automática por alarma de incendio",
      techSheetUrl: "#fichatecnica-puertas-cortafuego"
    }
  ],

  kits: [
    {
      id: "kit-local-comercial",
      title: "Kit Base Local / Oficina",
      subtitle: "Cobertura orientativa ~80 a 150 m²",
      badge: "Compra directa",
      type: "direct_sale",
      description: "Paquete completo de detección analógica direccionable Detnov para locales comerciales u oficinas medianas.",
      items: [
        { id: "detnov-cad-150-1-mini", qty: 1 },
        { id: "detnov-dod-220", qty: 4 },
        { id: "detnov-sgd-010", qty: 1 },
        { id: "detnov-pcd-100", qty: 2 }
      ]
    },
    {
      id: "kit-tablero-critico",
      title: "Kit Protección Tablero / Rack TI",
      subtitle: "Volumen focalizado sin tuberías",
      badge: "Bajo cotización",
      type: "quote",
      description: "Solución de extinción limpia y automática para tableros eléctricos críticos, armarios PLC o racks de servidores.",
      summaryList: ["Generador fijo ultradelgado DSPA 11-1", "Detección térmica / disparo supervisado", "Asesoría normativa NFPA 2001 / 2010"],
      quoteText: "Solicito cotización para Kit Protección Tablero Eléctrico / Rack TI (DSPA 11-1 + detección térmica)."
    },
    {
      id: "kit-edificio-nfpa",
      title: "Kit Proyecto Corporativo / Bodega",
      subtitle: "Bosch AVENAR o Jade Bird + NFPA",
      badge: "Ingeniería a medida",
      type: "quote",
      description: "Arquitectura escalable para edificios, plantas o bodegas bajo normativa NFPA 72 / 101 con soporte en Ecuador.",
      summaryList: ["Central Bosch AVENAR o Jade Bird", "Detección óptica/térmica + aspiración", "Programación y puesta en marcha"],
      quoteText: "Solicito cotización para Kit Proyecto Corporativo / Bodega (Central Bosch AVENAR o Jade Bird + dispositivos NFPA 72)."
    }
  ],

  solutions: [
    {
      id: "deteccion-inteligente",
      title: "Detección Inteligente y Temprana",
      tagline: "Identificación de riesgos en etapas iniciales",
      summary: "Sistemas analógicos direccionables que localizan con exactitud milimétrica el punto de activación, minimizando falsas alarmas y acelerando la respuesta.",
      description: "Implementamos tecnologías de detección que analizan las firmas térmicas y ópticas de la combustión antes de que el fuego se propague. Cada dispositivo es monitoreado continuamente por centrales inteligentes que informan sobre estado, suciedad y requerimientos de mantenimiento.",
      benefits: [
        "Identificación individual de cada punto protegido con nombre y ubicación física en pantalla.",
        "Discriminación avanzada de polvo, vapor y fluctuaciones térmicas habituales.",
        "Supervisión continua de lazos con aislamiento automático frente a cortes o cortocircuitos.",
        "Cumplimiento con directrices internacionales NFPA 72 y normativas europeas EN-54."
      ],
      applications: [
        "Edificios corporativos e instituciones financieras.",
        "Centros comerciales, retail y áreas de alta concurrencia.",
        "Hospitales, clínicas y laboratorios médicos."
      ],
      relatedProducts: ["detnov-dod-220", "detnov-cad-150-1-mini", "detnov-dtd-210"],
      icon: "flame"
    },
    {
      id: "alarmas-notificacion",
      title: "Sistemas de Alarma y Evacuación",
      tagline: "Señalización clara y ordenada para salvar vidas",
      summary: "Dispositivos ópticos y acústicos sincronizados que garantizan una notificación inmediata y comprensible para todos los ocupantes del inmueble.",
      description: "El factor tiempo es determinante en una evacuación. Las soluciones de notificación integran sirenas de alto rendimiento, destelladores estroboscópicos de sincronismo perfecto y pulsadores manuales de acceso inmediato para que la alerta sea inconfundible.",
      benefits: [
        "Cobertura acústica uniforme sin generar distorsión ni pánico desordenado.",
        "Señalización estroboscópica visible incluso en presencia de humo denso.",
        "Zonificación de evacuación secuencial o simultánea según el plan de emergencia.",
        "Bajo consumo eléctrico para máxima autonomía ante fallos de energía externa."
      ],
      applications: [
        "Plantas industriales, bodegas y centros de distribución logística.",
        "Complejos educativos, auditorios y recintos feriales.",
        "Hoteles y torres departamentales."
      ],
      relatedProducts: ["detnov-sgd-010", "detnov-pcd-100", "detnov-mad-450"],
      icon: "bell"
    },
    {
      id: "supresion-dspa",
      title: "Extinción Automática, Agentes Limpios y Sistemas Focalizados",
      tagline: "FM-200, FK 5-1-12, CO₂ automáticos y aerosol DSPA",
      summary: "Sistemas automáticos de extinción mediante agentes limpios (FM-200, FK 5-1-12), CO₂, sistemas focalizados para maquinaria y generadores de aerosol DSPA.",
      description: "Diseñamos e integramos soluciones de supresión automática adaptadas a riesgos eléctricos, centros de datos, cuartos de transformadores y maquinaria industrial bajo criterios NFPA 2001 y estándares internacionales.",
      benefits: [
        "Agentes limpios FM-200 y FK 5-1-12 seguros para electrónica sensible y servidores.",
        "Sistemas automáticos de CO₂ y protección focalizada para tableros, cocinas o maquinaria.",
        "Generadores de aerosol condensado DSPA sin tuberías ni cilindros presurizados.",
        "Disparo automático supervisado e integrado con centrales de detección."
      ],
      applications: [
        "Centros de datos (Data Centers), racks de TI y salas de servidores.",
        "Tableros eléctricos, subestaciones y cuartos de generadores.",
        "Maquinaria industrial, archivos y áreas críticas de producción."
      ],
      relatedProducts: ["dspa-5-1", "dspa-11-1"],
      icon: "shield-alert"
    },
    {
      id: "seguridad-integracion",
      title: "Seguridad Electrónica, Puertas Cortafuego e Integración BMS",
      tagline: "CCTV, control de accesos, alarmas y compartimentación",
      summary: "Integración de sistemas de videovigilancia CCTV, control de accesos, monitoreo BMS y fabricación de puertas cortafuego certificadas bajo criterio NFPA 101.",
      description: "Complementamos la detección y extinción contra incendios con soluciones de seguridad electrónica, integración centralizada BMS y fabricación de puertas cortafuego para proteger rutas de evacuación y perímetros críticos.",
      benefits: [
        "Integración entre detección de incendios, control de accesos y liberación de salidas de emergencia.",
        "Videovigilancia CCTV y supervisión centralizada mediante arquitectura BMS.",
        "Fabricación de puertas cortafuego para compartimentación de riesgos y seguridad humana (NFPA 101).",
        "Acompañamiento multimarca desde el diseño hasta la puesta en marcha en sitio."
      ],
      applications: [
        "Edificios corporativos, hospitales y complejos comerciales.",
        "Plantas industriales, parques logísticos y bodegas.",
        "Rutas de evacuación, gradas presurizadas y cuartos técnicos."
      ],
      relatedProducts: ["detnov-mad-401", "detnov-pcd-100"],
      icon: "shield-check"
    },
    {
      id: "proyectos-ingenieria",
      title: "Ingeniería de Proyectos y Soporte de Fábrica",
      tagline: "Más de una década de experiencia bajo normas NFPA 72, 2001 y 101",
      summary: "Asesoramiento técnico integral respaldado por certificadores autorizados Bosch AVENAR y distribución directa de fábrica Jade Bird.",
      description: "Con más de 10 años de trayectoria en Ecuador, acompañamos a integradores, proyectistas y empresas en la selección de tecnologías, cálculo normativo NFPA / EN 54, programación de paneles y soporte técnico especializado.",
      benefits: [
        "Asesoría normativa basada en estándares NFPA 72, NFPA 2001, NFPA 101 y EN 54.",
        "Respaldo directo como certificadores autorizados Bosch (AVENAR 2000–8000) y vendedor oficial Jade Bird.",
        "Programación, configuración, comisionamiento y soporte técnico desde Guayaquil.",
        "Capacitación oficial para ingenieros, técnicos instaladores y brigadas."
      ],
      applications: [
        "Nuevos desarrollos inmobiliarios e industriales en Ecuador.",
        "Modernización y actualización tecnológica de centrales de detección.",
        "Proyectos llave en mano con integradores y contratistas eléctricos."
      ],
      relatedProducts: ["detnov-cad-150-2", "detnov-mad-401"],
      icon: "layers"
    }
  ],

  services: [
    {
      id: "asesoria-especializada",
      title: "Asesoría Técnica y Normativa NFPA",
      icon: "clipboard-check",
      description: "Evaluación técnica preliminar basada en normas NFPA 72, NFPA 2001, NFPA 101 y EN 54 para definir la arquitectura idónea de protección en cada proyecto.",
      scope: [
        "Revisión de planos, zonificación y selección multimarcas (Bosch, Jade Bird, Securiton, Detnov).",
        "Evaluación de riesgos para detección temprana por aspiración, alarma o agentes limpios.",
        "Recomendaciones de cumplimiento para proyectos comerciales, industriales y corporativos."
      ]
    },
    {
      id: "soporte-tecnico",
      title: "Programación, Puesta en Marcha y Soporte",
      icon: "wrench",
      description: "Acompañamiento especializado en configuración, programación de paneles Bosch AVENAR 2000–8000 y centrales multimarcas, diagnóstico de lazos y comisionamiento.",
      scope: [
        "Configuración y puesta en marcha de paneles Bosch AVENAR, Detnov, Jade Bird y Simplex.",
        "Programación de matrices causa-efecto, detección de averías y pruebas de lazo.",
        "Soporte técnico continuo para integradores y equipos de mantenimiento."
      ]
    },
    {
      id: "extincion-especializada",
      title: "Extinción Automática y Sistemas Focalizados",
      icon: "shield",
      description: "Suministro e ingeniería de sistemas automáticos con agentes limpios FM-200, FK 5-1-12, CO₂ automático, supresión focalizada y aerosol DSPA.",
      scope: [
        "Sistemas de extinción limpia FM-200 y FK 5-1-12 para salas críticas y servidores.",
        "Sistemas automáticos de CO₂ y protección focalizada en tableros y maquinaria.",
        "Integración de paneles de descarga con detección cruzada y señalización."
      ]
    },
    {
      id: "seguridad-puertas",
      title: "Seguridad Electrónica y Puertas Cortafuego",
      icon: "building-2",
      description: "Soluciones integrales de CCTV, control de accesos, alarmas, automatización BMS y fabricación de puertas cortafuego para protección pasiva y activa.",
      scope: [
        "Integración de videovigilancia CCTV, control de accesos y plataforma BMS.",
        "Fabricación de puertas cortafuego para cuartos técnicos y rutas de evacuación.",
        "Interconexión segura entre control de accesos y central de alarmas de incendio."
      ]
    },
    {
      id: "soluciones-proyectos",
      title: "Distribución Directa y Proyectos",
      icon: "briefcase",
      description: "Canal oficial de suministro para integradores, contratistas y empresas como vendedor oficial Jade Bird y socio tecnológico de fabricantes internacionales.",
      scope: [
        "Distribución directa Jade Bird y catálogo multimarcas de origen certificado.",
        "Cotizaciones estructuradas por etapas de obra y requerimientos de volumen.",
        "Despacho desde Mucho Lote 2, C.C. San Antonio Local 29 en Guayaquil a todo Ecuador."
      ]
    },
    {
      id: "centro-capacitacion",
      title: "Centro de Capacitación Autorizado",
      icon: "award",
      description: "Formación técnica especializada impartida por certificadores autorizados Bosch y especialistas multimarcas en Guayaquil y modalidad virtual.",
      scope: [
        "Certificación de fábrica Bosch línea AVENAR 2000–8000.",
        "Cursos técnicos en Securiton, Detnov, Simplex, Apollo y Jade Bird.",
        "Webinars gratuitos y capacitaciones in-company para equipos de ingeniería."
      ]
    }
  ],

  trainings: [
    {
      id: "cap-bosch-avenar",
      title: "Certificación Oficial de Fábrica Bosch — Paneles AVENAR 2000–8000",
      modality: "Presencial (Centro Autorizado Bosch · Guayaquil)",
      date: "Próxima convocatoria · Horarios flexibles",
      time: "Formación 100% práctica (Empresas e integradores)",
      duration: "Certificación de fábrica",
      price: 402.50,
      cost: "$402.50 USD · $573.85 (2 pers.)",
      videoUrl: "https://www.youtube.com/shorts/oYi1AN2swC8",
      status: "Inscripciones abiertas",
      statusType: "open", // open, coming_soon, closed
      targetAudience: "Ingenieros de proyectos, técnicos integradores y equipos empresariales de seguridad electrónica.",
      summary: "Formación 100% práctica impartida por el Ing. Paúl Chávez para instalar, programar y optimizar paneles Bosch AVENAR 2000 y 8000. Tarifa oficial: $402.50 USD (1 participante) o paquete corporativo $573.85 USD (2 participantes).",
      topics: [
        "Conceptos de Modularidad y LSN (Local Security Network).",
        "Instalación y arquitectura de paneles Bosch AVENAR 2000–8000.",
        "Manejo de software RPS (Remote Programming Software) y Herramienta de Diseño.",
        "Servicios en la nube y configuración de redes de nodos."
      ],
      requirements: "Conocimientos en sistemas electrónicos o detección contra incendios. Cupos limitados por cohorte.",
      instructor: "Ing. Paúl Chávez",
      speaker: "Ing. Paúl Chávez — Certificador Autorizado Bosch"
    },
    {
      id: "cap-jade-bird-webinar",
      title: "Webinar en Vivo Jade Bird — Sistemas de Detección y Alarma",
      modality: "Virtual en vivo (Streaming interactivo)",
      date: "Próxima edición · Registro abierto",
      time: "Sesión en vivo + Preguntas",
      duration: "Webinar técnico",
      price: 0,
      cost: "Acceso gratuito",
      formUrl: "https://forms.gle/FYkMFV1qodP4ARGm9",
      status: "Inscripciones abiertas",
      statusType: "open",
      targetAudience: "Integradores, técnicos instaladores y profesionales de seguridad electrónica en Ecuador.",
      summary: "Sesión técnica en vivo liderada por el Ing. Paúl Chávez, Representante de Jade Bird en Ecuador, enfocada en selección, topología y ventajas de la línea direccionable Jade Bird.",
      topics: [
        "Arquitectura direccionable y portafolio oficial de fábrica Jade Bird.",
        "Criterios de selección de centrales, sensores y módulos en obra comercial.",
        "Compatibilidad normativa y recomendaciones prácticas de instalación.",
        "Resolución de dudas técnicas en vivo con el representante en Ecuador."
      ],
      requirements: "Registro previo mediante formulario web o formulario oficial de inscripción.",
      instructor: "Ing. Paúl Chávez",
      speaker: "Ing. Paúl Chávez — Representante de Jade Bird en Ecuador"
    },
    {
      id: "cap-multimarca-nfpa",
      title: "Capacitación Técnica Multimarcas y Normativa NFPA 72 / 2001 / 101",
      modality: "Presencial (Guayaquil) y Virtual en vivo",
      date: "Próxima cohorte · Inscripción abierta",
      time: "Horario por confirmar al registrar",
      duration: "Programa técnico",
      price: 0,
      cost: "Consultar cupo y tarifa",
      status: "Inscripciones abiertas",
      statusType: "open",
      targetAudience: "Proyectistas, integradores de seguridad electrónica, contratistas eléctricos y personal de mantenimiento.",
      summary: "Formación práctica sobre fabricantes líderes representados por OnFire (Securiton, Detnov, Simplex, Apollo y Jade Bird), aplicando criterios de diseño bajo normas NFPA 72, 2001 y 101.",
      topics: [
        "Criterios de diseño de detección y alarma según NFPA 72 y EN 54.",
        "Detección temprana por aspiración Securiton y arquitecturas Jade Bird / Detnov / Simplex.",
        "Zonificación, notificación de evacuación (NFPA 101) y reducción de falsas alarmas.",
        "Buenas prácticas de instalación, pruebas periódicas y bitácora operativa."
      ],
      requirements: "Dirigido a integradores, instaladores e ingenieros. Disponible también en modalidad corporativa in-company.",
      instructor: "Ing. Paúl Chávez & Equipo Técnico OnFire Protect",
      speaker: "Ing. Paúl Chávez & Equipo Técnico OnFire Protect"
    },
    {
      id: "cap-webinar-extincion",
      title: "Webinar Técnico: Extinción Automática (FM-200, FK 5-1-12, CO₂) y Sistemas Focalizados",
      modality: "Virtual en vivo (Streaming interactivo)",
      date: "Próxima edición · Registro previo",
      time: "Sesión en vivo + Preguntas",
      duration: "Webinar técnico",
      price: 0,
      cost: "Acceso gratuito",
      status: "Inscripciones abiertas",
      statusType: "open",
      targetAudience: "Jefes de seguridad industrial, diseñadores eléctricos, arquitectos y administradores de infraestructura crítica.",
      summary: "Sesión técnica enfocada en la selección correcta entre agentes limpios FM-200, FK 5-1-12, CO₂ automático, supresión focalizada en tableros y aerosol condensado DSPA bajo NFPA 2001.",
      topics: [
        "Diferencias operativas entre FM-200, FK 5-1-12, CO₂ automático y aerosol DSPA.",
        "Criterios de protección en centros de datos, tableros eléctricos y maquinaria.",
        "Integración con paneles de detección para disparo automático supervisado.",
        "Requisitos clave de norma NFPA 2001 y seguridad de ocupantes."
      ],
      requirements: "Inscripción gratuita previa para recibir enlace de acceso y recordatorio.",
      instructor: "Ing. Paúl Chávez & Equipo Técnico OnFire Protect",
      speaker: "Ing. Paúl Chávez & Equipo Técnico OnFire Protect"
    }
  ],

  testimonials: [
    {
      author: "Davis León",
      role: "Integrador independiente",
      context: "Certificación Oficial Bosch AVENAR 2000–8000",
      quote: "Excelente capacitación en paneles AVENAR 2000–8000. Formación muy práctica, clara y aplicable al trabajo real. Sin duda una gran oportunidad para fortalecer conocimientos y mejorar el desempeño profesional en sistemas de detección y control de incendios. Totalmente recomendada."
    }
  ],

  articles: [
    {
      id: "como-funciona-sistema-deteccion",
      title: "¿Cómo funciona un sistema de detección de incendios?",
      category: "Detección · NFPA 72",
      readTime: "4 min de lectura",
      date: "Guía Técnica OnFire",
      summary: "Conoce los principios de funcionamiento entre los sistemas analógicos direccionables y convencionales, y cómo los sensores ópticos y térmicos identifican un conato en segundos.",
      content: `Un sistema de detección de incendios es el cerebro preventivo de cualquier edificación moderna. Su misión principal es identificar la presencia de calor anómalo, partículas de humo o combustión en su fase más temprana, permitiendo activar protocolos de evacuación y aviso antes de que las llamas tomen fuerza.

En los sistemas **analógicos direccionables**, cada detector actúa como un sensor inteligente que envía continuamente lecturas de valor analógico a la central de control. Esto permite que el panel distinga entre un incremento paulatino de polvo o vapor (que solo requiere limpieza preventiva) y una concentración real de humo combustible. Además, la central indica con nombre exacto el lugar del evento (ej. "Piso 3 - Sala de Servidores").

Por otro lado, los sistemas **convencionales** dividen el edificio en zonas físicas (ej. Zona 1: Planta Baja), siendo una alternativa sumamente costo-eficiente para locales más pequeños donde la inspección visual de la zona es inmediata.

Contar con equipos certificados bajo normativas reconocidas (como NFPA 72 o EN 54) asegura que los tiempos de respuesta y la fiabilidad de las comunicaciones cumplan con los más rigurosos estándares de seguridad humana.`
    },
    {
      id: "diferencias-deteccion-alarma-extincion",
      title: "Diferencias entre detección, alarma y extinción",
      category: "Ingeniería · NFPA 2001",
      readTime: "5 min de lectura",
      date: "Guía Técnica OnFire",
      summary: "Identificar el rol de cada etapa es fundamental para diseñar una protección integral que garantice evacuación oportuna y mitigación efectiva del fuego.",
      content: `A menudo se confunden los términos o se asume que un solo equipo realiza todas las funciones. Sin embargo, una protección integral contra incendios se articula en tres etapas complementarias:

1. **Detección (Identificar):**
Es la fase sensorial. Los detectores ópticos, térmicos, por aspiración o pulsadores manuales detectan la anomalía inicial y envían la señal a la central. Su objetivo es advertir el peligro cuando aún es controlable.

2. **Alarma y Notificación (Avisar):**
Es la fase de comunicación humana. Las sirenas acústicas, las campanas, las luces estroboscópicas y los mensajes de voz guían a las personas hacia las salidas de emergencia conforme a la norma NFPA 101. La alarma salva vidas facilitando la evacuación rápida y ordenada.

3. **Extinción y Supresión (Combatir):**
Es la fase de neutralización física. Comprende desde agentes limpios automáticos (FM-200, FK 5-1-12), sistemas de CO₂, supresión focalizada y aerosol condensado DSPA hasta redes de rociadores. Se activan para contener o extinguir el fuego en el área protegida sin poner en peligro a los ocupantes.

En OnFire Protect asesoramos a empresas y proyectistas para que estas tres fases trabajen en perfecta sincronía, garantizando la seguridad de vidas y la preservación de activos.`
    },
    {
      id: "buenas-practicas-prevencion-incendios",
      title: "Buenas prácticas para fortalecer la prevención contra incendios",
      category: "Prevención · NFPA 101",
      readTime: "3 min de lectura",
      date: "Guía Técnica OnFire",
      summary: "Claves técnicas para el mantenimiento preventivo, inspección periódica de pulsadores y verificación de baterías de respaldo en sistemas de emergencia.",
      content: `Tener instalados los mejores equipos del mercado no es suficiente si el sistema no recibe la atención periódica que exige su naturaleza crítica. La prevención activa requiere disciplina operativa:

* **Inspección visual periódica:** Verificar mensualmente que los detectores no se encuentren tapados por trabajos de pintura, embalajes o tabiques nuevos que alteren el flujo de aire.
* **Prueba de pulsadores manuales:** Comprobar con la llave de prueba el correcto rearme y la señalización en la central sin necesidad de provocar roturas ni interrupciones operativas prolongadas.
* **Salud de las baterías de respaldo:** Los sistemas de emergencia deben operar ante caídas de la red eléctrica pública. Es vital medir la tensión y capacidad de carga de las baterías de 12V al menos cada semestre.
* **Bitácora de eventos:** Toda alarma, avería o desconexión temporal debe quedar documentada con fecha, causa y acción correctiva aplicada.

La seguridad contra incendios es una inversión continua en tranquilidad para su empresa, sus colaboradores y sus clientes.`
    }
  ],

  faqs: [
    {
      question: "¿Puedo comprar productos directamente desde la página?",
      answer: "Sí. Los productos habilitados para venta directa cuentan con precio publicado y pueden agregarse al carrito para coordinar pago por transferencia bancaria o contacto directo."
    },
    {
      question: "¿Todos los productos tienen precio publicado?",
      answer: "No todos. Determinados equipos especializados, centrales de gran capacidad o sistemas de extinción (como FM-200, FK 5-1-12, CO₂ o DSPA) requieren conocer previamente las dimensiones y el riesgo del proyecto para emitir una cotización precisa."
    },
    {
      question: "¿Puedo solicitar asesoría técnica?",
      answer: "Sí. Nuestro equipo con más de 10 años de experiencia brinda asesoría basada en normativas NFPA 72, 2001, 101 y EN 54. Puede comunicarse mediante nuestros formularios en línea o directamente por WhatsApp."
    },
    {
      question: "¿Puedo solicitar una cotización para mi empresa?",
      answer: "Sí. La sección de cotizaciones permite enviar requerimientos de proyectos, suministro multimarcas, seguridad electrónica o puertas cortafuego, incluyendo la opción de adjuntar planos o documentación técnica."
    },
    {
      question: "¿OnFire Protect ofrece certificaciones oficiales y capacitaciones?",
      answer: "Sí. Somos centro de capacitación autorizado de Bosch en Ecuador (paneles AVENAR 2000–8000) e impartimos cursos técnicos de fabricantes como Securiton, Detnov, Simplex, Apollo y Jade Bird, además de webinars gratuitos."
    },
    {
      question: "¿Dónde se encuentra OnFire Protect?",
      answer: "Estamos ubicados en Mucho Lote 2, Av. Costanera C.C. San Antonio, Local 29, Guayaquil, Ecuador, brindando atención técnica, comercialización y despacho de soluciones a nivel nacional."
    }
  ],

  whyChooseUs: [
    {
      title: "Más de una década de experiencia",
      desc: "Trayectoria comprobada en Ecuador brindando tecnología, asesoría normativa NFPA 72, 2001 y 101 e ingeniería contra incendios.",
      icon: "user-check"
    },
    {
      title: "Certificadores Bosch & vendedor oficial Jade Bird",
      desc: "Centro de capacitación autorizado Bosch (paneles AVENAR 2000–8000) y distribución directa de fábrica Jade Bird.",
      icon: "cpu"
    },
    {
      title: "Soluciones integrales y multimarcas",
      desc: "Detección, alarma, extinción limpia (FM-200, FK 5-1-12, CO₂, DSPA), puertas cortafuego, CCTV, control de accesos y BMS.",
      icon: "sliders"
    },
    {
      title: "Soporte técnico y puesta en marcha",
      desc: "Acompañamiento directo en programación, comisionamiento, pruebas de lazo y atención ágil desde Guayaquil.",
      icon: "message-circle"
    },
    {
      title: "Tecnología que protege. Conocimiento que salva.",
      desc: "Compromiso con la formación profesional continua mediante certificaciones de fábrica, cursos y webinars técnicos.",
      icon: "book-open"
    }
  ],

  benefits: [
    {
      title: "Productos especializados",
      description: "Equipos y tecnología orientados a protección contra incendios.",
      icon: "shield-check"
    },
    {
      title: "Compra en línea",
      description: "Productos seleccionados disponibles para compra directa.",
      icon: "shopping-bag"
    },
    {
      title: "Asesoría técnica",
      description: "Orientación para encontrar soluciones adecuadas.",
      icon: "compass"
    },
    {
      title: "Atención personalizada",
      description: "Contacto rápido para requerimientos comerciales y proyectos.",
      icon: "phone-call"
    }
  ]
};
