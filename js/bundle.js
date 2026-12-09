(function() {
  "use strict";
const ONFIRE_DATA = {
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
      type: "direct_sale",
      price: 68.50,
      currency: "USD",
      availability: "Disponible",
      inStock: true,
      badge: "Compra directa",
      featured: true,
      thumbnail: "assets/images/prod-dod-220.svg",
      gallery: [
        "assets/images/prod-dod-220.svg",
        "assets/images/prod-dod-220-side.svg",
        "assets/images/prod-dod-220-base.svg"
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
      thumbnail: "assets/images/prod-cad-150-mini.svg",
      gallery: [
        "assets/images/prod-cad-150-mini.svg",
        "assets/images/prod-cad-150-open.svg"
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
      type: "quote",
      price: null,
      currency: "USD",
      availability: "Bajo cotización",
      inStock: false,
      badge: "Precio bajo cotización",
      featured: true,
      thumbnail: "assets/images/prod-cad-150-2.svg",
      gallery: [
        "assets/images/prod-cad-150-2.svg",
        "assets/images/prod-cad-150-2-inside.svg"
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
      thumbnail: "assets/images/prod-pcd-100.svg",
      gallery: [
        "assets/images/prod-pcd-100.svg",
        "assets/images/prod-pcd-100-key.svg"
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
      thumbnail: "assets/images/prod-sgd-010.svg",
      gallery: [
        "assets/images/prod-sgd-010.svg",
        "assets/images/prod-sgd-010-angle.svg"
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
      thumbnail: "assets/images/prod-dspa-5-1.svg",
      gallery: [
        "assets/images/prod-dspa-5-1.svg",
        "assets/images/prod-dspa-5-1-use.svg"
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
      thumbnail: "assets/images/prod-dspa-11-1.svg",
      gallery: [
        "assets/images/prod-dspa-11-1.svg",
        "assets/images/prod-dspa-11-1-panel.svg"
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
      thumbnail: "assets/images/prod-mad-401.svg",
      gallery: [
        "assets/images/prod-mad-401.svg"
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
      thumbnail: "assets/images/prod-dtd-210.svg",
      gallery: [
        "assets/images/prod-dtd-210.svg"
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
      thumbnail: "assets/images/prod-mad-450.svg",
      gallery: [
        "assets/images/prod-mad-450.svg"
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
      thumbnail: "assets/images/brands/bosch.png",
      gallery: [
        "assets/images/brands/bosch.png"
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
      thumbnail: "assets/images/brands/jadebird.png",
      gallery: [
        "assets/images/brands/jadebird.png"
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
      thumbnail: "assets/images/brands/securiton.png",
      gallery: [
        "assets/images/brands/securiton.png"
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
      thumbnail: "assets/images/brands/chemori.png",
      gallery: [
        "assets/images/brands/chemori.png"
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
      statusType: "open",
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
const apiClient = {
  baseUrl: './api',
  csrfToken: '',
  isHttpProtocol() {
    if (typeof window === 'undefined') return false;
    return window.location.protocol === 'http:' || window.location.protocol === 'https:';
  },
  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}/${endpoint}`;
    const method = String(options.method || 'GET').toUpperCase();
    const fetchOpts = {
      method,
      credentials: 'include',
      headers: {
        ...(options.body && !(options.body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}),
        ...(this.csrfToken && !['GET', 'HEAD', 'OPTIONS'].includes(method) ? { 'X-CSRF-Token': this.csrfToken } : {}),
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
    if (json && json.csrfToken) {
      this.csrfToken = json.csrfToken;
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
const DISPOSABLE_EMAIL_DOMAINS = new Set([
  'mailinator.com', 'tempmail.com', 'guerrillamail.com', '10minutemail.com',
  'yopmail.com', 'trashmail.com', 'fakeinbox.com', 'sharklasers.com',
  'throwawaymail.com', 'dispostable.com', 'getnada.com', 'example.com', 'test.com'
]);
const EMAIL_TYPO_MAP = {
  'gmial.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'hotmal.com': 'hotmail.com',
  'hotamil.com': 'hotmail.com',
  'hotmaill.com': 'hotmail.com',
  'outlok.com': 'outlook.com',
  'outllok.com': 'outlook.com',
  'outlook.co': 'outlook.com',
  'yaho.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'iclud.com': 'icloud.com'
};
const COMMON_WEAK_PASSWORDS = new Set([
  '12345678', '123456789', '1234567890', '00000000', '11111111',
  'password', 'password1', 'password123', 'qwerty12', 'qwerty123',
  'admin123', 'admin1234', 'onfire123', 'onfire2026', 'ecuador123',
  'abcdef12', 'abcd1234', 'pass1234', 'contraseña', 'contrasena'
]);
const authValidators = {
  normalizeText(val) {
    return String(val || '').replace(/\s+/g, ' ').trim();
  },
  validatePersonName(val, label = 'Nombre') {
    const clean = this.normalizeText(val);
    if (!clean) {
      return { valid: false, value: clean, message: `Ingresa tu ${label.toLowerCase()}.` };
    }
    if (clean.length < 2) {
      return { valid: false, value: clean, message: `${label} debe tener al menos 2 caracteres.` };
    }
    if (clean.length > 60) {
      return { valid: false, value: clean, message: `${label} no debe superar los 60 caracteres.` };
    }
    if (/\d/.test(clean)) {
      return { valid: false, value: clean, message: `${label} no puede contener números.` };
    }
    if (!/^[a-zA-ZÀ-ÿ\u00f1\u00d1' -]+$/.test(clean)) {
      return { valid: false, value: clean, message: `${label} contiene caracteres o símbolos no permitidos.` };
    }
    if (/^(.)\1{2,}$/i.test(clean.replace(/\s+/g, ''))) {
      return { valid: false, value: clean, message: `Ingresa un ${label.toLowerCase()} real y válido.` };
    }
    return { valid: true, value: clean, message: '' };
  },
  validateCompany(val) {
    const clean = this.normalizeText(val);
    if (!clean) {
      return { valid: true, value: '', message: '' };
    }
    if (clean.length < 2) {
      return { valid: false, value: clean, message: 'Si ingresas empresa, debe tener al menos 2 caracteres.' };
    }
    if (clean.length > 120) {
      return { valid: false, value: clean, message: 'El nombre de empresa no puede superar 120 caracteres.' };
    }
    if (/[<>]/.test(clean)) {
      return { valid: false, value: clean, message: 'El nombre de empresa contiene caracteres inválidos.' };
    }
    if (!/[a-zA-Z0-9À-ÿ\u00f1\u00d1]{2,}/.test(clean)) {
      return { valid: false, value: clean, message: 'Ingresa una razón comercial válida.' };
    }
    return { valid: true, value: clean, message: '' };
  },
  normalizePhone(val) {
    const raw = String(val || '').trim();
    const hasPlus = raw.startsWith('+');
    const digitsOnly = raw.replace(/\D/g, '');
    return hasPlus ? `+${digitsOnly}` : digitsOnly;
  },
  validatePhone(val) {
    const raw = String(val || '').trim();
    if (!raw) {
      return { valid: false, value: '', message: 'Ingresa un número de teléfono o WhatsApp.' };
    }
    if (!/^[+\d\s().-]+$/.test(raw)) {
      return { valid: false, value: raw, message: 'El teléfono solo puede contener números, espacios, paréntesis, guiones o "+".' };
    }
    const normalized = this.normalizePhone(raw);
    const digits = normalized.replace(/^\+/, '');
    if (/^(\d)\1{6,}$/.test(digits) || ['0999999999', '0900000000', '0912345678', '123456789', '1234567890'].includes(digits)) {
      return { valid: false, value: normalized, message: 'Ingresa un número de teléfono real.' };
    }
    const isEcMobile = /^09\d{8}$/.test(normalized) || /^\+5939\d{8}$/.test(normalized);
    const isEcLandline = /^0[2-7]\d{7}$/.test(normalized) || /^\+593[2-7]\d{7}$/.test(normalized);
    const isInternational = /^\+[1-9]\d{7,14}$/.test(normalized) && !normalized.startsWith('+5930');
    if (!isEcMobile && !isEcLandline && !isInternational) {
      if (normalized.startsWith('+5930')) {
        return { valid: false, value: normalized, message: 'Con prefijo +593 omite el cero inicial (ej. +593 99 123 4567).' };
      }
      return {
        valid: false,
        value: normalized,
        message: 'Ingresa un celular de Ecuador válido (10 dígitos iniciando con 09) o número internacional (+código).'
      };
    }
    return { valid: true, value: normalized, message: '' };
  },
  validateEmail(val, options = {}) {
    const { allowDisposable = false } = options;
    const raw = String(val || '').trim().toLowerCase();
    if (!raw) {
      return { valid: false, value: '', message: 'Ingresa tu correo electrónico.', suggestion: '' };
    }
    if (/\s/.test(raw)) {
      return { valid: false, value: raw, message: 'El correo no puede contener espacios.', suggestion: '' };
    }
    if (raw.length > 190) {
      return { valid: false, value: raw, message: 'El correo electrónico es demasiado largo.', suggestion: '' };
    }
    const parts = raw.split('@');
    if (parts.length !== 2) {
      return { valid: false, value: raw, message: 'Formato de correo inválido (ej. nombre@empresa.ec).', suggestion: '' };
    }
    const [local, domain] = parts;
    if (!local || local.length > 64 || local.startsWith('.') || local.endsWith('.') || local.includes('..')) {
      return { valid: false, value: raw, message: 'El usuario del correo electrónico no es válido.', suggestion: '' };
    }
    if (!domain || !domain.includes('.') || domain.startsWith('.') || domain.endsWith('.') || domain.includes('..')) {
      return { valid: false, value: raw, message: 'El dominio del correo debe incluir extensión válida (ej. .ec, .com).', suggestion: '' };
    }
    if (!/^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[a-zA-Z]{2,24}$/.test(raw)) {
      return { valid: false, value: raw, message: 'Ingresa un correo electrónico válido (ej. correo@empresa.ec).', suggestion: '' };
    }
    if (!allowDisposable && DISPOSABLE_EMAIL_DOMAINS.has(domain)) {
      return {
        valid: false,
        value: raw,
        message: 'No se permiten correos temporales o de prueba para crear una cuenta.',
        suggestion: ''
      };
    }
    const suggestedDomain = EMAIL_TYPO_MAP[domain] || '';
    const suggestion = suggestedDomain ? `${local}@${suggestedDomain}` : '';
    return { valid: true, value: raw, message: '', suggestion };
  },
  evaluatePassword(password, context = {}) {
    const pwd = String(password || '');
    const firstName = this.normalizeText(context.firstName || '').toLowerCase();
    const lastName = this.normalizeText(context.lastName || '').toLowerCase();
    const emailLocal = String(context.email || '').trim().toLowerCase().split('@')[0] || '';
    const pwdLower = pwd.toLowerCase();
    const minLength = pwd.length >= 8;
    const maxLength = pwd.length <= 72;
    const hasUpper = /[A-ZÁÉÍÓÚÑ]/.test(pwd);
    const hasLower = /[a-záéíóúñ]/.test(pwd);
    const hasNumber = /[0-9]/.test(pwd);
    const hasSymbol = /[^A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s]/.test(pwd);
    const noSpaces = !/\s/.test(pwd);
    const isRepeating = pwd.length > 0 && /^(.)\1+$/.test(pwd);
    const isCommon = COMMON_WEAK_PASSWORDS.has(pwdLower) || isRepeating;
    const containsFirst = firstName.length >= 3 && pwdLower.includes(firstName);
    const containsLast = lastName.length >= 3 && pwdLower.includes(lastName);
    const containsEmailLocal = emailLocal.length >= 3 && pwdLower.includes(emailLocal);
    const notPersonal = !containsFirst && !containsLast && !containsEmailLocal;
    let score = 0;
    if (minLength) score += 1;
    if (hasUpper && hasLower) score += 1;
    if (hasNumber) score += 1;
    if (hasSymbol || pwd.length >= 12) score += 1;
    if (isCommon || !noSpaces || !notPersonal) {
      score = Math.min(score, 1);
    }
    const strengthLabels = ['Muy débil', 'Débil', 'Media', 'Fuerte', 'Muy fuerte'];
    const valid = minLength && maxLength && hasUpper && hasLower && hasNumber && noSpaces && !isCommon && notPersonal;
    let message = '';
    if (!pwd) {
      message = 'Ingresa una contraseña segura.';
    } else if (!noSpaces) {
      message = 'La contraseña no debe contener espacios en blanco.';
    } else if (!minLength) {
      message = 'La contraseña debe tener al menos 8 caracteres.';
    } else if (!maxLength) {
      message = 'La contraseña no puede superar los 72 caracteres.';
    } else if (!hasUpper || !hasLower) {
      message = 'Incluye al menos una letra mayúscula y una minúscula.';
    } else if (!hasNumber) {
      message = 'Incluye al menos un número (0-9).';
    } else if (isCommon) {
      message = 'Esta contraseña es muy común o predecible. Elige otra combinación.';
    } else if (!notPersonal) {
      message = 'Por seguridad, la contraseña no debe contener tu nombre, apellido o usuario del correo.';
    }
    return {
      valid,
      score,
      strengthLabel: pwd ? strengthLabels[score] : 'Sin ingresar',
      checks: {
        minLength,
        maxLength,
        hasUpper,
        hasLower,
        hasNumber,
        hasSymbol,
        noSpaces,
        notCommon: !isCommon,
        notPersonal
      },
      message
    };
  },
  validateLoginForm({ email, password }) {
    const errors = {};
    const emailRes = this.validateEmail(email, { allowDisposable: true });
    if (!emailRes.valid) {
      errors.email = emailRes.message;
    }
    const pwd = String(password || '');
    if (!pwd) {
      errors.password = 'Ingresa tu contraseña.';
    } else if (pwd.length > 128) {
      errors.password = 'La contraseña excede la longitud máxima permitida.';
    }
    const firstInvalidField = errors.email ? 'email' : (errors.password ? 'password' : null);
    return {
      valid: Object.keys(errors).length === 0,
      errors,
      firstInvalidField,
      suggestion: emailRes.suggestion || '',
      normalized: {
        email: emailRes.value,
        password: pwd
      }
    };
  },
  validateRegisterForm({ firstName, lastName, company, phone, email, password, confirmPassword, acceptTerms }) {
    const errors = {};
    const firstRes = this.validatePersonName(firstName, 'Nombre');
    if (!firstRes.valid) errors.firstName = firstRes.message;
    const lastRes = this.validatePersonName(lastName, 'Apellido');
    if (!lastRes.valid) errors.lastName = lastRes.message;
    const companyRes = this.validateCompany(company);
    if (!companyRes.valid) errors.company = companyRes.message;
    const phoneRes = this.validatePhone(phone);
    if (!phoneRes.valid) errors.phone = phoneRes.message;
    const emailRes = this.validateEmail(email, { allowDisposable: false });
    if (!emailRes.valid) errors.email = emailRes.message;
    const pwdEval = this.evaluatePassword(password, {
      firstName: firstRes.value,
      lastName: lastRes.value,
      email: emailRes.value
    });
    if (!pwdEval.valid) errors.password = pwdEval.message;
    const confirmStr = String(confirmPassword || '');
    if (!confirmStr) {
      errors.confirmPassword = 'Confirma tu contraseña.';
    } else if (String(password || '') !== confirmStr) {
      errors.confirmPassword = 'Las contraseñas no coinciden.';
    }
    if (acceptTerms === false) {
      errors.acceptTerms = 'Debes aceptar las políticas comerciales y términos de uso.';
    }
    const order = ['firstName', 'lastName', 'company', 'phone', 'email', 'password', 'confirmPassword', 'acceptTerms'];
    const firstInvalidField = order.find(k => Boolean(errors[k])) || null;
    return {
      valid: Object.keys(errors).length === 0,
      errors,
      firstInvalidField,
      passwordEval: pwdEval,
      suggestion: emailRes.suggestion || '',
      normalized: {
        firstName: firstRes.value,
        lastName: lastRes.value,
        company: companyRes.value || 'Particular',
        phone: phoneRes.value,
        email: emailRes.value,
        password: String(password || '')
      }
    };
  },
  validateEcuadorCedula(raw) {
    const clean = String(raw || '').replace(/[\s-]/g, '').trim();
    if (!/^\d{10}$/.test(clean)) {
      return { valid: false, value: clean, message: 'La cédula ecuatoriana debe tener exactamente 10 dígitos numéricos.' };
    }
    const prov = parseInt(clean.slice(0, 2), 10);
    if ((prov < 1 || prov > 24) && prov !== 30) {
      return { valid: false, value: clean, message: 'Los dos primeros dígitos de la cédula no corresponden a una provincia válida.' };
    }
    const third = parseInt(clean[2], 10);
    if (third >= 6) {
      return { valid: false, value: clean, message: 'El tercer dígito de la cédula debe ser menor a 6.' };
    }
    const coef = [2, 1, 2, 1, 2, 1, 2, 1, 2];
    let sum = 0;
    for (let i = 0; i < 9; i++) {
      let val = parseInt(clean[i], 10) * coef[i];
      if (val >= 10) val -= 9;
      sum += val;
    }
    const expected = (10 - (sum % 10)) % 10;
    if (expected !== parseInt(clean[9], 10)) {
      return { valid: false, value: clean, message: 'El número de cédula no es válido (dígito verificador incorrecto).' };
    }
    return { valid: true, value: clean, message: '' };
  },
  validateEcuadorRuc(raw) {
    const clean = String(raw || '').replace(/[\s-]/g, '').trim();
    if (!/^\d{13}$/.test(clean)) {
      return { valid: false, value: clean, message: 'El RUC ecuatoriano debe tener exactamente 13 dígitos (ej. 099XXXXXXXX001).' };
    }
    const prov = parseInt(clean.slice(0, 2), 10);
    if ((prov < 1 || prov > 24) && prov !== 30) {
      return { valid: false, value: clean, message: 'Los dos primeros dígitos del RUC no corresponden a una provincia válida.' };
    }
    const third = parseInt(clean[2], 10);
    if (third < 6) {
      const cedRes = this.validateEcuadorCedula(clean.slice(0, 10));
      if (!cedRes.valid) {
        return { valid: false, value: clean, message: 'Los primeros 10 dígitos del RUC natural no son una cédula válida.' };
      }
      if (clean.slice(10) === '000') {
        return { valid: false, value: clean, message: 'El establecimiento final del RUC no puede ser 000 (suele ser 001).' };
      }
      return { valid: true, value: clean, message: '' };
    }
    if (third === 6) {
      if (clean.slice(9) === '0000') {
        return { valid: false, value: clean, message: 'El establecimiento del RUC público no puede ser 0000.' };
      }
      const coef = [3, 2, 7, 6, 5, 4, 3, 2];
      let sum = 0;
      for (let i = 0; i < 8; i++) sum += parseInt(clean[i], 10) * coef[i];
      const rem = sum % 11;
      const expected = rem === 0 ? 0 : 11 - rem;
      if (expected !== parseInt(clean[8], 10)) {
        return { valid: false, value: clean, message: 'El RUC público no es válido (dígito verificador incorrecto).' };
      }
      return { valid: true, value: clean, message: '' };
    }
    if (third === 9) {
      if (clean.slice(10) === '000') {
        return { valid: false, value: clean, message: 'El establecimiento del RUC jurídico no puede ser 000.' };
      }
      const coef = [4, 3, 2, 7, 6, 5, 4, 3, 2];
      let sum = 0;
      for (let i = 0; i < 9; i++) sum += parseInt(clean[i], 10) * coef[i];
      const rem = sum % 11;
      const expected = rem === 0 ? 0 : 11 - rem;
      if (expected !== parseInt(clean[9], 10)) {
        return { valid: false, value: clean, message: 'El RUC de sociedad no es válido (dígito verificador incorrecto).' };
      }
      return { valid: true, value: clean, message: '' };
    }
    return { valid: false, value: clean, message: 'El tercer dígito del RUC no es válido en Ecuador.' };
  },
  validateTaxDocument(docType, raw) {
    const type = String(docType || 'RUC').trim();
    const clean = String(raw || '').trim();
    if (!clean) {
      return { valid: false, value: '', message: `Ingresa tu número de ${type}.` };
    }
    if (type === 'Cedula' || type === 'Cédula') {
      return this.validateEcuadorCedula(clean);
    }
    if (type === 'RUC') {
      return this.validateEcuadorRuc(clean);
    }
    const upper = clean.toUpperCase();
    if (!/^[A-Z0-9-]{5,20}$/.test(upper)) {
      return { valid: false, value: upper, message: 'Ingresa un número de pasaporte válido (5 a 20 caracteres alfanuméricos).' };
    }
    return { valid: true, value: upper, message: '' };
  },
  validateRequiredText(raw, label, minLen = 2, maxLen = 200) {
    const clean = this.normalizeText(raw);
    if (!clean) {
      return { valid: false, value: '', message: `Ingresa ${label.toLowerCase()}.` };
    }
    if (clean.length < minLen) {
      return { valid: false, value: clean, message: `${label} debe tener al menos ${minLen} caracteres.` };
    }
    if (clean.length > maxLen) {
      return { valid: false, value: clean, message: `${label} no debe superar ${maxLen} caracteres.` };
    }
    if (/[<>]/.test(clean)) {
      return { valid: false, value: clean, message: `${label} contiene caracteres no permitidos.` };
    }
    return { valid: true, value: clean, message: '' };
  },
  validateFileAttachment(file, options = {}) {
    if (!file) return { valid: true, message: '' };
    const allowedExts = options.allowedExts || ['pdf', 'jpg', 'jpeg', 'png', 'webp'];
    const maxBytes = (options.maxMb || 10) * 1024 * 1024;
    const ext = String(file.name || '').split('.').pop()?.toLowerCase() || '';
    if (!allowedExts.includes(ext)) {
      return {
        valid: false,
        message: `Formato .${ext || '?'} no soportado. Usa: ${allowedExts.map(e => e.toUpperCase()).join(', ')}.`
      };
    }
    if (file.size <= 0 || file.size > maxBytes) {
      return {
        valid: false,
        message: `El archivo supera el límite máximo permitido de ${options.maxMb || 10} MB.`
      };
    }
    return { valid: true, message: '' };
  }
};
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
      image: "assets/images/prod-dod-220.svg",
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
      { id: "detnov-dod-220", name: "Detector Óptico de Humo Direccionable DOD-220", brand: "Detnov", price: 68.50, quantity: 6, thumbnail: "assets/images/prod-dod-220.svg" },
      { id: "detnov-sgd-010", name: "Sirena Óptico-Acústica SGD-010", brand: "Detnov", price: 42.00, quantity: 2, thumbnail: "assets/images/prod-sgd-010.svg" }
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
      { id: "detnov-cad-150-1-mini", name: "Central Analógica Direccionable CAD-150-1-MINI", brand: "Detnov", price: 640.00, quantity: 1, thumbnail: "assets/images/prod-cad-150-mini.svg" },
      { id: "detnov-pcd-100", name: "Pulsador Manual Rearmable PCD-100", brand: "Detnov", price: 26.50, quantity: 4, thumbnail: "assets/images/prod-pcd-100.svg" }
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
      { id: "detnov-dod-220", name: "Detector Óptico de Humo DOD-220", brand: "Detnov", price: 68.50, quantity: 12, thumbnail: "assets/images/prod-dod-220.svg" }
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
      { id: "detnov-mad-401", name: "Módulo de Entrada Técnica MAD-401", brand: "Detnov", price: 38.00, quantity: 4, thumbnail: "assets/images/prod-mad-401.svg" },
      { id: "detnov-sgd-010", name: "Sirena SGD-010", brand: "Detnov", price: 42.00, quantity: 3, thumbnail: "assets/images/prod-sgd-010.svg" }
    ],
    subtotal: 278.00,
    shippingCost: 0.00,
    taxes: 41.70,
    total: 319.70
  }
];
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
    status: "En evaluación",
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
    assignedTo: "Carlos Méndez",
    estimatedValue: 6200,
    date: "19/10/2026",
    preferWhatsapp: true,
    hasAttachment: true,
    attachmentName: "Especificaciones_Pisos_Plaza100.pdf",
    notes: [
      { author: "Carlos M.", text: "Propuesta formal enviada en PDF al correo del cliente.", date: "19/10/2026 14:30" }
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
    assignedTo: "Carlos Méndez",
    estimatedValue: 2400,
    date: "16/10/2026",
    preferWhatsapp: false,
    hasAttachment: false,
    notes: [
      { author: "Carlos M.", text: "Orden de compra recibida. Factura en proceso de emisión.", date: "17/10/2026 12:00" }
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
const DEFAULT_USERS = [
  {
    id: "usr-admin",
    name: "Carlos Méndez",
    role: "ADMIN",
    email: "admin@onfire.ec",
    password: "admin",
    avatar: "CM",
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
const DEFAULT_ACTIVITY = [
  { id: "act-1", admin: "Carlos Méndez", action: "Publicó cambios en Página de Inicio (Hero)", date: "21/10/2026 07:10", ip: "190.152.14.88" },
  { id: "act-2", admin: "Sistema", action: "Nuevo pedido #ONF-1024 registrado por Roberto Alvarado", date: "20/10/2026 15:42", ip: "186.42.110.12" },
  { id: "act-3", admin: "Carlos Méndez", action: "Actualizó estado de cotización COT-2026-8809 a 'Ganada'", date: "20/10/2026 12:00", ip: "190.152.14.88" },
  { id: "act-4", admin: "Carlos Méndez", action: "Creó nueva capacitación técnica 'Supresión DSPA'", date: "19/10/2026 16:20", ip: "190.152.14.88" }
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
    const existingCfg = this.load(KEYS.CONFIG);
    if (!existingCfg) {
      this.save(KEYS.CONFIG, DEFAULT_SITE_CONFIG);
    } else if ((existingCfg.version || 2) < 3 && existingCfg.home && existingCfg.home.hero) {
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
        products.unshift({ thumbnail: 'assets/images/prod-dod-220.svg', ...productData });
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
      const newId = productData.id || 'prod-' + Date.now();
      const newProd = {
        id: newId,
        slug: productData.slug || newId,
        thumbnail: productData.thumbnail || "assets/images/prod-dod-220.svg",
        gallery: [productData.thumbnail || "assets/images/prod-dod-220.svg"],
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
    this.syncCustomerFromOrder(order);
    return true;
  }
  updateOrderStatus(orderNumber, newStatus, newPaymentStatus = null) {
    if (this.isBackendMode) {
      const orders = [...(this.memoryState.orders || [])];
      const idx = orders.findIndex(o => o.orderNumber === orderNumber);
      if (idx > -1) {
        orders[idx].status = newStatus;
        if (newPaymentStatus) orders[idx].paymentStatus = newPaymentStatus;
        this.memoryState.orders = orders;
        this.notify(KEYS.ORDERS, orders);
      }
      apiClient.patch('orders.php', { orderNumber, status: newStatus, paymentStatus: newPaymentStatus })
        .then(() => this.hydrateFromBackend())
        .catch(err => console.error('Error actualizando pedido:', err));
      return true;
    }
    const orders = this.getOrders();
    const idx = orders.findIndex(o => o.orderNumber === orderNumber);
    if (idx > -1) {
      orders[idx].status = newStatus;
      if (newPaymentStatus) orders[idx].paymentStatus = newPaymentStatus;
      this.save(KEYS.ORDERS, orders);
      this.logActivity(`Actualizó estado del pedido #${orderNumber} a '${newStatus}'`);
      return true;
    }
    return false;
  }
  getQuotes() {
    if (this.isBackendMode) {
      return this.memoryState.quotes || [];
    }
    return this.load(KEYS.QUOTES, DEFAULT_QUOTES);
  }
  addQuote(quote) {
    if (this.isBackendMode) {
      this.memoryState.quotes = [quote, ...(this.memoryState.quotes || [])];
      this.notify(KEYS.QUOTES, this.memoryState.quotes);
      apiClient.post('quotes.php', quote)
        .then(() => this.hydrateFromBackend())
        .catch(err => console.error('Error guardando cotización:', err));
      return true;
    }
    const quotes = this.getQuotes();
    quotes.unshift(quote);
    this.save(KEYS.QUOTES, quotes);
    this.logActivity(`Nueva solicitud de cotización recibida: #${quote.code} (${quote.company})`);
    return true;
  }
  updateQuoteStatus(code, newStatus, newStage = null) {
    if (this.isBackendMode) {
      const quotes = [...(this.memoryState.quotes || [])];
      const idx = quotes.findIndex(q => q.code === code);
      if (idx > -1) {
        quotes[idx].status = newStatus;
        if (newStage) quotes[idx].stage = newStage;
        this.memoryState.quotes = quotes;
        this.notify(KEYS.QUOTES, quotes);
      }
      apiClient.patch('quotes.php', { code, status: newStatus, stage: newStage })
        .then(() => this.hydrateFromBackend())
        .catch(err => console.error('Error actualizando cotización:', err));
      return true;
    }
    const quotes = this.getQuotes();
    const idx = quotes.findIndex(q => q.code === code);
    if (idx > -1) {
      quotes[idx].status = newStatus;
      if (newStage) quotes[idx].stage = newStage;
      this.save(KEYS.QUOTES, quotes);
      this.logActivity(`Actualizó cotización #${code} a '${newStatus}'`);
      return true;
    }
    return false;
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
    const current = this.getArticles();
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
    cfg.articles = [newArt, ...current];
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
    msgs.unshift({
      id: 'MSG-' + Date.now(),
      from: contactData.name,
      email: contactData.email,
      subject: contactData.reason || contactData.topic,
      message: contactData.message,
      date: new Date().toLocaleDateString('es-EC'),
      unread: true
    });
    this.save(KEYS.MESSAGES, msgs);
    return Promise.resolve({ success: true });
  }
  getMedia() {
    if (this.isBackendMode) {
      return this.memoryState.media || [];
    }
    return this.load(KEYS.MEDIA, [
      { id: "m-1", name: "prod-dod-220.svg", type: "SVG", size: "3.5 KB", path: "assets/images/prod-dod-220.svg", folder: "assets" },
      { id: "m-2", name: "prod-cad-150-mini.svg", type: "SVG", size: "5.2 KB", path: "assets/images/prod-cad-150-mini.svg", folder: "assets" },
      { id: "m-3", name: "prod-dspa-5-1.svg", type: "SVG", size: "4.7 KB", path: "assets/images/prod-dspa-5-1.svg", folder: "assets" },
      { id: "m-4", name: "prod-sgd-010.svg", type: "SVG", size: "2.3 KB", path: "assets/images/prod-sgd-010.svg", folder: "assets" },
      { id: "m-5", name: "prod-pcd-100.svg", type: "SVG", size: "3.1 KB", path: "assets/images/prod-pcd-100.svg", folder: "assets" }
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
    this.save(KEYS.ACTIVITY, activity.slice(0, 50));
  }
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
    const sessionUser = {
      id: found.id,
      name: found.name,
      email: found.email,
      role: found.role,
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
const store = new OnFireStore();
if (typeof window !== 'undefined') {
  window.store = store;
}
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
    return this.getSubtotal() >= 200 ? 0 : 5.00;
  }
  getTaxes() {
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
const cartStore = new CartStore();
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
const quoteListStore = new QuoteListStore();
const COMPARE_KEY = 'onfire_compare_v1';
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
    } catch (e) {  }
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
const compareStore = new CompareStore();
class ToastService {
  constructor() {
    this.container = null;
    this.init();
  }
  init() {
    if (!document.body) {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => this.init());
      }
      return;
    }
    if (!document.getElementById('toast-container')) {
      this.container = document.createElement('div');
      this.container.id = 'toast-container';
      this.container.className = 'fixed bottom-24 left-6 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full';
      document.body.appendChild(this.container);
    } else {
      this.container = document.getElementById('toast-container');
    }
  }
  show({ title, message, type = 'success', duration = 3500 }) {
    if (!this.container) this.init();
    const toast = document.createElement('div');
    toast.className = `pointer-events-auto transform transition-all duration-300 ease-out translate-y-4 opacity-0 flex items-start gap-3 p-4 rounded-xl border shadow-2xl backdrop-blur-md ${
      type === 'success'
        ? 'bg-neutral-900/95 border-emerald-500/40 text-neutral-100 shadow-emerald-950/20'
        : type === 'info'
        ? 'bg-neutral-900/95 border-blue-500/40 text-neutral-100 shadow-blue-950/20'
        : type === 'warning'
        ? 'bg-neutral-900/95 border-amber-500/40 text-neutral-100 shadow-amber-950/20'
        : 'bg-neutral-900/95 border-red-500/40 text-neutral-100 shadow-red-950/20'
    }`;
    const iconMap = {
      success: `<div class="p-1 rounded-lg bg-emerald-500/20 text-emerald-400">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
      </div>`,
      info: `<div class="p-1 rounded-lg bg-blue-500/20 text-blue-400">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      </div>`,
      warning: `<div class="p-1 rounded-lg bg-amber-500/20 text-amber-400">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
      </div>`,
      error: `<div class="p-1 rounded-lg bg-red-500/20 text-red-400">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
      </div>`
    };
    toast.innerHTML = `
      ${iconMap[type] || iconMap.info}
      <div class="flex-1 min-w-0">
        ${title ? `<h4 class="text-sm font-bold tracking-tight text-white mb-0.5">${title}</h4>` : ''}
        <p class="text-xs text-neutral-300 leading-relaxed">${message}</p>
      </div>
      <button class="text-neutral-500 hover:text-white p-1 transition-colors" aria-label="Cerrar">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
      </button>
    `;
    const closeBtn = toast.querySelector('button');
    closeBtn.addEventListener('click', () => this.dismiss(toast));
    this.container.appendChild(toast);
    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-4', 'opacity-0');
      toast.classList.add('translate-y-0', 'opacity-100');
    });
    if (duration > 0) {
      setTimeout(() => this.dismiss(toast), duration);
    }
  }
  dismiss(toast) {
    if (!toast || !toast.parentNode) return;
    toast.classList.add('opacity-0', '-translate-y-2');
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 300);
  }
}
const toast = new ToastService();
class WhatsAppWidget {
  constructor() {
    this.isOpen = false;
    this.selectedOption = 'Solicitar cotización';
    this.phone = ONFIRE_DATA.company.phoneClean;
    this.init();
  }
  isEcuadorOfficeHours() {
    try {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Guayaquil',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      const parts = Object.fromEntries(fmt.formatToParts(now).map(p => [p.type, p.value]));
      const isWeekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(parts.weekday);
      const mins = Number(parts.hour) * 60 + Number(parts.minute);
      return isWeekday && mins >= (8 * 60 + 30) && mins <= (17 * 60 + 30);
    } catch (_) {
      return false;
    }
  }
  init() {
    if (!document.body) {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => this.init());
      }
      return;
    }
    if (document.getElementById('onfire-whatsapp-widget')) return;
    const isOpenHours = this.isEcuadorOfficeHours();
    const statusBadgeClass = isOpenHours
      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
      : 'bg-white/[0.06] text-neutral-300 border-white/10';
    const statusLabel = isOpenHours ? 'En línea' : 'Asesor IA 24/7';
    const subLabel = isOpenHours
      ? 'Guayaquil, Ecuador · Soporte y Ventas'
      : 'Guayaquil · Horario oficina L–V 08:30–17:30';
    const wrapper = document.createElement('div');
    wrapper.id = 'onfire-whatsapp-widget';
    wrapper.className = 'fixed bottom-6 right-6 z-40 select-none';
    wrapper.innerHTML = `
      <!-- Popup Chat Box -->
      <div id="wa-chat-box" class="hidden mb-4 w-80 sm:w-96 rounded-2xl bg-neutral-900 border border-neutral-800 shadow-2xl overflow-hidden backdrop-blur-xl transition-all duration-300 transform scale-95 opacity-0 origin-bottom-right">
        <!-- Header -->
        <div class="bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 p-4 border-b border-neutral-800 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="relative">
              <div class="w-10 h-10 rounded-full bg-gradient-to-tr from-red-600 to-orange-500 flex items-center justify-center text-white shadow-lg shadow-red-950/40 font-black">
                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 2.17.7 4.19 1.9 5.86L2.6 21.4a.75.75 0 00.94.94l3.54-1.3A9.95 9.95 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.8 0-3.48-.59-4.86-1.59a.75.75 0 00-.47-.16.74.74 0 00-.28.06l-2.48.91.91-2.48a.74.74 0 00-.1-.75A7.95 7.95 0 014 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z"/></svg>
              </div>
              <span class="absolute bottom-0 right-0 w-3 h-3 ${isOpenHours ? 'bg-emerald-500' : 'bg-amber-400'} border-2 border-neutral-900 rounded-full"></span>
            </div>
            <div>
              <h4 class="text-sm font-bold text-white flex items-center gap-1.5">
                OnFire Protect
                <span class="text-[10px] font-medium px-1.5 py-0.5 rounded ${statusBadgeClass} border">${statusLabel}</span>
              </h4>
              <p class="text-[11px] text-neutral-400">${subLabel}</p>
            </div>
          </div>
          <button id="wa-close-btn" class="text-neutral-400 hover:text-white p-1 rounded-lg hover:bg-neutral-800/80 transition-colors" aria-label="Cerrar chat">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        <!-- Mode Switcher: WhatsApp Directo vs Asesor IA (Gemini) -->
        <div class="grid grid-cols-2 gap-1 p-1.5 bg-neutral-950 border-b border-neutral-800 text-[11px] font-semibold">
          <button type="button" id="widget-tab-wa" class="py-1.5 px-2.5 rounded-lg bg-neutral-800 text-white transition-colors">
            WhatsApp Directo
          </button>
          <button type="button" id="widget-tab-ai" class="py-1.5 px-2.5 rounded-lg text-neutral-400 hover:text-white transition-colors flex items-center justify-center">
            <span>Asesor Técnico IA</span>
          </button>
        </div>
        <!-- Panel 1: WhatsApp -->
        <div id="widget-panel-wa">
        <!-- Chat Body -->
        <div class="p-4 bg-neutral-950/70 space-y-3.5 max-h-[380px] overflow-y-auto">
          <!-- Bubble from OnFire -->
          <div class="flex items-start gap-2.5">
            <div class="bg-neutral-800 border border-neutral-700/60 p-3.5 rounded-2xl rounded-tl-sm text-neutral-200 text-xs leading-relaxed max-w-[85%] shadow-sm">
              <p class="font-semibold text-white mb-1">Hola 👋 ¿Cómo podemos ayudarte?</p>
              <p class="text-neutral-300">Selecciona el motivo de tu consulta para conectarte directamente con el especialista asignado en Guayaquil:</p>
            </div>
          </div>
          <!-- Options Chips -->
          <div class="space-y-1.5 pt-1">
            <p class="text-[11px] font-bold uppercase tracking-wider text-neutral-500 px-1">¿Qué necesitas?</p>
            <div class="grid grid-cols-1 gap-1.5" id="wa-options-group">
              <button data-topic="Comprar un producto" class="wa-topic-chip text-left text-xs px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-red-500/40 text-neutral-200 transition-all flex items-center justify-between">
                <span>🛒 Comprar un producto</span>
                <span class="text-neutral-500 text-[10px]">Tienda</span>
              </button>
              <button data-topic="Solicitar cotización" class="wa-topic-chip active text-left text-xs px-3 py-2 rounded-xl bg-red-950/40 border border-red-500/50 text-white font-medium transition-all flex items-center justify-between">
                <span>📋 Solicitar cotización</span>
                <span class="text-red-400 text-[10px]">Proyectos</span>
              </button>
              <button data-topic="Necesito asesoría técnica" class="wa-topic-chip text-left text-xs px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-red-500/40 text-neutral-200 transition-all flex items-center justify-between">
                <span>💡 Necesito asesoría</span>
                <span class="text-neutral-500 text-[10px]">Ingeniería</span>
              </button>
              <button data-topic="Consulta técnica de equipos" class="wa-topic-chip text-left text-xs px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-red-500/40 text-neutral-200 transition-all flex items-center justify-between">
                <span>🔧 Consulta técnica</span>
                <span class="text-neutral-500 text-[10px]">Soporte</span>
              </button>
              <button data-topic="Información sobre capacitaciones" class="wa-topic-chip text-left text-xs px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-red-500/40 text-neutral-200 transition-all flex items-center justify-between">
                <span>🎓 Capacitaciones</span>
                <span class="text-neutral-500 text-[10px]">Cursos</span>
              </button>
            </div>
          </div>
          <!-- Note input -->
          <div>
            <label class="block text-[11px] text-neutral-400 mb-1 px-1">Mensaje adicional (opcional):</label>
            <input type="text" id="wa-custom-msg" placeholder="Ej. Me interesa el detector Detnov DOD-220..." class="w-full text-xs px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-500 focus:outline-none focus:border-red-500/60" />
          </div>
        </div>
        <!-- Footer Action -->
        <div class="p-3 bg-neutral-900/90 border-t border-neutral-800">
          <button id="wa-submit-btn" class="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-950/40 flex items-center justify-center gap-2 transition-all">
            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2z"/></svg>
            Continuar en WhatsApp
          </button>
        </div>
        </div>
        <!-- Panel 2: Asesor Técnico IA (Gemini) -->
        <div id="widget-panel-ai" class="hidden">
          <div id="ai-chat-thread" class="p-4 bg-neutral-950/70 space-y-3 h-[290px] overflow-y-auto text-xs select-text">
            <div class="bg-neutral-800 border border-neutral-700/60 p-3 rounded-2xl rounded-tl-sm text-neutral-200 leading-relaxed max-w-[92%]">
              <p class="font-semibold text-white mb-1">Asesor Técnico OnFire</p>
              <p class="text-neutral-300">Cuéntame sobre tu proyecto (ej. m², bodega, oficinas, tableros eléctricos o norma NFPA 72 / EN 54) y te recomiendo el equipamiento exacto.</p>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" class="ai-prompt-chip px-2.5 py-1 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-[11px] text-neutral-300 transition-colors" data-prompt="Qué sistema recomiendan para una bodega de 800 m2">Bodega 800 m²</button>
              <button type="button" class="ai-prompt-chip px-2.5 py-1 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-[11px] text-neutral-300 transition-colors" data-prompt="Cómo proteger tableros eléctricos o servidores sin tuberías">Tableros DSPA</button>
              <button type="button" class="ai-prompt-chip px-2.5 py-1 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-[11px] text-neutral-300 transition-colors" data-prompt="Qué detectores y central Detnov tienen disponibles">Equipos Detnov</button>
            </div>
          </div>
          <div class="p-3 bg-neutral-900/95 border-t border-neutral-800 space-y-2">
            <form id="ai-chat-form" class="flex items-center gap-2">
              <input type="text" id="ai-chat-input" placeholder="Escribe tu consulta técnica..." class="flex-1 text-xs px-3 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-white placeholder-neutral-500 focus:outline-none focus:border-red-500/60" />
              <button type="submit" id="ai-send-btn" class="px-3 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-colors shrink-0">
                Enviar
              </button>
            </form>
            <div class="flex items-center justify-between text-[11px] pt-0.5">
              <a href="#/cotizacion" class="text-neutral-400 hover:text-white transition-colors">Ir a cotizar ↗</a>
              <button type="button" id="ai-handoff-wa-btn" class="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">
                Enviar consulta a WhatsApp →
              </button>
            </div>
          </div>
        </div>
      </div>
      <!-- Floating Trigger Button (compact circular FAB to avoid covering hero/card copy) -->
      <button id="wa-toggle-btn" class="group relative w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-700/80 hover:border-emerald-500/60 shadow-2xl shadow-black/50 transition-all duration-300 hover:scale-105" aria-label="Abrir WhatsApp o Asesor Técnico OnFire" title="Atención WhatsApp / Asesor Técnico">
        <span class="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
          ${isOpenHours ? '<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>' : ''}
          <span class="relative inline-flex rounded-full h-3.5 w-3.5 border-2 border-neutral-950 ${isOpenHours ? 'bg-emerald-500' : 'bg-amber-400'}"></span>
        </span>
        <div class="w-6 h-6 text-emerald-400 group-hover:text-emerald-300 transition-colors flex items-center justify-center">
          <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm0 18.04c-1.53 0-3.03-.41-4.34-1.19l-.31-.18-3.23.85.86-3.15-.2-.32a8.04 8.04 0 01-1.24-4.29c0-4.43 3.61-8.04 8.04-8.04 2.15 0 4.17.84 5.69 2.36a8.02 8.02 0 012.35 5.68c0 4.43-3.61 8.04-8.04 8.04zm4.4-6.02c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z"/></svg>
        </div>
      </button>
    `;
    document.body.appendChild(wrapper);
    this.bindEvents();
    const initialPath = (window.location.hash.slice(1) || '/').split('?')[0];
    this.syncVisibility(initialPath);
  }
  syncVisibility(path = '') {
    const wrapper = document.getElementById('onfire-whatsapp-widget');
    if (!wrapper) return;
    const config = store.getSiteConfig();
    if (config?.whatsapp?.phone) {
      this.phone = String(config.whatsapp.phone).replace(/[^0-9]/g, '') || ONFIRE_DATA.company.phoneClean;
    }
    const isAdminRoute = path.startsWith('/admin');
    const isAuthScreen = path === '/login' || path === '/registro';
    const isMaintenanceScreen = store.isMaintenanceActive() && !store.hasMaintenanceBypass() && !isAdminRoute && path !== '/login';
    const isEnabled = config?.whatsapp?.enabled !== false;
    const isBuyingActionRoute = path.startsWith('/producto/') || path === '/checkout';
    const toggleBtn = document.getElementById('wa-toggle-btn');
    if (isAdminRoute || isAuthScreen || isMaintenanceScreen || !isEnabled) {
      wrapper.classList.add('hidden');
      this.isOpen = false;
      const chatBox = document.getElementById('wa-chat-box');
      if (chatBox) chatBox.classList.add('hidden');
    } else {
      wrapper.classList.remove('hidden');
      if (toggleBtn) {
        if (isBuyingActionRoute) {
          toggleBtn.classList.add('hidden');
        } else {
          toggleBtn.classList.remove('hidden');
        }
      }
    }
  }
  bindEvents() {
    const toggleBtn = document.getElementById('wa-toggle-btn');
    const closeBtn = document.getElementById('wa-close-btn');
    const chatBox = document.getElementById('wa-chat-box');
    const submitBtn = document.getElementById('wa-submit-btn');
    const customMsgInput = document.getElementById('wa-custom-msg');
    const topicChips = document.querySelectorAll('.wa-topic-chip');
    const toggleOpen = (open) => {
      this.isOpen = open !== undefined ? open : !this.isOpen;
      if (this.isOpen) {
        chatBox.classList.remove('hidden');
        requestAnimationFrame(() => {
          chatBox.classList.remove('scale-95', 'opacity-0');
          chatBox.classList.add('scale-100', 'opacity-100');
        });
      } else {
        chatBox.classList.remove('scale-100', 'opacity-100');
        chatBox.classList.add('scale-95', 'opacity-0');
        setTimeout(() => chatBox.classList.add('hidden'), 300);
      }
    };
    toggleBtn.addEventListener('click', () => toggleOpen());
    closeBtn.addEventListener('click', () => toggleOpen(false));
    topicChips.forEach(chip => {
      chip.addEventListener('click', () => {
        topicChips.forEach(c => {
          c.classList.remove('active', 'bg-red-950/40', 'border-red-500/50', 'text-white', 'font-medium');
          c.classList.add('bg-neutral-900', 'border-neutral-800', 'text-neutral-200');
        });
        chip.classList.add('active', 'bg-red-950/40', 'border-red-500/50', 'text-white', 'font-medium');
        chip.classList.remove('bg-neutral-900', 'border-neutral-800', 'text-neutral-200');
        this.selectedOption = chip.getAttribute('data-topic');
      });
    });
    submitBtn.addEventListener('click', () => {
      const extra = customMsgInput.value.trim();
      let text = `Hola OnFire Ecuador, me comunico desde la página web. Motivo de mi consulta: *${this.selectedOption}*.`;
      if (extra) {
        text += `\nDetalle adicional: ${extra}`;
      }
      store.trackEvent('generate_lead', { source: 'whatsapp_widget', topic: this.selectedOption });
      const url = `https://wa.me/${this.phone}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');
      toggleOpen(false);
    });
    const tabWa = document.getElementById('widget-tab-wa');
    const tabAi = document.getElementById('widget-tab-ai');
    const panelWa = document.getElementById('widget-panel-wa');
    const panelAi = document.getElementById('widget-panel-ai');
    const aiThread = document.getElementById('ai-chat-thread');
    const aiForm = document.getElementById('ai-chat-form');
    const aiInput = document.getElementById('ai-chat-input');
    const aiSendBtn = document.getElementById('ai-send-btn');
    const aiHandoffBtn = document.getElementById('ai-handoff-wa-btn');
    const aiHistory = [];
    const switchTab = (mode) => {
      if (!panelWa || !panelAi || !tabWa || !tabAi) return;
      if (mode === 'ai') {
        panelWa.classList.add('hidden');
        panelAi.classList.remove('hidden');
        tabAi.className = 'py-1.5 px-2.5 rounded-lg bg-neutral-800 text-white transition-colors flex items-center justify-center gap-1.5';
        tabWa.className = 'py-1.5 px-2.5 rounded-lg text-neutral-400 hover:text-white transition-colors';
        if (aiInput) aiInput.focus();
      } else {
        panelAi.classList.add('hidden');
        panelWa.classList.remove('hidden');
        tabWa.className = 'py-1.5 px-2.5 rounded-lg bg-neutral-800 text-white transition-colors';
        tabAi.className = 'py-1.5 px-2.5 rounded-lg text-neutral-400 hover:text-white transition-colors flex items-center justify-center gap-1.5';
      }
    };
    if (tabWa) tabWa.addEventListener('click', () => switchTab('wa'));
    if (tabAi) tabAi.addEventListener('click', () => switchTab('ai'));
    const formatAiReplyHtml = (rawText) => {
      const escaped = store.escapeHtml(String(rawText || ''));
      return escaped
        .replace(/^(\s*)[-*]\s+/gm, '$1• ')
        .replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold text-white">$1</strong>')
        .replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s.,;:!?)]|$)/g, '$1<em>$2</em>')
        .replace(/#\/producto\/([a-zA-Z0-9_-]+)/g, '<a href="#/producto/$1" class="text-red-400 underline hover:text-red-300 font-semibold">Ver ficha ↗</a>')
        .replace(/#\/capacitaciones/g, '<a href="#/capacitaciones" class="text-red-400 underline hover:text-red-300 font-semibold">Ver capacitaciones ↗</a>')
        .replace(/#\/cotizacion/g, '<a href="#/cotizacion" class="text-red-400 underline hover:text-red-300 font-semibold">Solicitar cotización</a>')
        .replace(/#\/productos/g, '<a href="#/productos" class="text-red-400 underline hover:text-red-300 font-semibold">Ver catálogo</a>')
        .replace(/#\/contacto/g, '<a href="#/contacto" class="text-red-400 underline hover:text-red-300 font-semibold">Contacto</a>');
    };
    const appendBubble = (role, text) => {
      if (!aiThread) return;
      const div = document.createElement('div');
      div.className = role === 'user'
        ? 'ml-auto bg-red-600/20 border border-red-500/30 p-2.5 rounded-2xl rounded-tr-sm text-white max-w-[88%] whitespace-pre-line'
        : 'bg-neutral-800 border border-neutral-700/60 p-3 rounded-2xl rounded-tl-sm text-neutral-200 leading-relaxed max-w-[92%] whitespace-pre-line';
      if (role === 'assistant') {
        div.innerHTML = formatAiReplyHtml(text);
      } else {
        div.textContent = text;
      }
      aiThread.appendChild(div);
      aiThread.scrollTop = aiThread.scrollHeight;
    };
    const sendAiQuestion = async (questionText) => {
      const q = String(questionText || '').trim();
      if (!q) return;
      appendBubble('user', q);
      if (aiInput) aiInput.value = '';
      if (aiSendBtn) aiSendBtn.disabled = true;
      const loadingEl = document.createElement('div');
      loadingEl.className = 'text-[11px] text-neutral-400 italic px-1';
      loadingEl.textContent = 'Analizando recomendación técnica...';
      if (aiThread) {
        aiThread.appendChild(loadingEl);
        aiThread.scrollTop = aiThread.scrollHeight;
      }
      try {
        const res = await store.askAiAssistant(q, aiHistory);
        loadingEl.remove();
        const reply = (res && res.reply) || 'Escríbenos por WhatsApp para asesorarte de inmediato.';
        appendBubble('assistant', reply);
        aiHistory.push({ role: 'user', text: q }, { role: 'assistant', text: reply });
      } catch (err) {
        loadingEl.remove();
        appendBubble('assistant', 'No pude conectar en este momento. Puedes pasar directo a WhatsApp aquí abajo.');
      } finally {
        if (aiSendBtn) aiSendBtn.disabled = false;
      }
    };
    if (aiForm) {
      aiForm.addEventListener('submit', (e) => {
        e.preventDefault();
        sendAiQuestion(aiInput ? aiInput.value : '');
      });
    }
    document.querySelectorAll('.ai-prompt-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        sendAiQuestion(chip.getAttribute('data-prompt'));
      });
    });
    if (aiHandoffBtn) {
      aiHandoffBtn.addEventListener('click', () => {
        const lastUserMsg = [...aiHistory].reverse().find(m => m.role === 'user')?.text || 'Asesoría técnica IA';
        if (customMsgInput) customMsgInput.value = lastUserMsg;
        switchTab('wa');
      });
    }
  }
  openWithTopic(topic, customDetail = '') {
    this.selectedOption = topic;
    const chatBox = document.getElementById('wa-chat-box');
    const customMsgInput = document.getElementById('wa-custom-msg');
    if (customMsgInput && customDetail) {
      customMsgInput.value = customDetail;
    }
    if (chatBox) {
      chatBox.classList.remove('hidden');
      requestAnimationFrame(() => {
        chatBox.classList.remove('scale-95', 'opacity-0');
        chatBox.classList.add('scale-100', 'opacity-100');
      });
      this.isOpen = true;
    }
  }
}
const whatsappWidget = new WhatsAppWidget();
const modals = {
  rasterizeImageForPdf(src, boxW = 320, boxH = 260, bgColor = '#f4f5f7', fallbackType = 'none') {
    return new Promise((resolve) => {
      const drawFallbackLogo = () => {
        try {
          const c = document.createElement('canvas');
          c.width = 160;
          c.height = 160;
          const ctx = c.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, 160, 160);
          ctx.lineWidth = 10;
          ctx.strokeStyle = '#111827';
          ctx.beginPath();
          ctx.arc(80, 82, 56, Math.PI * 0.72, Math.PI * 1.72);
          ctx.stroke();
          ctx.fillStyle = '#dc2626';
          ctx.beginPath();
          ctx.moveTo(46, 86);
          ctx.quadraticCurveTo(64, 48, 114, 22);
          ctx.quadraticCurveTo(106, 56, 82, 74);
          ctx.quadraticCurveTo(104, 74, 114, 62);
          ctx.quadraticCurveTo(110, 96, 84, 108);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath();
          ctx.moveTo(84, 108);
          ctx.quadraticCurveTo(116, 104, 128, 70);
          ctx.quadraticCurveTo(130, 118, 92, 134);
          ctx.quadraticCurveTo(62, 140, 64, 116);
          ctx.closePath();
          ctx.fill();
          const dataUrl = c.toDataURL('image/jpeg', 0.92);
          const bin = atob(dataUrl.split(',')[1]);
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          resolve({ bytes, width: c.width, height: c.height });
        } catch (e) {
          resolve(null);
        }
      };
      if (!src) {
        if (fallbackType === 'logo') return drawFallbackLogo();
        return resolve(null);
      }
      const img = new Image();
      img.crossOrigin = 'anonymous';
      const timer = setTimeout(() => {
        if (fallbackType === 'logo') drawFallbackLogo();
        else resolve(null);
      }, 2500);
      img.onload = () => {
        clearTimeout(timer);
        try {
          const canvas = document.createElement('canvas');
          canvas.width = boxW;
          canvas.height = boxH;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = bgColor;
          ctx.fillRect(0, 0, boxW, boxH);
          const natW = img.naturalWidth || img.width || boxW;
          const natH = img.naturalHeight || img.height || boxH;
          const pad = fallbackType === 'logo' ? 4 : 20;
          const availW = boxW - pad * 2;
          const availH = boxH - pad * 2;
          const scale = Math.min(availW / natW, availH / natH);
          const drawW = natW * scale;
          const drawH = natH * scale;
          const dx = (boxW - drawW) / 2;
          const dy = (boxH - drawH) / 2;
          ctx.drawImage(img, dx, dy, drawW, drawH);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
          const bin = atob(dataUrl.split(',')[1]);
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          resolve({ bytes, width: boxW, height: boxH });
        } catch (err) {
          if (fallbackType === 'logo') drawFallbackLogo();
          else resolve(null);
        }
      };
      img.onerror = () => {
        clearTimeout(timer);
        if (fallbackType === 'logo') drawFallbackLogo();
        else resolve(null);
      };
      img.src = src;
    });
  },
  async buildTechSheetPdfBlob(product) {
    const cleanText = (val) => String(val || '')
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'")
      .replace(/[—–]/g, '-')
      .replace(/✓/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
    const toWinAnsiBytes = (str) => {
      const s = cleanText(str);
      const out = [];
      for (let i = 0; i < s.length; i++) {
        const code = s.charCodeAt(i);
        if (code === 0x2022) { out.push(0x95); continue; }
        if (code === 0x20AC) { out.push(0x80); continue; }
        if (code >= 0x20 && code <= 0x7E) {
          if (code === 0x28 || code === 0x29 || code === 0x5C) out.push(0x5C);
          out.push(code);
        } else if (code >= 0xA0 && code <= 0xFF) {
          out.push(code);
        } else {
          out.push(0x2D);
        }
      }
      return out;
    };
    const strToAsciiBytes = (str) => {
      const bytes = new Uint8Array(str.length);
      for (let i = 0; i < str.length; i++) bytes[i] = str.charCodeAt(i) & 0xFF;
      return bytes;
    };
    const concatBytes = (arrays) => {
      const total = arrays.reduce((sum, a) => sum + a.length, 0);
      const res = new Uint8Array(total);
      let pos = 0;
      for (const a of arrays) {
        res.set(a, pos);
        pos += a.length;
      }
      return res;
    };
    const wrapText = (text, maxChars) => {
      const words = cleanText(text).split(' ').filter(Boolean);
      const lines = [];
      let line = '';
      for (const w of words) {
        if (!line) {
          line = w;
        } else if ((line.length + 1 + w.length) <= maxChars) {
          line += ' ' + w;
        } else {
          lines.push(line);
          line = w;
        }
      }
      if (line) lines.push(line);
      return lines.length ? lines : [''];
    };
    const [logoImg, prodImg] = await Promise.all([
      this.rasterizeImageForPdf('assets/images/logo-emblem.png', 160, 160, '#ffffff', 'logo'),
      this.rasterizeImageForPdf(product.thumbnail || 'assets/images/prod-dod-220.svg', 340, 260, '#f4f5f7', 'none')
    ]);
    const pagesCmds = [];
    let cmds = [];
    let y = 785;
    const pushPdfText = (x, posY, text, font = 'F1', size = 10, rgb = [0.09, 0.11, 0.14]) => {
      const textBytes = toWinAnsiBytes(text);
      const prefix = `BT /${font} ${size} Tf ${rgb[0]} ${rgb[1]} ${rgb[2]} rg 1 0 0 1 ${x} ${posY.toFixed(1)} Tm (`;
      const suffix = `) Tj ET\n`;
      const b = new Uint8Array(prefix.length + textBytes.length + suffix.length);
      for (let i = 0; i < prefix.length; i++) b[i] = prefix.charCodeAt(i);
      for (let i = 0; i < textBytes.length; i++) b[prefix.length + i] = textBytes[i];
      for (let i = 0; i < suffix.length; i++) b[prefix.length + textBytes.length + i] = suffix.charCodeAt(i);
      cmds.push(b);
    };
    const pushAsciiCmd = (s) => cmds.push(strToAsciiBytes(s));
    const skuCode = (product.id || 'ONFIRE').toUpperCase();
    const startPage = (isFirst = false) => {
      cmds = [];
      pushAsciiCmd('0.86 0.15 0.15 rg 36 814 523 3.5 re f\n');
      if (logoImg) {
        pushAsciiCmd(`q 30 0 0 30 36 774 cm /ImLogo Do Q\n`);
      }
      const brandTextX = logoImg ? 73 : 36;
      pushPdfText(brandTextX, 791, 'ON', 'F2', 13, [0.05, 0.07, 0.10]);
      pushPdfText(brandTextX + 21, 791, 'FIRE', 'F2', 13, [0.86, 0.15, 0.15]);
      pushPdfText(brandTextX, 779, 'PROTECT  |  SISTEMAS CONTRA INCENDIOS', 'F1', 7.2, [0.42, 0.46, 0.52]);
      pushAsciiCmd('0.96 0.97 0.98 rg 388 773 171 33 re f\n');
      pushAsciiCmd('0.86 0.88 0.91 RG 0.6 w 388 773 171 33 re S\n');
      pushPdfText(396, 794, 'FICHA T\u00c9CNICA OFICIAL', 'F2', 8, [0.06, 0.08, 0.11]);
      pushPdfText(396, 781, `REF: ${skuCode}`, 'F2', 8.5, [0.86, 0.15, 0.15]);
      pushAsciiCmd('0.84 0.87 0.90 RG 0.8 w 36 765 m 559 765 l S\n');
      y = isFirst ? 746 : 744;
    };
    const ensureSpace = (needed) => {
      if (y - needed < 66) {
        pagesCmds.push(cmds);
        startPage(false);
      }
    };
    const drawSectionHeader = (label) => {
      ensureSpace(32);
      pushAsciiCmd(`0.86 0.15 0.15 rg 36 ${(y - 1).toFixed(1)} 3 10 re f\n`);
      pushPdfText(44, y, label, 'F2', 9.5, [0.05, 0.07, 0.10]);
      y -= 7;
      pushAsciiCmd(`0.85 0.88 0.91 RG 0.7 w 36 ${y.toFixed(1)} m 559 ${y.toFixed(1)} l S\n`);
      y -= 14;
    };
    startPage(true);
    const imgBoxW = 148;
    const imgBoxH = 116;
    const heroTopY = y + 8;
    if (prodImg) {
      pushAsciiCmd(`0.96 0.965 0.975 rg 36 ${(heroTopY - imgBoxH).toFixed(1)} ${imgBoxW} ${imgBoxH} re f\n`);
      pushAsciiCmd(`0.86 0.88 0.91 RG 0.6 w 36 ${(heroTopY - imgBoxH).toFixed(1)} ${imgBoxW} ${imgBoxH} re S\n`);
      pushAsciiCmd(`q ${(imgBoxW - 12)} 0 0 ${(imgBoxH - 12)} 42 ${(heroTopY - imgBoxH + 6).toFixed(1)} cm /ImProd Do Q\n`);
    }
    const infoX = prodImg ? 200 : 36;
    const titleMaxChars = prodImg ? 42 : 60;
    const descMaxChars = prodImg ? 64 : 94;
    let rightY = y;
    pushPdfText(infoX, rightY, `${(product.brand || 'OnFire').toUpperCase()}  |  ${product.categoryName || product.category || ''}`, 'F2', 8.5, [0.86, 0.15, 0.15]);
    rightY -= 18;
    const titleLines = wrapText(product.name || '', titleMaxChars);
    for (const tl of titleLines) {
      pushPdfText(infoX, rightY, tl, 'F2', 14.5, [0.05, 0.07, 0.10]);
      rightY -= 18;
    }
    rightY -= 2;
    const desc = product.description || product.shortDescription || '';
    if (desc) {
      const descLines = wrapText(desc, descMaxChars);
      for (const dl of descLines) {
        pushPdfText(infoX, rightY, dl, 'F1', 8.8, [0.28, 0.32, 0.38]);
        rightY -= 12.2;
      }
    }
    rightY -= 6;
    const certSpec = (product.specifications || []).find(s => /norma|aprobaci|certific/i.test(s.label || ''));
    const techSummary = certSpec
      ? `Fabricante: ${product.brand || 'OnFire'}   |   ${certSpec.label}: ${certSpec.value}`
      : `Fabricante: ${product.brand || 'OnFire'}   |   L\u00ednea: ${product.categoryName || product.category || ''}`;
    const boxW = prodImg ? (559 - infoX) : 523;
    const summaryLines = wrapText(techSummary, 66);
    const boxH = summaryLines.length * 11 + 8;
    pushAsciiCmd(`0.95 0.96 0.98 rg ${infoX} ${(rightY - boxH + 12).toFixed(1)} ${boxW} ${boxH.toFixed(1)} re f\n`);
    pushAsciiCmd(`0.86 0.88 0.91 RG 0.5 w ${infoX} ${(rightY - boxH + 12).toFixed(1)} ${boxW} ${boxH.toFixed(1)} re S\n`);
    for (const sl of summaryLines) {
      pushPdfText(infoX + 8, rightY, sl, 'F2', 7.8, [0.15, 0.20, 0.28]);
      rightY -= 11;
    }
    rightY -= 6;
    y = Math.min(heroTopY - imgBoxH - 22, rightY - 10);
    const features = product.features || [];
    if (features.length > 0) {
      drawSectionHeader('CARACTER\u00cdSTICAS PRINCIPALES');
      for (let i = 0; i < features.length; i += 2) {
        const leftLines = wrapText(features[i], 43);
        const rightLines = features[i + 1] ? wrapText(features[i + 1], 43) : [];
        const blockLines = Math.max(leftLines.length, rightLines.length);
        const blockH = blockLines * 11.5 + 5;
        ensureSpace(blockH);
        pushAsciiCmd(`0.86 0.15 0.15 rg 38 ${(y + 1.5).toFixed(1)} 3.5 3.5 re f\n`);
        let ly = y;
        for (const ll of leftLines) {
          pushPdfText(47, ly, ll, 'F1', 8.5, [0.20, 0.24, 0.30]);
          ly -= 11.5;
        }
        if (rightLines.length > 0) {
          pushAsciiCmd(`0.86 0.15 0.15 rg 304 ${(y + 1.5).toFixed(1)} 3.5 3.5 re f\n`);
          let ry = y;
          for (const rl of rightLines) {
            pushPdfText(313, ry, rl, 'F1', 8.5, [0.20, 0.24, 0.30]);
            ry -= 11.5;
          }
        }
        y -= blockH;
      }
      y -= 10;
    }
    const specifications = product.specifications || [];
    if (specifications.length > 0) {
      drawSectionHeader('ESPECIFICACIONES T\u00c9CNICAS CERTIFICADAS');
      ensureSpace(36);
      pushAsciiCmd(`0.07 0.09 0.13 rg 36 ${(y - 6).toFixed(1)} 523 18 re f\n`);
      pushPdfText(44, y, 'PAR\u00c1METRO', 'F2', 8, [1, 1, 1]);
      pushPdfText(224, y, 'ESPECIFICACI\u00d3N', 'F2', 8, [1, 1, 1]);
      y -= 20;
      specifications.forEach((spec, idx) => {
        const labelLines = wrapText(spec.label || '', 30);
        const valLines = wrapText(spec.value || '', 58);
        const rowLines = Math.max(labelLines.length, valLines.length);
        const rowH = rowLines * 12 + 7;
        ensureSpace(rowH + 4);
        if (idx % 2 === 0) {
          pushAsciiCmd(`0.965 0.97 0.98 rg 36 ${(y - rowH + 9).toFixed(1)} 523 ${rowH.toFixed(1)} re f\n`);
        }
        let rowY = y;
        for (let r = 0; r < rowLines; r++) {
          if (labelLines[r]) pushPdfText(44, rowY, labelLines[r], 'F2', 8.3, [0.32, 0.37, 0.44]);
          if (valLines[r]) pushPdfText(224, rowY, valLines[r], 'F1', 8.5, [0.06, 0.08, 0.12]);
          rowY -= 12;
        }
        y -= rowH;
        pushAsciiCmd(`0.89 0.91 0.94 RG 0.4 w 36 ${(y + 9).toFixed(1)} m 559 ${(y + 9).toFixed(1)} l S\n`);
      });
      y -= 10;
    }
    const applications = product.applications || [];
    if (applications.length > 0) {
      drawSectionHeader('APLICACIONES RECOMENDADAS');
      for (const app of applications) {
        const aLines = wrapText(app, 88);
        ensureSpace(aLines.length * 12 + 4);
        pushAsciiCmd(`0.07 0.09 0.13 rg 38 ${(y + 1.5).toFixed(1)} 3 3 re f\n`);
        for (const al of aLines) {
          pushPdfText(47, y, al, 'F1', 8.5, [0.20, 0.24, 0.30]);
          y -= 12;
        }
      }
    }
    pagesCmds.push(cmds);
    const totalPages = pagesCmds.length;
    const finalizedStreams = pagesCmds.map((pageArr, pIdx) => {
      const fCmds = [...pageArr];
      fCmds.push(strToAsciiBytes('0.86 0.88 0.91 RG 0.6 w 36 48 m 559 48 l S\n'));
      const leftFooter = `OnFire Protect Ecuador  |  ${ONFIRE_DATA.company.location}  |  ${ONFIRE_DATA.company.email}  |  ${ONFIRE_DATA.company.phone}`;
      const rightFooter = `P\u00e1g. ${pIdx + 1} de ${totalPages}`;
      const buildFooterText = (x, py, txt, f, sz) => {
        const tb = toWinAnsiBytes(txt);
        const pre = `BT /${f} ${sz} Tf 0.45 0.48 0.54 rg 1 0 0 1 ${x} ${py} Tm (`;
        const suf = `) Tj ET\n`;
        const b = new Uint8Array(pre.length + tb.length + suf.length);
        for (let i = 0; i < pre.length; i++) b[i] = pre.charCodeAt(i);
        for (let i = 0; i < tb.length; i++) b[pre.length + i] = tb[i];
        for (let i = 0; i < suf.length; i++) b[pre.length + tb.length + i] = suf.charCodeAt(i);
        return b;
      };
      fCmds.push(buildFooterText(36, 35, leftFooter, 'F1', 7.3));
      fCmds.push(buildFooterText(522, 35, rightFooter, 'F1', 7.3));
      return concatBytes(fCmds);
    });
    const objects = [];
    objects.push(strToAsciiBytes(`1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`));
    let nextObj = 5;
    let logoObjNum = null;
    let prodObjNum = null;
    if (logoImg) { logoObjNum = nextObj++; }
    if (prodImg) { prodObjNum = nextObj++; }
    const pageObjNums = [];
    for (let i = 0; i < finalizedStreams.length; i++) {
      pageObjNums.push(nextObj);
      nextObj += 2;
    }
    objects.push(strToAsciiBytes(`2 0 obj\n<< /Type /Pages /Kids [${pageObjNums.map(n => `${n} 0 R`).join(' ')}] /Count ${pageObjNums.length} >>\nendobj\n`));
    objects.push(strToAsciiBytes(`3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n`));
    objects.push(strToAsciiBytes(`4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n`));
    if (logoImg) {
      objects.push(concatBytes([
        strToAsciiBytes(`${logoObjNum} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${logoImg.width} /Height ${logoImg.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${logoImg.bytes.length} >>\nstream\n`),
        logoImg.bytes,
        strToAsciiBytes(`\nendstream\nendobj\n`)
      ]));
    }
    if (prodImg) {
      objects.push(concatBytes([
        strToAsciiBytes(`${prodObjNum} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${prodImg.width} /Height ${prodImg.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${prodImg.bytes.length} >>\nstream\n`),
        prodImg.bytes,
        strToAsciiBytes(`\nendstream\nendobj\n`)
      ]));
    }
    const xObjectEntries = [];
    if (logoObjNum) xObjectEntries.push(`/ImLogo ${logoObjNum} 0 R`);
    if (prodObjNum) xObjectEntries.push(`/ImProd ${prodObjNum} 0 R`);
    const xObjectDict = xObjectEntries.length ? `/XObject << ${xObjectEntries.join(' ')} >>` : '';
    for (let i = 0; i < finalizedStreams.length; i++) {
      const pNum = pageObjNums[i];
      const cNum = pNum + 1;
      const streamBytes = finalizedStreams[i];
      objects.push(strToAsciiBytes(`${pNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> ${xObjectDict} >> /Contents ${cNum} 0 R >>\nendobj\n`));
      objects.push(concatBytes([
        strToAsciiBytes(`${cNum} 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n`),
        streamBytes,
        strToAsciiBytes(`endstream\nendobj\n`)
      ]));
    }
    const header = strToAsciiBytes('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    const chunks = [header];
    const offsets = [0];
    let byteOffset = header.length;
    for (const objBytes of objects) {
      offsets.push(byteOffset);
      chunks.push(objBytes);
      byteOffset += objBytes.length;
    }
    const xrefStart = byteOffset;
    let xref = `xref\n0 ${offsets.length}\n0000000000 65535 f \n`;
    for (let i = 1; i < offsets.length; i++) {
      xref += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
    }
    xref += `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
    chunks.push(strToAsciiBytes(xref));
    return new Blob(chunks, { type: 'application/pdf' });
  },
  async downloadTechSheetPdf(product) {
    if (!product) return;
    if (product.datasheetUrl && (product.datasheetUrl.startsWith('uploads/') || product.datasheetUrl.startsWith('http'))) {
      const a = document.createElement('a');
      a.href = product.datasheetUrl;
      a.download = `Ficha-Tecnica-${(product.id || 'onfire').toUpperCase()}.pdf`;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }
    const blob = await this.buildTechSheetPdfBlob(product);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Ficha-Tecnica-${(product.id || 'onfire').toUpperCase()}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast.show({
      title: 'Ficha técnica descargada',
      message: `Se descargó Ficha-Tecnica-${(product.id || 'onfire').toUpperCase()}.pdf`,
      type: 'success'
    });
  },
  openTechSheet(product) {
    if (!product) return;
    const modalId = 'modal-tech-sheet';
    let container = document.getElementById(modalId);
    if (!container) {
      container = document.createElement('div');
      container.id = modalId;
      document.body.appendChild(container);
    }
    const features = product.features || [];
    const specifications = product.specifications || [];
    const applications = product.applications || [];
    container.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-neutral-950/60 backdrop-blur-sm transition-opacity duration-300';
    container.innerHTML = `
      <div class="relative w-full max-w-3xl max-h-[90vh] bg-white border border-neutral-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200 text-neutral-900">
        <!-- Sheet Header Bar -->
        <div id="tech-sheet-modal-bar" class="p-4 sm:px-6 bg-white border-b border-neutral-200 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-red-50 text-red-600 border border-red-200 flex items-center justify-center font-black">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
            </div>
            <div>
              <h3 class="text-sm sm:text-base font-bold text-neutral-900">Ficha Técnica Oficial · ${store.escapeHtml(product.brand)}</h3>
              <p class="text-[11px] text-neutral-500">Documento técnico de especificaciones · OnFire Guayaquil</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" id="tech-sheet-download-btn" class="px-3.5 py-1.5 rounded-lg bg-neutral-900 hover:bg-red-600 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
              <span>Descargar PDF</span>
            </button>
            <button type="button" id="tech-sheet-print-btn" class="px-3 py-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-xs font-semibold text-neutral-700 hover:text-neutral-900 border border-neutral-200 flex items-center gap-1.5 transition-colors cursor-pointer">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4H7v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
              <span>Imprimir</span>
            </button>
            <button type="button" id="tech-sheet-close-btn" class="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
        </div>
        <!-- Sheet Content Body -->
        <div id="printable-tech-sheet" class="p-6 sm:p-8 overflow-y-auto space-y-5 text-neutral-700 text-xs sm:text-sm bg-white border-t-[3px] border-red-600">
          <div class="flex items-start justify-between pb-4 border-b border-neutral-200 gap-4">
            <div class="flex items-center gap-3">
              <img src="assets/images/logo-emblem.png" alt="OnFire Protect" class="w-9 h-9 object-contain shrink-0" />
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-lg font-black text-neutral-950 tracking-tight">ON <span class="text-red-600">FIRE</span></span>
                  <span class="text-[9px] uppercase font-bold tracking-[0.2em] text-neutral-500">PROTECT</span>
                </div>
                <p class="text-[11px] text-neutral-500">Sistemas Contra Incendios · Guayaquil, Ecuador</p>
              </div>
            </div>
            <div class="px-3 py-2 rounded-lg bg-[#f8fafc] border border-neutral-200 text-right shrink-0">
              <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block">Ficha Técnica Oficial</span>
              <span class="text-xs font-mono font-bold text-red-600 block">${store.escapeHtml((product.id || '').toUpperCase())}</span>
            </div>
          </div>
          <div class="print-hero-row grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div class="md:col-span-1 flex justify-center bg-[#f4f5f7] p-6 rounded-xl border border-neutral-200">
              <img src="${store.safeUrl(product.thumbnail, 'assets/images/prod-dod-220.svg')}" alt="${store.escapeHtml(product.name)}" class="max-h-40 w-auto object-contain" />
            </div>
            <div class="md:col-span-2 space-y-2.5">
              <div class="flex items-center gap-2 text-xs">
                <span class="font-bold text-red-600 uppercase">${store.escapeHtml(product.brand)}</span>
                <span class="text-neutral-300">|</span>
                <span class="text-neutral-500 font-medium">${store.escapeHtml(product.categoryName || product.category)}</span>
              </div>
              <h2 class="text-lg sm:text-xl font-black text-neutral-950 leading-tight">${store.escapeHtml(product.name)}</h2>
              <p class="text-neutral-600 text-xs sm:text-sm leading-relaxed">${store.escapeHtml(product.description)}</p>
            </div>
          </div>
          ${features.length > 0 ? `
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-neutral-900 pb-1.5 mb-3 border-b border-neutral-200 flex items-center gap-2">
                <span class="w-1 h-3.5 bg-red-600 inline-block"></span>
                Características Principales
              </h4>
              <ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
                ${features.map(f => `
                  <li class="flex items-start gap-2.5 py-0.5">
                    <span class="w-1.5 h-1.5 bg-red-600 mt-1.5 shrink-0 inline-block"></span>
                    <span class="text-neutral-700 leading-snug">${store.escapeHtml(f)}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : ''}
          ${specifications.length > 0 ? `
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-neutral-900 pb-1.5 mb-3 border-b border-neutral-200 flex items-center gap-2">
                <span class="w-1 h-3.5 bg-red-600 inline-block"></span>
                Especificaciones Técnicas Certificadas
              </h4>
              <div class="overflow-x-auto rounded-lg border border-neutral-200 bg-white">
                <table class="w-full text-left text-xs">
                  <thead>
                    <tr class="bg-neutral-950 text-white">
                      <th class="py-2 px-4 font-semibold uppercase tracking-wider text-[11px] w-1/3">Parámetro</th>
                      <th class="py-2 px-4 font-semibold uppercase tracking-wider text-[11px]">Especificación</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${specifications.map((spec, i) => `
                      <tr class="${i % 2 === 0 ? 'bg-[#f8fafc]' : 'bg-white'} border-b border-neutral-100 last:border-0">
                        <td class="py-2.5 px-4 font-semibold text-neutral-500">${store.escapeHtml(spec.label)}</td>
                        <td class="py-2.5 px-4 text-neutral-900 font-medium">${store.escapeHtml(spec.value)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          ` : ''}
          ${applications.length > 0 ? `
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-neutral-900 pb-1.5 mb-2.5 border-b border-neutral-200 flex items-center gap-2">
                <span class="w-1 h-3.5 bg-neutral-900 inline-block"></span>
                Aplicaciones Recomendadas
              </h4>
              <ul class="space-y-1.5 text-xs text-neutral-700">
                ${applications.map(app => `
                  <li class="flex items-start gap-2.5">
                    <span class="w-1.5 h-1.5 bg-neutral-800 mt-1.5 shrink-0 inline-block"></span>
                    <span>${store.escapeHtml(app)}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : ''}
          <div class="pt-4 border-t border-neutral-200 flex flex-col sm:flex-row items-start sm:items-center justify-between text-[11px] text-neutral-500 gap-2">
            <span>OnFire Protect Ecuador · ${store.escapeHtml(ONFIRE_DATA.company.location)}</span>
            <span>${store.escapeHtml(ONFIRE_DATA.company.email)} · ${store.escapeHtml(ONFIRE_DATA.company.phone)}</span>
          </div>
        </div>
      </div>
    `;
    document.getElementById('tech-sheet-close-btn').addEventListener('click', () => {
      container.remove();
    });
    container.addEventListener('click', (e) => {
      if (e.target === container) container.remove();
    });
    document.getElementById('tech-sheet-download-btn').addEventListener('click', () => {
      this.downloadTechSheetPdf(product);
    });
    document.getElementById('tech-sheet-print-btn').addEventListener('click', () => {
      window.print();
    });
  },
  openTrainingModal(training) {
    if (!training) return;
    const modalId = 'modal-training-reg';
    let container = document.getElementById(modalId);
    if (!container) {
      container = document.createElement('div');
      container.id = modalId;
      document.body.appendChild(container);
    }
    container.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-neutral-950/60 backdrop-blur-sm transition-opacity duration-300';
    container.innerHTML = `
      <div class="relative w-full max-w-lg max-h-[90vh] bg-white border border-neutral-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200 text-neutral-900">
        <!-- Header -->
        <div class="p-5 bg-white border-b border-neutral-200 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 border border-orange-200 flex items-center justify-center">
              <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 14.86L4.2 13.6 2 14.8V19c0 2.21 4.48 4 10 4s10-1.79 10-4v-4.2l-2.2-1.2-7.8 4.26z"/></svg>
            </div>
            <div>
              <h3 class="text-base font-bold text-neutral-900">Inscripción a Capacitación</h3>
              <p class="text-xs text-neutral-500">OnFire Capacitaciones y Webinars Técnicos</p>
            </div>
          </div>
          <button id="training-modal-close" class="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        <div id="training-modal-content" class="p-6 overflow-y-auto space-y-4">
          <div class="p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-1.5">
            <span class="text-[10px] font-bold uppercase tracking-wider text-orange-700 px-2 py-0.5 rounded bg-orange-50 border border-orange-200 inline-block">
              ${store.escapeHtml(training.status)}
            </span>
            <h4 class="text-sm font-bold text-neutral-900 leading-snug">${store.escapeHtml(training.title)}</h4>
            <div class="flex flex-wrap items-center gap-3 text-xs text-neutral-500 pt-1">
              <span>📅 ${store.escapeHtml(training.date)}</span>
              <span>⏰ ${store.escapeHtml(training.time)}</span>
              <span>📍 ${store.escapeHtml(training.modality)}</span>
              ${(training.instructor || training.speaker) ? `<span>👨‍🏫 ${store.escapeHtml(training.instructor || training.speaker)}</span>` : ''}
            </div>
          </div>
          ${training.formUrl ? `
            <a href="${store.safeUrl(training.formUrl, '#')}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-red-50/70 hover:bg-red-50 border border-red-200/80 text-xs text-red-700 font-semibold transition-colors">
              <span>También puedes registrarte en el formulario oficial de Google Forms</span>
              <span>↗</span>
            </a>
          ` : ''}
          <form id="training-reg-form" class="space-y-3.5" novalidate>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Nombre *</label>
                <input type="text" name="firstName" maxlength="60" required placeholder="Ej. Carlos" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
                <p data-tr-err="firstName" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
              </div>
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Apellido *</label>
                <input type="text" name="lastName" maxlength="60" required placeholder="Ej. Morales" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
                <p data-tr-err="lastName" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Empresa / Institución</label>
                <input type="text" name="company" maxlength="120" placeholder="Ej. ElectroSeguridad Cía. Ltda." class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
                <p data-tr-err="company" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
              </div>
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Cargo *</label>
                <input type="text" name="role" maxlength="80" required placeholder="Ej. Ingeniero de Proyectos" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
                <p data-tr-err="role" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Correo Electrónico *</label>
                <input type="email" name="email" maxlength="190" required placeholder="carlos@empresa.ec" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
                <p data-tr-err="email" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
              </div>
              <div>
                <label class="block text-xs font-semibold text-neutral-700 mb-1">Teléfono / WhatsApp *</label>
                <input type="tel" name="phone" maxlength="20" required placeholder="0987654321" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500" />
                <p data-tr-err="phone" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold text-neutral-700 mb-1">¿Tiene experiencia previa con sistemas de detección y alarma contra incendios? *</label>
              <select name="experience" required class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500">
                <option value="Sí">Sí, trabajo con sistemas contra incendios</option>
                <option value="Poca">Poca experiencia / estoy iniciando</option>
                <option value="No">No tengo experiencia previa</option>
              </select>
            </div>
            <div class="pt-2">
              <button type="submit" class="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-md shadow-red-600/20 flex items-center justify-center gap-2 transition-all">
                <span>Registrar inscripción</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </button>
              <p class="text-[10px] text-center text-neutral-400 mt-2">
                Recibirás la confirmación y detalles de acceso en tu correo electrónico.
              </p>
            </div>
          </form>
        </div>
      </div>
    `;
    const closeBtn = document.getElementById('training-modal-close');
    closeBtn.addEventListener('click', () => container.remove());
    container.addEventListener('click', (e) => {
      if (e.target === container) container.remove();
    });
    const form = document.getElementById('training-reg-form');
    const trSubmitBtn = form.querySelector('button[type="submit"]');
    const originalTrBtnHtml = trSubmitBtn ? trSubmitBtn.innerHTML : 'Registrar inscripción';
    const setTrErr = (name, msg = '') => {
      const inp = form.querySelector(`[name="${name}"]`);
      const err = form.querySelector(`[data-tr-err="${name}"]`);
      if (inp) {
        inp.classList.remove('border-neutral-200', 'border-red-500');
        inp.classList.add(msg ? 'border-red-500' : 'border-neutral-200');
      }
      if (err) {
        err.textContent = msg;
        err.classList.toggle('hidden', !msg);
      }
    };
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const rFirst = authValidators.validatePersonName(formData.get('firstName'), 'Nombre');
      const rLast = authValidators.validatePersonName(formData.get('lastName'), 'Apellido');
      const rCompany = authValidators.validateCompany(formData.get('company'));
      const rRole = authValidators.validateRequiredText(formData.get('role'), 'tu cargo o especialidad', 2, 80);
      const rEmail = authValidators.validateEmail(formData.get('email'), { allowDisposable: false });
      const rPhone = authValidators.validatePhone(formData.get('phone'));
      const pairs = [['firstName', rFirst], ['lastName', rLast], ['company', rCompany], ['role', rRole], ['email', rEmail], ['phone', rPhone]];
      let firstBad = null;
      pairs.forEach(([k, res]) => {
        setTrErr(k, res.valid ? '' : res.message);
        if (!res.valid && !firstBad) firstBad = k;
      });
      if (firstBad) {
        form.querySelector(`[name="${firstBad}"]`)?.focus();
        return;
      }
      const regCode = 'INS-2026-' + Math.floor(1000 + Math.random() * 9000);
      const exp = String(formData.get('experience') || '').trim();
      const combinedRole = exp ? `${rRole.value} (Exp: ${exp})`.slice(0, 120) : rRole.value.slice(0, 120);
      const leadData = {
        code: regCode,
        trainingId: training.id,
        trainingTitle: training.title,
        firstName: rFirst.value,
        lastName: rLast.value,
        company: rCompany.value || 'Particular',
        role: combinedRole,
        experience: exp,
        email: rEmail.value,
        phone: rPhone.value,
        dateSubmitted: new Date().toISOString()
      };
      if (trSubmitBtn) {
        trSubmitBtn.disabled = true;
        trSubmitBtn.textContent = 'Registrando cupo...';
      }
      if (window.store && typeof window.store.registerTraining === 'function') {
        try {
          const regRes = await window.store.registerTraining(leadData);
          if (regRes && regRes.success === false) {
            if (regRes.field) setTrErr(regRes.field, regRes.message || regRes.error);
            toast.show({
              title: 'No se pudo inscribir',
              message: regRes.message || regRes.error || 'Verifica los datos ingresados.',
              type: 'error'
            });
            if (trSubmitBtn) {
              trSubmitBtn.disabled = false;
              trSubmitBtn.innerHTML = originalTrBtnHtml;
            }
            return;
          }
        } catch (err) {
          toast.show({
            title: 'No se pudo inscribir',
            message: err.message || 'Ocurrió un problema al registrar tu cupo.',
            type: 'error'
          });
          if (trSubmitBtn) {
            trSubmitBtn.disabled = false;
            trSubmitBtn.innerHTML = originalTrBtnHtml;
          }
          return;
        }
      }
      const content = document.getElementById('training-modal-content');
      content.innerHTML = `
        <div class="text-center py-6 space-y-4">
          <div class="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto">
            <svg class="w-8 h-8 fill-none stroke-current" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <div>
            <span class="text-xs font-mono font-bold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              Inscripción #${regCode}
            </span>
            <h3 class="text-xl font-black text-neutral-900 mt-3">¡Inscripción Registrada!</h3>
            <p class="text-xs text-neutral-600 max-w-sm mx-auto mt-1 leading-relaxed">
              Gracias por registrarte, <strong>${store.escapeHtml(leadData.firstName)} ${store.escapeHtml(leadData.lastName)}</strong>. Hemos reservado tu cupo para la capacitación técnica de OnFire.
            </p>
          </div>
          <div class="p-4 rounded-xl bg-[#f8fafc] border border-neutral-200 text-left text-xs space-y-2 max-w-md mx-auto">
            <div class="flex justify-between border-b border-neutral-200 pb-2">
              <span class="text-neutral-500">Actividad:</span>
              <span class="text-neutral-900 font-semibold text-right">${store.escapeHtml(training.title)}</span>
            </div>
            <div class="flex justify-between border-b border-neutral-200 pb-2">
              <span class="text-neutral-500">Fecha y Hora:</span>
              <span class="text-neutral-800">${store.escapeHtml(training.date)} · ${store.escapeHtml(training.time)}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-neutral-500">Modalidad:</span>
              <span class="text-neutral-800">${store.escapeHtml(training.modality)}</span>
            </div>
          </div>
          <div class="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
            <button id="training-done-btn" class="px-5 py-2.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-800 font-semibold text-xs transition-colors">
              Cerrar ventana
            </button>
            <a href="https://wa.me/${ONFIRE_DATA.company.phoneClean}?text=${encodeURIComponent(`Hola OnFire, me acabo de registrar a la capacitación "${training.title}" con el código ${regCode}.`)}" target="_blank" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5">
              <span>Confirmar por WhatsApp</span>
            </a>
          </div>
        </div>
      `;
      document.getElementById('training-done-btn').addEventListener('click', () => container.remove());
      toast.show({
        title: 'Inscripción Confirmada',
        message: `Tu cupo para "${training.title}" está reservado exitosamente.`,
        type: 'success'
      });
    });
  },
  openCartDrawer() {
    const drawerId = 'cart-quick-drawer';
    let container = document.getElementById(drawerId);
    if (!container) {
      container = document.createElement('div');
      container.id = drawerId;
      document.body.appendChild(container);
    }
    const state = cartStore.getState();
    const items = state.items;
    container.className = 'fixed inset-0 z-50 flex justify-end bg-neutral-950/50 backdrop-blur-sm transition-opacity duration-300';
    container.innerHTML = `
      <div class="relative w-full max-w-md h-full bg-[#eef1f6] border-l border-neutral-200 shadow-2xl flex flex-col transform transition-transform duration-300 ease-out translate-x-0 text-neutral-900">
        <!-- Drawer Header -->
        <div class="p-4 sm:p-5 bg-white border-b border-neutral-200 flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-red-50 text-red-600 border border-red-200 flex items-center justify-center">
              <svg class="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
            </div>
            <div>
              <h3 class="text-sm font-black text-neutral-900">Carrito de Compra</h3>
              <p class="text-[11px] text-neutral-500">${state.count} ${state.count === 1 ? 'producto' : 'productos'} seleccionados</p>
            </div>
          </div>
          <button id="cart-drawer-close" class="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        <!-- Items List -->
        <div class="flex-1 overflow-y-auto p-4 space-y-3">
          ${items.length === 0 ? `
            <div class="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div class="w-16 h-16 rounded-2xl bg-white border border-neutral-200 flex items-center justify-center text-neutral-400 shadow-xs">
                <svg class="w-8 h-8 fill-none stroke-current" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              </div>
              <p class="text-sm font-bold text-neutral-900">Tu carrito está vacío</p>
              <p class="text-xs text-neutral-500 max-w-xs">Explora nuestro catálogo de equipos y tecnología contra incendios con compra directa.</p>
              <a href="#/productos" id="drawer-browse-btn" class="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition-colors shadow-sm">
                Ver Catálogo de Productos
              </a>
            </div>
          ` : items.map(item => `
            <div class="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
              <div class="w-16 h-16 rounded-xl bg-[#f4f5f7] p-1.5 flex items-center justify-center flex-shrink-0">
                <img src="${store.safeUrl(item.thumbnail, 'assets/images/prod-dod-220.svg')}" alt="${store.escapeHtml(item.name)}" class="w-full h-full object-contain" />
              </div>
              <div class="flex-1 min-w-0">
                <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">${store.escapeHtml(item.brand)}</span>
                <h4 class="text-xs font-bold text-neutral-900 truncate">${store.escapeHtml(item.name)}</h4>
                <div class="text-xs text-red-600 font-extrabold mt-0.5">$${Number(item.price).toFixed(2)} USD</div>
                <div class="flex items-center gap-2 mt-2">
                  <div class="flex items-center border border-neutral-200 rounded-lg overflow-hidden bg-[#f8fafc]">
                    <button class="drawer-qty-dec px-2.5 py-0.5 text-xs text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/60 font-bold" data-id="${store.escapeHtml(item.id)}">-</button>
                    <span class="px-2.5 py-0.5 text-xs text-neutral-900 font-bold">${item.quantity}</span>
                    <button class="drawer-qty-inc px-2.5 py-0.5 text-xs text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/60 font-bold" data-id="${store.escapeHtml(item.id)}">+</button>
                  </div>
                  <button class="drawer-remove-item text-[11px] font-medium text-neutral-400 hover:text-red-600 transition-colors ml-auto" data-id="${store.escapeHtml(item.id)}">
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        <!-- Drawer Footer Summary -->
        ${items.length > 0 ? `
          <div class="p-4 sm:p-5 bg-white border-t border-neutral-200 space-y-3.5">
            <div class="space-y-1.5 text-xs">
              <div class="flex justify-between text-neutral-500">
                <span>Subtotal:</span>
                <span class="text-neutral-900 font-semibold">$${state.subtotal.toFixed(2)} USD</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Entrega estimada:</span>
                <span class="text-emerald-600 font-semibold">${state.shipping === 0 ? 'Gratis' : '$' + state.shipping.toFixed(2) + ' USD'}</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>IVA (15% Ecuador):</span>
                <span class="text-neutral-900 font-semibold">$${state.taxes.toFixed(2)} USD</span>
              </div>
              <div class="flex justify-between text-sm font-bold text-neutral-900 pt-2.5 border-t border-neutral-100">
                <span>Total estimado:</span>
                <span class="text-red-600 text-base font-black">$${state.total.toFixed(2)} USD</span>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2.5 pt-1">
              <a href="#/carrito" id="drawer-view-cart-btn" class="py-2.5 px-3 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-800 font-bold text-xs text-center border border-neutral-200 transition-colors">
                Ver Carrito
              </a>
              <a href="#/checkout" id="drawer-checkout-btn" class="py-2.5 px-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs text-center shadow-md shadow-red-600/20 transition-all">
                Finalizar Compra
              </a>
            </div>
          </div>
        ` : ''}
      </div>
    `;
    const closeBtn = document.getElementById('cart-drawer-close');
    closeBtn.addEventListener('click', () => container.remove());
    container.addEventListener('click', (e) => {
      if (e.target === container) container.remove();
    });
    container.querySelectorAll('.drawer-qty-dec').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const itm = items.find(i => i.id === id);
        if (itm) {
          cartStore.updateQuantity(id, itm.quantity - 1);
          this.openCartDrawer();
        }
      });
    });
    container.querySelectorAll('.drawer-qty-inc').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const itm = items.find(i => i.id === id);
        if (itm) {
          cartStore.updateQuantity(id, itm.quantity + 1);
          this.openCartDrawer();
        }
      });
    });
    container.querySelectorAll('.drawer-remove-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        cartStore.removeItem(id);
        this.openCartDrawer();
      });
    });
    const viewCartBtn = document.getElementById('drawer-view-cart-btn');
    if (viewCartBtn) viewCartBtn.addEventListener('click', () => container.remove());
    const checkoutBtn = document.getElementById('drawer-checkout-btn');
    if (checkoutBtn) checkoutBtn.addEventListener('click', () => container.remove());
    const browseBtn = document.getElementById('drawer-browse-btn');
    if (browseBtn) browseBtn.addEventListener('click', () => container.remove());
  },
  openSearchModal(initialQuery = '') {
    const modalId = 'modal-quick-search';
    let container = document.getElementById(modalId);
    if (!container) {
      container = document.createElement('div');
      container.id = modalId;
      document.body.appendChild(container);
    }
    container.className = 'fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-neutral-950/60 backdrop-blur-sm transition-opacity duration-300';
    container.innerHTML = `
      <div class="relative w-full max-w-xl bg-white border border-neutral-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200 text-neutral-900">
        <div class="p-4 bg-[#f8fafc] border-b border-neutral-200 flex items-center gap-3">
          <svg class="w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          <input type="text" id="quick-search-input" value="${store.escapeHtml(initialQuery)}" placeholder="Buscar por modelo, marca o norma (Bosch, Jade Bird, DOD-220, DSPA, EN 54)..." autofocus class="flex-1 bg-transparent text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none" />
          <button id="quick-search-close" class="text-neutral-500 hover:text-neutral-900 p-1 rounded-lg hover:bg-neutral-200/70 text-xs font-semibold px-2">ESC</button>
        </div>
        <div id="quick-search-results" class="max-h-96 overflow-y-auto p-3 space-y-2 text-xs">
          <p class="text-neutral-400 text-center py-6">Escribe al menos 2 caracteres para buscar en el catálogo y soluciones...</p>
        </div>
      </div>
    `;
    const input = document.getElementById('quick-search-input');
    const resultsContainer = document.getElementById('quick-search-results');
    const closeBtn = document.getElementById('quick-search-close');
    closeBtn.addEventListener('click', () => container.remove());
    container.addEventListener('click', (e) => {
      if (e.target === container) container.remove();
    });
    const handleSearch = () => {
      const query = input.value.trim().toLowerCase();
      if (query.length < 2) {
        resultsContainer.innerHTML = `<p class="text-neutral-400 text-center py-6">Escribe al menos 2 caracteres para buscar en el catálogo y soluciones...</p>`;
        return;
      }
      const products = store.getProducts();
      const matchedProducts = products.filter(p =>
        (p.name || '').toLowerCase().includes(query) ||
        (p.brand || '').toLowerCase().includes(query) ||
        (p.categoryName || p.category || '').toLowerCase().includes(query) ||
        (p.compatibleWith || '').toLowerCase().includes(query) ||
        (p.shortDescription || p.shortDesc || p.description || '').toLowerCase().includes(query) ||
        (Array.isArray(p.specifications) && p.specifications.some(s => String(s.value || '').toLowerCase().includes(query)))
      );
      const matchedSolutions = ONFIRE_DATA.solutions.filter(s =>
        s.title.toLowerCase().includes(query) ||
        s.summary.toLowerCase().includes(query)
      );
      if (matchedProducts.length === 0 && matchedSolutions.length === 0) {
        resultsContainer.innerHTML = `<p class="text-neutral-400 text-center py-6">No se encontraron resultados para "${store.escapeHtml(query)}". Intenta con "Detnov", "DSPA", "humo" o "central".</p>`;
        return;
      }
      resultsContainer.innerHTML = `
        ${matchedProducts.length > 0 ? `
          <div class="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-neutral-400">Productos (${matchedProducts.length})</div>
          ${matchedProducts.map(p => `
            <a href="#/producto/${store.escapeHtml(p.id)}" class="quick-search-item flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#f8fafc] transition-colors">
              <img src="${store.safeUrl(p.thumbnail, 'assets/images/prod-dod-220.svg')}" alt="${store.escapeHtml(p.name)}" class="w-10 h-10 object-contain p-1 rounded-lg bg-[#f4f5f7] border border-neutral-200" />
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2">
                  <span class="text-[10px] font-bold text-red-600">${store.escapeHtml(p.brand)}</span>
                  <span class="text-[10px] text-neutral-400">${store.escapeHtml(p.categoryName || p.category)}</span>
                </div>
                <div class="text-xs font-bold text-neutral-900 truncate">${store.escapeHtml(p.name)}</div>
              </div>
              <div class="text-right">
                <span class="text-xs font-bold ${p.price ? 'text-neutral-900' : 'text-orange-600'}">
                  ${p.price ? '$' + Number(p.price).toFixed(2) : 'Cotización'}
                </span>
              </div>
            </a>
          `).join('')}
        ` : ''}
        ${matchedSolutions.length > 0 ? `
          <div class="px-2 pt-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-neutral-400">Soluciones Especializadas (${matchedSolutions.length})</div>
          ${matchedSolutions.map(s => `
            <a href="#/soluciones" class="quick-search-item flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#f8fafc] transition-colors">
              <div class="w-10 h-10 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center text-red-600 font-bold">
                ⚡
              </div>
              <div class="flex-1 min-w-0">
                <div class="text-xs font-bold text-neutral-900 truncate">${store.escapeHtml(s.title)}</div>
                <div class="text-[11px] text-neutral-500 truncate">${store.escapeHtml(s.tagline)}</div>
              </div>
            </a>
          `).join('')}
        ` : ''}
      `;
      resultsContainer.querySelectorAll('.quick-search-item').forEach(link => {
        link.addEventListener('click', () => container.remove());
      });
    };
    input.addEventListener('input', handleSearch);
    if (initialQuery && initialQuery.trim().length >= 2) {
      handleSearch();
    }
    input.focus();
  },
  openInfoModal({ title, badge = 'Información Oficial', body = '' }) {
    const modalId = 'modal-legal-info';
    let container = document.getElementById(modalId);
    if (!container) {
      container = document.createElement('div');
      container.id = modalId;
      document.body.appendChild(container);
    }
    container.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-neutral-950/60 backdrop-blur-sm';
    container.innerHTML = `
      <div class="relative w-full max-w-md bg-white border border-neutral-200 rounded-2xl shadow-2xl overflow-hidden text-neutral-900">
        <div class="p-5 border-b border-neutral-200 flex items-center justify-between gap-3">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-widest text-red-600 block">${store.escapeHtml(badge)}</span>
            <h3 class="text-base font-extrabold text-neutral-900 mt-0.5">${store.escapeHtml(title)}</h3>
          </div>
          <button type="button" id="info-modal-close" class="w-9 h-9 rounded-lg flex items-center justify-center text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors" aria-label="Cerrar">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        <div class="p-6 space-y-4">
          <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">${store.escapeHtml(body)}</p>
          <div class="pt-2 flex justify-end">
            <button type="button" id="info-modal-ok" class="px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-bold text-xs transition-colors">
              Entendido
            </button>
          </div>
        </div>
      </div>
    `;
    const closeModal = () => container.remove();
    document.getElementById('info-modal-close')?.addEventListener('click', closeModal);
    document.getElementById('info-modal-ok')?.addEventListener('click', closeModal);
    container.addEventListener('click', (e) => {
      if (e.target === container) closeModal();
    });
  },
  openProductComparatorModal(products = [], onRemove = null) {
    if (!Array.isArray(products) || products.length === 0) return;
    const modalId = 'product-comparator-modal';
    let container = document.getElementById(modalId);
    if (!container) {
      container = document.createElement('div');
      container.id = modalId;
      document.body.appendChild(container);
    }
    const specLabels = [];
    products.forEach(p => {
      (p.specifications || []).forEach(s => {
        if (s && s.label && !specLabels.includes(s.label)) {
          specLabels.push(s.label);
        }
      });
    });
    container.className = 'fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-neutral-950/65 backdrop-blur-sm';
    container.innerHTML = `
      <div class="relative w-full max-w-5xl max-h-[90vh] bg-white border border-neutral-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-neutral-900">
        <div class="px-5 py-4 bg-[#07090e] text-white flex items-center justify-between gap-3">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-widest text-orange-400">Ingeniería OnFire</span>
            <h3 class="text-base sm:text-lg font-extrabold">Comparativa Técnica de Equipos (${products.length}/3)</h3>
          </div>
          <button type="button" id="cmp-modal-close" class="w-9 h-9 rounded-lg flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer" aria-label="Cerrar">✕</button>
        </div>
        <div class="flex-1 overflow-auto p-4 sm:p-6">
          <div class="min-w-[640px]">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="border-b border-neutral-200 align-top">
                  <th class="w-40 py-3 pr-4 text-[11px] font-bold uppercase tracking-wider text-neutral-400">Equipo</th>
                  ${products.map(p => `
                    <th class="py-3 px-3 w-1/3">
                      <div class="p-3 rounded-xl bg-[#f4f5f7] border border-neutral-200/80 space-y-2.5">
                        <div class="flex items-center justify-between gap-2">
                          <span class="text-[10px] font-bold uppercase text-neutral-500">${store.escapeHtml(p.brand)}</span>
                          <button type="button" class="cmp-remove-btn text-[10px] font-semibold text-neutral-400 hover:text-red-600 cursor-pointer" data-cmp-id="${p.id}">Quitar ✕</button>
                        </div>
                        <div class="h-24 flex items-center justify-center bg-white rounded-lg p-2">
                          <img src="${store.safeUrl(p.thumbnail, 'assets/images/prod-dod-220.svg')}" alt="${store.escapeHtml(p.name)}" class="max-h-20 w-auto object-contain" />
                        </div>
                        <a href="#/producto/${p.id}" class="cmp-link font-extrabold text-sm text-neutral-900 hover:text-red-600 block leading-snug">${store.escapeHtml(p.name)}</a>
                      </div>
                    </th>
                  `).join('')}
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-100">
                <tr>
                  <td class="py-3 pr-4 font-bold text-neutral-500">Categoría</td>
                  ${products.map(p => `<td class="py-3 px-3 font-medium text-neutral-800">${store.escapeHtml(p.categoryName || p.category)}</td>`).join('')}
                </tr>
                <tr>
                  <td class="py-3 pr-4 font-bold text-neutral-500">Modalidad / Precio</td>
                  ${products.map(p => `
                    <td class="py-3 px-3 font-extrabold ${p.type === 'direct_sale' ? 'text-neutral-950' : 'text-orange-600'}">
                      ${p.type === 'direct_sale' && p.price != null ? `$${Number(p.price).toFixed(2)} USD` : 'Bajo cotización técnica'}
                    </td>
                  `).join('')}
                </tr>
                <tr>
                  <td class="py-3 pr-4 font-bold text-neutral-500">Disponibilidad</td>
                  ${products.map(p => `<td class="py-3 px-3 text-neutral-700">${store.escapeHtml(p.availability || ((p.stock > 0 || p.inStock) ? 'Disponible' : 'Bajo pedido'))}</td>`).join('')}
                </tr>
                <tr>
                  <td class="py-3 pr-4 font-bold text-neutral-500 align-top">Resumen Técnico</td>
                  ${products.map(p => `<td class="py-3 px-3 text-neutral-600 leading-relaxed align-top">${store.escapeHtml(p.shortDescription || p.shortDesc || p.description || '—')}</td>`).join('')}
                </tr>
                ${specLabels.slice(0, 6).map(lbl => `
                  <tr>
                    <td class="py-2.5 pr-4 font-bold text-neutral-500 align-top">${store.escapeHtml(lbl)}</td>
                    ${products.map(p => {
                      const found = (p.specifications || []).find(s => s && s.label === lbl);
                      return `<td class="py-2.5 px-3 text-neutral-700 align-top">${found ? store.escapeHtml(found.value) : '—'}</td>`;
                    }).join('')}
                  </tr>
                `).join('')}
                <tr>
                  <td class="py-3 pr-4 font-bold text-neutral-500 align-top">Características Clave</td>
                  ${products.map(p => `
                    <td class="py-3 px-3 align-top">
                      <ul class="space-y-1 text-[11px] text-neutral-600">
                        ${(p.features || []).slice(0, 4).map(f => `<li>• ${store.escapeHtml(f)}</li>`).join('') || '<li>—</li>'}
                      </ul>
                    </td>
                  `).join('')}
                </tr>
                <tr>
                  <td class="py-4 pr-4 font-bold text-neutral-500">Acción</td>
                  ${products.map(p => `
                    <td class="py-4 px-3">
                      <div class="flex flex-col gap-2">
                        ${p.type === 'direct_sale' ? `
                          <button type="button" class="cmp-add-cart py-2 px-3 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-bold text-[11px] transition-colors cursor-pointer" data-id="${p.id}">Agregar al carrito</button>
                        ` : `
                          <a href="#/cotizacion?producto=${p.id}" class="cmp-link py-2 px-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-[11px] text-center">Solicitar cotización →</a>
                        `}
                        <a href="#/producto/${p.id}" class="cmp-link py-1.5 px-3 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 font-semibold text-[11px] text-center">Ver ficha completa</a>
                      </div>
                    </td>
                  `).join('')}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    const close = () => container.remove();
    document.getElementById('cmp-modal-close')?.addEventListener('click', close);
    container.addEventListener('click', (e) => { if (e.target === container) close(); });
    container.querySelectorAll('.cmp-link').forEach(a => a.addEventListener('click', close));
    container.querySelectorAll('.cmp-remove-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-cmp-id');
        const remaining = products.filter(p => p.id !== id);
        if (typeof onRemove === 'function') onRemove(id);
        if (remaining.length === 0) {
          close();
        } else {
          this.openProductComparatorModal(remaining, onRemove);
        }
      });
    });
    container.querySelectorAll('.cmp-add-cart').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const prod = products.find(p => p.id === id);
        if (prod) {
          cartStore.addItem(prod, 1);
          close();
          this.openCartDrawer();
        }
      });
    });
  }
};
// ==================== js/components/header.js ====================
/**
 * ONFIRE - HEADER CORPORATIVO STICKY
 * Navegación completa, buscador, contador reactivo de carrito, CTA cotización y menú responsive
 */
class HeaderComponent {
  constructor() {
    this.container = null;
    this.isScrolled = false;
    this.mobileOpen = false;
  }
  render(activeRoute = '/', overrideConfig = null) {
    const navItems = [
      { path: '/', label: 'Inicio' },
      { path: '/productos', label: 'Productos' },
      { path: '/soluciones', label: 'Soluciones' },
      { path: '/servicios', label: 'Servicios' },
      { path: '/capacitaciones', label: 'Capacitaciones' },
      { path: '/nosotros', label: 'Nosotros' },
      { path: '/contacto', label: 'Contacto' }
    ];
    const cartCount = cartStore.getCount();
    const config = (overrideConfig && overrideConfig.banner) ? overrideConfig : store.getSiteConfig();
    const user = store.getCurrentUser();
    return `
      <div id="top-nav-shell" class="fixed top-0 left-0 right-0 z-40">
        ${config.banner && config.banner.enabled ? `
          <div class="relative z-50 bg-gradient-to-r ${store.escapeHtml(config.banner.color || 'from-red-600 to-orange-600')} text-white text-[11px] py-1.5 px-4 text-center font-semibold tracking-wide leading-snug">
            <a href="${store.safeUrl(config.banner.link, '#/capacitaciones')}" class="hover:underline inline-flex items-center justify-center gap-1.5">
              <span>${store.escapeHtml(config.banner.text)}</span>
              <span class="text-[10px] opacity-80 shrink-0">↗</span>
            </a>
          </div>
        ` : ''}
        <header id="main-header" class="relative z-40 transition-all duration-300 ${this.isScrolled ? 'py-2.5 bg-[#07090e]/95 border-b border-white/[0.08] shadow-xl backdrop-blur-xl' : 'py-3 bg-[#07090e]/95 border-b border-white/[0.06] backdrop-blur-xl'}">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between gap-4">
            <!-- Logo OnFire -->
            <a href="#/" class="group flex items-center gap-2.5 select-none flex-shrink-0">
              <img src="assets/images/logo-emblem-dark.png" alt="OnFire Protect" class="w-10 h-10 object-contain shrink-0 group-hover:scale-105 transition-transform duration-300" />
              <div class="flex flex-col">
                <div class="flex items-center tracking-tight font-black text-xl text-white">
                  <span>ON&nbsp;</span>
                  <span class="text-red-500">FIRE</span>
                </div>
                <span class="text-[9px] uppercase tracking-[0.26em] font-semibold text-neutral-400 -mt-1">
                  PROTECT
                </span>
              </div>
            </a>
            <!-- Desktop Navigation Links -->
            <nav class="hidden lg:flex items-center gap-1 xl:gap-2">
              ${navItems.map(item => {
                const isActive = activeRoute === item.path || (item.path !== '/' && activeRoute.startsWith(item.path));
                return `
                  <a href="#${item.path}" class="relative px-3 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-neutral-300 hover:text-white'
                  }">
                    ${item.label}
                    ${isActive ? '<span class="absolute -bottom-0.5 left-3 right-3 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 rounded-full"></span>' : ''}
                  </a>
                `;
              }).join('')}
            </nav>
            <!-- Right Actions Area -->
            <div class="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
              <!-- Search Icon Trigger -->
              <button id="header-search-btn" class="w-10 h-10 flex items-center justify-center rounded-xl text-neutral-300 hover:text-white hover:bg-white/[0.06] border border-white/[0.08] transition-all" title="Buscar productos y soluciones">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </button>
              <!-- Cart Icon Trigger with Counter -->
              <button id="header-cart-btn" class="relative w-10 h-10 flex items-center justify-center rounded-xl text-neutral-300 hover:text-white hover:bg-white/[0.06] border border-white/[0.08] transition-all" title="Ver carrito">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                <span id="header-cart-count" class="${cartCount > 0 ? 'scale-100' : 'scale-0'} absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center border-2 border-[#07090e] transition-transform duration-200">
                  ${cartCount}
                </span>
              </button>
              <!-- User Auth / Admin Button -->
              ${user ? (
                user.role === 'ADMIN' ? `
                  <a href="#/admin" class="min-h-[40px] px-3 py-2 rounded-xl bg-red-950/60 hover:bg-red-900/70 text-red-200 hover:text-white border border-red-500/40 text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 transition-all" title="Consola Administrativa">
                    <span>⚡ Admin</span>
                  </a>
                ` : `
                  <a href="#/cuenta" class="min-h-[40px] px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-neutral-200 hover:text-white border border-white/[0.08] text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 transition-all" title="Portal del Cliente">
                    <span>👤 ${user.name.split(' ')[0]}</span>
                  </a>
                `
              ) : `
                <a href="#/login" class="min-h-[40px] px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-neutral-200 hover:text-white border border-white/[0.08] text-xs font-medium whitespace-nowrap flex items-center justify-center gap-1.5 transition-all" title="Iniciar sesión">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                  <span class="hidden sm:inline">Acceder</span>
                </a>
              `}
              <!-- Highlighted CTA: Solicitar cotización -->
              <a href="#/cotizacion" class="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-semibold text-xs whitespace-nowrap shadow-md shadow-red-950/30 transition-all duration-200 hover:brightness-110">
                <span>Solicitar cotización</span>
                <svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </a>
              <!-- Mobile Hamburger Toggle -->
              <button id="mobile-menu-toggle" class="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl text-neutral-300 hover:text-white bg-white/[0.05] border border-white/[0.08] hover:bg-white/[0.1] transition-colors" aria-label="Menú principal">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
              </button>
            </div>
          </div>
        </div>
        <!-- Mobile Drawer Menu -->
        <div id="mobile-drawer" class="lg:hidden hidden absolute inset-x-0 top-full bg-neutral-950/98 border-b border-neutral-800 p-6 shadow-2xl backdrop-blur-2xl transition-all duration-300">
          <nav class="flex flex-col space-y-2">
            ${navItems.map(item => {
              const isActive = activeRoute === item.path || (item.path !== '/' && activeRoute.startsWith(item.path));
              return `
                <a href="#${item.path}" class="mobile-nav-link px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between ${
                  isActive
                    ? 'text-white bg-neutral-900 border border-neutral-800 text-red-400'
                    : 'text-neutral-300 hover:text-white hover:bg-neutral-900/60'
                }">
                  <span>${item.label}</span>
                  ${isActive ? '<span class="w-2 h-2 rounded-full bg-red-500"></span>' : '<span class="text-neutral-600">→</span>'}
                </a>
              `;
            }).join('')}
            <div class="pt-4 border-t border-neutral-800 flex flex-col gap-2.5">
              <a href="#/cotizacion" class="mobile-nav-link w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-center text-sm shadow-lg shadow-red-950/40">
                Solicitar cotización
              </a>
              <a href="#/carrito" class="mobile-nav-link w-full py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white font-semibold text-center text-xs flex items-center justify-center gap-2">
                <svg class="w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                <span>Ver Carrito (${cartCount})</span>
              </a>
            </div>
          </nav>
        </div>
      </header>
      </div>
    `;
  }
  mount() {
    // Scroll listener for sticky header reduction
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY > 20;
      if (scrolled !== this.isScrolled) {
        this.isScrolled = scrolled;
        const header = document.getElementById('main-header');
        if (header) {
          if (this.isScrolled) {
            header.classList.remove('py-3');
            header.classList.add('py-2', 'shadow-xl');
          } else {
            header.classList.add('py-3');
            header.classList.remove('py-2', 'shadow-xl');
          }
        }
      }
    });
    // Cart Store Subscription for dynamic counter update
    cartStore.subscribe((state) => {
      const badge = document.getElementById('header-cart-count');
      if (badge) {
        badge.textContent = state.count;
        if (state.count > 0) {
          badge.classList.remove('scale-0');
          badge.classList.add('scale-100');
          // Add quick bounce
          badge.classList.add('animate-bounce');
          setTimeout(() => badge.classList.remove('animate-bounce'), 800);
        } else {
          badge.classList.remove('scale-100');
          badge.classList.add('scale-0');
        }
      }
    });
    this.bindEvents();
  }
  bindEvents() {
    // Search button
    const searchBtn = document.getElementById('header-search-btn');
    if (searchBtn) {
      searchBtn.addEventListener('click', () => modals.openSearchModal());
    }
    // Cart button
    const cartBtn = document.getElementById('header-cart-btn');
    if (cartBtn) {
      cartBtn.addEventListener('click', () => modals.openCartDrawer());
    }
    // Mobile Hamburger
    const toggle = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (toggle && drawer) {
      toggle.addEventListener('click', () => {
        this.mobileOpen = !this.mobileOpen;
        if (this.mobileOpen) {
          drawer.classList.remove('hidden');
        } else {
          drawer.classList.add('hidden');
        }
      });
      drawer.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
          this.mobileOpen = false;
          drawer.classList.add('hidden');
        });
      });
    }
  }
}
const headerComponent = new HeaderComponent();
// ==================== js/components/footer.js ====================
/**
 * ONFIRE - FOOTER CORPORATIVO
 * Estructura completa, canales oficiales en Guayaquil, enlaces a soluciones y políticas
 */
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
class FooterComponent {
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
const footerComponent = new FooterComponent();
const SVG_PATHS = {
  dashboard: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>',
  orders: '<path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>',
  products: '<path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>',
  inventory: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>',
  quotes: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
  customers: '<path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
  leads: '<path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>',
  messages: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>',
  trainings: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>',
  blog: '<path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>',
  media: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>',
  web: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/>',
  seo: '<path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
  reports: '<path stroke-linecap="round" stroke-linejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/>',
  users: '<path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>',
  integrations: '<path stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>',
  activity: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>',
  settings: '<path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>',
  globe: '<path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9"/>',
  plus: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/>',
  download: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>',
  upload: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/>',
  edit: '<path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>',
  trash: '<path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>',
  eye: '<path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>',
  chat: '<path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>',
  refresh: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>',
  check: '<path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>',
  alert: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
  shield: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>',
  'credit-card': '<path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>',
  building: '<path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>',
  document: '<path stroke-linecap="round" stroke-linejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>',
  paperclip: '<path stroke-linecap="round" stroke-linejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"/>',
  printer: '<path stroke-linecap="round" stroke-linejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/>',
  bell: '<path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>',
  copy: '<path stroke-linecap="round" stroke-linejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>',
  send: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>',
  location: '<path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>',
  monitor: '<path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>',
  tablet: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>',
  smartphone: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>',
  megaphone: '<path stroke-linecap="round" stroke-linejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/>',
  'chevron-right': '<path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>',
  'chevron-down': '<path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>',
  menu: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>',
  logout: '<path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>'
};
function adminIcon(name, className = 'w-4 h-4') {
  const path = SVG_PATHS[name] || SVG_PATHS.dashboard;
  return `<svg class="${className} shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24">${path}</svg>`;
}
const SIDEBAR_COLLAPSE_KEY = 'onfire_admin_sidebar_collapsed';
const adminLayout = {
  isCollapsed() {
    try {
      return localStorage.getItem(SIDEBAR_COLLAPSE_KEY) === '1';
    } catch {
      return false;
    }
  },
  render(contentHtml, activeSection = 'dashboard') {
    const user = store.getCurrentUser();
    const ordersCount = store.getOrders().length;
    const quotesCount = store.getQuotes().length;
    const recentNotifs = store.getActivity().slice(0, 3);
    const collapsed = this.isCollapsed();
    const webSubItems = [
      { id: 'configuracion-web', label: 'Configuración Web (CMS)', path: '/admin/configuracion-web' },
      { id: 'seo', label: 'SEO & Metadatos', path: '/admin/seo' },
      { id: 'contenido', label: 'Blog / Técnico', path: '/admin/contenido' },
      { id: 'medios', label: 'Archivos & Medios', path: '/admin/medios' }
    ];
    const isWebGroupActive = webSubItems.some(s => s.id === activeSection);
    const primaryItems = [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', path: '/admin' },
      { id: 'pedidos', label: 'Pedidos', icon: 'orders', path: '/admin/pedidos', badge: ordersCount > 0 ? String(ordersCount) : null },
      { id: 'productos', label: 'Productos', icon: 'products', path: '/admin/productos' },
      { id: 'inventario', label: 'Inventario', icon: 'inventory', path: '/admin/inventario' },
      { id: 'cotizaciones', label: 'Cotizaciones', icon: 'quotes', path: '/admin/cotizaciones', badge: quotesCount > 0 ? String(quotesCount) : null, badgeAccent: true }
    ];
    const crmItems = [
      { id: 'clientes', label: 'Clientes', icon: 'customers', path: '/admin/clientes' },
      { id: 'leads', label: 'Contactos / Leads', icon: 'leads', path: '/admin/leads' },
      { id: 'mensajes', label: 'Mensajes', icon: 'messages', path: '/admin/mensajes' },
      { id: 'capacitaciones', label: 'Capacitaciones', icon: 'trainings', path: '/admin/capacitaciones' }
    ];
    const systemItems = [
      { id: 'integraciones', label: 'Integraciones', icon: 'integrations', path: '/admin/integraciones' },
      { id: 'reportes', label: 'Reportes', icon: 'reports', path: '/admin/reportes' },
      { id: 'usuarios', label: 'Usuarios', icon: 'users', path: '/admin/usuarios' },
      { id: 'actividad', label: 'Actividad', icon: 'activity', path: '/admin/actividad' },
      { id: 'configuracion', label: 'Configuración', icon: 'settings', path: '/admin/configuracion' }
    ];
    const renderNavLink = (item) => {
      const isActive = activeSection === item.id;
      return `
        <a href="#${item.path}" title="${item.label}" class="admin-nav-item relative flex items-center ${collapsed ? 'lg:justify-center' : 'justify-between'} px-3 py-2.5 rounded-xl font-medium transition-all ${
          isActive
            ? 'bg-red-600 text-white font-semibold shadow-sm'
            : 'text-neutral-300 hover:bg-white/[0.06] hover:text-white'
        }">
          <div class="flex items-center gap-3 min-w-0">
            ${adminIcon(item.icon, 'w-4 h-4')}
            <span class="sidebar-label truncate ${collapsed ? 'lg:hidden' : ''}">${item.label}</span>
          </div>
          ${item.badge ? `
            <span class="nav-badge ${collapsed ? 'lg:absolute lg:top-1 lg:right-1 lg:px-1 lg:text-[9px]' : ''} px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
              isActive
                ? 'bg-white/20 text-white'
                : item.badgeAccent
                ? 'bg-amber-500/20 text-amber-300'
                : 'bg-white/[0.09] text-neutral-300'
            }">${item.badge}</span>
          ` : (isActive ? `<span class="sidebar-label ${collapsed ? 'lg:hidden' : ''}">${adminIcon('chevron-right', 'w-3.5 h-3.5 opacity-80')}</span>` : '')}
        </a>
      `;
    };
    return `
      <div class="min-h-screen bg-[#f4f6f9] text-neutral-900 flex flex-col lg:flex-row antialiased selection:bg-red-500 selection:text-white">
        <!-- Mobile Drawer Backdrop -->
        <div id="admin-mobile-backdrop" class="hidden fixed inset-0 bg-black/55 backdrop-blur-[1px] z-30 lg:hidden"></div>
        <!-- SIDEBAR IZQUIERDO (Figma Fazil-inspired: dark, collapsible icon rail, mobile slide-out drawer) -->
        <aside id="admin-sidebar" class="fixed inset-y-0 left-0 z-40 w-64 ${collapsed ? 'lg:w-[74px]' : 'lg:w-64'} bg-[#14161a] text-neutral-300 border-r border-white/[0.07] flex flex-col flex-shrink-0 transform -translate-x-full lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen transition-all duration-200">
          <!-- Brand Header + Collapse Toggle -->
          <div class="h-16 px-4 border-b border-white/[0.06] flex items-center ${collapsed ? 'lg:justify-center' : 'justify-between'} gap-2">
            <a href="#/admin" class="flex items-center gap-2.5 min-w-0 ${collapsed ? 'lg:hidden' : ''}">
              <img src="assets/images/logo-emblem-dark.png" alt="OnFire Protect" class="w-8 h-8 object-contain shrink-0" />
              <div class="sidebar-label min-w-0">
                <span class="text-base font-extrabold text-white tracking-tight block leading-none">ON <span class="text-red-500">FIRE</span></span>
                <span class="text-[10px] font-medium text-neutral-500 block mt-0.5">Consola Admin</span>
              </div>
            </a>
            <button id="admin-sidebar-collapse-btn" type="button" class="w-8 h-8 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] flex items-center justify-center text-neutral-300 hover:text-white transition-colors shrink-0" title="Colapsar / Expandir menú">
              ${adminIcon('menu', 'w-4 h-4')}
            </button>
          </div>
          <!-- Navigation Links -->
          <nav id="admin-nav-links" class="flex-1 overflow-y-auto px-3 py-3.5 space-y-4 text-xs">
            <div class="space-y-0.5">
              ${primaryItems.map(renderNavLink).join('')}
            </div>
            <div class="space-y-0.5">
              <span class="sidebar-label ${collapsed ? 'lg:hidden' : ''} text-[10px] font-semibold uppercase tracking-wider text-neutral-500 px-3 block pb-1">Clientes &amp; Formación</span>
              ${crmItems.map(renderNavLink).join('')}
            </div>
            <!-- Accordion Group: Sitio Web & CMS (Vertical Tree Connector) -->
            <div class="space-y-0.5">
              <span class="sidebar-label ${collapsed ? 'lg:hidden' : ''} text-[10px] font-semibold uppercase tracking-wider text-neutral-500 px-3 block pb-1">Sitio Web</span>
              <button type="button" id="admin-web-group-btn" title="Sitio Web &amp; CMS" class="admin-nav-item w-full flex items-center ${collapsed ? 'lg:justify-center' : 'justify-between'} px-3 py-2.5 rounded-xl font-medium transition-all ${
                isWebGroupActive
                  ? 'bg-white/[0.08] text-white font-semibold'
                  : 'text-neutral-300 hover:bg-white/[0.06] hover:text-white'
              }">
                <div class="flex items-center gap-3 min-w-0">
                  <span class="${isWebGroupActive ? 'text-red-400' : 'text-neutral-400'}">${adminIcon('web', 'w-4 h-4')}</span>
                  <span class="sidebar-label truncate ${collapsed ? 'lg:hidden' : ''}">Sitio Web (CMS)</span>
                </div>
                <span id="admin-web-chevron" class="sidebar-label ${collapsed ? 'lg:hidden' : ''} text-neutral-400 transition-transform duration-200 ${isWebGroupActive ? 'rotate-180' : ''}">
                  ${adminIcon('chevron-down', 'w-3.5 h-3.5')}
                </span>
              </button>
              <div id="admin-web-submenu" class="sidebar-label ${collapsed ? 'lg:hidden' : ''} ${isWebGroupActive ? '' : 'hidden'} ml-5 mt-1 pl-4 border-l border-white/15 space-y-1">
                ${webSubItems.map(sub => {
                  const subActive = activeSection === sub.id;
                  return `
                    <a href="#${sub.path}" class="relative flex items-center py-1.5 text-xs transition-colors ${subActive ? 'font-semibold text-white' : 'text-neutral-400 hover:text-white'}">
                      <span class="rounded-full ring-4 ring-[#14161a] absolute ${subActive ? 'w-2 h-2 bg-red-500 -left-[21px]' : 'w-1.5 h-1.5 bg-neutral-600 -left-[20px]'}"></span>
                      <span class="truncate">${sub.label}</span>
                    </a>
                  `;
                }).join('')}
              </div>
            </div>
            <div class="space-y-0.5">
              <span class="sidebar-label ${collapsed ? 'lg:hidden' : ''} text-[10px] font-semibold uppercase tracking-wider text-neutral-500 px-3 block pb-1">Sistema</span>
              ${systemItems.map(renderNavLink).join('')}
            </div>
          </nav>
          <!-- Sidebar Footer: User Profile & Logout -->
          <div class="p-3 border-t border-white/[0.06]">
            <div class="flex items-center ${collapsed ? 'lg:justify-center' : 'justify-between'} p-2 rounded-xl bg-white/[0.04] border border-white/[0.06]">
              <div class="flex items-center gap-2.5 min-w-0 ${collapsed ? 'lg:hidden' : ''}">
                <div class="w-8 h-8 rounded-lg bg-red-600/20 text-red-400 border border-red-500/30 flex items-center justify-center font-bold text-xs shrink-0">
                  ${user ? user.avatar : 'AD'}
                </div>
                <div class="sidebar-label min-w-0">
                  <span class="text-xs font-semibold text-white block truncate">${user ? user.name : 'Administrador'}</span>
                  <span class="text-[10px] text-neutral-500 block truncate">${user ? user.roleTitle : 'Admin'}</span>
                </div>
              </div>
              <button id="admin-sidebar-logout" class="p-1.5 rounded-lg text-neutral-400 hover:text-red-400 hover:bg-white/[0.06] transition-colors shrink-0" title="Cerrar sesión">
                ${adminIcon('logout', 'w-4 h-4')}
              </button>
            </div>
          </div>
        </aside>
        <!-- MAIN AREA -->
        <div class="flex-1 flex flex-col min-w-0 bg-[#f4f6f9]">
          <!-- TOPBAR ADMIN (Responsive) -->
          <header class="h-16 bg-white border-b border-neutral-200/80 px-4 sm:px-8 flex items-center justify-between gap-3 sticky top-0 z-20">
            <div class="flex items-center gap-2.5 flex-1 min-w-0">
              <button id="admin-mobile-open-btn" type="button" class="lg:hidden p-2 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200/70 border border-neutral-200 text-neutral-700 shrink-0" aria-label="Abrir menú">
                ${adminIcon('menu', 'w-4 h-4')}
              </button>
              <!-- Global Search Bar -->
              <div class="flex-1 max-w-md relative hidden sm:block">
                <input type="text" id="admin-global-search" placeholder="Buscar pedidos, cotizaciones, clientes, SKU..." class="w-full text-xs pl-9 pr-4 py-2 rounded-xl bg-[#f4f5f7] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500 transition-colors" />
                <span class="text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2">${adminIcon('seo', 'w-4 h-4')}</span>
              </div>
            </div>
            <!-- Right Controls -->
            <div class="flex items-center gap-2 sm:gap-3 ml-auto">
              <a href="#/" target="_blank" class="px-3 py-1.5 rounded-xl bg-white hover:bg-[#f4f5f7] border border-neutral-200 text-neutral-700 hover:text-neutral-900 font-semibold text-xs inline-flex items-center gap-1.5 transition-colors">
                ${adminIcon('globe', 'w-3.5 h-3.5 text-neutral-500')}
                <span class="hidden sm:inline">Ver sitio</span>
              </a>
              <!-- Notifications Bell -->
              <div class="relative">
                <button id="admin-notif-btn" class="p-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200/70 border border-neutral-200 text-neutral-600 hover:text-neutral-900 relative transition-colors" title="Notificaciones">
                  ${adminIcon('bell', 'w-4 h-4')}
                  <span class="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500"></span>
                </button>
                <div id="admin-notif-dropdown" class="hidden absolute right-0 mt-2 w-80 rounded-2xl bg-white border border-neutral-200 shadow-xl p-3 z-50 space-y-2">
                  <div class="flex items-center justify-between pb-2 border-b border-neutral-100 text-xs">
                    <span class="font-bold text-neutral-900">Notificaciones</span>
                    <button class="text-[10px] text-neutral-400 hover:text-neutral-900">Recientes</button>
                  </div>
                  <div class="space-y-1.5 text-xs">
                    ${recentNotifs.length > 0 ? recentNotifs.map(n => `
                      <div class="p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200/70">
                        <span class="text-red-600 font-bold block">${store.escapeHtml(n.admin)} · ${store.escapeHtml(n.date)}</span>
                        <span class="text-neutral-600 text-[11px]">${store.escapeHtml(n.action)}</span>
                      </div>
                    `).join('') : `
                      <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200/70 text-center text-neutral-500 text-[11px]">
                        No hay notificaciones recientes.
                      </div>
                    `}
                  </div>
                </div>
              </div>
              <!-- Action: + Nuevo Dropdown -->
              <div class="relative">
                <button id="admin-quick-add-btn" class="px-3.5 py-1.5 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-semibold text-xs shadow-xs inline-flex items-center gap-1.5 transition-colors">
                  ${adminIcon('plus', 'w-3.5 h-3.5')}
                  <span>Nuevo</span>
                </button>
                <div id="admin-quick-add-menu" class="hidden absolute right-0 mt-2 w-52 rounded-2xl bg-white border border-neutral-200 shadow-xl p-1.5 z-50 space-y-0.5 text-xs">
                  <a href="#/admin/productos?action=new" class="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#f4f5f7] text-neutral-700 hover:text-neutral-900 font-medium">
                    <span class="text-neutral-500">${adminIcon('products', 'w-4 h-4')}</span><span>Nuevo producto</span>
                  </a>
                  <a href="#/admin/cotizaciones?action=new" class="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#f4f5f7] text-neutral-700 hover:text-neutral-900 font-medium">
                    <span class="text-neutral-500">${adminIcon('quotes', 'w-4 h-4')}</span><span>Nueva cotización</span>
                  </a>
                  <a href="#/admin/capacitaciones?action=new" class="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#f4f5f7] text-neutral-700 hover:text-neutral-900 font-medium">
                    <span class="text-neutral-500">${adminIcon('trainings', 'w-4 h-4')}</span><span>Nueva capacitación</span>
                  </a>
                  <a href="#/admin/clientes?action=new" class="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#f4f5f7] text-neutral-700 hover:text-neutral-900 font-medium">
                    <span class="text-neutral-500">${adminIcon('users', 'w-4 h-4')}</span><span>Nuevo cliente</span>
                  </a>
                  <a href="#/admin/contenido?action=new" class="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#f4f5f7] text-neutral-700 hover:text-neutral-900 font-medium">
                    <span class="text-neutral-500">${adminIcon('blog', 'w-4 h-4')}</span><span>Nuevo artículo</span>
                  </a>
                </div>
              </div>
            </div>
          </header>
          <!-- MAIN CONTENT WRAPPER -->
          <main class="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto text-neutral-900">
            ${contentHtml}
          </main>
        </div>
      </div>
    `;
  },
  mount() {
    const sidebar = document.getElementById('admin-sidebar');
    const backdrop = document.getElementById('admin-mobile-backdrop');
    const openMobileBtn = document.getElementById('admin-mobile-open-btn');
    const collapseBtn = document.getElementById('admin-sidebar-collapse-btn');
    const closeMobileDrawer = () => {
      if (!sidebar || !backdrop) return;
      sidebar.classList.add('-translate-x-full');
      sidebar.classList.remove('translate-x-0');
      backdrop.classList.add('hidden');
    };
    const openMobileDrawer = () => {
      if (!sidebar || !backdrop) return;
      sidebar.classList.remove('-translate-x-full');
      sidebar.classList.add('translate-x-0');
      backdrop.classList.remove('hidden');
    };
    if (openMobileBtn) openMobileBtn.addEventListener('click', openMobileDrawer);
    if (backdrop) backdrop.addEventListener('click', closeMobileDrawer);
    if (collapseBtn && sidebar) {
      collapseBtn.addEventListener('click', () => {
        if (window.innerWidth < 1024) {
          closeMobileDrawer();
          return;
        }
        const nextCollapsed = !this.isCollapsed();
        try { localStorage.setItem(SIDEBAR_COLLAPSE_KEY, nextCollapsed ? '1' : '0'); } catch {}
        sidebar.classList.toggle('lg:w-[74px]', nextCollapsed);
        sidebar.classList.toggle('lg:w-64', !nextCollapsed);
        sidebar.querySelectorAll('.sidebar-label').forEach(el => el.classList.toggle('lg:hidden', nextCollapsed));
        sidebar.querySelectorAll('.admin-nav-item').forEach(el => {
          el.classList.toggle('lg:justify-center', nextCollapsed);
          el.classList.toggle('justify-between', !nextCollapsed);
        });
        sidebar.querySelectorAll('.nav-badge').forEach(el => {
          ['lg:absolute', 'lg:top-1', 'lg:right-1', 'lg:px-1', 'lg:text-[9px]'].forEach(c => el.classList.toggle(c, nextCollapsed));
        });
      });
    }
    const webBtn = document.getElementById('admin-web-group-btn');
    const webSub = document.getElementById('admin-web-submenu');
    const webChev = document.getElementById('admin-web-chevron');
    if (webBtn && webSub) {
      webBtn.addEventListener('click', () => {
        if (window.innerWidth >= 1024 && this.isCollapsed()) {
          window.location.hash = '#/admin/configuracion-web';
          return;
        }
        webSub.classList.toggle('hidden');
        if (webChev) webChev.classList.toggle('rotate-180');
      });
    }
    if (sidebar) {
      sidebar.querySelectorAll('a[href^="#/admin"]').forEach(link => {
        link.addEventListener('click', () => {
          if (window.innerWidth < 1024) closeMobileDrawer();
        });
      });
    }
    const notifBtn = document.getElementById('admin-notif-btn');
    const notifDrop = document.getElementById('admin-notif-dropdown');
    if (notifBtn && notifDrop) {
      notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notifDrop.classList.toggle('hidden');
      });
      document.addEventListener('click', () => notifDrop.classList.add('hidden'));
    }
    const addBtn = document.getElementById('admin-quick-add-btn');
    const addMenu = document.getElementById('admin-quick-add-menu');
    if (addBtn && addMenu) {
      addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        addMenu.classList.toggle('hidden');
      });
      document.addEventListener('click', () => addMenu.classList.add('hidden'));
    }
    const logoutBtn = document.getElementById('admin-sidebar-logout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        store.logout();
        toast.show({
          title: 'Sesión cerrada',
          message: 'Has salido del panel administrativo.',
          type: 'info'
        });
        window.location.hash = '#/login';
      });
    }
    const searchInput = document.getElementById('admin-global-search');
    if (searchInput) {
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const val = searchInput.value.trim();
          if (val) {
            window.location.hash = `#/admin/productos?search=${encodeURIComponent(val)}`;
          }
        }
      });
    }
  }
};
const homeView = {
  productSlideIndex: 0,
  render(overrideConfig = null) {
    const config = (overrideConfig && overrideConfig.home) ? overrideConfig : store.getSiteConfig();
    const allProducts = store.getProducts();
    const featured = allProducts.filter(p => p.featured);
    const featuredProducts = featured.length >= 4
      ? featured.slice(0, 8)
      : [...featured, ...allProducts.filter(p => !p.featured)].slice(0, 8);
    const categories = ONFIRE_DATA.categories;
    const solutions = ONFIRE_DATA.solutions;
    const articles = store.getArticles().slice(0, 3);
    const trainings = store.getTrainings().slice(0, 3);
    const sectionRenderers = {
      hero: () => this.renderHero(config),
      benefits: () => this.renderBenefits(config),
      categories: () => this.renderCategories(config, categories),
      products: () => this.renderProducts(config, featuredProducts),
      solutions: () => this.renderSolutions(config, solutions),
      whyUs: () => this.renderWhyUs(config),
      brands: () => this.renderBrands(config),
      quoteCta: () => this.renderQuoteCta(config),
      trainings: () => this.renderTrainings(config, trainings),
      articles: () => this.renderArticles(config, articles),
      faq: () => this.renderFaq(config),
      finalCta: () => this.renderFinalCta(config)
    };
    const sectionsOrder = config.home.sectionsOrder || [
      'hero', 'benefits', 'categories', 'products', 'solutions', 'whyUs', 'brands', 'quoteCta', 'trainings', 'articles', 'faq', 'finalCta'
    ];
    const visibility = config.home.sectionsVisibility || {};
    const renderedSections = sectionsOrder
      .filter(secKey => visibility[secKey] !== false && sectionRenderers[secKey])
      .map(secKey => sectionRenderers[secKey]())
      .join('\n');
    return `
      <div class="w-full overflow-x-hidden">
        ${renderedSections}
      </div>
    `;
  },
  renderHero(config) {
    const hero = config.home.hero;
    return `
      <section class="bg-[#eef1f6] text-neutral-900 pt-32 pb-16 sm:pt-36 sm:pb-20 border-b border-neutral-200/70">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <!-- Left Column: Crisp Editorial Copy & Unified Rounded-XL CTAs -->
            <div class="lg:col-span-6 space-y-5 text-center lg:text-left">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-neutral-200/90 text-[11px] font-semibold text-neutral-700 shadow-2xs mx-auto lg:mx-0">
                <span class="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                <span>Certificadores Bosch · Distribuidor Oficial Jade Bird</span>
              </div>
              <h1 class="text-3xl sm:text-5xl font-extrabold text-neutral-900 tracking-tight leading-[1.1] max-w-lg mx-auto lg:mx-0">
                ${this.formatTitle(hero.title)}
              </h1>
              <p class="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-md mx-auto lg:mx-0 font-normal">
                ${this.escape(hero.subtitle)}
              </p>
              <!-- 2 Clean Unified CTAs -->
              <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
                <a href="${store.safeUrl(hero.ctaPrimaryUrl, '#/productos')}" class="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm tracking-wide shadow-md shadow-red-600/20 transition-all duration-200 flex items-center justify-center gap-2">
                  <span>${this.escape(hero.ctaPrimaryText || 'Explorar productos')}</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </a>
                <a href="${store.safeUrl(hero.ctaSecondaryUrl, '#/cotizacion')}" class="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white hover:bg-neutral-900 text-neutral-900 hover:text-white border border-neutral-300/80 font-semibold text-xs sm:text-sm shadow-xs transition-all flex items-center justify-center">
                  <span>${this.escape(hero.ctaSecondaryText || 'Solicitar cotización')}</span>
                </a>
              </div>
              <!-- Quick Technical Search Bar -->
              <form id="hero-quick-search-form" class="pt-1 max-w-md mx-auto lg:mx-0">
                <div class="flex items-center gap-2 p-1.5 rounded-xl bg-white border border-neutral-200/90 shadow-xs focus-within:border-red-500 transition-colors">
                  <svg class="w-4 h-4 text-neutral-400 ml-2.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                  <input type="text" id="hero-quick-search-input" placeholder="Buscar por modelo, marca o norma (Bosch, Jade Bird, DSPA)..." class="flex-1 min-w-0 bg-transparent text-xs text-neutral-900 placeholder-neutral-400 focus:outline-none py-1.5" />
                  <button type="submit" class="px-3.5 py-2 rounded-lg bg-neutral-900 hover:bg-red-600 text-white text-[11px] font-bold transition-colors shrink-0 cursor-pointer">
                    Buscar
                  </button>
                </div>
              </form>
            </div>
            <!-- Right Column: Crisp Pure-White Product Pedestal -->
            <div class="lg:col-span-6">
              <div class="relative mx-auto max-w-md lg:max-w-lg rounded-3xl bg-white border border-neutral-200/80 shadow-sm aspect-[5/4] p-10 sm:p-12 flex items-center justify-center overflow-hidden">
                <img src="${store.safeUrl(hero.image, 'assets/images/prod-dod-220.svg')}" alt="Equipo OnFire Protect" class="w-52 h-52 sm:w-64 sm:h-64 object-contain drop-shadow-xl transition-transform duration-500 hover:scale-105" />
                <div class="absolute bottom-5 left-6 right-6 flex items-center justify-between text-[11px] text-neutral-500">
                  <span class="inline-flex items-center gap-1.5 font-semibold text-neutral-700">
                    <span class="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                    <span>+10 años de experiencia</span>
                  </span>
                  <span class="font-mono text-[10px] font-semibold text-neutral-500">${this.escape(hero.normativeBadge || 'NFPA 72, 2001 y 101 · EN 54')}</span>
                </div>
              </div>
            </div>
          </div>
          <!-- 3-Way Buyer Intent Selector ("¿Qué necesitas resolver hoy?") -->
          <div class="mt-10 pt-8 border-t border-neutral-200/80">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span class="text-[11px] font-bold uppercase tracking-widest text-neutral-500">¿Qué necesitas resolver hoy?</span>
              <span class="text-[11px] text-neutral-400">Acceso directo por perfil</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a href="#/productos" class="group p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200/80 hover:border-neutral-300 shadow-2xs hover:shadow-md transition-all flex items-start justify-between gap-3">
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-red-600 block">Tienda &amp; Kits</span>
                  <h3 class="text-sm font-extrabold text-neutral-900 group-hover:text-red-600 transition-colors mt-0.5">Comprar equipos certificados</h3>
                  <p class="text-xs text-neutral-500 mt-1">Detnov, DSPA, Bosch, Jade Bird y kits listos por escenario.</p>
                </div>
                <span class="text-neutral-400 group-hover:text-red-600 group-hover:translate-x-0.5 transition-all font-bold shrink-0">→</span>
              </a>
              <button type="button" id="hero-intent-calc-btn" class="text-left group p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200/80 hover:border-red-300 shadow-2xs hover:shadow-md transition-all flex items-start justify-between gap-3 cursor-pointer">
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-orange-600 block">Herramienta Gratuita</span>
                  <h3 class="text-sm font-extrabold text-neutral-900 group-hover:text-red-600 transition-colors mt-0.5">Calcular y cotizar tu proyecto</h3>
                  <p class="text-xs text-neutral-500 mt-1">Estima sensores, paneles o supresión según m² o tablero.</p>
                </div>
                <span class="text-neutral-400 group-hover:text-red-600 group-hover:translate-x-0.5 transition-all font-bold shrink-0">↓</span>
              </button>
              <a href="#/capacitaciones" class="group p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200/80 hover:border-neutral-300 shadow-2xs hover:shadow-md transition-all flex items-start justify-between gap-3">
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block">Academia OnFire</span>
                  <h3 class="text-sm font-extrabold text-neutral-900 group-hover:text-red-600 transition-colors mt-0.5">Certificarme Bosch / Jade Bird</h3>
                  <p class="text-xs text-neutral-500 mt-1">Cursos oficiales AVENAR 2000–8000 y webinars con el Ing. Paúl Chávez.</p>
                </div>
                <span class="text-neutral-400 group-hover:text-red-600 group-hover:translate-x-0.5 transition-all font-bold shrink-0">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    `;
  },
  renderBenefits(config) {
    const benefits = config.home.benefits || ONFIRE_DATA.benefits;
    const icons = [
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M5 13l4 4L19 7"/></svg>`
    ];
    return `
      <section class="bg-white text-neutral-900 border-b border-neutral-200/70 py-10 sm:py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x lg:divide-neutral-200/70">
            ${benefits.map((b, i) => `
              <div class="${i > 0 ? 'lg:pl-8' : ''} flex items-start gap-3.5">
                <div class="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center flex-shrink-0">
                  ${icons[i % icons.length]}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-neutral-900 leading-snug">${this.escape(b.title)}</h3>
                  <p class="text-xs text-neutral-500 leading-relaxed mt-1">${this.escape(b.description)}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  },
  renderCategories(config, categories) {
    const catIcons = [
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>`
    ];
    return `
      <section class="bg-white text-neutral-900 py-14 sm:py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-red-600 block mb-2">
                ${this.escape(config.home.categoriesSubtitle || 'Catálogo Estructurado')}
              </span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                ${this.escape(config.home.categoriesTitle || 'Encuentra lo que necesitas')}
              </h2>
            </div>
            <a href="#/productos" class="text-xs font-bold text-neutral-600 hover:text-red-600 transition-colors inline-flex items-center gap-1.5 group">
              <span>Ver todas las categorías</span>
              <span class="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            ${categories.map((cat, idx) => `
              <a href="#/productos?cat=${cat.id}" class="group p-6 rounded-2xl bg-[#f8fafc] hover:bg-white border border-neutral-200/70 hover:border-neutral-300 hover:shadow-lg hover:shadow-neutral-900/[0.04] transition-all duration-200 flex items-start gap-4">
                <div class="w-11 h-11 rounded-xl bg-white border border-neutral-200/80 text-neutral-700 group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600 flex items-center justify-center flex-shrink-0 transition-colors shadow-xs">
                  ${catIcons[idx % catIcons.length]}
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between gap-2">
                    <h3 class="text-sm font-bold text-neutral-900 group-hover:text-red-600 transition-colors truncate">
                      ${cat.name}
                    </h3>
                    <span class="text-neutral-300 group-hover:text-red-500 group-hover:translate-x-0.5 transition-all text-sm">→</span>
                  </div>
                  <p class="text-xs text-neutral-500 leading-relaxed mt-1 line-clamp-2">
                    ${cat.shortDesc}
                  </p>
                </div>
              </a>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  },
  renderProducts(config, featuredProducts) {
    this._featuredCache = featuredProducts;
    const totalSlides = Math.max(1, Math.ceil(featuredProducts.length / 4));
    if (this.productSlideIndex >= totalSlides) this.productSlideIndex = 0;
    return `
      <section class="bg-[#eef1f6] text-neutral-900 py-14 sm:py-20 border-y border-neutral-200/60">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <!-- Section Header + Clean Carousel Arrows -->
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-red-600 block mb-2">
                ${this.escape(config.home.productsSubtitle || 'Equipamiento Seleccionado')}
              </span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                ${this.escape(config.home.productsTitle || 'Productos destacados')}
              </h2>
            </div>
            <div class="flex items-center gap-3">
              ${totalSlides > 1 ? `
                <div class="flex items-center gap-1.5 mr-2">
                  <button id="home-prod-prev" type="button" class="w-9 h-9 rounded-full bg-white border border-neutral-300/80 hover:border-neutral-900 text-neutral-700 hover:text-neutral-900 flex items-center justify-center transition-colors shadow-xs" aria-label="Productos anteriores">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
                  </button>
                  <button id="home-prod-next" type="button" class="w-9 h-9 rounded-full bg-white border border-neutral-300/80 hover:border-neutral-900 text-neutral-700 hover:text-neutral-900 flex items-center justify-center transition-colors shadow-xs" aria-label="Siguientes productos">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                  </button>
                </div>
              ` : ''}
              <a href="#/productos" class="px-4 py-2 rounded-full bg-white hover:bg-neutral-900 text-neutral-900 hover:text-white border border-neutral-300/70 text-xs font-bold transition-colors whitespace-nowrap shadow-xs">
                Ver catálogo →
              </a>
            </div>
          </div>
          <!-- 4-Column Clean Product Row -->
          <div id="home-products-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            ${this.renderProductCardsSlice(featuredProducts, this.productSlideIndex)}
          </div>
        </div>
      </section>
      ${this.renderProtectionCalculator()}
    `;
  },
  renderProtectionCalculator() {
    return `
      <section id="home-protection-calculator" class="scroll-mt-24 sm:scroll-mt-28 bg-[#07090e] text-white py-14 sm:py-20 relative overflow-hidden">
        <div class="absolute -left-24 -top-24 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-red-500 block mb-2">Herramienta de Pre-Dimensionamiento</span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Calculadora Orientativa de Protección</h2>
              <p class="text-xs sm:text-sm text-neutral-400 mt-2 max-w-2xl">
                Selecciona tu tipo de instalación y tamaño aproximado para obtener una referencia técnica preliminar de equipos y normativa NFPA / EN 54.
              </p>
            </div>
            <span class="text-[11px] font-mono text-neutral-400 bg-white/[0.04] border border-white/10 px-3 py-1.5 rounded-lg shrink-0">
              Estimación sin registro · Guayaquil, Ecuador
            </span>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <!-- Controls (6 cols) -->
            <div class="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-[#0f131a] border border-white/10 space-y-6 flex flex-col justify-between">
              <div class="space-y-5">
                <div>
                  <label class="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2.5">1. Tipo de área a proteger</label>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button type="button" class="calc-space-btn text-left p-3 rounded-xl border border-red-500 bg-red-950/35 text-white transition-all cursor-pointer" data-space="oficina">
                      <span class="text-xs font-bold block">Oficina / Local Comercial</span>
                      <span class="text-[11px] text-neutral-400">Detección óptica y evacuación</span>
                    </button>
                    <button type="button" class="calc-space-btn text-left p-3 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-neutral-200 transition-all cursor-pointer" data-space="bodega">
                      <span class="text-xs font-bold block">Bodega / Nave Industrial</span>
                      <span class="text-[11px] text-neutral-400">Cobertura amplia o aspiración</span>
                    </button>
                    <button type="button" class="calc-space-btn text-left p-3 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-neutral-200 transition-all cursor-pointer" data-space="tablero">
                      <span class="text-xs font-bold block">Tablero Eléctrico / Rack TI</span>
                      <span class="text-[11px] text-neutral-400">Supresión automática sin tuberías</span>
                    </button>
                    <button type="button" class="calc-space-btn text-left p-3 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-neutral-200 transition-all cursor-pointer" data-space="datacenter">
                      <span class="text-xs font-bold block">Sala Crítica / Servidores</span>
                      <span class="text-[11px] text-neutral-400">Agente limpio FM-200 / FK 5-1-12</span>
                    </button>
                  </div>
                </div>
                <div>
                  <div class="flex items-center justify-between mb-2">
                    <label for="calc-size-range" id="calc-size-label" class="text-xs font-bold uppercase tracking-wider text-neutral-300">2. Superficie aproximada (m²)</label>
                    <span id="calc-size-badge" class="text-sm font-extrabold text-red-400 font-mono">120 m²</span>
                  </div>
                  <input type="range" id="calc-size-range" min="20" max="2000" step="10" value="120" class="w-full accent-red-500 cursor-pointer" />
                  <div class="flex justify-between text-[10px] text-neutral-500 mt-1" id="calc-size-ticks">
                    <span>20 m²</span>
                    <span>500 m²</span>
                    <span>1,000 m²</span>
                    <span>2,000 m²</span>
                  </div>
                </div>
              </div>
              <div class="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-[11px] text-neutral-400 leading-relaxed">
                <strong class="text-neutral-200">Nota técnica:</strong> Los resultados son una guía referencial de anteproyecto; el diseño definitivo depende de altura de losa, vigas, compartimentación y revisión de planos.
              </div>
            </div>
            <!-- Live Result Card (6 cols) -->
            <div class="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-white text-neutral-900 shadow-2xl flex flex-col justify-between space-y-5">
              <div class="space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-neutral-100">
                  <div>
                    <span class="text-[10px] font-bold uppercase tracking-widest text-red-600 block">Resultado Estimado</span>
                    <h3 id="calc-res-title" class="text-lg font-extrabold text-neutral-900">Arquitectura Direccionable NFPA 72 / EN 54</h3>
                  </div>
                  <span id="calc-res-norm" class="px-2.5 py-1 rounded-full bg-red-50 text-red-700 font-mono text-[10px] font-bold">NFPA 72 · NFPA 101</span>
                </div>
                <div id="calc-res-metrics" class="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <!-- Populated dynamically -->
                </div>
                <div class="p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200/80 text-xs text-neutral-600 leading-relaxed" id="calc-res-rec">
                  <!-- Populated dynamically -->
                </div>
              </div>
              <div class="pt-2 flex flex-col sm:flex-row gap-3">
                <a href="#/cotizacion" id="calc-to-quote-btn" class="flex-1 py-3.5 px-5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs text-center shadow-md shadow-red-600/20 transition-all">
                  Enviar cálculo a Cotización →
                </a>
                <button type="button" id="calc-to-wa-btn" class="py-3.5 px-5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs transition-colors cursor-pointer">
                  Consultar por WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  },
  renderProductCardsSlice(featuredProducts, slideIndex) {
    const start = slideIndex * 4;
    const visible = featuredProducts.slice(start, start + 4);
    return visible.map(p => {
      const isAvailable = p.stock > 0 || p.inStock === true || p.availability === 'Disponible';
      const stockLabel = p.availability || (isAvailable ? 'Disponible' : 'Bajo pedido');
      return `
      <div class="group bg-white rounded-2xl p-4 border border-neutral-200/80 hover:border-neutral-300 shadow-xs hover:shadow-lg hover:shadow-neutral-900/[0.06] transition-all duration-200 flex flex-col justify-between">
        <div>
          <!-- Clean Soft-Neutral Image Stage -->
          <a href="#/producto/${p.id}" class="block rounded-xl bg-[#f4f5f7] aspect-[4/3] p-5 flex items-center justify-center overflow-hidden transition-colors duration-300 group-hover:bg-[#eceef2]">
            <img src="${p.thumbnail || 'assets/images/prod-dod-220.svg'}" alt="${this.escape(p.name)}" class="max-h-32 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-md" />
          </a>
          <!-- Scannable Minimalist Details -->
          <div class="pt-4 space-y-1.5">
            <div class="flex items-center justify-between text-[11px]">
              <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-neutral-100 text-neutral-700">${this.escape(p.brand)}</span>
              <span class="text-[10px] font-semibold ${isAvailable ? 'text-emerald-600' : 'text-neutral-400'}">
                ${this.escape(stockLabel)}
              </span>
            </div>
            <h3 class="text-[14px] font-bold text-neutral-900 group-hover:text-red-600 transition-colors leading-snug line-clamp-2 min-h-[2.4rem]">
              <a href="#/producto/${p.id}">${this.escape(p.name)}</a>
            </h3>
            <div class="pt-0.5 flex items-baseline justify-between">
              ${p.type === 'direct_sale' && p.price != null ? `
                <span class="text-base font-extrabold text-neutral-900">$${Number(p.price).toFixed(2)} <span class="text-[11px] font-medium text-neutral-400">USD</span></span>
              ` : `
                <span class="text-xs font-bold text-neutral-700">Bajo cotización técnica</span>
              `}
              <a href="#/producto/${p.id}" class="text-[11px] font-semibold text-neutral-400 hover:text-neutral-900 transition-colors">
                Ficha →
              </a>
            </div>
          </div>
        </div>
        <!-- 1 Clear Primary CTA -->
        <div class="pt-3.5">
          ${p.type === 'direct_sale' ? `
            <button type="button" class="add-to-cart-quick w-full py-2.5 px-4 rounded-xl bg-neutral-100 hover:bg-red-600 group-hover:bg-neutral-900 group-hover:hover:bg-red-600 text-neutral-900 group-hover:text-white font-bold text-xs transition-all duration-200 cursor-pointer" data-id="${p.id}">
              Agregar al carrito
            </button>
          ` : `
            <a href="#/cotizacion?producto=${p.id}" class="block w-full py-2.5 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-900 text-neutral-800 hover:text-white font-bold text-xs text-center transition-all duration-200">
              Solicitar cotización
            </a>
          `}
        </div>
      </div>
    `}).join('');
  },
  renderSolutions(config, solutions) {
    const solIcons = [
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`
    ];
    return `
      <section class="bg-white text-neutral-900 py-14 sm:py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div class="max-w-2xl">
              <span class="text-xs font-bold uppercase tracking-widest text-red-600 block mb-2">
                ${this.escape(config.home.solutionsSubtitle || 'Ingeniería & Proyectos')}
              </span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                ${this.escape(config.home.solutionsTitle || 'Soluciones para empresas y proyectos')}
              </h2>
              <p class="text-sm text-neutral-500 mt-2 leading-relaxed">
                Arquitecturas certificadas para prevención, detección temprana y supresión automática sin interrumpir tu operación.
              </p>
            </div>
            <a href="#/soluciones" class="text-xs font-bold text-neutral-900 hover:text-red-600 transition-colors whitespace-nowrap">
              Explorar soluciones →
            </a>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${solutions.map((sol, idx) => `
              <div class="group p-7 rounded-2xl bg-[#f5f7fa] hover:bg-white border border-neutral-200/70 hover:border-neutral-300 hover:shadow-lg hover:shadow-neutral-900/[0.04] transition-all duration-200 flex flex-col justify-between">
                <div>
                  <div class="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center mb-5">
                    ${solIcons[idx % solIcons.length]}
                  </div>
                  <h3 class="text-base font-bold text-neutral-900 group-hover:text-red-600 transition-colors mb-1.5">
                    ${sol.title}
                  </h3>
                  <p class="text-xs text-neutral-500 leading-relaxed mb-6 line-clamp-2">
                    ${sol.summary}
                  </p>
                </div>
                <div class="flex items-center justify-between pt-4 border-t border-neutral-100">
                  <a href="#/soluciones" class="text-xs font-bold text-neutral-900 hover:text-red-600 transition-colors">
                    Conocer más →
                  </a>
                  <a href="#/cotizacion?solucion=${sol.id}" class="text-[11px] font-semibold text-neutral-400 hover:text-neutral-900 transition-colors">
                    Cotizar
                  </a>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  },
  renderWhyUs(config) {
    return `
      <section class="bg-[#eef1f6] text-neutral-900 py-14 sm:py-20 border-y border-neutral-200/60">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div class="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
              <span class="text-xs font-bold uppercase tracking-widest text-red-600 block">
                Confianza &amp; Respaldo
              </span>
              <h2 class="text-2xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight">
                ${this.escape(config.home.whyUsTitle || 'Más que productos: soluciones para proteger lo que importa')}
              </h2>
              <p class="text-sm text-neutral-600 leading-relaxed">
                Acompañamos a empresas, industrias y constructoras en Ecuador desde la ingeniería conceptual hasta el mantenimiento certificado.
              </p>
              <div class="pt-2">
                <a href="#/nosotros" class="inline-flex items-center gap-2 text-xs font-bold text-neutral-900 hover:text-red-600 transition-colors">
                  <span>Conocer nuestra empresa</span>
                  <span>→</span>
                </a>
              </div>
            </div>
            <div class="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-xs divide-y divide-neutral-100">
              ${ONFIRE_DATA.whyChooseUs.map((item, idx) => `
                <div class="py-4 first:pt-0 last:pb-0 flex items-start gap-5 group">
                  <span class="text-xs font-mono font-bold text-red-600 pt-0.5 w-6 flex-shrink-0">
                    0${idx + 1}
                  </span>
                  <div>
                    <h3 class="text-sm font-bold text-neutral-900 group-hover:text-red-600 transition-colors">
                      ${item.title}
                    </h3>
                    <p class="text-xs text-neutral-500 leading-relaxed mt-1">
                      ${item.desc}
                    </p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  },
  renderBrands(config) {
    return `
      <section class="bg-white text-neutral-900 py-14 sm:py-16 border-y border-neutral-100">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-widest text-neutral-400 block">Alianzas Certificadas</span>
              <h3 class="text-lg sm:text-xl font-extrabold text-neutral-900 mt-1">
                ${this.escape(config.home.brandsTitle || 'Marcas y tecnologías')}
              </h3>
            </div>
            <p class="text-xs text-neutral-500 max-w-md">
              Fabricantes internacionales líderes en detección temprana, alarma y supresión contra incendios.
            </p>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4">
            ${ONFIRE_DATA.brands.map(brand => `
              <div class="group rounded-2xl bg-[#f8fafc] hover:bg-white border border-neutral-200/70 hover:border-neutral-300 px-4 py-4 flex flex-col items-center justify-center text-center transition-all hover:shadow-xs min-h-[96px]">
                ${brand.logo ? `
                  <img src="${brand.logo}" alt="${this.escape(brand.name)}" loading="lazy" class="h-9 sm:h-11 max-w-[140px] w-auto object-contain transition-transform duration-300 group-hover:scale-105" />
                ` : `
                  <div class="text-base font-black text-neutral-900 tracking-wider">${this.escape(brand.name.toUpperCase())}</div>
                `}
                <span class="text-[10px] font-medium text-neutral-400 uppercase tracking-wider mt-2 block">${this.escape(brand.origin)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  },
  renderQuoteCta(config) {
    return `
      <section class="relative bg-[#07090e] text-white py-20 sm:py-24 overflow-hidden">
        <div class="absolute -right-20 -bottom-20 w-96 h-96 bg-red-600/12 rounded-full blur-3xl pointer-events-none"></div>
        <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-8 space-y-3 text-center lg:text-left">
            <span class="text-[11px] font-bold uppercase tracking-widest text-red-500">Atención Personalizada</span>
            <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
              ${this.escape(config.home.quoteCtaTitle || '¿Tienes un proyecto o necesitas una solución especializada?')}
            </h2>
            <p class="text-sm text-neutral-400 max-w-xl leading-relaxed mx-auto lg:mx-0">
              ${this.escape(config.home.quoteCtaText || 'Cuéntanos qué necesitas y nuestro equipo evaluará planos, compatibilidad de lazos y selección óptima de tecnología.')}
            </p>
          </div>
          <div class="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
            <a href="#/cotizacion" class="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm text-center shadow-lg shadow-red-950/40 transition-all">
              Solicitar cotización
            </a>
            <button id="cta-whatsapp-btn" class="w-full py-3.5 px-6 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-neutral-200 hover:text-white font-semibold text-xs sm:text-sm border border-white/10 transition-all flex items-center justify-center gap-2">
              <svg class="w-4 h-4 fill-emerald-400" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2z"/></svg>
              <span>Hablar por WhatsApp</span>
            </button>
          </div>
        </div>
      </section>
    `;
  },
  renderTrainings(config, trainings) {
    return `
      <section class="bg-white text-neutral-900 py-14 sm:py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-red-600 block mb-2">Cultura Técnica</span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">Capacitación y conocimiento</h2>
            </div>
            <a href="#/capacitaciones" class="text-xs font-bold text-neutral-600 hover:text-red-600 transition-colors">
              Ver todas las capacitaciones →
            </a>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            ${trainings.map(t => {
              const localTr = ONFIRE_DATA.trainings.find(x => x.id === t.id) || {};
              const merged = { ...localTr, ...t, summary: t.summary || localTr.summary || t.description || '', cost: t.cost || localTr.cost };
              const costLabel = merged.cost || (Number(merged.price) > 0 ? `$${Number(merged.price).toFixed(2)} USD` : 'Acceso / Consultar');
              return `
              <div class="rounded-2xl bg-[#f5f7fa] border border-neutral-200/70 hover:border-neutral-300 hover:bg-white hover:shadow-md transition-all p-6 flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between gap-2 mb-4 text-[11px]">
                    <span class="font-bold text-red-600 bg-red-50 px-2.5 py-1 rounded-full truncate max-w-[58%]">
                      ${this.escape(merged.modality || 'Guayaquil')}
                    </span>
                    <span class="text-neutral-400 font-medium text-right">${this.escape(merged.date || 'Consultar fechas')}</span>
                  </div>
                  <h3 class="text-base font-bold text-neutral-900 mb-2 leading-snug">${this.escape(merged.title)}</h3>
                  <p class="text-xs text-neutral-500 line-clamp-2 leading-relaxed mb-6">${this.escape(merged.summary)}</p>
                </div>
                <div class="pt-4 border-t border-neutral-200/60 flex items-center justify-between gap-2">
                  <span class="text-xs font-bold text-neutral-900">${this.escape(costLabel)}</span>
                  <button class="open-training-modal-btn px-4 py-2 rounded-full bg-neutral-900 hover:bg-red-600 text-white font-bold text-xs transition-colors shrink-0" data-id="${merged.id}">
                    Inscribirme
                  </button>
                </div>
              </div>`;
            }).join('')}
          </div>
        </div>
      </section>
    `;
  },
  // ==========================================
  // 10. ARTÍCULOS TÉCNICOS (Soft Slate Surface)
  // ==========================================
  renderArticles(config, articles) {
    return `
      <section class="bg-[#eef1f6] text-neutral-900 py-14 sm:py-20 border-y border-neutral-200/60">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-red-600 block mb-2">Ingeniería &amp; Normativa</span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">Contenido técnico</h2>
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
            ${articles.map(art => `
              <article class="group flex flex-col justify-between p-6 rounded-2xl bg-white border border-neutral-200/80 hover:border-neutral-300 hover:shadow-md transition-all">
                <div>
                  <div class="flex items-center justify-between text-[11px] text-neutral-400 mb-3">
                    <span class="font-bold text-red-600 uppercase tracking-wider">${art.category}</span>
                    <span>${art.readTime}</span>
                  </div>
                  <h3 class="text-base font-bold text-neutral-900 group-hover:text-red-600 transition-colors mb-2 leading-snug">${art.title}</h3>
                  <p class="text-xs text-neutral-500 leading-relaxed line-clamp-2 mb-5">${art.summary}</p>
                </div>
                <div>
                  <button class="open-article-modal-btn text-xs font-bold text-neutral-900 hover:text-red-600 transition-colors inline-flex items-center gap-1" data-id="${art.id}">
                    <span>Leer artículo</span>
                    <span>→</span>
                  </button>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  },
  // ==========================================
  // 11. FAQ (Minimalist Hairline Accordion)
  // ==========================================
  renderFaq(config) {
    return `
      <section class="bg-white text-neutral-900 py-14 sm:py-20 border-t border-neutral-100">
        <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-12">
            <span class="text-xs font-bold uppercase tracking-widest text-red-600 block mb-2">Resolución de Dudas</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">Preguntas frecuentes</h2>
          </div>
          <div class="divide-y divide-neutral-200 border-t border-b border-neutral-200" id="home-faq-accordion">
            ${ONFIRE_DATA.faqs.map((faq, idx) => `
              <div class="faq-item">
                <button class="faq-trigger w-full py-5 text-left flex items-center justify-between gap-4 focus:outline-none group" aria-expanded="${idx === 0}">
                  <span class="text-sm font-bold text-neutral-900 group-hover:text-red-600 transition-colors">${faq.question}</span>
                  <span class="faq-icon text-neutral-400 transition-transform duration-200 text-xl font-light leading-none ${idx === 0 ? 'rotate-45 text-red-600' : ''}">+</span>
                </button>
                <div class="faq-content pb-5 text-xs sm:text-sm text-neutral-500 leading-relaxed ${idx === 0 ? 'block' : 'hidden'}">
                  ${faq.answer}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  },
  // ==========================================
  // 12. CTA FINAL (Clean Obsidian Transition)
  // ==========================================
  renderFinalCta(config) {
    return `
      <section class="bg-[#07090e] text-white py-20 sm:py-28 relative overflow-hidden">
        <div class="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_50%_100%,rgba(239,68,68,0.16),transparent)] pointer-events-none"></div>
        <div class="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            ${this.escape(config.home.finalCtaTitle || 'Protege hoy lo que has construido')}
          </h2>
          <p class="text-sm text-neutral-400 leading-relaxed max-w-xl mx-auto">
            ${this.escape(config.home.finalCtaText || 'Encuentra productos, tecnología y soluciones especializadas para fortalecer la protección contra incendios de tu empresa o proyecto.')}
          </p>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
            <a href="#/productos" class="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-950/40 transition-all">
              Explorar productos
            </a>
            <a href="#/cotizacion" class="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-neutral-200 hover:text-white font-semibold text-xs sm:text-sm border border-white/10 transition-all">
              Solicitar cotización
            </a>
          </div>
        </div>
      </section>
    `;
  },
  bindProductAddEvents() {
    document.querySelectorAll('.add-to-cart-quick').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        const product = store.getProductById(id) || ONFIRE_DATA.products.find(p => p.id === id);
        if (product) {
          cartStore.addItem(product, 1);
          modals.openCartDrawer();
          toast.show({
            title: 'Producto añadido',
            message: `${product.name} se agregó a tu carrito de compra.`,
            type: 'success'
          });
        }
      });
    });
  },
  mount() {
    this.bindProductAddEvents();
    // Product Carousel Prev / Next controls
    const prevBtn = document.getElementById('home-prod-prev');
    const nextBtn = document.getElementById('home-prod-next');
    const grid = document.getElementById('home-products-grid');
    if (prevBtn && nextBtn && grid && this._featuredCache) {
      const totalSlides = Math.max(1, Math.ceil(this._featuredCache.length / 4));
      prevBtn.addEventListener('click', () => {
        this.productSlideIndex = (this.productSlideIndex - 1 + totalSlides) % totalSlides;
        grid.innerHTML = this.renderProductCardsSlice(this._featuredCache, this.productSlideIndex);
        this.bindProductAddEvents();
      });
      nextBtn.addEventListener('click', () => {
        this.productSlideIndex = (this.productSlideIndex + 1) % totalSlides;
        grid.innerHTML = this.renderProductCardsSlice(this._featuredCache, this.productSlideIndex);
        this.bindProductAddEvents();
      });
    }
    // Hero quick search form
    const heroSearchForm = document.getElementById('hero-quick-search-form');
    const heroSearchInput = document.getElementById('hero-quick-search-input');
    if (heroSearchForm && heroSearchInput) {
      heroSearchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        modals.openSearchModal(heroSearchInput.value.trim());
      });
    }
    // Intent strip scroll to calculator
    const intentCalcBtn = document.getElementById('hero-intent-calc-btn');
    if (intentCalcBtn) {
      intentCalcBtn.addEventListener('click', () => {
        document.getElementById('home-protection-calculator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    // Interactive Protection Calculator state & wiring
    this.mountCalculator();
    // Hero advisor button triggers WhatsApp widget
    const advisorBtn = document.getElementById('hero-advisor-btn');
    if (advisorBtn) {
      advisorBtn.addEventListener('click', () => {
        whatsappWidget.openWithTopic('Necesito asesoría técnica', 'Hola, me comunico desde la sección principal de OnFire.');
      });
    }
    // CTA WhatsApp button
    const ctaWaBtn = document.getElementById('cta-whatsapp-btn');
    if (ctaWaBtn) {
      ctaWaBtn.addEventListener('click', () => {
        whatsappWidget.openWithTopic('Solicitar cotización', 'Hola, tengo un requerimiento para cotizar un proyecto.');
      });
    }
    // Training modal triggers
    document.querySelectorAll('.open-training-modal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const training = store.getTrainings().find(t => t.id === id) || ONFIRE_DATA.trainings.find(t => t.id === id);
        if (training) modals.openTrainingModal(training);
      });
    });
    // Clean Technical Article Modal (replaces native browser alert)
    document.querySelectorAll('.open-article-modal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const art = ONFIRE_DATA.articles.find(a => a.id === id);
        if (art) this.openArticleReaderModal(art);
      });
    });
    // FAQ Accordion logic
    const faqContainer = document.getElementById('home-faq-accordion');
    if (faqContainer) {
      const items = faqContainer.querySelectorAll('.faq-item');
      items.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        const content = item.querySelector('.faq-content');
        const icon = item.querySelector('.faq-icon');
        trigger.addEventListener('click', () => {
          const isOpen = !content.classList.contains('hidden');
          items.forEach(i => {
            i.querySelector('.faq-content').classList.add('hidden');
            i.querySelector('.faq-icon').classList.remove('rotate-45', 'text-red-600');
          });
          if (!isOpen) {
            content.classList.remove('hidden');
            icon.classList.add('rotate-45', 'text-red-600');
          }
        });
      });
    }
  },
  computeProtectionEstimate(space, size) {
    const val = Math.max(1, Number(size) || 1);
    if (space === 'tablero') {
      const generators = Math.max(1, Math.ceil(val / 1.07));
      return {
        title: 'Supresión Focalizada sin Tuberías (DSPA)',
        norm: 'NFPA 2010 · NFPA 2001',
        unitLabel: `${val} m³`,
        metrics: [
          { label: 'Generadores DSPA 11-1', value: `${generators} ud.` },
          { label: 'Activación térmica', value: 'Incluida' },
          { label: 'Mantenimiento', value: 'Sin presurizar' }
        ],
        recommendation: `Para un recinto o tablero cerrado de ${val} m³ se estiman ${generators} generador(es) DSPA 11-1 (~1.07 m³ máx. c/u) con activación eléctrica supervisada, sin dañar componentes electrónicos.`,
        summaryText: `Cálculo orientativo Tablero/Rack (${val} m³): ${generators} generador(es) DSPA 11-1 + disparo supervisado bajo NFPA 2010.`
      };
    }
    if (space === 'datacenter') {
      const cylinders = Math.max(1, Math.ceil(val / 65));
      const detectors = Math.max(2, Math.ceil(val / 25));
      return {
        title: 'Extinción con Agente Limpio + Detección Cruzada',
        norm: 'NFPA 2001 · EN 54',
        unitLabel: `${val} m²`,
        metrics: [
          { label: 'Bancos FM-200 / FK 5-1-12', value: `${cylinders} sist.` },
          { label: 'Detectores cruzados', value: `${detectors} ud.` },
          { label: 'Opcional ASD', value: 'Securiton' }
        ],
        recommendation: `Para sala crítica de ${val} m² se recomienda detección cruzada (${detectors} puntos o aspiración Securiton ASD) vinculada a descarga automática limpia FM-200 / FK 5-1-12 bajo norma NFPA 2001.`,
        summaryText: `Cálculo orientativo Sala Crítica (${val} m²): ${detectors} detectores en lazo cruzado + sistema agente limpio FM-200 / FK 5-1-12 (NFPA 2001).`
      };
    }
    if (space === 'bodega') {
      const detectors = Math.max(2, Math.ceil(val / 50));
      const stations = Math.max(2, Math.ceil(val / 450));
      const sirens = Math.max(2, Math.ceil(val / 350));
      const panel = detectors > 40 ? 'Bosch AVENAR / Jade Bird' : (detectors > 16 ? 'Detnov CAD-150-2' : 'Detnov CAD-150-1-MINI');
      return {
        title: 'Detección Industrial y Evacuación NFPA 72',
        norm: 'NFPA 72 · NFPA 101',
        unitLabel: `${val} m²`,
        metrics: [
          { label: 'Detectores / Aspiración', value: `${detectors} pts` },
          { label: 'Pulsadores + Sirenas', value: `${stations} / ${sirens}` },
          { label: 'Central sugerida', value: panel }
        ],
        recommendation: `Para nave/bodega de ${val} m² se estiman ${detectors} puntos de detección (ópticos, térmicos o Securiton ASD si supera 8 m de altura), ${stations} pulsadores, ${sirens} sirenas de 102 dB y panel ${panel}.`,
        summaryText: `Cálculo orientativo Bodega (${val} m²): ${detectors} puntos detección, ${stations} pulsadores, ${sirens} sirenas, central sugerida ${panel}.`
      };
    }
    const detectors = Math.max(2, Math.ceil(val / 40));
    const stations = Math.max(1, Math.ceil(val / 250));
    const sirens = Math.max(1, Math.ceil(val / 200));
    const panel = detectors > 24 ? 'Bosch AVENAR / Jade Bird' : 'Detnov CAD-150-1-MINI';
    return {
      title: 'Detección Direccionable Comercial / Oficina',
      norm: 'NFPA 72 · EN 54',
      unitLabel: `${val} m²`,
      metrics: [
        { label: 'Detectores DOD-220', value: `${detectors} ud.` },
        { label: 'Pulsadores / Sirenas', value: `${stations} / ${sirens}` },
        { label: 'Central sugerida', value: panel }
      ],
      recommendation: `Para oficina o local comercial de ${val} m² se estiman ${detectors} detectores ópticos DOD-220, ${stations} pulsador(es) PCD-100, ${sirens} sirena(s) SGD-010 y central ${panel}.`,
      summaryText: `Cálculo orientativo Oficina/Local (${val} m²): ${detectors} detectores DOD-220, ${stations} pulsadores, ${sirens} sirenas y panel ${panel}.`
    };
  },
  mountCalculator() {
    const spaceBtns = document.querySelectorAll('.calc-space-btn');
    const range = document.getElementById('calc-size-range');
    if (!range || spaceBtns.length === 0) return;
    let activeSpace = 'oficina';
    let lastEstimate = null;
    const configureRange = (space) => {
      const labelEl = document.getElementById('calc-size-label');
      const ticksEl = document.getElementById('calc-size-ticks');
      if (space === 'tablero') {
        range.min = '1';
        range.max = '15';
        range.step = '0.5';
        range.value = '2';
        if (labelEl) labelEl.textContent = '2. Volumen del tablero o gabinete (m³)';
        if (ticksEl) ticksEl.innerHTML = '<span>1 m³</span><span>5 m³</span><span>10 m³</span><span>15 m³</span>';
      } else {
        range.min = '20';
        range.max = space === 'bodega' ? '3000' : '1500';
        range.step = '10';
        range.value = space === 'bodega' ? '600' : '120';
        if (labelEl) labelEl.textContent = '2. Superficie aproximada (m²)';
        if (ticksEl) {
          ticksEl.innerHTML = space === 'bodega'
            ? '<span>20 m²</span><span>800 m²</span><span>1,800 m²</span><span>3,000 m²</span>'
            : '<span>20 m²</span><span>400 m²</span><span>900 m²</span><span>1,500 m²</span>';
        }
      }
    };
    const renderResult = () => {
      const est = this.computeProtectionEstimate(activeSpace, range.value);
      lastEstimate = est;
      const badge = document.getElementById('calc-size-badge');
      const title = document.getElementById('calc-res-title');
      const norm = document.getElementById('calc-res-norm');
      const metrics = document.getElementById('calc-res-metrics');
      const rec = document.getElementById('calc-res-rec');
      const quoteLink = document.getElementById('calc-to-quote-btn');
      if (badge) badge.textContent = est.unitLabel;
      if (title) title.textContent = est.title;
      if (norm) norm.textContent = est.norm;
      if (rec) rec.textContent = est.recommendation;
      if (quoteLink) quoteLink.href = `#/cotizacion?calc=${encodeURIComponent(est.summaryText)}`;
      if (metrics) {
        metrics.innerHTML = est.metrics.map(m => `
          <div class="p-3 rounded-xl bg-[#f5f7fa] border border-neutral-200/80">
            <span class="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 block">${this.escape(m.label)}</span>
            <span class="text-sm sm:text-base font-extrabold text-neutral-900 mt-0.5 block">${this.escape(m.value)}</span>
          </div>
        `).join('');
      }
    };
    spaceBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        activeSpace = btn.getAttribute('data-space') || 'oficina';
        spaceBtns.forEach(b => {
          b.className = 'calc-space-btn text-left p-3 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-neutral-200 transition-all cursor-pointer';
        });
        btn.className = 'calc-space-btn text-left p-3 rounded-xl border border-red-500 bg-red-950/35 text-white transition-all cursor-pointer';
        configureRange(activeSpace);
        renderResult();
      });
    });
    range.addEventListener('input', renderResult);
    const waBtn = document.getElementById('calc-to-wa-btn');
    if (waBtn) {
      waBtn.addEventListener('click', () => {
        if (lastEstimate) {
          whatsappWidget.openWithTopic('Solicitar cotización', `Hola OnFire Protect, hice una estimación en su calculadora web: ${lastEstimate.summaryText}`);
        }
      });
    }
    renderResult();
  },
  openArticleReaderModal(art) {
    let modal = document.getElementById('onfire-article-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'onfire-article-modal';
      document.body.appendChild(modal);
    }
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm';
    modal.innerHTML = `
      <div class="w-full max-w-2xl bg-white text-neutral-900 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div class="p-6 sm:p-8 space-y-4">
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-bold uppercase tracking-widest text-red-600">${this.escape(art.category)} · ${this.escape(art.readTime)}</span>
            <button id="close-article-modal" class="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 flex items-center justify-center font-bold transition-colors">✕</button>
          </div>
          <h3 class="text-xl sm:text-2xl font-extrabold text-neutral-900 leading-tight">${this.escape(art.title)}</h3>
          <p class="text-sm text-neutral-600 leading-relaxed whitespace-pre-line">${this.escape(art.content)}</p>
          <div class="pt-4 border-t border-neutral-100 flex items-center justify-between">
            <span class="text-xs text-neutral-400">OnFire Ingeniería · Guayaquil</span>
            <a href="#/cotizacion" id="article-cta-link" class="px-5 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors">Consultar con ingeniería →</a>
          </div>
        </div>
      </div>
    `;
    const close = () => modal.remove();
    modal.querySelector('#close-article-modal').addEventListener('click', close);
    modal.querySelector('#article-cta-link').addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  },
  formatTitle(titleStr) {
    if (!titleStr) return '';
    if (titleStr.includes('más inteligente')) {
      const parts = titleStr.split('más inteligente');
      return `${this.escape(parts[0])}<span class="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-amber-500"> más inteligente</span>${this.escape(parts[1] || '')}`;
    }
    const words = titleStr.split(' ');
    if (words.length > 2) {
      const lastWords = words.slice(-2).join(' ');
      const start = words.slice(0, -2).join(' ');
      return `${this.escape(start)} <span class="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-amber-500">${this.escape(lastWords)}</span>`;
    }
    return this.escape(titleStr);
  },
  escape(str) {
    return store.escapeHtml(str);
  }
};
const productsView = {
  state: {
    category: 'all',
    brand: 'all',
    type: 'all',
    search: '',
    sortBy: 'featured'
  },
  mobileFiltersOpen: false,
  render(params = {}) {
    if (params.cat) {
      this.state.category = params.cat;
    }
    const allProducts = store.getProducts();
    const categories = ONFIRE_DATA.categories;
    const brandNames = Array.from(new Set(allProducts.map(p => p.brand).filter(Boolean))).sort();
    const countByCategory = (catId) => allProducts.filter(p => p.category === catId).length;
    const countByType = (t) => t === 'all' ? allProducts.length : allProducts.filter(p => p.type === t).length;
    const activeFiltersCount =
      (this.state.category !== 'all' ? 1 : 0) +
      (this.state.brand !== 'all' ? 1 : 0) +
      (this.state.type !== 'all' ? 1 : 0) +
      (this.state.search ? 1 : 0);
    const mobileStickyTop = (store.getSiteConfig()?.banner?.enabled) ? 'top-[90px]' : 'top-[62px]';
    return `
      <div>
        <!-- Compact Obsidian Page Header (armonizado con Soluciones/Servicios) -->
        <section class="bg-[#07090e] text-white pt-28 sm:pt-32 pb-10 sm:pb-12 relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(239,68,68,0.12),transparent)] pointer-events-none"></div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-red-500 block mb-2">Catálogo Especializado</span>
              <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Productos OnFire
              </h1>
              <p class="text-sm text-neutral-400 mt-2.5 max-w-2xl leading-relaxed">
                Equipos y dispositivos certificados para detección, alarma y extinción contra incendios. Compra directa con despacho inmediato o cotización técnica para proyectos.
              </p>
            </div>
            <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-400 shrink-0">
              <span class="inline-flex items-center gap-1.5 text-neutral-200 font-medium">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                Guayaquil 24–48h
              </span>
              <span class="text-neutral-600">·</span>
              <span>Facturación comercial</span>
            </div>
          </div>
        </section>
        <div id="catalog-floating-dock" class="fixed bottom-4 left-4 right-20 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-[calc(100%-3rem)] max-w-2xl z-40 flex flex-col gap-2.5 pointer-events-none">
          <div id="compare-bar" class="hidden pointer-events-auto"></div>
          <div id="quote-list-bar" class="hidden pointer-events-auto"></div>
        </div>
        <!-- Mobile & Tablet Compact Filter Toolbar (< lg) -->
        <section class="lg:hidden bg-white text-neutral-900 border-b border-neutral-200/80 sticky ${mobileStickyTop} z-20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 py-3 space-y-3">
            <div class="flex items-center gap-2">
              <div class="relative flex-1 min-w-0">
                <input type="text" id="mobile-catalog-search" value="${store.escapeHtml(this.state.search)}" placeholder="Buscar equipo o modelo..." class="w-full text-xs pl-8 pr-3 py-2 rounded-xl bg-[#f5f7fa] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                <svg class="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              </div>
              <button type="button" id="mobile-filters-toggle" class="px-3 py-2 rounded-xl bg-[#f5f7fa] hover:bg-neutral-100 border border-neutral-200 text-neutral-800 text-xs font-semibold inline-flex items-center gap-1.5 shrink-0">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>
                <span>Filtros</span>
                <span id="mobile-filters-count" class="${activeFiltersCount > 0 ? 'inline-flex' : 'hidden'} items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-red-600 text-white text-[10px] font-bold">${activeFiltersCount}</span>
              </button>
              <select id="mobile-catalog-sort" class="text-xs py-2 px-2.5 rounded-xl bg-[#f5f7fa] border border-neutral-200 text-neutral-800 font-medium max-w-[130px]">
                <option value="featured" ${this.state.sortBy === 'featured' ? 'selected' : ''}>Destacados</option>
                <option value="price_asc" ${this.state.sortBy === 'price_asc' ? 'selected' : ''}>Menor precio</option>
                <option value="price_desc" ${this.state.sortBy === 'price_desc' ? 'selected' : ''}>Mayor precio</option>
                <option value="name" ${this.state.sortBy === 'name' ? 'selected' : ''}>Nombre (A-Z)</option>
              </select>
            </div>
            <!-- Collapsible Mobile Filters Drawer -->
            <div id="mobile-filters-drawer" class="${this.mobileFiltersOpen ? 'block' : 'hidden'} pt-3 border-t border-neutral-100 space-y-3 text-xs">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label class="block text-[11px] font-semibold text-neutral-500 mb-1">Categoría</label>
                  <select id="mobile-cat-select" class="w-full py-2 px-3 rounded-xl bg-[#f5f7fa] border border-neutral-200 text-neutral-800 font-medium">
                    <option value="all">Todas las categorías (${allProducts.length})</option>
                    ${categories.map(c => `<option value="${c.id}" ${this.state.category === c.id ? 'selected' : ''}>${c.name} (${countByCategory(c.id)})</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label class="block text-[11px] font-semibold text-neutral-500 mb-1">Marca</label>
                  <select id="mobile-brand-select" class="w-full py-2 px-3 rounded-xl bg-[#f5f7fa] border border-neutral-200 text-neutral-800 font-medium">
                    <option value="all">Todas las marcas</option>
                    ${brandNames.map(b => `<option value="${store.escapeHtml(b)}" ${this.state.brand.toLowerCase() === b.toLowerCase() ? 'selected' : ''}>${store.escapeHtml(b)}</option>`).join('')}
                  </select>
                </div>
              </div>
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-1.5">
                  <button type="button" data-type="all" class="type-filter-btn px-3 py-1.5 rounded-full ${this.state.type === 'all' ? 'bg-neutral-900 text-white font-semibold' : 'bg-[#f4f5f7] text-neutral-700'}">Todos</button>
                  <button type="button" data-type="direct_sale" class="type-filter-btn px-3 py-1.5 rounded-full ${this.state.type === 'direct_sale' ? 'bg-emerald-600 text-white font-semibold' : 'bg-[#f4f5f7] text-neutral-700'}">Compra directa</button>
                  <button type="button" data-type="quote" class="type-filter-btn px-3 py-1.5 rounded-full ${this.state.type === 'quote' ? 'bg-neutral-900 text-white font-semibold' : 'bg-[#f4f5f7] text-neutral-700'}">Bajo cotización</button>
                </div>
                <button type="button" class="catalog-clear-all text-[11px] font-semibold text-red-600 hover:underline ${activeFiltersCount > 0 ? '' : 'hidden'}">
                  Limpiar filtros
                </button>
              </div>
            </div>
          </div>
        </section>
        <div id="catalog-floating-dock" class="fixed bottom-4 left-4 right-20 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-[calc(100%-3rem)] max-w-2xl z-40 flex flex-col gap-2.5 pointer-events-none">
          <div id="compare-bar" class="hidden pointer-events-auto"></div>
          <div id="quote-list-bar" class="hidden pointer-events-auto"></div>
        </div>
        <!-- Main Workspace (#eef1f6 Soft Slate): Sticky Left Sidebar + Clean Product Grid -->
        <section class="bg-[#eef1f6] text-neutral-900 py-8 sm:py-10 min-h-[60vh]">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              <!-- Left Sticky Faceted Sidebar (Desktop lg+) -->
              <aside class="hidden lg:block lg:col-span-3 lg:sticky lg:top-28 space-y-4">
                <div class="bg-white rounded-2xl border border-neutral-200/80 p-4 shadow-xs space-y-4">
                  <!-- Search -->
                  <div>
                    <label for="catalog-search-input" class="block text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                      Buscar equipo
                    </label>
                    <div class="relative">
                      <input type="text" id="catalog-search-input" value="${store.escapeHtml(this.state.search)}" placeholder="Modelo, sensor, central..." class="w-full text-xs pl-9 pr-8 py-2 rounded-xl bg-[#f5f7fa] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500 transition-colors" />
                      <svg class="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                      <button type="button" id="clear-search-btn" class="${this.state.search ? '' : 'hidden'} absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-900 text-xs">✕</button>
                    </div>
                  </div>
                  <!-- Modalidad Comercial -->
                  <div class="pt-3.5 border-t border-neutral-100 space-y-1.5">
                    <span class="block text-[11px] font-bold uppercase tracking-wider text-neutral-400">Modalidad</span>
                    <div class="space-y-1 text-xs">
                      <button type="button" data-type="all" class="type-filter-btn w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl transition-colors ${this.state.type === 'all' ? 'bg-neutral-900 text-white font-semibold' : 'text-neutral-700 hover:bg-[#f5f7fa]'}">
                        <span>Todos los equipos</span>
                        <span class="font-mono text-[11px] opacity-70">${countByType('all')}</span>
                      </button>
                      <button type="button" data-type="direct_sale" class="type-filter-btn w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl transition-colors ${this.state.type === 'direct_sale' ? 'bg-emerald-600 text-white font-semibold' : 'text-neutral-700 hover:bg-[#f5f7fa]'}">
                        <span>Compra directa</span>
                        <span class="font-mono text-[11px] opacity-70">${countByType('direct_sale')}</span>
                      </button>
                      <button type="button" data-type="quote" class="type-filter-btn w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl transition-colors ${this.state.type === 'quote' ? 'bg-neutral-900 text-white font-semibold' : 'text-neutral-700 hover:bg-[#f5f7fa]'}">
                        <span>Bajo cotización</span>
                        <span class="font-mono text-[11px] opacity-70">${countByType('quote')}</span>
                      </button>
                    </div>
                  </div>
                  <!-- Categorías -->
                  <div class="pt-3.5 border-t border-neutral-100 space-y-1.5">
                    <span class="block text-[11px] font-bold uppercase tracking-wider text-neutral-400">Categorías</span>
                    <div class="space-y-0.5 text-xs">
                      <button type="button" data-cat="all" class="cat-sidebar-btn w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left transition-colors ${this.state.category === 'all' ? 'text-red-600 font-bold bg-red-50/70' : 'text-neutral-700 hover:bg-[#f5f7fa]'}">
                        <span>Todas</span>
                        <span class="font-mono text-[11px] text-neutral-400">${allProducts.length}</span>
                      </button>
                      ${categories.map(c => `
                        <button type="button" data-cat="${c.id}" class="cat-sidebar-btn w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left transition-colors ${this.state.category === c.id ? 'text-red-600 font-bold bg-red-50/70' : 'text-neutral-700 hover:bg-[#f5f7fa]'}">
                          <span class="truncate pr-2">${c.name}</span>
                          <span class="font-mono text-[11px] text-neutral-400">${countByCategory(c.id)}</span>
                        </button>
                      `).join('')}
                    </div>
                  </div>
                  <!-- Marca -->
                  <div class="pt-3.5 border-t border-neutral-100 space-y-1.5">
                    <label for="catalog-brand-select" class="block text-[11px] font-bold uppercase tracking-wider text-neutral-400">Marca</label>
                    <select id="catalog-brand-select" class="w-full text-xs py-2 px-3 rounded-xl bg-[#f5f7fa] border border-neutral-200 text-neutral-800 font-medium focus:outline-none focus:bg-white focus:border-red-500">
                      <option value="all">Todas las marcas</option>
                      ${brandNames.map(b => `
                        <option value="${store.escapeHtml(b)}" ${this.state.brand.toLowerCase() === b.toLowerCase() ? 'selected' : ''}>${store.escapeHtml(b)}</option>
                      `).join('')}
                    </select>
                  </div>
                  <div id="sidebar-reset-wrap" class="${activeFiltersCount > 0 ? 'pt-3 border-t border-neutral-100' : 'hidden'}">
                    <button type="button" class="catalog-clear-all w-full py-2 px-3 rounded-xl bg-[#f5f7fa] hover:bg-neutral-200 text-neutral-700 text-xs font-semibold transition-colors">
                      Restablecer filtros
                    </button>
                  </div>
                </div>
              </aside>
              <!-- Right Product Column (9 cols desktop / full width mobile) -->
              <div class="lg:col-span-9 space-y-4">
                ${Array.isArray(ONFIRE_DATA.kits) && ONFIRE_DATA.kits.length > 0 ? `
                  <div class="bg-white rounded-2xl border border-neutral-200/80 p-4 sm:p-5 shadow-xs space-y-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span class="text-[10px] font-bold uppercase tracking-widest text-red-600 block">Kits de Referencia por Escenario</span>
                        <h2 class="text-sm sm:text-base font-extrabold text-neutral-900">Soluciones pre-armadas según tu instalación</h2>
                      </div>
                      <span class="text-[11px] text-neutral-500">Agrega o cotiza en 1 clic</span>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                      ${ONFIRE_DATA.kits.map(kit => {
                        const kitPrice = kit.type === 'direct_sale' && Array.isArray(kit.items)
                          ? kit.items.reduce((sum, entry) => {
                              const p = allProducts.find(pr => pr.id === entry.id);
                              return sum + (p && p.price ? Number(p.price) * entry.qty : 0);
                            }, 0)
                          : null;
                        return `
                          <div class="rounded-xl bg-[#f8fafc] border border-neutral-200/80 p-3.5 flex flex-col justify-between gap-3">
                            <div class="space-y-1">
                              <div class="flex items-center justify-between gap-2">
                                <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white border border-neutral-200 text-neutral-700">${store.escapeHtml(kit.badge)}</span>
                                ${kitPrice ? `<span class="text-xs font-extrabold text-neutral-900 tabular-nums">$${kitPrice.toFixed(2)} USD</span>` : ''}
                              </div>
                              <h3 class="text-xs font-extrabold text-neutral-900 leading-snug pt-1">${store.escapeHtml(kit.title)}</h3>
                              <p class="text-[11px] text-neutral-500 leading-snug">${store.escapeHtml(kit.subtitle)}</p>
                            </div>
                            ${kit.type === 'direct_sale' ? `
                              <button type="button" class="add-kit-cart-btn w-full py-2 px-3 rounded-lg bg-neutral-900 hover:bg-red-600 text-white text-[11px] font-bold transition-colors cursor-pointer" data-kit-id="${kit.id}">
                                Agregar kit al carrito
                              </button>
                            ` : `
                              <a href="#/cotizacion?kit=${kit.id}" class="block w-full py-2 px-3 rounded-lg bg-white hover:bg-neutral-900 border border-neutral-300 text-neutral-900 hover:text-white text-[11px] font-bold text-center transition-colors">
                                Cotizar este kit →
                              </a>
                            `}
                          </div>
                        `;
                      }).join('')}
                    </div>
                  </div>
                ` : ''}
                <!-- Clean Counter & Sort Bar -->
                <div class="bg-white rounded-2xl border border-neutral-200/80 px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3 shadow-xs text-xs">
                  <div id="catalog-counter" class="text-neutral-600 font-medium">
                    <!-- Loaded dynamically -->
                  </div>
                  <div class="hidden lg:flex items-center gap-2">
                    <label for="catalog-sort-select" class="text-neutral-400">Ordenar:</label>
                    <select id="catalog-sort-select" class="text-xs py-1.5 px-3 rounded-xl bg-[#f5f7fa] border border-neutral-200 text-neutral-800 font-semibold focus:outline-none focus:border-red-500">
                      <option value="featured" ${this.state.sortBy === 'featured' ? 'selected' : ''}>Destacados</option>
                      <option value="price_asc" ${this.state.sortBy === 'price_asc' ? 'selected' : ''}>Precio: menor a mayor</option>
                      <option value="price_desc" ${this.state.sortBy === 'price_desc' ? 'selected' : ''}>Precio: mayor a menor</option>
                      <option value="name" ${this.state.sortBy === 'name' ? 'selected' : ''}>Nombre (A-Z)</option>
                    </select>
                  </div>
                </div>
                <!-- Calm Responsive Product Grid -->
                <div id="catalog-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  <!-- Populated by renderGrid() -->
                </div>
              </div>
            </div>
          </div>
        </section>
        <div id="catalog-floating-dock" class="fixed bottom-4 left-4 right-20 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-[calc(100%-3rem)] max-w-2xl z-40 flex flex-col gap-2.5 pointer-events-none">
          <div id="compare-bar" class="hidden pointer-events-auto"></div>
          <div id="quote-list-bar" class="hidden pointer-events-auto"></div>
        </div>
      </div>
    `;
  },
  getFilteredProducts() {
    let list = [...store.getProducts()];
    if (this.state.search) {
      const q = this.state.search.toLowerCase();
      list = list.filter(p =>
        (p.name || '').toLowerCase().includes(q) ||
        (p.brand || '').toLowerCase().includes(q) ||
        (p.categoryName || '').toLowerCase().includes(q) ||
        (p.shortDescription || '').toLowerCase().includes(q)
      );
    }
    if (this.state.category !== 'all') {
      list = list.filter(p => p.category === this.state.category);
    }
    if (this.state.brand !== 'all') {
      list = list.filter(p => (p.brand || '').toLowerCase() === this.state.brand.toLowerCase());
    }
    if (this.state.type !== 'all') {
      list = list.filter(p => p.type === this.state.type);
    }
    if (this.state.sortBy === 'price_asc') {
      list.sort((a, b) => (a.price || 999999) - (b.price || 999999));
    } else if (this.state.sortBy === 'price_desc') {
      list.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (this.state.sortBy === 'name') {
      list.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    } else {
      list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    return list;
  },
  syncFilterControls() {
    const activeFiltersCount =
      (this.state.category !== 'all' ? 1 : 0) +
      (this.state.brand !== 'all' ? 1 : 0) +
      (this.state.type !== 'all' ? 1 : 0) +
      (this.state.search ? 1 : 0);
    const mobileCount = document.getElementById('mobile-filters-count');
    if (mobileCount) {
      mobileCount.textContent = String(activeFiltersCount);
      mobileCount.classList.toggle('hidden', activeFiltersCount === 0);
      mobileCount.classList.toggle('inline-flex', activeFiltersCount > 0);
    }
    const sidebarReset = document.getElementById('sidebar-reset-wrap');
    if (sidebarReset) {
      sidebarReset.classList.toggle('hidden', activeFiltersCount === 0);
    }
    const clearSearchBtn = document.getElementById('clear-search-btn');
    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle('hidden', !this.state.search);
    }
    document.querySelectorAll('.cat-sidebar-btn').forEach(btn => {
      const cat = btn.getAttribute('data-cat');
      const isActive = this.state.category === cat;
      btn.className = `cat-sidebar-btn w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left transition-colors ${
        isActive ? 'text-red-600 font-bold bg-red-50/70' : 'text-neutral-700 hover:bg-[#f5f7fa]'
      }`;
    });
    document.querySelectorAll('.type-filter-btn').forEach(btn => {
      const val = btn.getAttribute('data-type');
      const isActive = this.state.type === val;
      if (btn.closest('aside')) {
        let activeCls = 'bg-neutral-900 text-white font-semibold';
        if (val === 'direct_sale') activeCls = 'bg-emerald-600 text-white font-semibold';
        btn.className = `type-filter-btn w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl transition-colors ${
          isActive ? activeCls : 'text-neutral-700 hover:bg-[#f5f7fa]'
        }`;
      } else {
        let activeCls = 'bg-neutral-900 text-white font-semibold';
        if (val === 'direct_sale') activeCls = 'bg-emerald-600 text-white font-semibold';
        btn.className = `type-filter-btn px-3 py-1.5 rounded-full ${
          isActive ? activeCls : 'bg-[#f4f5f7] text-neutral-700'
        }`;
      }
    });
    document.querySelectorAll('.catalog-clear-all').forEach(btn => {
      if (!btn.closest('#sidebar-reset-wrap')) {
        btn.classList.toggle('hidden', activeFiltersCount === 0);
      }
    });
  },
  renderGrid() {
    const grid = document.getElementById('catalog-grid');
    const counter = document.getElementById('catalog-counter');
    if (!grid) return;
    this.syncFilterControls();
    const filtered = this.getFilteredProducts();
    const total = store.getProducts().length;
    if (counter) {
      counter.innerHTML = `Mostrando <strong class="text-neutral-900">${filtered.length}</strong> de <strong class="text-neutral-900">${total}</strong> productos`;
    }
    if (filtered.length === 0) {
      grid.className = 'col-span-full';
      grid.innerHTML = `
        <div class="text-center py-14 p-8 rounded-2xl bg-white border border-neutral-200/80 space-y-4 max-w-md mx-auto shadow-xs">
          <div class="w-12 h-12 rounded-2xl bg-[#f4f5f7] flex items-center justify-center text-neutral-500 mx-auto">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>
          <h3 class="text-base font-bold text-neutral-900">No encontramos productos con estos filtros</h3>
          <p class="text-xs text-neutral-500">Prueba ajustando la búsqueda o restableciendo la categoría y marca.</p>
          <button id="reset-filters-btn" class="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition-colors">
            Restablecer filtros
          </button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-filters-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => this.resetAllFilters());
      }
      return;
    }
    grid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5';
    grid.innerHTML = filtered.map(p => {
      const isAvailable = p.stock > 0 || p.inStock === true || p.availability === 'Disponible';
      const stockLabel = p.availability || (isAvailable ? 'Disponible' : 'Bajo pedido');
      const safeName = store.escapeHtml(p.name);
      const safeBrand = store.escapeHtml(p.brand);
      const safeDesc = store.escapeHtml(p.shortDescription || '');
      const safeStock = store.escapeHtml(stockLabel);
      const inQuoteList = p.type === 'quote' && quoteListStore.hasItem(p.id);
      const inCompare = compareStore.hasItem(p.id);
    return `
      <div class="group bg-white rounded-2xl p-4 sm:p-5 border border-neutral-200/80 hover:border-neutral-300 shadow-xs hover:shadow-lg hover:shadow-neutral-900/[0.05] transition-all duration-200 flex flex-col justify-between">
        <div>
          <!-- Clean Image Stage (sin etiquetas encima) -->
          <a href="#/producto/${p.id}" class="block rounded-xl bg-[#f4f5f7] aspect-[4/3] p-5 flex items-center justify-center overflow-hidden transition-colors duration-300 group-hover:bg-[#eceef2]">
            <img src="${store.safeUrl(p.thumbnail, 'assets/images/prod-dod-220.svg')}" alt="${safeName}" loading="lazy" class="max-h-32 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-md" />
          </a>
          <!-- Calm 4-Signal Hierarchy (sin estrellas falsas) -->
          <div class="pt-4 space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-medium text-neutral-500">${safeBrand}</span>
              <span class="text-[11px] font-semibold ${isAvailable ? 'text-emerald-600' : 'text-neutral-500'} inline-flex items-center gap-1.5">
                <span class="w-1.5 h-1.5 rounded-full ${isAvailable ? 'bg-emerald-500' : 'bg-neutral-400'}"></span>
                ${safeStock}
              </span>
            </div>
            <h3 class="text-[15px] font-bold text-neutral-900 group-hover:text-red-600 transition-colors leading-snug line-clamp-2 min-h-[2.5rem]">
              <a href="#/producto/${p.id}">${safeName}</a>
            </h3>
            ${safeDesc ? `
              <p class="text-xs text-neutral-500 leading-relaxed line-clamp-1">
                ${safeDesc}
              </p>
            ` : ''}
            <div class="pt-2 flex items-baseline justify-between gap-2">
              ${p.type === 'direct_sale' && p.price != null ? `
                <span class="text-lg font-extrabold text-neutral-950 tabular-nums">$${Number(p.price).toFixed(2)} <span class="text-[11px] font-medium text-neutral-400">USD</span></span>
              ` : `
                <span class="text-xs font-bold text-neutral-700">Bajo cotización</span>
              `}
              <div class="flex items-center gap-2 shrink-0">
                <button type="button" data-compare-id="${p.id}" class="toggle-compare-btn px-2 py-0.5 rounded-md border text-[10px] font-bold transition-colors cursor-pointer ${inCompare ? 'bg-neutral-900 border-neutral-900 text-white' : 'bg-white border-neutral-200 text-neutral-500 hover:text-neutral-900 hover:border-neutral-400'}" title="Comparar hasta 3 equipos">
                  ${inCompare ? '✓ Comparar' : '⚖ Comparar'}
                </button>
                <a href="#/producto/${p.id}" class="text-xs font-semibold text-neutral-400 hover:text-neutral-900 transition-colors">
                  Ver ficha →
                </a>
              </div>
            </div>
          </div>
        </div>
        <!-- 1 Clear Primary CTA -->
        <div class="pt-3.5">
          ${p.type === 'direct_sale' ? `
            <button type="button" class="add-to-cart-quick w-full py-2.5 px-4 rounded-xl bg-neutral-100 hover:bg-red-600 group-hover:bg-neutral-900 group-hover:hover:bg-red-600 text-neutral-900 group-hover:text-white font-bold text-xs transition-all duration-200 cursor-pointer" data-id="${p.id}">
              Agregar al carrito
            </button>
          ` : `
            <div class="flex items-center gap-2">
              <a href="#/cotizacion?producto=${p.id}" class="flex-1 py-2.5 px-3 rounded-xl bg-neutral-100 hover:bg-neutral-900 text-neutral-800 hover:text-white font-bold text-xs text-center transition-all duration-200">
                Cotizar
              </a>
              <button type="button" data-quote-id="${p.id}" class="toggle-quote-list-btn shrink-0 py-2.5 px-3 rounded-xl border text-xs font-bold transition-all duration-200 cursor-pointer ${inQuoteList ? 'bg-orange-500 border-orange-500 text-white' : 'bg-white border-neutral-200 text-neutral-700 hover:border-neutral-900 hover:text-neutral-900'}" title="Agregar varios equipos a una sola cotización">
                ${inQuoteList ? '✓ En lista' : '+ Lista'}
              </button>
            </div>
          `}
        </div>
      </div>
    `}).join('');
    grid.querySelectorAll('.add-to-cart-quick').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        const prod = store.getProductById(id) || ONFIRE_DATA.products.find(p => p.id === id);
        if (prod) {
          cartStore.addItem(prod, 1);
          modals.openCartDrawer();
          toast.show({
            title: 'Producto añadido',
            message: `${prod.name} se agregó a tu carrito.`,
            type: 'success'
          });
        }
      });
    });
    grid.querySelectorAll('.toggle-quote-list-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.getAttribute('data-quote-id');
        const prod = store.getProductById(id) || ONFIRE_DATA.products.find(p => p.id === id);
        if (!prod) return;
        quoteListStore.toggleItem(prod);
        this.renderGrid();
        this.renderQuoteListBar();
        this.renderCompareBar();
      });
    });
    grid.querySelectorAll('.toggle-compare-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.getAttribute('data-compare-id');
        const prod = store.getProductById(id) || ONFIRE_DATA.products.find(p => p.id === id);
        if (!prod) return;
        const res = compareStore.toggleItem(prod);
        if (res.maxReached) {
          toast.show({
            title: 'Máximo 3 equipos',
            message: 'Quita un equipo de la comparativa antes de agregar otro.',
            type: 'warning'
          });
          return;
        }
        this.renderGrid();
        this.renderCompareBar();
      });
    });
  },
  renderCompareBar() {
    const bar = document.getElementById('compare-bar');
    if (!bar) return;
    const items = compareStore.getItems();
    if (items.length === 0) {
      bar.className = 'hidden';
      bar.innerHTML = '';
      return;
    }
    bar.className = 'pointer-events-auto bg-white/95 backdrop-blur-md text-neutral-900 rounded-2xl border border-neutral-300 shadow-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3';
    bar.innerHTML = `
      <div class="flex items-center gap-2.5 min-w-0">
        <span class="w-7 h-7 rounded-lg bg-neutral-900 text-white text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums">${items.length}/3</span>
        <div class="min-w-0">
          <p class="text-xs font-bold text-neutral-900 truncate">Comparador técnico</p>
          <p class="text-[11px] text-neutral-500 truncate">${items.map(i => store.escapeHtml(i.name)).join(' · ')}</p>
        </div>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <button type="button" id="clear-compare-bar-btn" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer">
          Limpiar
        </button>
        <button type="button" id="open-compare-modal-btn" class="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-red-600 text-white text-xs font-bold transition-colors whitespace-nowrap cursor-pointer">
          Comparar equipos →
        </button>
      </div>
    `;
    document.getElementById('clear-compare-bar-btn')?.addEventListener('click', () => {
      compareStore.clear();
      this.renderCompareBar();
      this.renderGrid();
    });
    document.getElementById('open-compare-modal-btn')?.addEventListener('click', () => {
      modals.openProductComparatorModal(compareStore.getItems(), (removedId) => {
        compareStore.removeItem(removedId);
        this.renderCompareBar();
        this.renderGrid();
      });
    });
  },
  renderQuoteListBar() {
    const bar = document.getElementById('quote-list-bar');
    if (!bar) return;
    const items = quoteListStore.getItems();
    if (items.length === 0) {
      bar.className = 'hidden';
      bar.innerHTML = '';
      return;
    }
    bar.className = 'pointer-events-auto bg-[#0d0f13]/95 backdrop-blur-md text-white rounded-2xl border border-white/10 shadow-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3';
    bar.innerHTML = `
      <div class="flex items-center gap-3 min-w-0">
        <span class="w-7 h-7 rounded-lg bg-orange-500 text-white text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums">${items.length}</span>
        <div class="min-w-0">
          <p class="text-xs font-bold text-white truncate">Lista de cotización técnica</p>
          <p class="text-[11px] text-neutral-400 truncate">${items.map(i => store.escapeHtml(i.name)).join(' · ')}</p>
        </div>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <button type="button" id="clear-quote-list-bar-btn" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer">
          Limpiar
        </button>
        <a href="#/cotizacion?quotelist=1" class="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors whitespace-nowrap">
          Enviar lista a Cotización →
        </a>
      </div>
    `;
    const clearBtn = document.getElementById('clear-quote-list-bar-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        quoteListStore.clear();
        this.renderQuoteListBar();
        this.renderCompareBar();
        this.renderGrid();
      });
    }
  },
  resetAllFilters() {
    this.state = { category: 'all', brand: 'all', type: 'all', search: '', sortBy: 'featured' };
    const deskSearch = document.getElementById('catalog-search-input');
    const mobSearch = document.getElementById('mobile-catalog-search');
    const brandSel = document.getElementById('catalog-brand-select');
    const mobBrandSel = document.getElementById('mobile-brand-select');
    const mobCatSel = document.getElementById('mobile-cat-select');
    const sortSel = document.getElementById('catalog-sort-select');
    const mobSortSel = document.getElementById('mobile-catalog-sort');
    if (deskSearch) deskSearch.value = '';
    if (mobSearch) mobSearch.value = '';
    if (brandSel) brandSel.value = 'all';
    if (mobBrandSel) mobBrandSel.value = 'all';
    if (mobCatSel) mobCatSel.value = 'all';
    if (sortSel) sortSel.value = 'featured';
    if (mobSortSel) mobSortSel.value = 'featured';
    this.renderGrid();
  },
  updateUI() {
    this.renderGrid();
  },
  mount() {
    this.renderGrid();
    this.renderQuoteListBar();
    this.renderCompareBar();
    const searchInput = document.getElementById('catalog-search-input');
    const mobSearchInput = document.getElementById('mobile-catalog-search');
    const syncSearch = (val) => {
      this.state.search = val.trim();
      if (searchInput && searchInput.value !== val) searchInput.value = val;
      if (mobSearchInput && mobSearchInput.value !== val) mobSearchInput.value = val;
      this.renderGrid();
    };
    if (searchInput) searchInput.addEventListener('input', () => syncSearch(searchInput.value));
    if (mobSearchInput) mobSearchInput.addEventListener('input', () => syncSearch(mobSearchInput.value));
    const clearSearchBtn = document.getElementById('clear-search-btn');
    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', () => syncSearch(''));
    }
    // Sidebar Category buttons
    document.querySelectorAll('.cat-sidebar-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.state.category = btn.getAttribute('data-cat');
        const mobCat = document.getElementById('mobile-cat-select');
        if (mobCat) mobCat.value = this.state.category;
        this.renderGrid();
      });
    });
    // Mobile Category select
    const mobCatSel = document.getElementById('mobile-cat-select');
    if (mobCatSel) {
      mobCatSel.addEventListener('change', () => {
        this.state.category = mobCatSel.value;
        this.renderGrid();
      });
    }
    // Brand selects (Desktop & Mobile)
    const brandSel = document.getElementById('catalog-brand-select');
    const mobBrandSel = document.getElementById('mobile-brand-select');
    const syncBrand = (val) => {
      this.state.brand = val;
      if (brandSel) brandSel.value = val;
      if (mobBrandSel) mobBrandSel.value = val;
      this.renderGrid();
    };
    if (brandSel) brandSel.addEventListener('change', () => syncBrand(brandSel.value));
    if (mobBrandSel) mobBrandSel.addEventListener('change', () => syncBrand(mobBrandSel.value));
    // Sort selects (Desktop & Mobile)
    const sortSel = document.getElementById('catalog-sort-select');
    const mobSortSel = document.getElementById('mobile-catalog-sort');
    const syncSort = (val) => {
      this.state.sortBy = val;
      if (sortSel) sortSel.value = val;
      if (mobSortSel) mobSortSel.value = val;
      this.renderGrid();
    };
    if (sortSel) sortSel.addEventListener('change', () => syncSort(sortSel.value));
    if (mobSortSel) mobSortSel.addEventListener('change', () => syncSort(mobSortSel.value));
    // Modalidad buttons (Desktop & Mobile)
    document.querySelectorAll('.type-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.state.type = btn.getAttribute('data-type');
        this.renderGrid();
      });
    });
    // Mobile drawer toggle
    const mobToggle = document.getElementById('mobile-filters-toggle');
    const mobDrawer = document.getElementById('mobile-filters-drawer');
    if (mobToggle && mobDrawer) {
      mobToggle.addEventListener('click', () => {
        this.mobileFiltersOpen = !this.mobileFiltersOpen;
        mobDrawer.classList.toggle('hidden', !this.mobileFiltersOpen);
      });
    }
    // Reset all buttons
    document.querySelectorAll('.catalog-clear-all').forEach(btn => {
      btn.addEventListener('click', () => this.resetAllFilters());
    });
    // Reference Kits 1-click Add to Cart
    document.querySelectorAll('.add-kit-cart-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const kitId = btn.getAttribute('data-kit-id');
        const kit = (ONFIRE_DATA.kits || []).find(k => k.id === kitId);
        if (!kit || !Array.isArray(kit.items)) return;
        let added = 0;
        kit.items.forEach(entry => {
          const prod = store.getProductById(entry.id) || ONFIRE_DATA.products.find(p => p.id === entry.id);
          if (prod) {
            cartStore.addItem(prod, entry.qty || 1);
            added += entry.qty || 1;
          }
        });
        if (added > 0) {
          modals.openCartDrawer();
          toast.show({
            title: 'Kit agregado al carrito',
            message: `${kit.title} (${added} equipos) listo en tu carrito.`,
            type: 'success'
          });
        }
      });
    });
  }
};
// ==================== js/views/productDetailView.js ====================
/**
 * ONFIRE - FICHA DE PRODUCTO PREMIUM (/producto/:id)
 * Lectura guiada sin traslapes, botones lado a lado en rounded-xl,
 * señales B2B reales (SRI, entrega, garantía) y pestañas técnicas ordenadas.
 */
const productDetailView = {
  currentQty: 1,
  activeDetailTab: 'specs', // 'specs', 'features', 'desc'
  render(params = {}) {
    const productId = params.id;
    const product = store.getProductById(productId) || ONFIRE_DATA.products.find(p => p.id === productId || p.slug === productId) || store.getProducts()[0];
    this.currentQty = 1;
    const related = store.getProducts()
      .filter(p => p.id !== product.id && (p.category === product.category || p.brand === product.brand))
      .slice(0, 4);
    const gallery = (product.gallery && product.gallery.length > 0) ? product.gallery : [product.thumbnail || 'assets/images/prod-dod-220.svg'];
    const features = product.features || [];
    const applications = product.applications || [];
    const specifications = product.specifications || [];
    const isAvailable = product.stock > 0 || product.inStock === true || product.availability === 'Disponible';
    const stockLabel = product.availability || (isAvailable ? 'Disponible' : 'Bajo pedido');
    // Default active tab cleanly to whichever section exists first
    if (specifications.length > 0) {
      this.activeDetailTab = 'specs';
    } else if (features.length > 0) {
      this.activeDetailTab = 'features';
    } else {
      this.activeDetailTab = 'desc';
    }
    const tabs = [];
    if (specifications.length > 0) tabs.push({ id: 'specs', label: 'Especificaciones Técnicas' });
    if (features.length > 0 || applications.length > 0) tabs.push({ id: 'features', label: 'Características y Aplicaciones' });
    if (product.description) tabs.push({ id: 'desc', label: 'Descripción General' });
    const safeName = store.escapeHtml(product.name);
    const safeBrand = store.escapeHtml(product.brand);
    const safeCat = store.escapeHtml(product.categoryName || product.category);
    const safeThumb = store.safeUrl(product.thumbnail, 'assets/images/prod-dod-220.svg');
    return `
      <div>
        <!-- Slim Obsidian Breadcrumb Header -->
        <section class="bg-[#07090e] text-neutral-400 pt-28 sm:pt-32 pb-5 border-b border-white/[0.06]">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav class="flex items-center gap-2 text-xs overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <a href="#/" class="hover:text-white transition-colors">Inicio</a>
              <span class="text-neutral-600">/</span>
              <a href="#/productos" class="hover:text-white transition-colors">Productos</a>
              <span class="text-neutral-600">/</span>
              <a href="#/productos?cat=${store.escapeHtml(product.category)}" class="hover:text-white transition-colors">${safeCat}</a>
              <span class="text-neutral-600">/</span>
              <span class="text-white font-semibold">${safeName}</span>
            </nav>
          </div>
        </section>
        <!-- Main White Product Showcase -->
        <section class="bg-white text-neutral-900 py-10 sm:py-14">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <!-- Left Column: Visual Gallery (6 cols) -->
              <div class="lg:col-span-6 space-y-3.5">
                <div class="rounded-3xl bg-[#f4f5f7] border border-neutral-200/70 p-6 sm:p-10 flex items-center justify-center min-h-[280px] sm:min-h-[360px]">
                  <img id="main-product-img" src="${safeThumb}" alt="${safeName}" class="max-h-60 sm:max-h-72 w-auto object-contain drop-shadow-xl transition-all duration-300" />
                </div>
                ${gallery.length > 1 ? `
                  <div class="flex items-center gap-3 overflow-x-auto pb-1">
                    <button type="button" class="gallery-thumb-btn active p-2 rounded-xl bg-[#f4f5f7] border-2 border-red-600 transition-all flex-shrink-0" data-src="${safeThumb}">
                      <img src="${safeThumb}" alt="${safeName} vista 1" class="w-12 h-12 sm:w-14 sm:h-14 object-contain" />
                    </button>
                    ${gallery.filter(g => g !== product.thumbnail).map((img, i) => `
                      <button type="button" class="gallery-thumb-btn p-2 rounded-xl bg-[#f4f5f7] border-2 border-transparent hover:border-neutral-300 transition-all flex-shrink-0" data-src="${store.safeUrl(img, safeThumb)}">
                        <img src="${store.safeUrl(img, safeThumb)}" alt="${safeName} vista ${i + 2}" class="w-12 h-12 sm:w-14 sm:h-14 object-contain" />
                      </button>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
              <!-- Right Column: Clean Step-by-Step Commercial Box (6 cols) -->
              <div class="lg:col-span-6 space-y-5">
                <div>
                  <div class="flex flex-wrap items-center gap-2.5 mb-2">
                    <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-red-50 text-red-600">
                      ${safeBrand}
                    </span>
                    <span class="text-xs text-neutral-500 font-medium">${safeCat}</span>
                  </div>
                  <h1 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight leading-snug">
                    ${safeName}
                  </h1>
                  <p class="text-sm text-neutral-600 mt-2.5 leading-relaxed">
                    ${store.escapeHtml(product.shortDescription || product.description || '')}
                  </p>
                </div>
                <!-- Pricing & Unobstructed Buying Card -->
                <div class="p-5 sm:p-6 rounded-2xl bg-[#f5f7fa] border border-neutral-200/80 space-y-4">
                  <div class="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      ${product.type === 'direct_sale' && product.price != null ? `
                        <span class="text-[11px] uppercase font-bold tracking-wider text-neutral-400 block">Precio unitario</span>
                        <div class="text-3xl font-extrabold text-neutral-900 tabular-nums mt-0.5">
                          $${Number(product.price).toFixed(2)} <span class="text-sm font-semibold text-neutral-400">USD</span>
                        </div>
                        <span class="text-[11px] text-neutral-500 mt-0.5 block">+ IVA 15% · Facturación comercial</span>
                      ` : `
                        <span class="text-[11px] uppercase font-bold tracking-wider text-orange-600 block">Venta Especializada</span>
                        <div class="text-2xl font-extrabold text-neutral-900 mt-0.5">
                          Precio bajo cotización
                        </div>
                      `}
                    </div>
                    <div class="sm:text-right">
                      <span class="text-xs font-semibold ${isAvailable ? 'text-emerald-600' : 'text-neutral-500'} inline-flex items-center gap-1.5">
                        <span class="w-2 h-2 rounded-full ${isAvailable ? 'bg-emerald-500' : 'bg-neutral-400'}"></span>
                        ${store.escapeHtml(stockLabel)}
                      </span>
                      <span class="text-[11px] text-neutral-500 mt-0.5 block">Guayaquil 24–48h · Envíos Ecuador</span>
                    </div>
                  </div>
                  ${product.type === 'direct_sale' ? `
                    <div class="space-y-4 pt-4 border-t border-neutral-200/80">
                      <div class="flex flex-wrap items-center justify-between gap-3">
                        <div class="flex items-center gap-3">
                          <span class="text-xs font-semibold text-neutral-600">Cantidad:</span>
                          <div class="flex items-center border border-neutral-300 rounded-xl overflow-hidden bg-white">
                            <button type="button" id="qty-minus-btn" class="px-3.5 py-2 text-sm text-neutral-700 hover:bg-neutral-100 font-bold transition-colors">-</button>
                            <span id="qty-display" class="px-4 py-2 text-sm text-neutral-900 font-bold w-12 text-center tabular-nums">1</span>
                            <button type="button" id="qty-plus-btn" class="px-3.5 py-2 text-sm text-neutral-700 hover:bg-neutral-100 font-bold transition-colors">+</button>
                          </div>
                        </div>
                        <span class="text-[11px] text-neutral-500">Descuentos por volumen</span>
                      </div>
                      <!-- Side-by-side Primary Actions (rounded-xl, zero overlap) -->
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button type="button" id="add-to-cart-main-btn" class="w-full py-3.5 px-4 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer">
                          <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                          <span>Agregar al carrito</span>
                        </button>
                        <button type="button" id="buy-now-btn" class="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-red-600/20 transition-all cursor-pointer">
                          Comprar ahora
                        </button>
                      </div>
                    </div>
                  ` : `
                    <div class="space-y-4 pt-4 border-t border-neutral-200/80">
                      <p class="text-xs text-neutral-600 leading-relaxed">
                        Este equipo requiere dimensionamiento técnico según las características del proyecto para emitir una cotización formal.
                      </p>
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <a href="#/cotizacion?producto=${product.id}" class="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm text-center shadow-md shadow-red-600/20 transition-all">
                          Solicitar cotización
                        </a>
                        <button type="button" id="pdp-toggle-quote-list-btn" class="w-full py-3.5 px-4 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${quoteListStore.hasItem(product.id) ? 'bg-orange-500 border-orange-500 text-white' : 'bg-white hover:bg-neutral-100 text-neutral-900 border-neutral-300'}">
                          ${quoteListStore.hasItem(product.id) ? `✓ En lista de cotización (${quoteListStore.getCount()})` : '+ Agregar a lista'}
                        </button>
                      </div>
                      <button type="button" id="product-advisor-btn" class="w-full py-2.5 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-semibold text-xs transition-colors cursor-pointer">
                        Hablar con un asesor técnico
                      </button>
                    </div>
                  `}
                  <!-- Integrated Support & Datasheet Utility Links -->
                  <div class="pt-2 border-t border-neutral-200/60 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <button type="button" id="product-whatsapp-btn" class="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 font-semibold transition-colors cursor-pointer">
                      <svg class="w-4 h-4 fill-emerald-600 shrink-0" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2z"/></svg>
                      <span>Consultar por WhatsApp</span>
                    </button>
                    <div class="flex items-center gap-3">
                      <button type="button" id="open-tech-sheet-btn" class="inline-flex items-center gap-1.5 text-neutral-700 hover:text-neutral-950 font-semibold transition-colors cursor-pointer">
                        <svg class="w-4 h-4 text-red-600 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                        <span>Descargar ficha PDF</span>
                      </button>
                      <button type="button" id="preview-tech-sheet-btn" class="text-[11px] font-medium text-neutral-500 hover:text-neutral-900 underline underline-offset-2 cursor-pointer">
                        Vista previa
                      </button>
                    </div>
                  </div>
                </div>
                <!-- 3-Column Commercial Assurance Strip -->
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div class="p-3 rounded-xl bg-white border border-neutral-200">
                    <span class="font-bold text-neutral-900 block">Garantía oficial</span>
                    <span class="text-neutral-500 text-[11px]">Respaldo de fabricante</span>
                  </div>
                  <div class="p-3 rounded-xl bg-white border border-neutral-200">
                    <span class="font-bold text-neutral-900 block">Facturación</span>
                    <span class="text-neutral-500 text-[11px]">Con RUC o Cédula comercial</span>
                  </div>
                  <div class="p-3 rounded-xl bg-white border border-neutral-200">
                    <span class="font-bold text-neutral-900 block">Soporte técnico</span>
                    <span class="text-neutral-500 text-[11px]">Normativa NFPA / EN 54</span>
                  </div>
                </div>
                ${(() => {
                  const localProd = ONFIRE_DATA.products.find(x => x.id === product.id);
                  const compat = product.compatibleWith || (localProd && localProd.compatibleWith) || (product.brand === 'Detnov' ? 'Lazos analógicos y centrales Detnov serie CAD-150' : '');
                  return compat ? `
                    <div class="px-4 py-3 rounded-xl bg-[#f8fafc] border border-neutral-200/80 text-xs flex items-start gap-2.5">
                      <span class="text-red-600 font-bold shrink-0">Compatibilidad:</span>
                      <span class="text-neutral-600 leading-snug">${store.escapeHtml(compat)}</span>
                    </div>
                  ` : '';
                })()}
              </div>
            </div>
          </div>
        </section>
        <!-- Progressive Disclosure Technical Tabs (#eef1f6 Soft Slate) -->
        ${tabs.length > 0 ? `
          <section class="bg-[#eef1f6] text-neutral-900 py-10 sm:py-14 border-y border-neutral-200/70">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <!-- Responsive Tab Headers -->
              <div class="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-1">
                ${tabs.map(t => `
                  <button type="button" data-pdp-tab="${t.id}" class="pdp-tab-btn px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    this.activeDetailTab === t.id
                      ? 'bg-neutral-900 text-white shadow-xs'
                      : 'bg-white text-neutral-600 hover:text-neutral-900 border border-neutral-200/80'
                  }">
                    ${t.label}
                  </button>
                `).join('')}
              </div>
              <!-- Tab Panels -->
              <div class="bg-white rounded-2xl border border-neutral-200/80 p-5 sm:p-8 shadow-xs">
                ${specifications.length > 0 ? `
                  <div data-pdp-panel="specs" class="${this.activeDetailTab === 'specs' ? 'block' : 'hidden'} space-y-4">
                    <h3 class="text-xs font-bold uppercase tracking-widest text-neutral-900">Especificaciones Técnicas Certificadas</h3>
                    <div class="overflow-x-auto rounded-xl border border-neutral-200">
                      <table class="w-full text-left text-xs">
                        <tbody class="divide-y divide-neutral-200">
                          ${specifications.map((spec, i) => `
                            <tr class="${i % 2 === 0 ? 'bg-[#f8fafc]' : 'bg-white'}">
                              <td class="py-3 px-4 sm:px-5 font-semibold text-neutral-500 w-2/5 sm:w-1/3">${store.escapeHtml(spec.label)}</td>
                              <td class="py-3 px-4 sm:px-5 text-neutral-900 font-medium">${store.escapeHtml(spec.value)}</td>
                            </tr>
                          `).join('')}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ` : ''}
                ${(features.length > 0 || applications.length > 0) ? `
                  <div data-pdp-panel="features" class="${this.activeDetailTab === 'features' ? 'block' : 'hidden'} grid grid-cols-1 md:grid-cols-2 gap-8">
                    ${features.length > 0 ? `
                      <div class="space-y-3">
                        <h3 class="text-xs font-bold uppercase tracking-widest text-neutral-900">Características Principales</h3>
                        <ul class="space-y-2.5 text-xs text-neutral-600">
                          ${features.map(f => `
                            <li class="flex items-start gap-2.5">
                              <span class="text-emerald-600 font-bold mt-0.5">✓</span>
                              <span class="leading-relaxed">${store.escapeHtml(f)}</span>
                            </li>
                          `).join('')}
                        </ul>
                      </div>
                    ` : ''}
                    ${applications.length > 0 ? `
                      <div class="space-y-3">
                        <h3 class="text-xs font-bold uppercase tracking-widest text-neutral-900">Aplicaciones Recomendadas</h3>
                        <div class="flex flex-wrap gap-2">
                          ${applications.map(app => `
                            <span class="px-3.5 py-2 rounded-xl bg-[#f5f7fa] border border-neutral-200/70 text-xs font-medium text-neutral-700">${store.escapeHtml(app)}</span>
                          `).join('')}
                        </div>
                      </div>
                    ` : ''}
                  </div>
                ` : ''}
                ${product.description ? `
                  <div data-pdp-panel="desc" class="${this.activeDetailTab === 'desc' ? 'block' : 'hidden'} space-y-3">
                    <h3 class="text-xs font-bold uppercase tracking-widest text-red-600">Descripción General</h3>
                    <p class="text-sm text-neutral-600 leading-relaxed max-w-4xl">${store.escapeHtml(product.description)}</p>
                  </div>
                ` : ''}
              </div>
            </div>
          </section>
        ` : ''}
        <!-- Obsidian Advisor Strip -->
        <section class="bg-[#07090e] text-white py-12 sm:py-14">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div class="space-y-1 text-center sm:text-left">
              <h3 class="text-lg font-bold text-white">¿Necesitas ayuda para elegir este producto?</h3>
              <p class="text-xs sm:text-sm text-neutral-400">
                Nuestros ingenieros en Guayaquil pueden asesorarte sobre compatibilidad, dimensionamiento de lazo o normativa aplicable.
              </p>
            </div>
            <button type="button" id="callout-advisor-btn" class="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs transition-all flex-shrink-0 cursor-pointer">
              Hablar con un asesor
            </button>
          </div>
        </section>
        <!-- Related Products -->
        ${related.length > 0 ? `
          <section class="bg-white text-neutral-900 py-14 sm:py-16">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <h3 class="text-2xl font-extrabold text-neutral-900 tracking-tight">Productos relacionados</h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                ${related.map(r => `
                  <div class="group rounded-2xl bg-white border border-neutral-200/80 hover:border-neutral-300 p-4 flex flex-col justify-between transition-all hover:shadow-md">
                    <div>
                      <a href="#/producto/${r.id}" class="block rounded-xl bg-[#f4f5f7] aspect-[4/3] p-5 mb-3 flex items-center justify-center">
                        <img src="${store.safeUrl(r.thumbnail, 'assets/images/prod-dod-220.svg')}" alt="${store.escapeHtml(r.name)}" class="h-24 w-auto object-contain group-hover:scale-105 transition-transform" />
                      </a>
                      <span class="text-xs text-neutral-500 font-medium block">${store.escapeHtml(r.brand)}</span>
                      <h4 class="text-sm font-bold text-neutral-900 group-hover:text-red-600 transition-colors line-clamp-2 mt-0.5">
                        <a href="#/producto/${r.id}">${store.escapeHtml(r.name)}</a>
                      </h4>
                    </div>
                    <div class="pt-3 flex items-center justify-between">
                      <span class="text-sm font-extrabold text-neutral-900 tabular-nums">
                        ${r.type === 'direct_sale' && r.price != null ? '$' + Number(r.price).toFixed(2) + ' USD' : 'Bajo cotización'}
                      </span>
                      <a href="#/producto/${r.id}" class="text-xs font-bold text-neutral-500 hover:text-red-600">
                        Ver →
                      </a>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>
        ` : ''}
      </div>
    `;
  },
  mount(params = {}) {
    const productId = params.id;
    const product = store.getProductById(productId) || ONFIRE_DATA.products.find(p => p.id === productId || p.slug === productId) || store.getProducts()[0];
    const mainImg = document.getElementById('main-product-img');
    const thumbBtns = document.querySelectorAll('.gallery-thumb-btn');
    thumbBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        thumbBtns.forEach(b => {
          b.className = 'gallery-thumb-btn p-2 rounded-xl bg-[#f4f5f7] border-2 border-transparent hover:border-neutral-300 transition-all flex-shrink-0';
        });
        btn.className = 'gallery-thumb-btn active p-2 rounded-xl bg-[#f4f5f7] border-2 border-red-600 transition-all flex-shrink-0';
        const newSrc = btn.getAttribute('data-src');
        if (mainImg) mainImg.src = newSrc;
      });
    });
    // Progressive Technical Tabs
    const tabBtns = document.querySelectorAll('.pdp-tab-btn');
    const tabPanels = document.querySelectorAll('[data-pdp-panel]');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-pdp-tab');
        this.activeDetailTab = target;
        tabBtns.forEach(b => {
          const isAct = b.getAttribute('data-pdp-tab') === target;
          b.className = `pdp-tab-btn px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
            isAct ? 'bg-neutral-900 text-white shadow-xs' : 'bg-white text-neutral-600 hover:text-neutral-900 border border-neutral-200/80'
          }`;
        });
        tabPanels.forEach(p => {
          const show = p.getAttribute('data-pdp-panel') === target;
          p.classList.toggle('hidden', !show);
          p.classList.toggle('block', show);
        });
      });
    });
    const qtyMinus = document.getElementById('qty-minus-btn');
    const qtyPlus = document.getElementById('qty-plus-btn');
    const qtyDisplay = document.getElementById('qty-display');
    if (qtyMinus && qtyPlus && qtyDisplay) {
      qtyMinus.addEventListener('click', () => {
        if (this.currentQty > 1) {
          this.currentQty--;
          qtyDisplay.textContent = this.currentQty;
        }
      });
      qtyPlus.addEventListener('click', () => {
        this.currentQty++;
        qtyDisplay.textContent = this.currentQty;
      });
    }
    const addCartBtn = document.getElementById('add-to-cart-main-btn');
    if (addCartBtn) {
      addCartBtn.addEventListener('click', () => {
        cartStore.addItem(product, this.currentQty);
        modals.openCartDrawer();
        toast.show({
          title: '¡Añadido al carrito!',
          message: `${this.currentQty} × ${product.name} agregados exitosamente.`,
          type: 'success'
        });
      });
    }
    const buyNowBtn = document.getElementById('buy-now-btn');
    if (buyNowBtn) {
      buyNowBtn.addEventListener('click', () => {
        cartStore.addItem(product, this.currentQty);
        window.location.hash = '#/checkout';
      });
    }
    const waBtn = document.getElementById('product-whatsapp-btn');
    if (waBtn) {
      waBtn.addEventListener('click', () => {
        whatsappWidget.openWithTopic('Comprar un producto', `Hola, deseo consultar sobre el equipo: ${product.name} (${product.brand}).`);
      });
    }
    const advBtn = document.getElementById('product-advisor-btn');
    if (advBtn) {
      advBtn.addEventListener('click', () => {
        whatsappWidget.openWithTopic('Solicitar cotización', `Hola, requiero asesoría y cotización para el producto: ${product.name}.`);
      });
    }
    const pdpQuoteListBtn = document.getElementById('pdp-toggle-quote-list-btn');
    if (pdpQuoteListBtn) {
      pdpQuoteListBtn.addEventListener('click', () => {
        const added = quoteListStore.toggleItem(product);
        const count = quoteListStore.getCount();
        pdpQuoteListBtn.className = `w-full py-3.5 px-4 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${added ? 'bg-orange-500 border-orange-500 text-white' : 'bg-white hover:bg-neutral-100 text-neutral-900 border-neutral-300'}`;
        pdpQuoteListBtn.textContent = added ? `✓ En lista de cotización (${count})` : '+ Agregar a lista';
        toast.show({
          title: added ? 'Agregado a tu lista' : 'Retirado de tu lista',
          message: added
            ? `${product.name} guardado (${count} en lista). Envía todos juntos desde el catálogo o Cotización.`
            : `${product.name} fue retirado de tu lista de cotización.`,
          type: added ? 'success' : 'info'
        });
      });
    }
    const calloutAdvBtn = document.getElementById('callout-advisor-btn');
    if (calloutAdvBtn) {
      calloutAdvBtn.addEventListener('click', () => {
        whatsappWidget.openWithTopic('Necesito asesoría técnica', `Hola, necesito orientación técnica para la selección de: ${product.name}.`);
      });
    }
    const techBtn = document.getElementById('open-tech-sheet-btn');
    if (techBtn) {
      techBtn.addEventListener('click', () => {
        modals.downloadTechSheetPdf(product);
      });
    }
    const previewSheetBtn = document.getElementById('preview-tech-sheet-btn');
    if (previewSheetBtn) {
      previewSheetBtn.addEventListener('click', () => {
        modals.openTechSheet(product);
      });
    }
  }
};
// ==================== js/views/solutionsView.js ====================
/**
 * ONFIRE - VISTA DE SOLUCIONES TÉCNICAS (/soluciones)
 * Enfoque de ingeniería y consultoría con contraste Obsidian / Blanco / Slate
 */
const solutionsView = {
  render() {
    const solutions = ONFIRE_DATA.solutions;
    return `
      <div>
        <!-- Full-Width Clean Obsidian Page Header -->
        <section class="bg-[#07090e] text-white pt-32 sm:pt-36 pb-16 sm:pb-20 relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(239,68,68,0.12),transparent)] pointer-events-none"></div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <span class="text-xs font-bold uppercase tracking-widest text-red-500 block">
              Diseño de Soluciones Integrales · Extinción con Agente Limpio
            </span>
            <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-3xl">
              Soluciones de protección contra incendios para diferentes necesidades
            </h1>
            <p class="text-sm text-neutral-400 leading-relaxed max-w-2xl">
              Cada edificación, cuarto técnico o proceso productivo presenta cargas térmicas y riesgos particulares. Diseñamos e integramos soluciones tecnológicas adaptadas a requerimientos normativos NFPA 72, 2001 y 101 y EN 54.
            </p>
            <div class="pt-2 flex flex-wrap items-center gap-3">
              <a href="#/cotizacion" class="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-950/40 transition-all">
                Solicitar cotización de proyecto
              </a>
              <button id="solutions-hero-advisor" class="px-6 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-neutral-200 hover:text-white font-semibold text-xs sm:text-sm border border-white/10 transition-colors">
                Hablar con un asesor técnico
              </button>
            </div>
          </div>
        </section>
        <!-- Alternating Clean White & Soft Slate Solution Blocks -->
        ${solutions.map((sol, index) => {
          const related = ONFIRE_DATA.products.filter(p => sol.relatedProducts && sol.relatedProducts.includes(p.id));
          const isAlt = index % 2 === 1;
          return `
            <section id="${sol.id}" class="${isAlt ? 'bg-[#eef1f6] border-y border-neutral-200/70' : 'bg-white'} text-neutral-900 py-16 sm:py-20">
              <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  <!-- Left Details -->
                  <div class="lg:col-span-7 space-y-5">
                    <div class="flex items-center gap-3">
                      <span class="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-red-50 text-red-600">
                        SOLUCIÓN 0${index + 1}
                      </span>
                      <span class="text-xs font-medium text-neutral-500">${sol.tagline}</span>
                    </div>
                    <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                      ${sol.title}
                    </h2>
                    <p class="text-sm text-neutral-600 leading-relaxed">
                      ${sol.description}
                    </p>
                    <!-- Key Engineering Benefits -->
                    <div class="space-y-2.5 pt-2">
                      <h4 class="text-[11px] font-bold uppercase tracking-widest text-neutral-400">Ventajas Técnicas</h4>
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        ${sol.benefits.map(b => `
                          <div class="p-3.5 rounded-xl ${isAlt ? 'bg-white' : 'bg-[#f5f7fa]'} border border-neutral-200/80 flex items-start gap-2.5 text-neutral-700">
                            <span class="text-emerald-600 font-bold mt-0.5">✓</span>
                            <span class="leading-snug">${b}</span>
                          </div>
                        `).join('')}
                      </div>
                    </div>
                    <!-- Applications -->
                    <div class="pt-2">
                      <h4 class="text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-2.5">Aplicaciones Habituales</h4>
                      <div class="flex flex-wrap gap-2 text-xs">
                        ${sol.applications.map(app => `
                          <span class="px-3 py-1.5 rounded-full ${isAlt ? 'bg-white' : 'bg-[#f5f7fa]'} text-neutral-700 font-medium border border-neutral-200/80">${app}</span>
                        `).join('')}
                      </div>
                    </div>
                  </div>
                  <!-- Right Related Tech Card -->
                  <div class="lg:col-span-5">
                    <div class="p-6 rounded-2xl ${isAlt ? 'bg-white' : 'bg-[#f5f7fa]'} border border-neutral-200/80 shadow-xs space-y-4">
                      <div class="flex items-center justify-between">
                        <h4 class="text-xs font-bold uppercase tracking-widest text-red-600">Tecnología Vinculada</h4>
                        <span class="text-[11px] text-neutral-400 font-medium">Componentes clave</span>
                      </div>
                      <div class="space-y-2.5">
                        ${related.map(prod => `
                          <a href="#/producto/${prod.id}" class="flex items-center gap-3.5 p-3 rounded-xl bg-white hover:bg-neutral-50 border border-neutral-200/80 hover:border-neutral-300 transition-all group">
                            <img src="${prod.thumbnail}" alt="${prod.name}" class="w-12 h-12 object-contain rounded-lg bg-[#f4f5f7] p-1.5 flex-shrink-0" />
                            <div class="min-w-0 flex-1">
                              <span class="text-[10px] font-bold text-red-600 uppercase">${prod.brand}</span>
                              <h5 class="text-xs font-bold text-neutral-900 group-hover:text-red-600 transition-colors truncate">${prod.name}</h5>
                              <span class="text-[11px] text-neutral-500">${prod.type === 'direct_sale' && prod.price != null ? '$' + Number(prod.price).toFixed(2) + ' USD' : 'Bajo cotización'}</span>
                            </div>
                            <span class="text-neutral-400 group-hover:text-neutral-900 transition-colors">→</span>
                          </a>
                        `).join('')}
                      </div>
                      <div class="pt-3 border-t border-neutral-200/70 flex flex-col gap-2">
                        <a href="#/cotizacion?solucion=${sol.id}" class="w-full py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs text-center transition-colors">
                          Solicitar cotización para esta solución
                        </a>
                        <button class="sol-advisor-btn w-full py-2.5 px-4 rounded-xl bg-white hover:bg-neutral-100 text-neutral-800 font-semibold text-xs border border-neutral-200 transition-colors" data-sol="${sol.title}">
                          Hablar con un asesor
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          `;
        }).join('')}
        <!-- Bottom Assistance Callout (Obsidian) -->
        <section class="bg-[#07090e] text-white py-16 sm:py-20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div class="space-y-1.5 text-center sm:text-left">
              <h3 class="text-xl font-extrabold text-white">¿Tu proyecto requiere una evaluación a medida?</h3>
              <p class="text-xs sm:text-sm text-neutral-400 max-w-2xl">
                Coordinamos visitas técnicas en Guayaquil y revisión preliminar de especificaciones técnicas para integradores y empresas.
              </p>
            </div>
            <a href="#/cotizacion" class="px-8 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-950/40 transition-all flex-shrink-0">
              Iniciar solicitud de cotización
            </a>
          </div>
        </section>
      </div>
    `;
  },
  mount() {
    const heroAdv = document.getElementById('solutions-hero-advisor');
    if (heroAdv) {
      heroAdv.addEventListener('click', () => {
        whatsappWidget.openWithTopic('Necesito asesoría técnica', 'Hola, deseo asesoría técnica para un proyecto contra incendios.');
      });
    }
    document.querySelectorAll('.sol-advisor-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const title = btn.getAttribute('data-sol');
        whatsappWidget.openWithTopic('Solicitar cotización', `Hola, deseo cotizar la solución: ${title}.`);
      });
    });
  }
};
// ==================== js/views/quoteView.js ====================
/**
 * ONFIRE - VISTA DE SOLICITUD DE COTIZACIÓN (/cotizacion)
 * Diseño pulcro Obsidian / Blanco / Slate conectado al Pipeline Kanban
 */
const quoteView = {
  render(params = {}) {
    let preselectedType = 'Proyecto';
    let defaultNotes = '';
    const quoteListItems = quoteListStore.getItems();
    const hasQuoteList = (params.quotelist === '1' || (!params.calc && !params.kit && !params.solucion && !params.producto)) && quoteListItems.length > 0;
    if (params.calc) {
      preselectedType = 'Proyecto';
      defaultNotes = decodeURIComponent(params.calc);
    } else if (params.kit) {
      const kit = (ONFIRE_DATA.kits || []).find(k => k.id === params.kit);
      preselectedType = 'Proyecto';
      defaultNotes = kit ? (kit.quoteText || `Requerimiento para ${kit.title}.`) : decodeURIComponent(params.kit);
    } else if (params.solucion) {
      const sol = ONFIRE_DATA.solutions.find(s => s.id === params.solucion);
      if (sol) {
        preselectedType = 'Proyecto';
        defaultNotes = `Requerimiento para la solución: ${sol.title}.`;
      }
    } else if (params.producto) {
      const prod = store.getProductById(params.producto) || ONFIRE_DATA.products.find(p => p.id === params.producto);
      if (prod) {
        preselectedType = 'Producto';
        defaultNotes = `Cotización para el producto: ${prod.name} (${prod.brand}).`;
      }
    } else if (hasQuoteList) {
      preselectedType = quoteListItems.length > 1 ? 'Proyecto' : 'Producto';
      const lines = quoteListItems.map((i, idx) => `${idx + 1}. ${i.name} (${i.brand})`);
      defaultNotes = `Cotización para lista de equipos seleccionados:\n${lines.join('\n')}\n\nDetalles adicionales del proyecto: `;
    }
    return `
      <div>
        <!-- Full-Width Clean Obsidian Header -->
        <section class="bg-[#07090e] text-white pt-32 sm:pt-36 pb-16 relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(249,115,22,0.12),transparent)] pointer-events-none"></div>
          <div class="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <span class="text-xs font-bold uppercase tracking-widest text-orange-400 block mb-2">Atención a Empresas y Proyectos</span>
            <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Cuéntanos sobre tu proyecto
            </h1>
            <p class="text-sm text-neutral-400 mt-3 max-w-2xl leading-relaxed">
              Nuestro equipo técnico evaluará tus requerimientos, planos o listas de equipos para preparar una propuesta comercial y técnica a medida.
            </p>
          </div>
        </section>
        <!-- Clean Cool-Gray Form Section -->
        <section class="bg-[#eef1f6] text-neutral-900 py-14 sm:py-16">
          <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" id="quote-flow-container">
            <form id="quote-request-form" class="p-6 sm:p-10 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-8" novalidate>
              <div class="space-y-4">
                <h3 class="text-xs font-bold uppercase tracking-widest text-red-600 border-b border-neutral-100 pb-2.5">
                  1. Datos de Contacto Corporativo
                </h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Nombre *</label>
                    <input type="text" name="firstName" maxlength="60" required placeholder="Ej. Andrés" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="firstName" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Apellido *</label>
                    <input type="text" name="lastName" maxlength="60" required placeholder="Ej. Mendoza" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="lastName" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Empresa / Razón Social *</label>
                    <input type="text" name="company" maxlength="120" required placeholder="Ej. Ingenieros Asociados S.A." class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="company" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Ciudad *</label>
                    <input type="text" name="city" maxlength="80" required value="Guayaquil" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="city" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Correo Electrónico *</label>
                    <input type="email" name="email" maxlength="190" required placeholder="andres@empresa.ec" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="email" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Teléfono / WhatsApp *</label>
                    <input type="tel" name="phone" maxlength="20" required placeholder="0998765432" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="phone" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                </div>
              </div>
              <div class="space-y-4">
                <h3 class="text-xs font-bold uppercase tracking-widest text-red-600 border-b border-neutral-100 pb-2.5">
                  2. Especificación del Requerimiento
                </h3>
                ${hasQuoteList ? `
                  <div id="quote-list-preview-box" class="p-4 rounded-xl bg-orange-50/70 border border-orange-200/80 space-y-2.5">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-xs font-bold text-neutral-900">Equipos incluidos en tu lista (${quoteListItems.length})</span>
                      <a href="#/productos" class="text-[11px] font-semibold text-orange-700 hover:underline">+ Agregar más del catálogo</a>
                    </div>
                    <div class="flex flex-wrap gap-2">
                      ${quoteListItems.map(item => `
                        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-orange-200 text-[11px] font-semibold text-neutral-800">
                          <span>${store.escapeHtml(item.name)}</span>
                          <span class="text-neutral-400">(${store.escapeHtml(item.brand)})</span>
                        </span>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}
                <div>
                  <label class="block text-xs font-semibold text-neutral-700 mb-2">Tipo de requerimiento *</label>
                  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    ${['Producto', 'Detección', 'Alarmas', 'Extinción', 'Proyecto', 'Asesoría', 'Otro'].map(type => `
                      <label class="p-2.5 rounded-xl border border-neutral-200 bg-[#f8fafc] hover:bg-white cursor-pointer flex items-center gap-2 transition-colors">
                        <input type="radio" name="requestType" value="${type}" ${type === preselectedType ? 'checked' : ''} class="text-red-600 focus:ring-0" />
                        <span class="text-neutral-800 font-medium">${type}</span>
                      </label>
                    `).join('')}
                  </div>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-neutral-700 mb-1">Describe brevemente lo que necesitas *</label>
                  <textarea name="description" rows="4" maxlength="2500" required placeholder="Ej. Requerimos cotizar un sistema de detección direccionable para una nave industrial de 1.200 m²..." class="w-full text-xs p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500 leading-relaxed">${defaultNotes}</textarea>
                  <p data-err-for="description" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-neutral-700 mb-1">Adjuntar plano, fotografía o documento técnico (Opcional)</label>
                  <div id="file-dropzone" class="p-6 rounded-2xl border-2 border-dashed border-neutral-300 hover:border-red-500 bg-[#f8fafc] text-center transition-colors cursor-pointer group">
                    <input type="file" id="quote-file-input" class="hidden" accept=".pdf,.jpg,.jpeg,.png,.webp" />
                    <div class="space-y-1">
                      <div class="text-xs font-semibold text-neutral-800">
                        Haz clic para subir un archivo o arrástralo aquí
                      </div>
                      <p class="text-[11px] text-neutral-500">Formatos soportados: PDF, JPG, PNG, WEBP (máx. 10 MB)</p>
                    </div>
                  </div>
                  <p id="quote-file-error" class="hidden mt-1.5 text-[11px] font-medium text-red-600"></p>
                  <div id="file-selected-indicator" class="hidden mt-2 p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 flex items-center justify-between text-xs text-neutral-700">
                    <span id="file-name-text" class="font-medium"></span>
                    <button type="button" id="remove-file-btn" class="text-neutral-500 hover:text-red-600 text-xs">Eliminar</button>
                  </div>
                </div>
                <div class="pt-1">
                  <label class="flex items-center gap-2.5 cursor-pointer">
                    <input type="checkbox" name="preferWhatsapp" value="yes" checked class="w-4 h-4 rounded text-red-600 focus:ring-0 border-neutral-300" />
                    <span class="text-xs text-neutral-700 font-medium">Prefiero que me contacten por WhatsApp para agilizar la cotización</span>
                  </label>
                </div>
              </div>
              <div class="pt-4 border-t border-neutral-100">
                <button type="submit" id="submit-quote-btn" class="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-sm shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2">
                  <span>Enviar solicitud</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </button>
                <p class="text-[11px] text-center text-neutral-400 mt-2.5">
                  Un asesor técnico de OnFire Guayaquil revisará tu información en menos de 24 horas laborables.
                </p>
              </div>
            </form>
          </div>
        </section>
      </div>
    `;
  },
  mount() {
    const dropzone = document.getElementById('file-dropzone');
    const fileInput = document.getElementById('quote-file-input');
    const fileErr = document.getElementById('quote-file-error');
    const fileIndicator = document.getElementById('file-selected-indicator');
    const fileNameText = document.getElementById('file-name-text');
    const removeFileBtn = document.getElementById('remove-file-btn');
    let attachedFile = null;
    const handleFileSelect = (file) => {
      const check = authValidators.validateFileAttachment(file, { allowedExts: ['pdf', 'jpg', 'jpeg', 'png', 'webp'], maxMb: 10 });
      if (!check.valid) {
        attachedFile = null;
        if (fileInput) fileInput.value = '';
        fileIndicator?.classList.add('hidden');
        if (fileErr) {
          fileErr.textContent = check.message;
          fileErr.classList.remove('hidden');
        }
        return;
      }
      if (fileErr) {
        fileErr.textContent = '';
        fileErr.classList.add('hidden');
      }
      attachedFile = file;
      if (fileNameText) fileNameText.textContent = `${attachedFile.name} (${Math.max(1, Math.round(attachedFile.size / 1024))} KB)`;
      fileIndicator?.classList.remove('hidden');
    };
    if (dropzone && fileInput) {
      dropzone.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          handleFileSelect(e.target.files[0]);
        }
      });
      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('border-red-500', 'bg-red-50/40');
      });
      dropzone.addEventListener('dragleave', () => {
        dropzone.classList.remove('border-red-500', 'bg-red-50/40');
      });
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('border-red-500', 'bg-red-50/40');
        const f = e.dataTransfer?.files?.[0];
        if (f) handleFileSelect(f);
      });
    }
    if (removeFileBtn) {
      removeFileBtn.addEventListener('click', () => {
        attachedFile = null;
        if (fileInput) fileInput.value = '';
        fileIndicator?.classList.add('hidden');
        if (fileErr) fileErr.classList.add('hidden');
      });
    }
    const form = document.getElementById('quote-request-form');
    const submitBtn = document.getElementById('submit-quote-btn');
    const container = document.getElementById('quote-flow-container');
    const currentUser = store.getCurrentUser();
    if (form && currentUser) {
      const parts = String(currentUser.name || '').trim().split(/\s+/);
      const fn = form.querySelector('[name="firstName"]');
      const ln = form.querySelector('[name="lastName"]');
      const co = form.querySelector('[name="company"]');
      const em = form.querySelector('[name="email"]');
      const ph = form.querySelector('[name="phone"]');
      if (fn && !fn.value && parts[0]) fn.value = parts[0];
      if (ln && !ln.value && parts.length > 1) ln.value = parts.slice(1).join(' ');
      if (co && !co.value && currentUser.company && currentUser.company !== 'Particular') co.value = currentUser.company;
      if (em && !em.value && currentUser.email) em.value = currentUser.email;
      if (ph && !ph.value && currentUser.phone) ph.value = currentUser.phone;
    }
    const setErr = (name, msg = '') => {
      const inp = form?.querySelector(`[name="${name}"]`);
      const err = form?.querySelector(`[data-err-for="${name}"]`);
      if (inp) {
        inp.classList.remove('border-neutral-200', 'border-red-500');
        inp.classList.add(msg ? 'border-red-500' : 'border-neutral-200');
      }
      if (err) {
        err.textContent = msg;
        err.classList.toggle('hidden', !msg);
      }
    };
    const quoteCityInput = document.querySelector('#quote-request-form input[name="city"]');
    if (quoteCityInput) {
      store.attachGooglePlacesAutocomplete(quoteCityInput, ({ city, address }) => {
        if (city || address) quoteCityInput.value = city || address;
      });
    }
    if (form) {
      const originalSubmitHtml = submitBtn ? submitBtn.innerHTML : 'Enviar solicitud';
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const rFirst = authValidators.validatePersonName(formData.get('firstName'), 'Nombre');
        const rLast = authValidators.validatePersonName(formData.get('lastName'), 'Apellido');
        const rCompany = authValidators.validateRequiredText(formData.get('company'), 'la empresa o razón social', 2, 120);
        const rCity = authValidators.validateRequiredText(formData.get('city'), 'la ciudad', 2, 80);
        const rEmail = authValidators.validateEmail(formData.get('email'), { allowDisposable: true });
        const rPhone = authValidators.validatePhone(formData.get('phone'));
        const rDesc = authValidators.validateRequiredText(formData.get('description'), 'la descripción del requerimiento', 8, 2500);
        const checks = [
          ['firstName', rFirst], ['lastName', rLast], ['company', rCompany],
          ['city', rCity], ['email', rEmail], ['phone', rPhone], ['description', rDesc]
        ];
        let firstBad = null;
        checks.forEach(([k, res]) => {
          setErr(k, res.valid ? '' : res.message);
          if (!res.valid && !firstBad) firstBad = k;
        });
        if (firstBad) {
          form.querySelector(`[name="${firstBad}"]`)?.focus();
          toast.show({
            title: 'Revisa el formulario',
            message: 'Corrige los campos señalados en rojo antes de enviar.',
            type: 'warning'
          });
          return;
        }
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `
            <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg>
            <span>Enviando solicitud...</span>
          `;
        }
        let uploadedAttachmentUrl = null;
        if (attachedFile) {
          try {
            const uploadRes = await store.uploadFile(attachedFile, 'quotes');
            if (uploadRes && uploadRes.url) {
              uploadedAttachmentUrl = uploadRes.url;
            }
          } catch (uploadErr) {
            toast.show({
              title: 'Archivo no válido',
              message: uploadErr.message || 'No se pudo subir el plano adjunto.',
              type: 'error'
            });
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalSubmitHtml;
            }
            return;
          }
        }
        setTimeout(() => {
          const quoteCode = 'COT-2026-' + Math.floor(1000 + Math.random() * 9000);
          const crmQuoteData = {
            hs_lead_id: quoteCode,
            firstname: rFirst.value,
            lastname: rLast.value,
            company: rCompany.value,
            city: rCity.value,
            email: rEmail.value,
            phone: rPhone.value,
            requirement_type: formData.get('requestType'),
            message: rDesc.value,
            has_attachment: !!attachedFile,
            attachment_name: attachedFile ? attachedFile.name : null,
            attachment_url: uploadedAttachmentUrl,
            prefer_whatsapp: formData.get('preferWhatsapp') === 'yes',
            lifecycle_stage: 'salesqualifiedlead',
            lead_source: 'Website Quote Form - Guayaquil',
            submitted_at: new Date().toISOString()
          };
          console.log('[HubSpot CRM Integration Payload Prepared]:', crmQuoteData);
          store.addQuote({
            code: quoteCode,
            date: new Date().toLocaleDateString('es-EC') + ' ' + new Date().toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit' }),
            company: crmQuoteData.company || 'Empresa Particular',
            contact: `${crmQuoteData.firstname} ${crmQuoteData.lastname}`,
            client: `${crmQuoteData.firstname} ${crmQuoteData.lastname}`,
            email: crmQuoteData.email,
            phone: crmQuoteData.phone,
            city: crmQuoteData.city || 'Guayaquil',
            requestType: crmQuoteData.requirement_type,
            requirement: `${crmQuoteData.requirement_type}: ${crmQuoteData.message || 'Sin detalle adicional'}`,
            description: crmQuoteData.message || '',
            hasAttachment: !!attachedFile,
            attachmentName: crmQuoteData.attachment_name,
            attachmentUrl: crmQuoteData.attachment_url,
            preferWhatsapp: crmQuoteData.prefer_whatsapp,
            estimatedValue: 6500.00,
            status: "Nueva Solicitud",
            stage: "nueva",
            notes: [{ author: "Web Inbound", text: "Registrado a través del formulario de cotización.", date: new Date().toLocaleDateString('es-EC') }]
          });
          container.innerHTML = `
            <div class="p-8 sm:p-12 rounded-2xl bg-white border border-neutral-200 text-center space-y-6 shadow-xs animate-in fade-in duration-300">
              <div class="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <svg class="w-8 h-8 fill-none stroke-current" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <div class="space-y-2">
                <span class="inline-block px-3.5 py-1 rounded-full bg-orange-50 text-orange-600 font-mono text-xs font-bold">
                  Código de Solicitud #${quoteCode}
                </span>
                <h2 class="text-3xl font-extrabold text-neutral-900">Solicitud recibida</h2>
                <p class="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                  Gracias por contactarnos, <strong>${crmQuoteData.firstname} ${crmQuoteData.lastname}</strong>. Hemos recibido correctamente tu información y requerimiento comercial.
                </p>
              </div>
              <div class="p-5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-left text-xs space-y-2.5 max-w-md mx-auto">
                <div class="flex justify-between border-b border-neutral-200 pb-2">
                  <span class="text-neutral-500">Empresa:</span>
                  <span class="text-neutral-900 font-semibold">${crmQuoteData.company} (${crmQuoteData.city})</span>
                </div>
                <div class="flex justify-between border-b border-neutral-200 pb-2">
                  <span class="text-neutral-500">Requerimiento:</span>
                  <span class="text-orange-600 font-semibold">${crmQuoteData.requirement_type}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-neutral-500">Canal preferente:</span>
                  <span class="text-emerald-600 font-semibold">${crmQuoteData.prefer_whatsapp ? 'WhatsApp directo' : 'Correo electrónico'}</span>
                </div>
              </div>
              <div class="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a href="#/" class="w-full sm:w-auto px-6 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs transition-colors">
                  Volver al inicio
                </a>
                <a href="https://wa.me/${ONFIRE_DATA.company.phoneClean}?text=${encodeURIComponent(`Hola OnFire, envié la solicitud de cotización #${quoteCode} para ${crmQuoteData.company}.`)}" target="_blank" class="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2">
                  <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2z"/></svg>
                  <span>Seguimiento por WhatsApp</span>
                </a>
              </div>
            </div>
          `;
          toast.show({
            title: 'Solicitud enviada con éxito',
            message: `Registramos tu solicitud #${quoteCode}. Nos comunicaremos a la brevedad.`,
            type: 'success'
          });
          if (quoteListStore.getCount() > 0) {
            quoteListStore.clear();
          }
          store.trackEvent('generate_lead', {
            source: 'quote_form',
            request_type: crmQuoteData.requirement_type || 'Proyecto'
          });
          window.scrollTo({ top: 120, behavior: 'smooth' });
        }, 1200);
      });
    }
  }
};
// ==================== js/views/servicesView.js ====================
/**
 * ONFIRE - VISTA DE SERVICIOS (/servicios)
 * Pilares de servicio con arquitectura limpia Obsidian / Blanco / Slate
 */
const servicesView = {
  render() {
    const services = ONFIRE_DATA.services;
    const srvIcons = [
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>`,
      `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg>`
    ];
    return `
      <div>
        <!-- Full-Width Obsidian Header -->
        <section class="bg-[#07090e] text-white pt-32 sm:pt-36 pb-16 relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(239,68,68,0.12),transparent)] pointer-events-none"></div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span class="text-xs font-bold uppercase tracking-widest text-red-500 block mb-2">Capacidad Técnica &amp; Soporte</span>
            <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Servicios Especializados
            </h1>
            <p class="text-sm text-neutral-400 mt-3 max-w-2xl leading-relaxed">
              Respaldamos a proyectistas, instaladores y organizaciones con acompañamiento profesional en cada fase de implementación y mantenimiento.
            </p>
          </div>
        </section>
        <!-- Clean Cool-Gray Services Grid -->
        <section class="bg-[#eef1f6] text-neutral-900 py-16 sm:py-20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              ${services.map((srv, idx) => `
                <div class="p-8 rounded-2xl bg-white border border-neutral-200/80 hover:border-neutral-300 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-6">
                  <div class="space-y-4">
                    <div class="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                      ${srvIcons[idx % srvIcons.length]}
                    </div>
                    <div>
                      <h3 class="text-xl font-extrabold text-neutral-900 mb-2">${srv.title}</h3>
                      <p class="text-sm text-neutral-600 leading-relaxed">${srv.description}</p>
                    </div>
                    <div class="space-y-2.5 pt-2">
                      <h4 class="text-[11px] font-bold uppercase tracking-widest text-neutral-400">Alcance del servicio</h4>
                      <ul class="space-y-2 text-xs text-neutral-700">
                        ${srv.scope.map(item => `
                          <li class="flex items-start gap-2.5 bg-[#f5f7fa] p-3 rounded-xl border border-neutral-200/60">
                            <span class="text-emerald-600 font-bold mt-0.5">✓</span>
                            <span class="leading-relaxed">${item}</span>
                          </li>
                        `).join('')}
                      </ul>
                    </div>
                  </div>
                  <div class="pt-4 border-t border-neutral-100 flex items-center justify-between">
                    <a href="#/contacto" class="text-xs font-bold text-neutral-900 hover:text-red-600 transition-colors flex items-center gap-1.5">
                      <span>Solicitar información</span>
                      <span>→</span>
                    </a>
                    <a href="#/cotizacion" class="px-4 py-2 rounded-full bg-neutral-900 hover:bg-red-600 text-white font-bold text-xs transition-colors">
                      Cotizar servicio
                    </a>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
        <!-- Obsidian Assistance Strip -->
        <section class="bg-[#07090e] text-white py-16">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div class="text-center sm:text-left">
              <h3 class="text-lg font-extrabold text-white">¿Tienes dudas sobre el cumplimiento de una normativa?</h3>
              <p class="text-xs sm:text-sm text-neutral-400 mt-1">Conversa con nuestro equipo para definir el estándar técnico apropiado para tu edificación.</p>
            </div>
            <a href="#/contacto" class="px-7 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-950/40 transition-all flex-shrink-0">
              Contactar al equipo técnico
            </a>
          </div>
        </section>
      </div>
    `;
  },
  mount() {}
};
function getMergedTrainings() {
  const dynamic = store.getTrainings();
  const baseList = (Array.isArray(dynamic) && dynamic.length > 0) ? dynamic : ONFIRE_DATA.trainings;
  return baseList.map(tr => {
    const localMatch = ONFIRE_DATA.trainings.find(x => x.id === tr.id) || {};
    return {
      ...localMatch,
      ...tr,
      summary: tr.summary || localMatch.summary || '',
      topics: (Array.isArray(tr.topics) && tr.topics.length > 0) ? tr.topics : (localMatch.topics || []),
      cost: tr.cost || localMatch.cost || (Number(tr.price) > 0 ? `$${Number(tr.price).toFixed(2)} USD` : '')
    };
  });
}
const trainingsView = {
  render() {
    const trainings = getMergedTrainings();
    return `
      <div>
        <!-- Full-Width Clean Obsidian Header -->
        <section class="bg-[#07090e] text-white pt-32 sm:pt-36 pb-16 relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(249,115,22,0.12),transparent)] pointer-events-none"></div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-3xl">
              Conocimiento que fortalece la prevención
            </h1>
            <p class="text-sm text-neutral-400 leading-relaxed max-w-2xl">
              Impartimos jornadas técnicas, certificaciones oficiales y webinars especializados para capacitar a proyectistas, instaladores, ingenieros y responsables de seguridad en Ecuador.
            </p>
          </div>
        </section>
        <!-- Clean Cool-Gray Trainings Grid -->
        <section class="bg-[#eef1f6] text-neutral-900 py-16 sm:py-20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-neutral-300/70">
              <h2 class="text-xl font-extrabold text-neutral-900 tracking-tight">Actividades Programadas</h2>
              <span class="text-xs text-neutral-500 font-medium">Modalidades presencial en Guayaquil y virtual en vivo</span>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
              ${trainings.map(tr => `
                <div class="rounded-2xl bg-white border border-neutral-200/80 hover:border-neutral-300 shadow-xs hover:shadow-md transition-all p-6 sm:p-7 flex flex-col justify-between space-y-6">
                  <div class="space-y-4">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                        tr.statusType === 'open'
                          ? 'bg-red-50 text-red-600'
                          : 'bg-neutral-100 text-neutral-500'
                      }">
                        ${tr.status}
                      </span>
                      <span class="text-xs text-neutral-400 font-semibold">${tr.duration}</span>
                    </div>
                    <h3 class="text-lg font-extrabold text-neutral-900 leading-snug">${tr.title}</h3>
                    <div class="p-3.5 rounded-xl bg-[#f5f7fa] border border-neutral-200/70 text-xs space-y-1.5 text-neutral-700">
                      <div><strong class="text-neutral-900">Fecha:</strong> ${store.escapeHtml(tr.date)}</div>
                      <div><strong class="text-neutral-900">Horario:</strong> ${store.escapeHtml(tr.time)}</div>
                      <div><strong class="text-neutral-900">Modalidad:</strong> ${store.escapeHtml(tr.modality)}</div>
                      ${(tr.instructor || tr.speaker) ? `<div><strong class="text-neutral-900">Instructor:</strong> ${store.escapeHtml(tr.instructor || tr.speaker)}</div>` : ''}
                      ${tr.cost ? `<div><strong class="text-neutral-900">Inversión:</strong> ${store.escapeHtml(tr.cost)}</div>` : ''}
                    </div>
                    <p class="text-xs text-neutral-600 leading-relaxed">${tr.summary}</p>
                    <div class="space-y-2 pt-1">
                      <h4 class="text-[11px] font-bold uppercase tracking-widest text-neutral-400">Temario clave</h4>
                      <ul class="space-y-1.5 text-xs text-neutral-700">
                        ${tr.topics.map(topic => `
                          <li class="flex items-start gap-2">
                            <span class="text-red-500 text-sm leading-none mt-0.5">•</span>
                            <span class="leading-snug">${topic}</span>
                          </li>
                        `).join('')}
                      </ul>
                    </div>
                    <div class="pt-1 text-[11px] text-neutral-500">
                      <strong class="text-neutral-700">Dirigido a:</strong> ${tr.targetAudience}
                    </div>
                  </div>
                  <div class="pt-4 border-t border-neutral-100 space-y-2.5">
                    ${tr.statusType === 'open' ? `
                      <button class="register-training-btn w-full py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2" data-id="${tr.id}">
                        <span>Inscribirme en esta actividad</span>
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                      </button>
                    ` : `
                      <button class="w-full py-3 px-4 rounded-xl bg-neutral-100 text-neutral-400 font-bold text-xs cursor-not-allowed text-center" disabled>
                        Próximamente
                      </button>
                    `}
                    ${tr.formUrl ? `
                      <a href="${store.safeUrl(tr.formUrl, '#')}" target="_blank" rel="noopener noreferrer" class="w-full py-2.5 px-4 rounded-xl bg-[#f8fafc] hover:bg-neutral-100 border border-neutral-200 text-neutral-800 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5">
                        <span>Formulario oficial en Google Forms</span>
                        <span>↗</span>
                      </a>
                    ` : ''}
                    ${tr.videoUrl ? `
                      <a href="${store.safeUrl(tr.videoUrl, '#')}" target="_blank" rel="noopener noreferrer" class="w-full py-2.5 px-4 rounded-xl bg-[#f8fafc] hover:bg-neutral-100 border border-neutral-200 text-neutral-800 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5">
                        <span>Ver resumen Curso AVENAR en YouTube</span>
                        <span>↗</span>
                      </a>
                    ` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
            ${Array.isArray(ONFIRE_DATA.testimonials) && ONFIRE_DATA.testimonials.length > 0 ? `
              <div class="pt-6 space-y-4">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-bold uppercase tracking-widest text-red-600">Respaldo de Participantes</span>
                  <span class="text-[11px] text-neutral-500">Experiencia real en campo</span>
                </div>
                <div class="grid grid-cols-1 gap-4">
                  ${ONFIRE_DATA.testimonials.map(tm => `
                    <blockquote class="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-3">
                      <p class="text-xs sm:text-sm text-neutral-700 leading-relaxed italic">
                        "${store.escapeHtml(tm.quote)}"
                      </p>
                      <footer class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-neutral-100 text-xs">
                        <div>
                          <strong class="text-neutral-900 font-bold">${store.escapeHtml(tm.author)}</strong>
                          <span class="text-neutral-500"> · ${store.escapeHtml(tm.role)}</span>
                        </div>
                        <span class="text-[11px] font-semibold text-neutral-500">${store.escapeHtml(tm.context)}</span>
                      </footer>
                    </blockquote>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        </section>
        <!-- Obsidian Corporate Banner -->
        <section class="bg-[#07090e] text-white py-16">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div class="space-y-1 text-center sm:text-left">
              <h3 class="text-xl font-extrabold text-white">¿Requieres una capacitación in-company para tu empresa?</h3>
              <p class="text-xs sm:text-sm text-neutral-400 max-w-xl">
                Diseñamos sesiones técnicas privadas para brigadas industriales, integradores de sistemas y equipos de mantenimiento en Guayaquil.
              </p>
            </div>
            <a href="#/contacto" class="px-7 py-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-white font-bold text-xs transition-colors border border-white/10 flex-shrink-0">
              Coordinar capacitación privada
            </a>
          </div>
        </section>
      </div>
    `;
  },
  mount() {
    const trainings = getMergedTrainings();
    document.querySelectorAll('.register-training-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const tr = trainings.find(t => t.id === id);
        if (tr) modals.openTrainingModal(tr);
      });
    });
  }
};
const aboutView = {
  render() {
    const company = { ...ONFIRE_DATA.company, ...(store.getSiteConfig()?.company || {}) };
    const companyLoc = company.location || ONFIRE_DATA.company.location;
    const companyHours = company.hours || ONFIRE_DATA.company.hours;
    const brands = ONFIRE_DATA.brands;
    const capabilities = [
      {
        num: '01',
        title: 'Detección y Alarma Certificada',
        desc: 'Vendedor oficial Jade Bird, certificadores autorizados Bosch AVENAR y equipos Securiton, Detnov, Simplex y Apollo.',
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>`
      },
      {
        num: '02',
        title: 'Extinción Limpia & Focalizada',
        desc: 'Sistemas automáticos FM-200, FK 5-1-12, CO₂ automático, supresión focalizada y generadores de aerosol DSPA.',
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`
      },
      {
        num: '03',
        title: 'Seguridad, BMS & Cortafuego',
        desc: 'Asesoría bajo normas NFPA 72, 2001 y 101, CCTV, control de accesos, integración BMS y fabricación de puertas cortafuego.',
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/></svg>`
      },
      {
        num: '04',
        title: 'Centro Autorizado Bosch',
        desc: 'Certificadores Bosch en Ecuador (AVENAR 2000–8000), programación, puesta en marcha y cursos multimarcas.',
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`
      }
    ];
    const values = [
      { num: '01', title: 'Seguridad', desc: 'La protección de vidas humanas y activos críticos rige cada selección técnica.' },
      { num: '02', title: 'Prevención', desc: 'Detección temprana y planificación para mitigar emergencias antes de escalar.' },
      { num: '03', title: 'Tecnología', desc: 'Fabricantes certificados bajo estándares internacionales EN 54 y NFPA.' },
      { num: '04', title: 'Servicio', desc: 'Soporte técnico ágil, transparente y atención directa desde Guayaquil.' },
      { num: '05', title: 'Confianza', desc: 'Especificaciones reales, trazabilidad documental y respaldo comprobado.' }
    ];
    return `
      <div>
        <!-- 1. Split Obsidian Corporate Hero with Architectural Photography -->
        <section class="bg-[#07090e] text-white pt-28 sm:pt-32 pb-14 sm:pb-18 relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(239,68,68,0.12),transparent)] pointer-events-none"></div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div class="lg:col-span-6 space-y-5">
                <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-red-500">
                  <span class="w-2 h-2 bg-red-600 inline-block"></span>
                  <span>OnFire Protect · Guayaquil, Ecuador</span>
                </div>
                <h1 class="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-[1.1]">
                  Tecnología que protege. Conocimiento que salva.
                </h1>
                <p class="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-xl">
                  Con más de una década de experiencia desde ${store.escapeHtml(companyLoc)}, somos certificadores autorizados Bosch y distribuidores oficiales de Jade Bird en Ecuador.
                </p>
                <div class="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a href="#/cotizacion" class="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm text-center shadow-lg shadow-red-950/30 transition-all">
                    Solicitar asesoría de proyecto
                  </a>
                  <a href="#/productos" class="px-6 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-neutral-200 hover:text-white border border-white/10 font-semibold text-xs sm:text-sm text-center transition-colors">
                    Explorar catálogo
                  </a>
                </div>
              </div>
              <div class="lg:col-span-6">
                <div class="rounded-2xl overflow-hidden border border-white/10 bg-[#0f131a] shadow-2xl">
                  <img src="assets/images/about-engineering.jpg" alt="Infraestructura técnica y almacenamiento de equipos OnFire Protect" class="w-full aspect-[16/10] object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>
        <!-- 2. Grounded Corporate Proof Strip (facts only) -->
        <section class="bg-white text-neutral-900 border-b border-neutral-200/80">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 py-6 lg:py-0 lg:divide-x divide-neutral-200/80">
              <div class="lg:py-6 lg:pr-6">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block">Trayectoria Comprobada</span>
                <span class="text-lg sm:text-xl font-extrabold text-neutral-950 mt-1 block">+10 Años</span>
                <span class="text-xs text-neutral-500">Ingeniería y respaldo en Ecuador</span>
              </div>
              <div class="lg:py-6 lg:px-6">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block">Respaldo Oficial</span>
                <span class="text-lg sm:text-xl font-extrabold text-neutral-950 mt-1 block">Bosch &amp; Jade Bird</span>
                <span class="text-xs text-neutral-500">Certificadores y vendedor oficial</span>
              </div>
              <div class="lg:py-6 lg:px-6">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block">Estándares Internacionales</span>
                <span class="text-lg sm:text-xl font-extrabold text-neutral-950 mt-1 block">NFPA / EN 54</span>
                <span class="text-xs text-neutral-500">NFPA 72, 2001 y 101</span>
              </div>
              <div class="lg:py-6 lg:pl-6">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block">Oficina Guayaquil</span>
                <span class="text-lg sm:text-xl font-extrabold text-neutral-950 mt-1 block">C.C. San Antonio</span>
                <span class="text-xs text-neutral-500">Mucho Lote 2 · Local 29</span>
              </div>
            </div>
          </div>
        </section>
        <!-- 3. Narrative & Field Engineering Photography Split -->
        <section class="bg-white text-neutral-900 py-14 sm:py-20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <!-- Documentary Testing Photo (5 cols) -->
              <div class="lg:col-span-5 space-y-3">
                <div class="rounded-2xl overflow-hidden border border-neutral-200/80 shadow-sm bg-[#f5f7fa]">
                  <img src="assets/images/about-panel-testing.jpg" alt="Ingeniería y verificación técnica de centrales direccionables OnFire" loading="lazy" class="w-full aspect-[4/3] object-cover" />
                </div>
                <p class="text-xs text-neutral-500 leading-relaxed">
                  Soporte en selección de centrales direccionables, verificación de lazos y dimensionamiento de sistemas de supresión.
                </p>
              </div>
              <!-- Editorial Narrative (7 cols) -->
              <div class="lg:col-span-7 space-y-6">
                <div class="space-y-3">
                  <span class="text-xs font-bold uppercase tracking-widest text-red-600 block">Identidad Corporativa</span>
                  <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight">Quiénes somos</h2>
                  <p class="text-sm sm:text-[15px] text-neutral-600 leading-relaxed">
                    En OnFire Protect contamos con más de una década integrando equipamiento contra incendios, seguridad electrónica y asesoría normativa en Ecuador. Como centro de capacitación autorizado Bosch y vendedor oficial Jade Bird —liderado en formación técnica por el Ing. Paúl Chávez—, conectamos a integradores, contratistas y empresas con tecnología certificada y soporte directo.
                  </p>
                </div>
                <div class="p-6 sm:p-7 rounded-2xl bg-[#f5f7fa] border border-neutral-200/80 space-y-2.5">
                  <span class="text-xs font-bold uppercase tracking-widest text-orange-600 block">Metodología Técnica</span>
                  <h3 class="text-lg font-extrabold text-neutral-900">Nuestro enfoque</h3>
                  <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    Cada instalación exige criterio técnico bajo estándares NFPA 72, 2001 y 101 y EN 54. Por ello combinamos suministro multimarcas, programación de centrales AVENAR y direccionables, sistemas de extinción limpia (FM-200, FK 5-1-12, CO₂, DSPA), puertas cortafuego e integración con CCTV, accesos y BMS.
                  </p>
                </div>
                ${Array.isArray(ONFIRE_DATA.testimonials) && ONFIRE_DATA.testimonials[0] ? `
                  <blockquote class="p-5 sm:p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-2">
                    <p class="text-xs text-neutral-600 italic leading-relaxed">
                      "${store.escapeHtml(ONFIRE_DATA.testimonials[0].quote)}"
                    </p>
                    <footer class="text-[11px] text-neutral-500">
                      <strong class="text-neutral-900">${store.escapeHtml(ONFIRE_DATA.testimonials[0].author)}</strong> · ${store.escapeHtml(ONFIRE_DATA.testimonials[0].role)} (${store.escapeHtml(ONFIRE_DATA.testimonials[0].context)})
                    </footer>
                  </blockquote>
                ` : ''}
              </div>
            </div>
          </div>
        </section>
        <!-- 4. Qué hacemos (Soft Slate Surface) -->
        <section class="bg-[#eef1f6] text-neutral-900 py-14 sm:py-20 border-y border-neutral-200/70">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div class="max-w-2xl space-y-2">
                <span class="text-xs font-bold uppercase tracking-widest text-red-600 block">Capacidades</span>
                <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight">Qué hacemos</h2>
                <p class="text-sm text-neutral-600">Concentramos nuestra operación en cuatro líneas de acción técnica y comercial:</p>
              </div>
              <a href="#/servicios" class="text-xs font-bold text-neutral-900 hover:text-red-600 transition-colors whitespace-nowrap">
                Ver servicios especializados →
              </a>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              ${capabilities.map(cap => `
                <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 space-y-3 shadow-xs">
                  <div class="flex items-center justify-between">
                    <div class="w-10 h-10 rounded-xl bg-red-50 text-red-600 border border-red-100 flex items-center justify-center">
                      ${cap.icon}
                    </div>
                    <span class="text-xs font-mono font-bold text-neutral-400">${cap.num}</span>
                  </div>
                  <h3 class="text-base font-bold text-neutral-900">${cap.title}</h3>
                  <p class="text-xs text-neutral-600 leading-relaxed">${cap.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
        <!-- 5. Certified Brands + Corporate Values (White Surface) -->
        <section class="bg-white text-neutral-900 py-14 sm:py-20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            <!-- Partner Ecosystem Strip -->
            <div class="space-y-6">
              <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <span class="text-xs font-bold uppercase tracking-widest text-neutral-400 block">Respaldo Internacional</span>
                  <h2 class="text-xl sm:text-2xl font-extrabold text-neutral-950 mt-1">Marcas y tecnologías que representamos</h2>
                </div>
                <p class="text-xs text-neutral-500 max-w-md">
                  Trabajamos con fabricantes internacionales reconocidos en detección temprana, alarma direccionable y supresión automática.
                </p>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
                ${brands.map(b => `
                  <div class="rounded-xl bg-[#f8fafc] border border-neutral-200/70 px-4 py-4 flex flex-col items-center justify-center text-center min-h-[84px]">
                    ${b.logo ? `
                      <img src="${b.logo}" alt="${store.escapeHtml(b.name)}" loading="lazy" class="h-8 sm:h-9 max-w-[125px] w-auto object-contain" />
                    ` : `
                      <span class="text-sm font-black tracking-wider text-neutral-900 uppercase">${store.escapeHtml(b.name)}</span>
                    `}
                    <span class="text-[10px] font-medium text-neutral-400 uppercase tracking-wider mt-2 block">${store.escapeHtml(b.origin)}</span>
                  </div>
                `).join('')}
              </div>
            </div>
            <!-- Corporate Values Architectural Row -->
            <div class="space-y-6 pt-4 border-t border-neutral-100">
              <div class="max-w-xl space-y-1.5">
                <span class="text-xs font-bold uppercase tracking-widest text-red-600 block">Cultura Empresarial</span>
                <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight">Nuestros Valores</h2>
              </div>
              <div class="rounded-2xl border border-neutral-200/80 bg-[#fafbfc] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200/80">
                ${values.map(v => `
                  <div class="p-6 space-y-2">
                    <span class="text-xs font-mono font-bold text-red-600 block">${v.num}</span>
                    <h3 class="text-sm font-bold text-neutral-900">${v.title}</h3>
                    <p class="text-xs text-neutral-600 leading-relaxed">${v.desc}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </section>
        <!-- 6. Location & Contact Callout (Obsidian) -->
        <section class="bg-[#07090e] text-white py-14 sm:py-16">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div class="space-y-1.5">
              <span class="text-xs font-semibold uppercase tracking-wider text-neutral-400 block">${store.escapeHtml(companyHours)}</span>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">¿Deseas conocer más sobre nuestras soluciones?</h3>
              <p class="text-xs sm:text-sm text-neutral-400">
                Visítanos en <strong class="text-neutral-200 font-semibold">${store.escapeHtml(companyLoc)}</strong> o coordina una asesoría directa con nuestro equipo.
              </p>
            </div>
            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a href="https://www.google.com/maps/search/?api=1&query=Av.+Costanera+C.C.+San+Antonio%2C+Guayaquil%2C+Ecuador" target="_blank" rel="noopener noreferrer" class="px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-neutral-200 hover:text-white border border-white/10 font-semibold text-xs text-center transition-colors">
                Ver en Google Maps
              </a>
              <a href="#/contacto" class="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs text-center shadow-lg shadow-red-950/40 transition-all">
                Ir a Contacto →
              </a>
            </div>
          </div>
        </section>
      </div>
    `;
  },
  mount() {}
};
const contactView = {
  selectedReason: 'Cotizaciones',
  render() {
    const reasons = [
      { id: 'compras', name: 'Compras', desc: 'Disponibilidad y venta directa de equipos' },
      { id: 'cotizaciones', name: 'Cotizaciones', desc: 'Requerimientos de proyectos y volumen' },
      { id: 'soporte', name: 'Soporte', desc: 'Consultas técnicas y programación' },
      { id: 'capacitaciones', name: 'Capacitaciones', desc: 'Webinars, cursos y certificaciones' }
    ];
    return `
      <div>
        <!-- Full-Width Obsidian Header -->
        <section class="bg-[#07090e] text-white pt-32 sm:pt-36 pb-16 relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(239,68,68,0.12),transparent)] pointer-events-none"></div>
          <div class="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <span class="text-xs font-bold uppercase tracking-widest text-red-500 block mb-2">Canales de Atención Oficiales</span>
            <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Estamos aquí para ayudarte
            </h1>
            <p class="text-sm text-neutral-400 mt-3 max-w-2xl leading-relaxed">
              Selecciona el motivo de tu consulta y nuestro equipo en Guayaquil te conectará con el especialista correspondiente.
            </p>
          </div>
        </section>
        <!-- Clean Cool-Gray Body -->
        <section class="bg-[#eef1f6] text-neutral-900 py-14 sm:py-16">
          <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <!-- Contact Form (7 cols) -->
            <div class="lg:col-span-7" id="contact-form-container">
              <form id="general-contact-form" class="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-5" novalidate>
                <div>
                  <label class="block text-xs font-bold text-neutral-700 mb-2">Motivo de contacto *</label>
                  <div class="grid grid-cols-2 gap-2.5">
                    ${reasons.map(r => `
                      <button type="button" class="contact-reason-btn text-left p-3.5 rounded-xl border ${r.name === 'Cotizaciones' ? 'border-red-600 bg-red-50/70' : 'border-neutral-200 bg-[#f8fafc]'} hover:border-neutral-300 transition-all" data-reason="${r.name}">
                        <span class="text-xs font-bold text-neutral-900 block mb-0.5">${r.name}</span>
                        <span class="text-[11px] text-neutral-500 block leading-tight">${r.desc}</span>
                      </button>
                    `).join('')}
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Nombre Completo *</label>
                    <input type="text" name="name" maxlength="100" required placeholder="Ej. Fernando Salazar" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="name" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Empresa / Institución</label>
                    <input type="text" name="company" maxlength="120" placeholder="Ej. Corporación Guayas" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="company" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Correo Electrónico *</label>
                    <input type="email" name="email" maxlength="190" required placeholder="fernando@empresa.ec" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="email" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Teléfono Móvil *</label>
                    <input type="tel" name="phone" maxlength="20" required placeholder="0987654321" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="phone" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-neutral-700 mb-1">Mensaje o Requerimiento *</label>
                  <textarea name="message" rows="4" maxlength="2000" required placeholder="Escribe aquí tu consulta comercial o técnica..." class="w-full text-xs p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500 leading-relaxed"></textarea>
                  <p data-err-for="message" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
                <div class="pt-1">
                  <button type="submit" id="contact-submit-btn" class="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2">
                    <span>Enviar mensaje</span>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                  </button>
                </div>
              </form>
            </div>
            <!-- Direct Channels & WhatsApp Card (5 cols) -->
            <div class="lg:col-span-5 space-y-6">
              <div class="p-6 rounded-2xl bg-white border border-emerald-200 shadow-xs space-y-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2z"/></svg>
                  </div>
                  <div>
                    <h3 class="text-sm font-bold text-neutral-900">Canal Prioritario WhatsApp</h3>
                    <span class="text-[11px] text-emerald-600 font-semibold">Respuesta inmediata en horario laboral</span>
                  </div>
                </div>
                <p class="text-xs text-neutral-600 leading-relaxed">
                  Para requerimientos urgentes de obra o cotizaciones express, comunícate directamente con nuestro equipo técnico.
                </p>
                <a href="https://wa.me/${ONFIRE_DATA.company.phoneClean}?text=${encodeURIComponent('Hola OnFire Ecuador, me comunico desde la sección de contacto de la página web.')}" target="_blank" class="block w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs text-center transition-colors">
                  Iniciar conversación por WhatsApp
                </a>
              </div>
              <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4 text-xs">
                <h3 class="text-[11px] font-bold uppercase tracking-widest text-neutral-400 pb-2 border-b border-neutral-100">
                  Información Institucional
                </h3>
                <div class="space-y-3.5">
                  <div>
                    <span class="font-bold text-neutral-900 block">Ubicación Central</span>
                    <span class="text-neutral-500">${ONFIRE_DATA.company.location}</span>
                  </div>
                  <div>
                    <span class="font-bold text-neutral-900 block">Correo Electrónico</span>
                    <span class="text-neutral-500">${ONFIRE_DATA.company.email}</span>
                  </div>
                  <div>
                    <span class="font-bold text-neutral-900 block">Horario de Atención</span>
                    <span class="text-neutral-500">${ONFIRE_DATA.company.hours}</span>
                  </div>
                </div>
              </div>
              <!-- Google Maps Guayaquil Card -->
              <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-3">
                <div class="flex items-center justify-between gap-2">
                  <div>
                    <h3 class="text-xs font-bold text-neutral-900">Ubicación en Google Maps</h3>
                    <p class="text-[11px] text-neutral-500">Mucho Lote 2, C.C. San Antonio Local 29 · Guayaquil, Ecuador</p>
                  </div>
                  <a href="https://www.google.com/maps/search/?api=1&query=Av.+Costanera+C.C.+San+Antonio%2C+Guayaquil%2C+Ecuador" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold text-red-600 hover:text-red-700 shrink-0">
                    Abrir mapa ↗
                  </a>
                </div>
                <div class="w-full h-48 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100">
                  <iframe
                    title="Mapa OnFire Protect Av. Costanera C.C. San Antonio Guayaquil"
                    src="https://maps.google.com/maps?q=Av.%20Costanera%20C.C.%20San%20Antonio%2C%20Guayaquil%2C%20Ecuador&t=&z=16&ie=UTF8&iwloc=&output=embed"
                    class="w-full h-full border-0"
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  },
  mount() {
    this.selectedReason = 'Cotizaciones';
    const reasonBtns = document.querySelectorAll('.contact-reason-btn');
    reasonBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        reasonBtns.forEach(b => {
          b.className = 'contact-reason-btn text-left p-3.5 rounded-xl border border-neutral-200 bg-[#f8fafc] hover:border-neutral-300 transition-all';
        });
        btn.className = 'contact-reason-btn text-left p-3.5 rounded-xl border border-red-600 bg-red-50/70 transition-all';
        this.selectedReason = btn.getAttribute('data-reason');
      });
    });
    const form = document.getElementById('general-contact-form');
    const container = document.getElementById('contact-form-container');
    const submitBtn = document.getElementById('contact-submit-btn');
    const setErr = (name, msg = '') => {
      const inp = form?.querySelector(`[name="${name}"]`);
      const err = form?.querySelector(`[data-err-for="${name}"]`);
      if (inp) {
        inp.classList.remove('border-neutral-200', 'border-red-500');
        inp.classList.add(msg ? 'border-red-500' : 'border-neutral-200');
      }
      if (err) {
        err.textContent = msg;
        err.classList.toggle('hidden', !msg);
      }
    };
    if (form) {
      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : 'Enviar mensaje';
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const rName = authValidators.validatePersonName(formData.get('name'), 'Nombre completo');
        const rComp = authValidators.validateCompany(formData.get('company'));
        const rEmail = authValidators.validateEmail(formData.get('email'), { allowDisposable: true });
        const rPhone = authValidators.validatePhone(formData.get('phone'));
        const rMsg = authValidators.validateRequiredText(formData.get('message'), 'tu mensaje o requerimiento', 8, 2000);
        const list = [['name', rName], ['company', rComp], ['email', rEmail], ['phone', rPhone], ['message', rMsg]];
        let firstBad = null;
        list.forEach(([k, res]) => {
          setErr(k, res.valid ? '' : res.message);
          if (!res.valid && !firstBad) firstBad = k;
        });
        if (firstBad) {
          form.querySelector(`[name="${firstBad}"]`)?.focus();
          return;
        }
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Enviando mensaje...';
        }
        const contactData = {
          kind: 'message',
          reason: this.selectedReason,
          name: rName.value,
          company: rComp.value || 'Particular',
          email: rEmail.value,
          phone: rPhone.value,
          message: rMsg.value,
          submittedAt: new Date().toISOString()
        };
        try {
          await store.submitContactMessage(contactData);
          store.trackEvent('generate_lead', { source: 'contact_form', reason: this.selectedReason });
        } catch (err) {
          toast.show({
            title: 'Error al enviar',
            message: err.message || 'No pudimos enviar tu mensaje en este momento.',
            type: 'error'
          });
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
          }
          return;
        }
        container.innerHTML = `
          <div class="p-8 sm:p-10 rounded-2xl bg-white border border-neutral-200 text-center space-y-4 shadow-xs animate-in fade-in">
            <div class="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <svg class="w-8 h-8 fill-none stroke-current" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h3 class="text-2xl font-extrabold text-neutral-900">¡Mensaje Enviado con Éxito!</h3>
            <p class="text-xs text-neutral-600 max-w-sm mx-auto leading-relaxed">
              Gracias por comunicarte con OnFire, <strong>${store.escapeHtml(contactData.name)}</strong>. Hemos canalizado tu mensaje al departamento de <strong>${store.escapeHtml(this.selectedReason)}</strong> en Guayaquil.
            </p>
            <div class="pt-2">
              <button type="button" id="contact-reset-btn" class="px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-semibold text-xs transition-colors cursor-pointer">
                Enviar otro mensaje
              </button>
            </div>
          </div>
        `;
        document.getElementById('contact-reset-btn')?.addEventListener('click', () => {
          const root = document.getElementById('view-content');
          if (root) {
            root.innerHTML = this.render();
            this.mount();
          }
        });
        toast.show({
          title: 'Mensaje recibido',
          message: 'Gracias por escribirnos. Nos pondremos en contacto pronto.',
          type: 'success'
        });
      });
    }
  }
};
const cartView = {
  render() {
    const state = cartStore.getState();
    const items = state.items;
    return `
      <div>
        <!-- Obsidian Header Bar -->
        <section class="bg-[#07090e] text-white pt-28 sm:pt-32 pb-10">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-red-500">Proceso Comercial</span>
              <h1 class="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
                Carrito de Compra
              </h1>
            </div>
            <a href="#/productos" class="text-xs font-bold text-neutral-300 hover:text-white transition-colors">
              ← Continuar comprando
            </a>
          </div>
        </section>
        <!-- Clean Cool-Gray Body -->
        <section class="bg-[#eef1f6] text-neutral-900 py-14 min-h-[55vh]">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            ${items.length === 0 ? `
              <div class="py-16 p-8 rounded-2xl bg-white border border-neutral-200/80 text-center space-y-4 max-w-lg mx-auto shadow-xs">
                <div class="w-16 h-16 rounded-2xl bg-[#f4f5f7] flex items-center justify-center text-neutral-500 mx-auto">
                  <svg class="w-8 h-8 fill-none stroke-current" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                </div>
                <h2 class="text-xl font-extrabold text-neutral-900">Tu carrito de compras está vacío</h2>
                <p class="text-xs text-neutral-500 leading-relaxed max-w-sm mx-auto">
                  Explora los equipos y dispositivos disponibles para compra directa en nuestro catálogo online.
                </p>
                <div class="pt-2">
                  <a href="#/productos" class="inline-flex px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-xs shadow-md shadow-red-600/20 transition-all">
                    Explorar catálogo de productos
                  </a>
                </div>
              </div>
            ` : `
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div class="lg:col-span-8 space-y-4">
                  <div class="rounded-2xl bg-white border border-neutral-200/80 overflow-hidden shadow-xs">
                    <div class="p-4 bg-[#f8fafc] border-b border-neutral-200/80 text-xs font-bold text-neutral-500 uppercase tracking-wider grid grid-cols-12 gap-4">
                      <div class="col-span-6 sm:col-span-7">Producto</div>
                      <div class="col-span-3 sm:col-span-3 text-center">Cantidad</div>
                      <div class="col-span-3 sm:col-span-2 text-right">Subtotal</div>
                    </div>
                    <div class="divide-y divide-neutral-100">
                      ${items.map(item => `
                        <div class="p-4 sm:p-5 flex flex-col sm:grid sm:grid-cols-12 gap-4 items-center">
                          <div class="col-span-6 sm:col-span-7 flex items-center gap-3.5 w-full">
                            <img src="${item.thumbnail}" alt="${item.name}" class="w-16 h-16 object-contain rounded-xl bg-[#f4f5f7] p-1.5 flex-shrink-0" />
                            <div class="min-w-0">
                              <span class="text-[10px] font-bold text-neutral-400 uppercase">${item.brand}</span>
                              <h3 class="text-xs sm:text-sm font-bold text-neutral-900 truncate leading-snug">
                                <a href="#/producto/${item.id}" class="hover:text-red-600 transition-colors">${item.name}</a>
                              </h3>
                              <div class="text-xs text-neutral-500 mt-0.5">$${item.price.toFixed(2)} USD c/u</div>
                              <button class="cart-remove-item text-[11px] text-neutral-400 hover:text-red-600 transition-colors mt-1 block sm:hidden" data-id="${item.id}">
                                Eliminar del pedido
                              </button>
                            </div>
                          </div>
                          <div class="col-span-3 sm:col-span-3 flex sm:justify-center items-center gap-2 w-full sm:w-auto">
                            <div class="flex items-center border border-neutral-200 rounded-xl overflow-hidden bg-[#f8fafc]">
                              <button class="cart-qty-dec px-3 py-1.5 text-xs text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/60 font-bold" data-id="${item.id}">-</button>
                              <span class="px-3.5 py-1.5 text-xs text-neutral-900 font-bold">${item.quantity}</span>
                              <button class="cart-qty-inc px-3 py-1.5 text-xs text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/60 font-bold" data-id="${item.id}">+</button>
                            </div>
                            <button class="cart-remove-item text-neutral-400 hover:text-red-600 p-1.5 hidden sm:block" data-id="${item.id}" title="Eliminar">
                              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                            </button>
                          </div>
                          <div class="col-span-3 sm:col-span-2 text-right w-full sm:w-auto">
                            <span class="text-sm sm:text-base font-extrabold text-neutral-900">$${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        </div>
                      `).join('')}
                    </div>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-neutral-200/80 text-xs text-neutral-600 flex flex-wrap items-center justify-between gap-3">
                    <span>✓ Garantía oficial contra defectos de fábrica</span>
                    <span>✓ Facturación comercial con RUC / Cédula</span>
                  </div>
                </div>
                <div class="lg:col-span-4 rounded-2xl bg-white border border-neutral-200/80 p-6 space-y-5 sticky top-28 shadow-xs">
                  <h3 class="text-base font-extrabold text-neutral-900 pb-3 border-b border-neutral-100">
                    Resumen del Pedido
                  </h3>
                  <div class="space-y-3 text-xs">
                    <div class="flex justify-between text-neutral-500">
                      <span>Subtotal productos (${state.count}):</span>
                      <span class="text-neutral-900 font-semibold">$${state.subtotal.toFixed(2)} USD</span>
                    </div>
                    <div class="flex justify-between text-neutral-500">
                      <span>Entrega (Guayaquil / Ecuador):</span>
                      <span class="text-emerald-600 font-semibold">${state.shipping === 0 ? 'Gratis' : '$' + state.shipping.toFixed(2) + ' USD'}</span>
                    </div>
                    <div class="flex justify-between text-neutral-500">
                      <span>IVA estimado (15% Ecuador):</span>
                      <span class="text-neutral-800 font-semibold">$${state.taxes.toFixed(2)} USD</span>
                    </div>
                    <div class="pt-3 border-t border-neutral-100 flex justify-between items-baseline">
                      <span class="text-sm font-bold text-neutral-900">Total a Pagar:</span>
                      <span class="text-2xl font-extrabold text-red-600">$${state.total.toFixed(2)} <span class="text-xs font-normal text-neutral-400">USD</span></span>
                    </div>
                  </div>
                  <div class="space-y-2.5 pt-2">
                    <a href="#/checkout" class="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs sm:text-sm text-center shadow-md shadow-red-600/20 flex items-center justify-center gap-2 transition-all">
                      <span>Finalizar compra</span>
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                    </a>
                    <a href="#/productos" class="block w-full py-2.5 px-4 rounded-xl bg-[#f5f7fa] hover:bg-neutral-200/70 text-neutral-700 text-xs font-semibold text-center transition-colors">
                      Continuar comprando
                    </a>
                  </div>
                </div>
              </div>
            `}
          </div>
        </section>
      </div>
    `;
  },
  mount() {
    const items = cartStore.getItems();
    const refreshView = () => {
      const content = document.getElementById('view-content');
      if (content) {
        content.innerHTML = this.render();
        this.mount();
      }
    };
    document.querySelectorAll('.cart-qty-inc').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const itm = items.find(i => i.id === id);
        if (itm) {
          cartStore.updateQuantity(id, itm.quantity + 1);
          refreshView();
        }
      });
    });
    document.querySelectorAll('.cart-qty-dec').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const itm = items.find(i => i.id === id);
        if (itm) {
          cartStore.updateQuantity(id, itm.quantity - 1);
          refreshView();
        }
      });
    });
    document.querySelectorAll('.cart-remove-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        cartStore.removeItem(id);
        toast.show({
          title: 'Producto eliminado',
          message: 'Se actualizó tu carrito de compras.',
          type: 'info'
        });
        refreshView();
      });
    });
  }
};
const checkoutView = {
  render() {
    const state = cartStore.getState();
    const items = state.items;
    if (items.length === 0) {
      return `
        <div>
          <section class="bg-[#07090e] text-white pt-28 pb-10">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 class="text-2xl sm:text-3xl font-extrabold">Finalizar Pedido</h1>
            </div>
          </section>
          <section class="bg-[#eef1f6] text-neutral-900 py-20">
            <div class="max-w-md mx-auto px-4 text-center space-y-4 bg-white p-8 rounded-2xl border border-neutral-200/80 shadow-xs">
              <h2 class="text-xl font-extrabold text-neutral-900">No tienes productos en el carrito</h2>
              <p class="text-xs text-neutral-500">Selecciona algún producto del catálogo antes de iniciar el checkout.</p>
              <a href="#/productos" class="inline-block px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs">
                Ir al catálogo
              </a>
            </div>
          </section>
        </div>
      `;
    }
    return `
      <div>
        <!-- Obsidian Header -->
        <section class="bg-[#07090e] text-white pt-28 sm:pt-32 pb-10">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-red-500">Transacción Comercial</span>
              <h1 class="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
                Finalizar Pedido
              </h1>
            </div>
            <a href="#/carrito" class="text-xs font-bold text-neutral-300 hover:text-white transition-colors">
              ← Volver al carrito
            </a>
          </div>
        </section>
        <!-- Clean Cool-Gray Body -->
        <section class="bg-[#eef1f6] text-neutral-900 py-12 sm:py-16">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <form id="checkout-form" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" novalidate>
              <!-- Main Checkout Form Steps (8 cols) -->
              <div class="lg:col-span-8 space-y-6">
                <!-- Step 1 -->
                <div class="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
                  <div class="flex items-center gap-3 pb-3 border-b border-neutral-100">
                    <span class="w-7 h-7 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-extrabold text-xs">1</span>
                    <div>
                      <h3 class="text-sm font-bold text-neutral-900">Información de Contacto</h3>
                      <p class="text-[11px] text-neutral-500">Datos para notificación del estado del pedido y comisionamiento</p>
                    </div>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Nombre *</label>
                      <input type="text" name="firstName" maxlength="60" required placeholder="Ej. Roberto" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                      <p data-err-for="firstName" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Apellido *</label>
                      <input type="text" name="lastName" maxlength="60" required placeholder="Ej. Alvarado" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                      <p data-err-for="lastName" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                    </div>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Correo Electrónico *</label>
                      <input type="email" name="email" maxlength="190" required placeholder="roberto@empresa.ec" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                      <p data-err-for="email" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Teléfono Móvil / WhatsApp *</label>
                      <input type="tel" name="phone" maxlength="20" required placeholder="0991234567" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                      <p data-err-for="phone" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                    </div>
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Empresa / Razón Comercial (Opcional)</label>
                    <input type="text" name="company" maxlength="120" placeholder="Ej. Constructora del Pacífico S.A." class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="company" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                </div>
                <!-- Step 2 -->
                <div class="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
                  <div class="flex items-center gap-3 pb-3 border-b border-neutral-100">
                    <span class="w-7 h-7 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-extrabold text-xs">2</span>
                    <div>
                      <h3 class="text-sm font-bold text-neutral-900">Método de Entrega</h3>
                      <p class="text-[11px] text-neutral-500">Despacho en Guayaquil y cobertura a nivel nacional</p>
                    </div>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label class="delivery-radio-card p-4 rounded-xl border border-red-600 bg-red-50/50 cursor-pointer flex items-start gap-3">
                      <input type="radio" name="deliveryMethod" value="envio" checked class="mt-0.5 text-red-600 focus:ring-0" />
                      <div>
                        <span class="text-xs font-bold text-neutral-900 block">Envío a Dirección</span>
                        <span class="text-[11px] text-neutral-500">Entrega en 24-48 horas hábiles en Guayaquil o courier nacional.</span>
                      </div>
                    </label>
                    <label class="delivery-radio-card p-4 rounded-xl border border-neutral-200 bg-[#f8fafc] cursor-pointer flex items-start gap-3">
                      <input type="radio" name="deliveryMethod" value="retiro" class="mt-0.5 text-red-600 focus:ring-0" />
                      <div>
                        <span class="text-xs font-bold text-neutral-900 block">Retiro en Oficina Guayaquil</span>
                        <span class="text-[11px] text-neutral-500">Mucho Lote 2, C.C. San Antonio Local 29 · retiro sin costo adicional.</span>
                      </div>
                    </label>
                  </div>
                  <div id="shipping-fields" class="space-y-4 pt-2">
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label class="block text-xs font-semibold text-neutral-700 mb-1">Provincia *</label>
                        <select name="province" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500">
                          <option value="Guayas" selected>Guayas</option>
                          <option value="Pichincha">Pichincha</option>
                          <option value="Azuay">Azuay</option>
                          <option value="Manabí">Manabí</option>
                          <option value="El Oro">El Oro</option>
                          <option value="Otra">Otra provincia</option>
                        </select>
                      </div>
                      <div>
                        <label class="block text-xs font-semibold text-neutral-700 mb-1">Ciudad *</label>
                        <input type="text" name="city" maxlength="80" required value="Guayaquil" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500" />
                        <p data-err-for="city" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                      </div>
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Dirección Principal *</label>
                      <input type="text" name="address" maxlength="200" required placeholder="Av. Principal y calle secundaria, Edificio / Bodega" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                      <p data-err-for="address" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Referencia de Entrega</label>
                      <input type="text" name="reference" placeholder="Frente al parque empresarial, portón negro..." class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    </div>
                  </div>
                </div>
                <!-- Step 3 -->
                <div class="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
                  <div class="flex items-center gap-3 pb-3 border-b border-neutral-100">
                    <span class="w-7 h-7 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-extrabold text-xs">3</span>
                    <div>
                      <h3 class="text-sm font-bold text-neutral-900">Datos de Facturación</h3>
                      <p class="text-[11px] text-neutral-500">Información fiscal para tu factura comercial (RUC, Cédula o Pasaporte)</p>
                    </div>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Tipo de Documento *</label>
                      <select name="taxDocType" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500">
                        <option value="RUC">RUC</option>
                        <option value="Cedula">Cédula</option>
                        <option value="Pasaporte">Pasaporte</option>
                      </select>
                    </div>
                    <div class="sm:col-span-2">
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Número de Identificación (RUC/CI) *</label>
                      <input type="text" name="taxId" maxlength="20" required placeholder="Ej. 099XXXXXXXX001" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                      <p data-err-for="taxId" class="hidden mt-1 text-[11px] font-medium"></p>
                    </div>
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-neutral-700 mb-1">Razón Social o Nombre Completo *</label>
                    <input type="text" name="taxName" maxlength="120" required placeholder="Nombre de la empresa o persona natural" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
                    <p data-err-for="taxName" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                  </div>
                </div>
                <!-- Step 4 -->
                <div class="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
                  <div class="flex items-center gap-3 pb-3 border-b border-neutral-100">
                    <span class="w-7 h-7 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-extrabold text-xs">4</span>
                    <div>
                      <h3 class="text-sm font-bold text-neutral-900">Método de Pago</h3>
                      <p class="text-[11px] text-neutral-500">Transferencia bancaria directa con validación comercial</p>
                    </div>
                  </div>
                  <div id="bank-payment-panel" class="space-y-3 p-4 rounded-xl bg-[#f8fafc] border border-neutral-200 text-xs">
                    <div class="p-3 rounded-lg bg-white border border-neutral-200 space-y-1.5">
                      <span class="text-neutral-900 font-bold block">Transferencia Bancaria Directa</span>
                      <p class="text-neutral-600 leading-relaxed">
                        Al registrar tu pedido te enviaremos los datos bancarios verificados de OnFire Protect por WhatsApp (${ONFIRE_DATA.company.phone}) o por correo desde ${ONFIRE_DATA.company.email}.
                      </p>
                      <p class="text-emerald-600 text-[11px] pt-0.5 font-medium">Si ya realizaste la transferencia o depósito, adjunta tu comprobante abajo o envíalo a ${ONFIRE_DATA.company.email}.</p>
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-neutral-700 mb-1">Adjuntar comprobante de transferencia (JPG, PNG o PDF - Opcional)</label>
                      <input type="file" id="checkout-receipt-file" accept=".jpg,.jpeg,.png,.webp,.pdf" class="w-full text-xs file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-neutral-900 file:text-white file:font-semibold hover:file:bg-red-600 text-neutral-600" />
                      <p id="chk-receipt-error" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                    </div>
                  </div>
                </div>
              </div>
              <!-- Order Summary Sidebar (4 cols) -->
              <div class="lg:col-span-4 rounded-2xl bg-white border border-neutral-200/80 p-6 space-y-5 sticky top-28 shadow-xs">
                <h3 class="text-base font-extrabold text-neutral-900 pb-3 border-b border-neutral-100">
                  Resumen del Pedido
                </h3>
                <div class="space-y-3 max-h-60 overflow-y-auto pr-1">
                  ${items.map(item => `
                    <div class="flex items-center gap-3 text-xs">
                      <img src="${item.thumbnail}" alt="${item.name}" class="w-12 h-12 object-contain rounded-lg bg-[#f4f5f7] p-1 flex-shrink-0" />
                      <div class="flex-1 min-w-0">
                        <h4 class="text-neutral-900 font-bold truncate">${item.name}</h4>
                        <span class="text-neutral-500">${item.quantity} × $${item.price.toFixed(2)} USD</span>
                      </div>
                      <span class="text-neutral-900 font-bold">$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  `).join('')}
                </div>
                <div class="space-y-2.5 pt-3 border-t border-neutral-100 text-xs">
                  <div class="flex justify-between text-neutral-500">
                    <span>Subtotal:</span>
                    <span class="text-neutral-900 font-semibold">$${state.subtotal.toFixed(2)} USD</span>
                  </div>
                  <div class="flex justify-between text-neutral-500">
                    <span>Entrega:</span>
                    <span id="checkout-shipping-cost" class="text-emerald-600 font-semibold">${state.shipping === 0 ? 'Gratis' : '$' + state.shipping.toFixed(2) + ' USD'}</span>
                  </div>
                  <div class="flex justify-between text-neutral-500">
                    <span>IVA (15%):</span>
                    <span class="text-neutral-800 font-semibold">$${state.taxes.toFixed(2)} USD</span>
                  </div>
                  <div class="pt-3 border-t border-neutral-100 flex justify-between items-baseline">
                    <span class="text-sm font-bold text-neutral-900">Total Final:</span>
                    <span id="checkout-total-amount" class="text-2xl font-extrabold text-red-600">$${state.total.toFixed(2)} <span class="text-xs font-normal text-neutral-400">USD</span></span>
                  </div>
                </div>
                <div class="pt-2">
                  <button type="submit" id="submit-checkout-btn" class="w-full py-4 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-sm text-center shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2">
                    <span>Confirmar pedido</span>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                  </button>
                  <p class="text-[10px] text-center text-neutral-400 mt-2.5">
                    Al confirmar, recibirás el resumen del pedido y los datos para completar la transferencia.
                  </p>
                </div>
              </div>
            </form>
          </div>
        </section>
      </div>
    `;
  },
  mount() {
    const paymentMethod = 'Transferencia Bancaria Directa';
    const stateOnMount = cartStore.getState();
    store.trackEvent('begin_checkout', {
      currency: 'USD',
      value: Number(stateOnMount.total || 0),
      items_count: (stateOnMount.items || []).length
    });
    const addressInput = document.querySelector('#checkout-form input[name="address"]');
    const cityInput = document.querySelector('#checkout-form input[name="city"]');
    const provinceSelect = document.querySelector('#checkout-form select[name="province"]');
    if (addressInput) {
      store.attachGooglePlacesAutocomplete(addressInput, ({ address, city, province }) => {
        if (address) addressInput.value = address;
        if (city && cityInput) cityInput.value = city;
        if (province && provinceSelect) {
          const match = Array.from(provinceSelect.options).find(opt =>
            province.toLowerCase().includes(opt.value.toLowerCase())
          );
          if (match) provinceSelect.value = match.value;
        }
      });
    }
    const cardTab = document.getElementById('tab-payment-card');
    const bankTab = document.getElementById('tab-payment-bank');
    const cardPanel = document.getElementById('card-payment-panel');
    const bankPanel = document.getElementById('bank-payment-panel');
    if (cardTab && bankTab && cardPanel && bankPanel) {
      cardTab.addEventListener('click', () => {
        paymentMethod = 'Tarjeta de Crédito / Débito';
        cardTab.className = 'payment-method-btn active p-3 rounded-xl border border-red-600 bg-red-50/70 text-neutral-900 font-bold text-xs flex items-center justify-center gap-2 transition-all';
        bankTab.className = 'payment-method-btn p-3 rounded-xl border border-neutral-200 bg-[#f8fafc] text-neutral-600 hover:text-neutral-900 font-semibold text-xs flex items-center justify-center gap-2 transition-all';
        cardPanel.classList.remove('hidden');
        bankPanel.classList.add('hidden');
      });
      bankTab.addEventListener('click', () => {
        paymentMethod = 'Transferencia Bancaria Directa';
        bankTab.className = 'payment-method-btn active p-3 rounded-xl border border-red-600 bg-red-50/70 text-neutral-900 font-bold text-xs flex items-center justify-center gap-2 transition-all';
        cardTab.className = 'payment-method-btn p-3 rounded-xl border border-neutral-200 bg-[#f8fafc] text-neutral-600 hover:text-neutral-900 font-semibold text-xs flex items-center justify-center gap-2 transition-all';
        bankPanel.classList.remove('hidden');
        cardPanel.classList.add('hidden');
      });
    }
    const form = document.getElementById('checkout-form');
    const submitBtn = document.getElementById('submit-checkout-btn');
    const shippingFieldsBox = document.getElementById('shipping-fields');
    const receiptInputEl = document.getElementById('checkout-receipt-file');
    const receiptErrEl = document.getElementById('chk-receipt-error');
    const setFieldErr = (name, msg = '', okMsg = '') => {
      const input = form?.querySelector(`[name="${name}"]`);
      const errEl = form?.querySelector(`[data-err-for="${name}"]`);
      if (input) {
        input.classList.remove('border-neutral-200', 'border-red-500', 'border-emerald-500', 'bg-red-50/40');
        input.classList.add(msg ? 'border-red-500' : (okMsg ? 'border-emerald-500' : 'border-neutral-200'));
      }
      if (errEl) {
        if (msg) {
          errEl.className = 'mt-1 text-[11px] font-medium text-red-600';
          errEl.textContent = msg;
        } else if (okMsg) {
          errEl.className = 'mt-1 text-[11px] font-medium text-emerald-700';
          errEl.textContent = okMsg;
        } else {
          errEl.className = 'hidden mt-1 text-[11px] font-medium text-red-600';
          errEl.textContent = '';
        }
      }
    };
    const currentUser = store.getCurrentUser();
    if (form && currentUser) {
      const nameParts = String(currentUser.name || '').trim().split(/\s+/);
      const fn = form.querySelector('[name="firstName"]');
      const ln = form.querySelector('[name="lastName"]');
      const em = form.querySelector('[name="email"]');
      const ph = form.querySelector('[name="phone"]');
      const co = form.querySelector('[name="company"]');
      if (fn && !fn.value && nameParts[0]) fn.value = nameParts[0];
      if (ln && !ln.value && nameParts.length > 1) ln.value = nameParts.slice(1).join(' ');
      if (em && !em.value && currentUser.email) em.value = currentUser.email;
      if (ph && !ph.value && currentUser.phone) ph.value = currentUser.phone;
      if (co && !co.value && currentUser.company && currentUser.company !== 'Particular') co.value = currentUser.company;
    }
    const updateDeliveryUI = () => {
      const selected = form?.querySelector('input[name="deliveryMethod"]:checked')?.value || 'envio';
      const isPickup = selected === 'retiro';
      if (shippingFieldsBox) shippingFieldsBox.classList.toggle('hidden', isPickup);
      document.querySelectorAll('.delivery-radio-card').forEach(card => {
        const radio = card.querySelector('input[name="deliveryMethod"]');
        const active = radio && radio.value === selected;
        card.className = `delivery-radio-card p-4 rounded-xl border ${active ? 'border-red-600 bg-red-50/50' : 'border-neutral-200 bg-[#f8fafc]'} cursor-pointer flex items-start gap-3 transition-colors`;
      });
      const shipEl = document.getElementById('checkout-shipping-cost');
      const totalEl = document.getElementById('checkout-total-amount');
      const shipCost = cartStore.getShippingCost(selected);
      const totalAmt = cartStore.getTotal(selected);
      if (shipEl) shipEl.textContent = shipCost === 0 ? 'Gratis' : `$${shipCost.toFixed(2)} USD`;
      if (totalEl) totalEl.innerHTML = `$${totalAmt.toFixed(2)} <span class="text-xs font-normal text-neutral-400">USD</span>`;
    };
    form?.querySelectorAll('input[name="deliveryMethod"]').forEach(r => r.addEventListener('change', updateDeliveryUI));
    const taxTypeEl = form?.querySelector('[name="taxDocType"]');
    const taxIdEl = form?.querySelector('[name="taxId"]');
    const checkTaxLive = () => {
      if (!taxIdEl) return true;
      const res = authValidators.validateTaxDocument(taxTypeEl?.value || 'RUC', taxIdEl.value);
      setFieldErr('taxId', res.valid ? '' : res.message, res.valid ? `✓ ${taxTypeEl?.value || 'Documento'} válido` : '');
      return res.valid;
    };
    taxIdEl?.addEventListener('blur', () => { if (taxIdEl.value.trim()) checkTaxLive(); });
    taxIdEl?.addEventListener('input', () => { if (taxIdEl.value.trim().length >= 10) checkTaxLive(); else setFieldErr('taxId', ''); });
    taxTypeEl?.addEventListener('change', () => { if (taxIdEl?.value.trim()) checkTaxLive(); });
    receiptInputEl?.addEventListener('change', () => {
      const f = receiptInputEl.files?.[0];
      const check = authValidators.validateFileAttachment(f, { allowedExts: ['jpg', 'jpeg', 'png', 'webp', 'pdf'], maxMb: 10 });
      if (!check.valid) {
        if (receiptErrEl) {
          receiptErrEl.textContent = check.message;
          receiptErrEl.classList.remove('hidden');
        }
        receiptInputEl.value = '';
      } else if (receiptErrEl) {
        receiptErrEl.textContent = '';
        receiptErrEl.classList.add('hidden');
      }
    });
    if (form) {
      const originalSubmitHtml = submitBtn ? submitBtn.innerHTML : 'Confirmar pedido';
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const deliveryMethod = formData.get('deliveryMethod') === 'retiro' ? 'retiro' : 'envio';
        const rFirst = authValidators.validatePersonName(formData.get('firstName'), 'Nombre');
        const rLast = authValidators.validatePersonName(formData.get('lastName'), 'Apellido');
        const rEmail = authValidators.validateEmail(formData.get('email'), { allowDisposable: true });
        const rPhone = authValidators.validatePhone(formData.get('phone'));
        const rCompany = authValidators.validateCompany(formData.get('company'));
        const rCity = deliveryMethod === 'envio'
          ? authValidators.validateRequiredText(formData.get('city'), 'la ciudad', 2, 80)
          : { valid: true, value: 'Guayaquil (Oficina)', message: '' };
        const rAddress = deliveryMethod === 'envio'
          ? authValidators.validateRequiredText(formData.get('address'), 'la dirección de entrega', 5, 200)
          : { valid: true, value: 'Retiro en Oficina C.C. San Antonio Local 29', message: '' };
        const rTaxId = authValidators.validateTaxDocument(formData.get('taxDocType'), formData.get('taxId'));
        const rTaxName = authValidators.validateRequiredText(formData.get('taxName'), 'la razón social o nombre', 2, 120);
        const checks = [
          ['firstName', rFirst], ['lastName', rLast], ['email', rEmail], ['phone', rPhone],
          ['company', rCompany], ['city', rCity], ['address', rAddress], ['taxId', rTaxId], ['taxName', rTaxName]
        ];
        let firstInvalid = null;
        checks.forEach(([k, res]) => {
          setFieldErr(k, res.valid ? '' : res.message);
          if (!res.valid && !firstInvalid) firstInvalid = k;
        });
        const receiptFile = receiptInputEl?.files?.[0] || null;
        const receiptCheck = authValidators.validateFileAttachment(receiptFile, { allowedExts: ['jpg', 'jpeg', 'png', 'webp', 'pdf'], maxMb: 10 });
        if (!receiptCheck.valid) {
          if (receiptErrEl) {
            receiptErrEl.textContent = receiptCheck.message;
            receiptErrEl.classList.remove('hidden');
          }
          if (!firstInvalid) firstInvalid = 'receipt';
        }
        if (firstInvalid) {
          form.querySelector(`[name="${firstInvalid}"]`)?.focus();
          toast.show({
            title: 'Revisa los datos del pedido',
            message: 'Corrige los campos señalados en rojo antes de confirmar.',
            type: 'warning'
          });
          return;
        }
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `
            <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg>
            <span>Procesando pedido...</span>
          `;
        }
        let receiptUrl = null;
        if (receiptFile) {
          try {
            const up = await store.uploadFile(receiptFile, 'receipts');
            if (up && up.url) receiptUrl = up.url;
          } catch (err) {
            toast.show({
              title: 'Comprobante inválido',
              message: err.message || 'No se pudo subir el comprobante.',
              type: 'error'
            });
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalSubmitHtml;
            }
            return;
          }
        }
        const items = cartStore.getItems();
        const subtotal = cartStore.getSubtotal();
        const shippingCost = cartStore.getShippingCost(deliveryMethod);
        const taxes = cartStore.getTaxes();
        const total = cartStore.getTotal(deliveryMethod);
        const baseOrderData = {
          customer: {
            firstName: rFirst.value,
            lastName: rLast.value,
            email: rEmail.value,
            phone: rPhone.value,
            company: rCompany.value || 'Particular'
          },
          shipping: {
            method: deliveryMethod,
            province: deliveryMethod === 'retiro' ? 'Guayas' : formData.get('province'),
            city: rCity.value,
            address: rAddress.value,
            reference: authValidators.normalizeText(formData.get('reference'))
          },
          tax: {
            type: formData.get('taxDocType'),
            id: rTaxId.value,
            name: rTaxName.value
          },
          paymentMethod: paymentMethod,
          receiptUrl: receiptUrl,
          items,
          subtotal,
          shippingCost,
          taxes,
          total
        };
        if (store.isBackendMode && paymentMethod.toLowerCase().includes('tarjeta')) {
          try {
            const ppStatus = await apiClient.get('payphone.php?action=public_status');
            if (ppStatus && ppStatus.configured) {
              const prep = await apiClient.post('payphone.php?action=prepare', baseOrderData);
              if (prep && prep.payUrl) {
                if (prep.order) cartStore.saveOrder(prep.order);
                window.location.href = prep.payUrl;
                return;
              }
            }
          } catch (err) {
            toast.show({
              title: 'Error con PayPhone',
              message: err.message || 'No se pudo iniciar el pago con tarjeta.',
              type: 'error'
            });
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalSubmitHtml;
            }
            return;
          }
        }
        setTimeout(async () => {
          const orderNumber = 'ONF-' + Math.floor(1000 + Math.random() * 9000);
          const orderData = {
            orderNumber: orderNumber,
            date: new Date().toLocaleDateString('es-EC', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
            ...baseOrderData
          };
          const ok = await store.addOrder(orderData);
          if (!ok) {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalSubmitHtml;
            }
            return;
          }
          cartStore.saveOrder(orderData);
          store.trackEvent('purchase', {
            transaction_id: orderNumber,
            currency: 'USD',
            value: Number(orderData.total || 0)
          });
          cartStore.clearCart();
          window.location.hash = '#/confirmacion';
        }, 400);
      });
    }
  }
};
const confirmationView = {
  render() {
    const order = cartStore.getLastOrder() || {
      orderNumber: 'ONF-0001',
      date: new Date().toLocaleDateString('es-EC', { year: 'numeric', month: 'long', day: 'numeric' }),
      customer: { firstName: 'Cliente', lastName: 'OnFire', email: 'cliente@empresa.ec', phone: '+593 98 765 4321' },
      shipping: { method: 'envio', province: 'Guayas', city: 'Guayaquil', address: 'Av. Juan Tanca Marengo' },
      paymentMethod: 'Tarjeta de Crédito / Débito',
      items: [
        { name: 'Detector Óptico de Humo Direccionable DOD-220', brand: 'Detnov', price: 68.50, quantity: 2 }
      ],
      subtotal: 137.00,
      shippingCost: 5.00,
      taxes: 20.55,
      total: 162.55
    };
    return `
      <div>
        <section class="bg-[#07090e] text-white pt-28 pb-10">
          <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span class="text-xs font-bold uppercase tracking-widest text-emerald-400">Confirmación de Pedido</span>
          </div>
        </section>
        <section class="bg-[#eef1f6] text-neutral-900 py-12 sm:py-16">
          <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div class="p-8 sm:p-10 rounded-2xl bg-white border border-neutral-200/80 shadow-xs text-center space-y-4">
              <div class="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <svg class="w-8 h-8 fill-none stroke-current" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <div class="space-y-2">
                <span class="inline-block px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-mono text-xs font-bold">
                  Pedido #${order.orderNumber}
                </span>
                <h1 class="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
                  ¡Pedido recibido!
                </h1>
                <p class="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                  Gracias por comprar en OnFire. Hemos recibido correctamente tu pedido y nuestro equipo en Guayaquil está procesando el despacho.
                </p>
              </div>
              <div class="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a href="#/productos" class="w-full sm:w-auto px-6 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs transition-colors">
                  Seguir comprando
                </a>
                <a href="https://wa.me/${ONFIRE_DATA.company.phoneClean}?text=${encodeURIComponent(`Hola OnFire Ecuador, acabo de realizar el pedido #${order.orderNumber} por la página web.`)}" target="_blank" class="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2">
                  <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2z"/></svg>
                  <span>Contactar por WhatsApp</span>
                </a>
              </div>
            </div>
            <div class="rounded-2xl bg-white border border-neutral-200/80 p-6 sm:p-8 space-y-6 shadow-xs">
              <div class="flex items-center justify-between pb-4 border-b border-neutral-100">
                <div>
                  <h3 class="text-sm font-bold text-neutral-900">Detalle de la Transacción</h3>
                  <p class="text-xs text-neutral-500">Fecha: ${order.date}</p>
                </div>
                <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#f5f7fa] text-neutral-700 border border-neutral-200">
                  ${order.paymentMethod}
                </span>
              </div>
              <div class="space-y-3">
                <h4 class="text-[11px] font-bold uppercase tracking-widest text-neutral-400">Equipos Comprados</h4>
                <div class="divide-y divide-neutral-100">
                  ${order.items.map(item => `
                    <div class="py-3 flex items-center justify-between text-xs">
                      <div>
                        <span class="font-bold text-neutral-900 block">${item.name}</span>
                        <span class="text-neutral-500">${item.brand} · Cantidad: ${item.quantity}</span>
                      </div>
                      <span class="text-neutral-900 font-bold">$${(item.price * item.quantity).toFixed(2)} USD</span>
                    </div>
                  `).join('')}
                </div>
              </div>
              <div class="pt-4 border-t border-neutral-100 space-y-2 text-xs">
                <div class="flex justify-between text-neutral-500">
                  <span>Subtotal:</span>
                  <span class="text-neutral-900 font-semibold">$${order.subtotal.toFixed(2)} USD</span>
                </div>
                <div class="flex justify-between text-neutral-500">
                  <span>Costo de entrega:</span>
                  <span class="text-emerald-600 font-semibold">${order.shippingCost === 0 ? 'Gratis' : '$' + order.shippingCost.toFixed(2) + ' USD'}</span>
                </div>
                <div class="flex justify-between text-neutral-500">
                  <span>IVA (15%):</span>
                  <span class="text-neutral-800 font-semibold">$${order.taxes.toFixed(2)} USD</span>
                </div>
                <div class="pt-3 border-t border-neutral-100 flex justify-between items-baseline text-sm font-bold text-neutral-900">
                  <span>Total Pagado:</span>
                  <span class="text-2xl font-extrabold text-red-600">$${order.total.toFixed(2)} <span class="text-xs font-normal text-neutral-400">USD</span></span>
                </div>
              </div>
              <div class="pt-4 border-t border-neutral-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div class="p-4 rounded-xl bg-[#f8fafc] border border-neutral-200/80 space-y-1">
                  <span class="text-[10px] uppercase font-bold text-neutral-400 block">Cliente</span>
                  <p class="text-neutral-900 font-semibold">${order.customer.firstName} ${order.customer.lastName}</p>
                  <p class="text-neutral-600">${order.customer.email}</p>
                  <p class="text-neutral-600">${order.customer.phone}</p>
                </div>
                <div class="p-4 rounded-xl bg-[#f8fafc] border border-neutral-200/80 space-y-1">
                  <span class="text-[10px] uppercase font-bold text-neutral-400 block">Destino de Entrega</span>
                  <p class="text-neutral-900 font-semibold">${order.shipping.city}, ${order.shipping.province}</p>
                  <p class="text-neutral-600">${order.shipping.address}</p>
                  <p class="text-neutral-500 text-[11px]">${order.shipping.reference || 'Sin referencia adicional'}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  },
  async mount(params = {}) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const searchParams = new URLSearchParams(window.location.search);
    const ppId = params.id || searchParams.get('id');
    const clientTxId = params.clientTransactionId || searchParams.get('clientTransactionId');
    if (store.isBackendMode && ppId && clientTxId) {
      try {
        const res = await apiClient.post('payphone.php?action=confirm', {
          id: Number(ppId),
          clientTransactionId: clientTxId
        });
        if (res && res.order) {
          cartStore.saveOrder(res.order);
        }
        if (res && res.approved) {
          cartStore.clearCart();
          toast.show({
            title: 'Pago aprobado por PayPhone',
            message: `Pedido #${clientTxId} confirmado correctamente.`,
            type: 'success'
          });
        } else {
          toast.show({
            title: 'Pago pendiente o cancelado',
            message: `Estado PayPhone: ${res?.transactionStatus || 'No aprobado'}`,
            type: 'info'
          });
        }
        await store.hydrateFromBackend();
      } catch (err) {
        toast.show({
          title: 'Error confirmando PayPhone',
          message: err.message || 'Verifica el estado del pedido.',
          type: 'error'
        });
      }
    }
  }
};
function renderGoogleAuthBlock(buttonId = 'google-auth-btn', buttonText = 'Continuar con Google', dividerText = 'o ingresa con tu correo') {
  return `
    <div class="space-y-4">
      <button type="button" id="${buttonId}" class="w-full py-3 px-4 rounded-xl bg-white hover:bg-neutral-50 border border-neutral-200 hover:border-neutral-300 text-neutral-800 font-semibold text-xs sm:text-sm shadow-xs transition-all flex items-center justify-center gap-2.5">
        <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/>
          <path fill="#34A853" d="M12 24c3.3 0 6.07-1.09 8.09-2.96l-3.88-3.05c-1.09.73-2.49 1.16-4.21 1.16-3.23 0-5.97-2.18-6.95-5.12H1.04v3.14C3.05 21.17 7.21 24 12 24Z"/>
          <path fill="#FBBC05" d="M5.05 14.03c-.25-.73-.39-1.51-.39-2.31s.14-1.58.39-2.31V6.27H1.04A11.97 11.97 0 0 0 0 11.72c0 1.94.46 3.77 1.04 5.45l4.01-3.14Z"/>
          <path fill="#EA4335" d="M12 4.75c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.06 1.19 15.3 0 12 0 7.21 0 3.05 2.83 1.04 6.27l4.01 3.14C6.03 6.93 8.77 4.75 12 4.75Z"/>
        </svg>
        <span>${buttonText}</span>
      </button>
      <div class="relative flex items-center justify-center">
        <div class="w-full border-t border-neutral-200/90"></div>
        <span class="px-3 bg-white text-[11px] font-medium text-neutral-400 whitespace-nowrap">${dividerText}</span>
        <div class="w-full border-t border-neutral-200/90"></div>
      </div>
    </div>
  `;
}
function mountGoogleAuthButton(buttonId = 'google-auth-btn', onSuccess = null) {
  const btn = document.getElementById(buttonId);
  if (!btn) return;
  const originalHtml = btn.innerHTML;
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    btn.innerHTML = `<span class="w-4 h-4 rounded-full border-2 border-neutral-300 border-t-neutral-700 animate-spin"></span><span>Conectando con Google...</span>`;
    try {
      const res = await store.loginWithGooglePopup();
      if (res && res.success && res.user) {
        if (typeof onSuccess === 'function') {
          onSuccess(res.user, !!res.isNew);
        } else {
          toast.show({
            title: `¡Bienvenido, ${res.user.name}!`,
            message: res.user.role === 'ADMIN' ? 'Sesión iniciada con Google en Admin.' : 'Accediendo a Mi Cuenta.',
            type: 'success'
          });
          window.location.hash = res.user.role === 'ADMIN' ? '#/admin' : '#/cuenta';
        }
      } else if (res && !res.cancelled) {
        toast.show({
          title: 'Acceso con Google',
          message: res.message || 'No se pudo completar el inicio de sesión con Google.',
          type: res.code === 'GOOGLE_NOT_CONFIGURED' ? 'warning' : 'error'
        });
      }
    } finally {
      btn.disabled = false;
      btn.innerHTML = originalHtml;
    }
  });
}
const loginView = {
  render(params = {}) {
    return `
      <div class="min-h-screen bg-[#eef1f6] py-10 sm:py-16 px-4 sm:px-6 flex items-center justify-center">
        <div class="w-full max-w-5xl rounded-3xl bg-white border border-neutral-200/80 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <!-- Left Column: Clean White Login Form -->
          <div class="lg:col-span-6 p-7 sm:p-11 flex flex-col justify-between space-y-6">
            <div class="space-y-6">
              <div class="flex items-center justify-between">
                <a href="#/" class="inline-flex items-center gap-2.5 group">
                  <img src="assets/images/logo-emblem.png" alt="OnFire Protect" class="w-10 h-10 object-contain shrink-0 group-hover:scale-105 transition-transform" />
                  <div class="flex flex-col">
                    <span class="text-lg font-black text-neutral-900 tracking-tight leading-none">ON <span class="text-red-600">FIRE</span></span>
                    <span class="text-[8px] uppercase tracking-[0.26em] font-bold text-neutral-500 mt-0.5">PROTECT</span>
                  </div>
                </a>
                <a href="#/" class="text-xs font-semibold text-neutral-500 hover:text-neutral-900 transition-colors">
                  ← Volver al sitio
                </a>
              </div>
              <div class="space-y-1.5 pt-2">
                <h1 class="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight">
                  Iniciar sesión
                </h1>
                <p class="text-xs sm:text-sm text-neutral-500 leading-relaxed">
                  Accede a tu cuenta para gestionar pedidos, cotizaciones y capacitaciones.
                </p>
              </div>
              ${renderGoogleAuthBlock('login-google-btn', 'Continuar con Google', 'o ingresa con tu correo')}
              <form id="login-form" class="space-y-4" novalidate>
                <div id="login-form-alert" class="hidden p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5" role="alert">
                  <svg class="w-4 h-4 shrink-0 mt-0.5 text-red-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01M10.29 3.86l-7.5 13A1 1 0 003.65 18h16.7a1 1 0 00.86-1.5l-7.5-13a1 1 0 00-1.72 0z"/></svg>
                  <span id="login-form-alert-text" class="leading-relaxed font-medium"></span>
                </div>
                <div>
                  <label for="login-email" class="block text-xs font-semibold text-neutral-700 mb-1.5">Correo electrónico</label>
                  <input type="email" id="login-email" autocomplete="email" maxlength="190" required placeholder="correo@empresa.ec" class="w-full text-xs sm:text-sm px-4 py-3 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                  <p id="login-email-error" class="hidden mt-1.5 text-[11px] font-medium text-red-600"></p>
                  <button type="button" id="login-email-suggestion" class="hidden mt-1.5 text-[11px] font-semibold text-orange-600 hover:text-orange-700 underline underline-offset-2 cursor-pointer"></button>
                </div>
                <div>
                  <div class="flex items-center justify-between mb-1.5">
                    <label for="login-password" class="block text-xs font-semibold text-neutral-700">Contraseña</label>
                    <button type="button" id="forgot-password-btn" class="text-[11px] font-semibold text-red-600 hover:text-red-700 transition-colors cursor-pointer">
                      ¿Olvidaste tu contraseña?
                    </button>
                  </div>
                  <div class="relative">
                    <input type="password" id="login-password" autocomplete="current-password" maxlength="128" required placeholder="••••••••" class="w-full text-xs sm:text-sm pl-4 pr-11 py-3 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                    <button type="button" id="toggle-login-password" aria-label="Mostrar contraseña" class="absolute inset-y-0 right-0 px-3.5 flex items-center text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer">
                      <svg class="w-4 h-4 eye-open" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                      <svg class="w-4 h-4 eye-closed hidden" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"/></svg>
                    </button>
                  </div>
                  <p id="login-capslock-warning" class="hidden mt-1.5 text-[11px] font-medium text-amber-700 flex items-center gap-1">
                    <span>⚠ Bloq Mayús está activado</span>
                  </p>
                  <p id="login-password-error" class="hidden mt-1.5 text-[11px] font-medium text-red-600"></p>
                </div>
                <div class="flex items-center justify-between text-xs pt-0.5">
                  <label class="flex items-center gap-2 cursor-pointer text-neutral-600">
                    <input type="checkbox" id="login-remember" checked class="w-4 h-4 rounded text-red-600 bg-white border-neutral-300 focus:ring-0" />
                    <span>Recordarme en este equipo</span>
                  </label>
                </div>
                <button type="submit" id="login-submit-btn" class="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-xs sm:text-sm shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer">
                  <span>Iniciar sesión</span>
                  <span class="text-sm">→</span>
                </button>
              </form>
              ${!apiClient.isHttpProtocol() && !store.isBackendMode ? `
                <!-- Quick Demo Shortcuts (Solo ejecución local file://, nunca en web http/https) -->
                <div class="pt-4 border-t border-neutral-100 space-y-2">
                  <span class="text-[10px] uppercase font-bold tracking-wider text-neutral-400 block text-center">
                    Accesos rápidos de demostración
                  </span>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button type="button" id="demo-admin-login-btn" class="p-2.5 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5">
                      <span>🛡️ Acceso Admin</span>
                      <span class="text-[10px] px-1.5 py-0.2 rounded bg-red-600 text-white">Full</span>
                    </button>
                    <button type="button" id="demo-client-login-btn" class="p-2.5 rounded-xl bg-[#f8fafc] hover:bg-neutral-100 border border-neutral-200 text-neutral-700 text-xs font-semibold transition-all text-center flex items-center justify-center gap-1.5">
                      <span>👤 Acceso Cliente</span>
                      <span class="text-[10px] px-1.5 py-0.2 rounded bg-neutral-200 text-neutral-700">Portal</span>
                    </button>
                  </div>
                </div>
              ` : ''}
            </div>
            <div class="text-center text-xs text-neutral-500 pt-4 border-t border-neutral-100">
              ¿No tienes una cuenta aún?
              <a href="#/registro" class="font-bold text-red-600 hover:text-red-700 transition-colors ml-1">
                Crear cuenta
              </a>
            </div>
          </div>
          <!-- Right Column: Visual Showcase Panel -->
          <div class="lg:col-span-6 bg-[#f6f8fb] border-t lg:border-t-0 lg:border-l border-neutral-200/80 p-8 sm:p-11 flex flex-col justify-between items-center text-center relative overflow-hidden">
            <div class="space-y-2 max-w-sm relative z-10 pt-2">
              <h2 class="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight">
                Bienvenido de nuevo
              </h2>
              <p class="text-xs text-neutral-500 leading-relaxed">
                Control centralizado para tus pedidos en línea, cotizaciones de ingeniería y certificaciones técnicas.
              </p>
            </div>
            <!-- Clean White Pedestal Illustration -->
            <div class="my-6 w-full max-w-xs rounded-3xl bg-white border border-neutral-200/80 shadow-sm p-8 flex flex-col items-center justify-center space-y-3 relative z-10">
              <img src="assets/images/prod-dod-220.svg" alt="Tecnología OnFire" class="w-40 h-40 object-contain drop-shadow-lg" />
              <div class="w-full pt-3 border-t border-neutral-100 flex items-center justify-between text-[10px] text-neutral-500 font-medium">
                <span class="flex items-center gap-1.5">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Sistema Activo
                </span>
                <span class="font-mono text-neutral-400">EN 54 · NFPA 72</span>
              </div>
            </div>
            <div class="grid grid-cols-3 gap-2.5 w-full max-w-sm text-[11px] relative z-10">
              <div class="p-2.5 rounded-xl bg-white border border-neutral-200/80">
                <span class="font-bold text-neutral-900 block">Pedidos</span>
                <span class="text-neutral-500 text-[10px]">Seguimiento real</span>
              </div>
              <div class="p-2.5 rounded-xl bg-white border border-neutral-200/80">
                <span class="font-bold text-neutral-900 block">Proyectos</span>
                <span class="text-neutral-500 text-[10px]">Cotizaciones</span>
              </div>
              <div class="p-2.5 rounded-xl bg-white border border-neutral-200/80">
                <span class="font-bold text-neutral-900 block">Soporte</span>
                <span class="text-neutral-500 text-[10px]">Asesoría directa</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
  mount(params = {}) {
    const redirect = params.redirect || '';
    const form = document.getElementById('login-form');
    const emailInput = document.getElementById('login-email');
    const passwordInput = document.getElementById('login-password');
    const rememberCheckbox = document.getElementById('login-remember');
    const emailErrorEl = document.getElementById('login-email-error');
    const emailSuggestionBtn = document.getElementById('login-email-suggestion');
    const passwordErrorEl = document.getElementById('login-password-error');
    const capsWarningEl = document.getElementById('login-capslock-warning');
    const formAlertEl = document.getElementById('login-form-alert');
    const formAlertTextEl = document.getElementById('login-form-alert-text');
    const submitBtn = document.getElementById('login-submit-btn');
    const REMEMBER_EMAIL_KEY = 'onfire_remembered_email';
    let cooldownTimer = null;
    const setFieldState = (input, errEl, message = '') => {
      if (!input || !errEl) return;
      if (message) {
        input.setAttribute('aria-invalid', 'true');
        input.classList.remove('border-neutral-200', 'focus:border-red-500');
        input.classList.add('border-red-500', 'bg-red-50/40');
        errEl.textContent = message;
        errEl.classList.remove('hidden');
      } else {
        input.removeAttribute('aria-invalid');
        input.classList.remove('border-red-500', 'bg-red-50/40');
        input.classList.add('border-neutral-200', 'focus:border-red-500');
        errEl.textContent = '';
        errEl.classList.add('hidden');
      }
    };
    const showFormAlert = (msg = '') => {
      if (!formAlertEl || !formAlertTextEl) return;
      if (!msg) {
        formAlertEl.classList.add('hidden');
        formAlertTextEl.textContent = '';
        return;
      }
      formAlertTextEl.textContent = msg;
      formAlertEl.classList.remove('hidden');
    };
    try {
      const rememberedEmail = localStorage.getItem(REMEMBER_EMAIL_KEY);
      if (rememberedEmail && emailInput && !emailInput.value) {
        emailInput.value = rememberedEmail;
      }
    } catch (e) {  }
    const handleSuccess = (user) => {
      try {
        if (rememberCheckbox && rememberCheckbox.checked && emailInput?.value.trim()) {
          localStorage.setItem(REMEMBER_EMAIL_KEY, emailInput.value.trim().toLowerCase());
        } else if (rememberCheckbox && !rememberCheckbox.checked) {
          localStorage.removeItem(REMEMBER_EMAIL_KEY);
        }
      } catch (e) {  }
      toast.show({
        title: `¡Bienvenido, ${user.name}!`,
        message: user.role === 'ADMIN' ? 'Sesión iniciada en el Panel Administrativo.' : 'Accediendo a Mi Cuenta.',
        type: 'success'
      });
      if (user.role === 'ADMIN') {
        window.location.hash = redirect && redirect.startsWith('/admin') ? '#' + redirect : '#/admin';
      } else {
        window.location.hash = '#/cuenta';
      }
    };
    mountGoogleAuthButton('login-google-btn', (user) => handleSuccess(user));
    const togglePwdBtn = document.getElementById('toggle-login-password');
    if (togglePwdBtn && passwordInput) {
      togglePwdBtn.addEventListener('click', () => {
        const show = passwordInput.type === 'password';
        passwordInput.type = show ? 'text' : 'password';
        togglePwdBtn.setAttribute('aria-label', show ? 'Ocultar contraseña' : 'Mostrar contraseña');
        togglePwdBtn.querySelector('.eye-open')?.classList.toggle('hidden', show);
        togglePwdBtn.querySelector('.eye-closed')?.classList.toggle('hidden', !show);
      });
    }
    if (passwordInput && capsWarningEl) {
      const checkCaps = (ev) => {
        if (typeof ev.getModifierState === 'function') {
          capsWarningEl.classList.toggle('hidden', !ev.getModifierState('CapsLock'));
        }
      };
      passwordInput.addEventListener('keydown', checkCaps);
      passwordInput.addEventListener('keyup', checkCaps);
      passwordInput.addEventListener('blur', () => capsWarningEl.classList.add('hidden'));
    }
    const validateEmailLive = (showErrorOnEmpty = false) => {
      const raw = emailInput ? emailInput.value : '';
      if (!raw.trim() && !showErrorOnEmpty) {
        setFieldState(emailInput, emailErrorEl, '');
        emailSuggestionBtn?.classList.add('hidden');
        return false;
      }
      const res = authValidators.validateEmail(raw, { allowDisposable: true });
      setFieldState(emailInput, emailErrorEl, res.valid ? '' : res.message);
      if (emailSuggestionBtn) {
        if (res.suggestion) {
          emailSuggestionBtn.textContent = `¿Quisiste decir ${res.suggestion}?`;
          emailSuggestionBtn.dataset.suggestion = res.suggestion;
          emailSuggestionBtn.classList.remove('hidden');
        } else {
          emailSuggestionBtn.classList.add('hidden');
        }
      }
      return res.valid;
    };
    if (emailSuggestionBtn && emailInput) {
      emailSuggestionBtn.addEventListener('click', () => {
        const sug = emailSuggestionBtn.dataset.suggestion;
        if (sug) {
          emailInput.value = sug;
          validateEmailLive(true);
          emailSuggestionBtn.classList.add('hidden');
        }
      });
    }
    if (emailInput) {
      emailInput.addEventListener('blur', () => validateEmailLive(Boolean(emailInput.value.trim())));
      emailInput.addEventListener('input', () => {
        showFormAlert('');
        if (emailErrorEl && !emailErrorEl.classList.contains('hidden')) {
          validateEmailLive(true);
        } else {
          const quick = authValidators.validateEmail(emailInput.value, { allowDisposable: true });
          if (emailSuggestionBtn && quick.suggestion) {
            emailSuggestionBtn.textContent = `¿Quisiste decir ${quick.suggestion}?`;
            emailSuggestionBtn.dataset.suggestion = quick.suggestion;
            emailSuggestionBtn.classList.remove('hidden');
          } else {
            emailSuggestionBtn?.classList.add('hidden');
          }
        }
      });
    }
    if (passwordInput) {
      passwordInput.addEventListener('input', () => {
        showFormAlert('');
        if (passwordErrorEl && !passwordErrorEl.classList.contains('hidden') && passwordInput.value.length > 0) {
          setFieldState(passwordInput, passwordErrorEl, passwordInput.value.length > 128 ? 'La contraseña excede la longitud máxima permitida.' : '');
        }
      });
    }
    const startRateLimitCountdown = (seconds) => {
      if (cooldownTimer) clearInterval(cooldownTimer);
      let remaining = Math.max(1, Number(seconds) || 60);
      if (submitBtn) submitBtn.disabled = true;
      const updateText = () => {
        const mins = Math.floor(remaining / 60);
        const secs = remaining % 60;
        const label = mins > 0 ? `${mins}m ${String(secs).padStart(2, '0')}s` : `${secs}s`;
        showFormAlert(`Demasiados intentos fallidos. Por seguridad, vuelve a intentar en ${label}.`);
      };
      updateText();
      cooldownTimer = setInterval(() => {
        remaining -= 1;
        if (remaining <= 0) {
          clearInterval(cooldownTimer);
          cooldownTimer = null;
          if (submitBtn) submitBtn.disabled = false;
          showFormAlert('');
        } else {
          updateText();
        }
      }, 1000);
    };
    if (form) {
      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        showFormAlert('');
        const check = authValidators.validateLoginForm({
          email: emailInput?.value || '',
          password: passwordInput?.value || ''
        });
        setFieldState(emailInput, emailErrorEl, check.errors.email || '');
        setFieldState(passwordInput, passwordErrorEl, check.errors.password || '');
        if (!check.valid) {
          if (check.firstInvalidField === 'email') emailInput?.focus();
          else if (check.firstInvalidField === 'password') passwordInput?.focus();
          return;
        }
        if (emailInput) emailInput.value = check.normalized.email;
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `<span class="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin"></span><span>Verificando acceso...</span>`;
        }
        let lockedOut = false;
        try {
          const remember = rememberCheckbox ? rememberCheckbox.checked : true;
          const res = await store.login(check.normalized.email, check.normalized.password, remember);
          if (res.success) {
            handleSuccess(res.user);
          } else {
            if (res.status === 429 && res.retryAfterSeconds > 0) {
              lockedOut = true;
              startRateLimitCountdown(res.retryAfterSeconds);
            } else {
              if (res.field === 'email') setFieldState(emailInput, emailErrorEl, res.message);
              if (res.field === 'password') setFieldState(passwordInput, passwordErrorEl, res.message);
              showFormAlert(res.message || 'Correo electrónico o contraseña incorrectos.');
            }
          }
        } finally {
          if (submitBtn) {
            submitBtn.innerHTML = originalBtnHtml;
            if (!lockedOut) submitBtn.disabled = false;
          }
        }
      });
    }
    if (!apiClient.isHttpProtocol() && !store.isBackendMode) {
      const demoAdminBtn = document.getElementById('demo-admin-login-btn');
      if (demoAdminBtn) {
        demoAdminBtn.addEventListener('click', async () => {
          const res = await store.login('admin@onfire.ec', 'admin', true);
          if (res.success) handleSuccess(res.user);
        });
      }
      const demoClientBtn = document.getElementById('demo-client-login-btn');
      if (demoClientBtn) {
        demoClientBtn.addEventListener('click', async () => {
          const res = await store.login('cliente@empresa.ec', 'cliente', true);
          if (res.success) handleSuccess(res.user);
        });
      }
    }
    const forgotBtn = document.getElementById('forgot-password-btn');
    if (forgotBtn) {
      forgotBtn.addEventListener('click', () => {
        const initialEmail = emailInput?.value.trim() || '';
        const existing = document.getElementById('forgot-password-modal');
        if (existing) existing.remove();
        const modal = document.createElement('div');
        modal.id = 'forgot-password-modal';
        modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-sm';
        modal.innerHTML = `
          <div class="w-full max-w-md rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 sm:p-7 space-y-5 text-neutral-900">
            <div class="flex items-start justify-between gap-3">
              <div>
                <h3 class="text-lg font-black text-neutral-900">Recuperar contraseña</h3>
                <p class="text-xs text-neutral-500 mt-1">Ingresa el correo registrado en OnFire para solicitar asistencia o restablecimiento.</p>
              </div>
              <button type="button" id="close-forgot-modal" class="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 cursor-pointer">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
            <form id="forgot-password-form" class="space-y-4" novalidate>
              <div>
                <label for="forgot-email-input" class="block text-xs font-semibold text-neutral-700 mb-1.5">Correo electrónico *</label>
                <input type="email" id="forgot-email-input" value="${store.escapeHtml(initialEmail)}" placeholder="nombre@empresa.ec" class="w-full text-xs sm:text-sm px-4 py-3 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
                <p id="forgot-email-error" class="hidden mt-1.5 text-[11px] font-medium text-red-600"></p>
              </div>
              <div id="forgot-result-box" class="hidden p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs leading-relaxed"></div>
              <div class="flex flex-col sm:flex-row gap-2.5">
                <button type="submit" id="forgot-submit-btn" class="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs cursor-pointer">
                  Enviar solicitud
                </button>
                <a href="https://wa.me/${ONFIRE_DATA.company.phoneClean}?text=${encodeURIComponent('Hola OnFire, necesito ayuda para recuperar acceso a mi cuenta.')}" target="_blank" rel="noopener noreferrer" class="py-3 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-semibold text-xs text-center">
                  Soporte WhatsApp
                </a>
              </div>
            </form>
          </div>
        `;
        document.body.appendChild(modal);
        const closeModal = () => modal.remove();
        document.getElementById('close-forgot-modal')?.addEventListener('click', closeModal);
        modal.addEventListener('click', (ev) => {
          if (ev.target === modal) closeModal();
        });
        const fpForm = document.getElementById('forgot-password-form');
        const fpInput = document.getElementById('forgot-email-input');
        const fpErr = document.getElementById('forgot-email-error');
        const fpResult = document.getElementById('forgot-result-box');
        const fpSubmit = document.getElementById('forgot-submit-btn');
        fpInput?.focus();
        fpForm?.addEventListener('submit', async (ev) => {
          ev.preventDefault();
          const v = authValidators.validateEmail(fpInput?.value || '', { allowDisposable: true });
          if (!v.valid) {
            if (fpErr) {
              fpErr.textContent = v.message;
              fpErr.classList.remove('hidden');
            }
            fpInput?.focus();
            return;
          }
          if (fpErr) fpErr.classList.add('hidden');
          if (fpSubmit) {
            fpSubmit.disabled = true;
            fpSubmit.textContent = 'Enviando...';
          }
          try {
            const resp = await store.requestPasswordReset(v.value);
            if (resp.success) {
              if (fpResult) {
                fpResult.textContent = resp.message;
                fpResult.classList.remove('hidden');
              }
              toast.show({ title: 'Solicitud registrada', message: resp.message, type: 'info' });
            } else if (fpErr) {
              fpErr.textContent = resp.message || 'No se pudo procesar tu solicitud.';
              fpErr.classList.remove('hidden');
            }
          } finally {
            if (fpSubmit) {
              fpSubmit.disabled = false;
              fpSubmit.textContent = 'Enviar solicitud';
            }
          }
        });
      });
    }
    if (params.reset_token && params.email) {
      const existingReset = document.getElementById('reset-password-modal');
      if (existingReset) existingReset.remove();
      const resetModal = document.createElement('div');
      resetModal.id = 'reset-password-modal';
      resetModal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-sm';
      resetModal.innerHTML = `
        <div class="w-full max-w-md rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 sm:p-7 space-y-5 text-neutral-900">
          <div class="flex items-start justify-between gap-3">
            <div>
              <h3 class="text-lg font-black text-neutral-900">Nueva contraseña</h3>
              <p class="text-xs text-neutral-500 mt-1">Cuenta: <strong class="text-neutral-800">${store.escapeHtml(params.email)}</strong></p>
            </div>
            <button type="button" id="close-reset-modal" class="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 cursor-pointer">✕</button>
          </div>
          <form id="reset-password-form" class="space-y-4" novalidate>
            <div id="reset-form-alert" class="hidden p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium"></div>
            <div>
              <label for="reset-new-pwd" class="block text-xs font-semibold text-neutral-700 mb-1">Nueva contraseña *</label>
              <input type="password" id="reset-new-pwd" maxlength="72" placeholder="Mín. 8 caracteres seguros" class="w-full text-xs sm:text-sm px-4 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
              <p id="reset-pwd-error" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
            </div>
            <div>
              <label for="reset-confirm-pwd" class="block text-xs font-semibold text-neutral-700 mb-1">Confirmar contraseña *</label>
              <input type="password" id="reset-confirm-pwd" maxlength="72" placeholder="Repite la nueva contraseña" class="w-full text-xs sm:text-sm px-4 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
              <p id="reset-confirm-error" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
            </div>
            <p class="text-[11px] text-neutral-500">Incluye al menos 8 caracteres, una mayúscula, una minúscula y un número, sin espacios.</p>
            <button type="submit" id="reset-submit-btn" class="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs cursor-pointer">
              Guardar nueva contraseña
            </button>
          </form>
        </div>
      `;
      document.body.appendChild(resetModal);
      document.getElementById('close-reset-modal')?.addEventListener('click', () => {
        resetModal.remove();
        window.location.hash = '#/login';
      });
      const rForm = document.getElementById('reset-password-form');
      const rPwd = document.getElementById('reset-new-pwd');
      const rConf = document.getElementById('reset-confirm-pwd');
      const rErr = document.getElementById('reset-pwd-error');
      const rConfErr = document.getElementById('reset-confirm-error');
      const rAlert = document.getElementById('reset-form-alert');
      const rBtn = document.getElementById('reset-submit-btn');
      rPwd?.focus();
      rForm?.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        if (rAlert) rAlert.classList.add('hidden');
        const pwdVal = rPwd?.value || '';
        const confVal = rConf?.value || '';
        const evalRes = authValidators.evaluatePassword(pwdVal, { email: params.email });
        if (rErr) {
          rErr.textContent = evalRes.valid ? '' : evalRes.message;
          rErr.classList.toggle('hidden', evalRes.valid);
        }
        if (rConfErr) {
          const match = pwdVal === confVal && confVal !== '';
          rConfErr.textContent = match ? '' : 'Las contraseñas no coinciden.';
          rConfErr.classList.toggle('hidden', match);
        }
        if (!evalRes.valid || pwdVal !== confVal) return;
        if (rBtn) {
          rBtn.disabled = true;
          rBtn.textContent = 'Guardando...';
        }
        try {
          const resp = await store.completePasswordReset(params.email, params.reset_token, pwdVal, confVal);
          if (resp.success) {
            resetModal.remove();
            if (emailInput) emailInput.value = params.email;
            toast.show({ title: 'Contraseña actualizada', message: resp.message, type: 'success' });
            window.location.hash = '#/login';
          } else {
            if (rAlert) {
              rAlert.textContent = resp.message || 'No se pudo restablecer la contraseña.';
              rAlert.classList.remove('hidden');
            }
          }
        } finally {
          if (rBtn) {
            rBtn.disabled = false;
            rBtn.textContent = 'Guardar nueva contraseña';
          }
        }
      });
    }
  }
};
const registerView = {
  render() {
    return `
      <div class="min-h-screen bg-[#eef1f6] py-10 sm:py-16 px-4 sm:px-6 flex items-center justify-center">
        <div class="w-full max-w-5xl rounded-3xl bg-white border border-neutral-200/80 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <!-- Left Column: Form -->
          <div class="lg:col-span-7 p-7 sm:p-11 space-y-6">
            <div class="flex items-center justify-between">
              <a href="#/" class="inline-flex items-center gap-2.5 group">
                <img src="assets/images/logo-emblem.png" alt="OnFire Protect" class="w-10 h-10 object-contain shrink-0 group-hover:scale-105 transition-transform" />
                <div class="flex flex-col">
                  <span class="text-lg font-black text-neutral-900 tracking-tight leading-none">ON <span class="text-red-600">FIRE</span></span>
                  <span class="text-[8px] uppercase tracking-[0.26em] font-bold text-neutral-500 mt-0.5">PROTECT</span>
                </div>
              </a>
              <a href="#/" class="text-xs font-semibold text-neutral-500 hover:text-neutral-900 transition-colors">
                ← Volver al sitio
              </a>
            </div>
            <div class="space-y-1">
              <h1 class="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight">
                Crear Cuenta en OnFire
              </h1>
              <p class="text-xs sm:text-sm text-neutral-500">
                Gestiona tus compras directas, cotizaciones de proyecto y capacitaciones en un solo lugar.
              </p>
            </div>
            ${renderGoogleAuthBlock('register-google-btn', 'Registrarse con Google', 'o completa tus datos')}
            <form id="register-form" class="space-y-4" novalidate>
              <div id="register-form-alert" class="hidden p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5" role="alert">
                <svg class="w-4 h-4 shrink-0 mt-0.5 text-red-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01M10.29 3.86l-7.5 13A1 1 0 003.65 18h16.7a1 1 0 00.86-1.5l-7.5-13a1 1 0 00-1.72 0z"/></svg>
                <div class="space-y-1">
                  <span id="register-form-alert-text" class="block font-medium leading-relaxed"></span>
                  <a href="#/login" id="register-existing-login-link" class="hidden inline-block font-bold text-red-700 underline underline-offset-2">Iniciar sesión con esta cuenta →</a>
                </div>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label for="register-first-name" class="block text-xs font-semibold text-neutral-700 mb-1">Nombre *</label>
                  <input type="text" id="register-first-name" name="firstName" autocomplete="given-name" maxlength="60" required placeholder="Ej. Fernando" class="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                  <p id="err-firstName" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
                <div>
                  <label for="register-last-name" class="block text-xs font-semibold text-neutral-700 mb-1">Apellido *</label>
                  <input type="text" id="register-last-name" name="lastName" autocomplete="family-name" maxlength="60" required placeholder="Ej. Salgado" class="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                  <p id="err-lastName" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label for="register-company" class="block text-xs font-semibold text-neutral-700 mb-1">Empresa / Razón Comercial</label>
                  <input type="text" id="register-company" name="company" autocomplete="organization" maxlength="120" placeholder="Ej. Proyectos & Obras S.A." class="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                  <p id="err-company" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
                <div>
                  <label for="register-phone" class="block text-xs font-semibold text-neutral-700 mb-1">Teléfono / WhatsApp *</label>
                  <input type="tel" id="register-phone" name="phone" autocomplete="tel" maxlength="20" required placeholder="0991234567 o +593 99 123 4567" class="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                  <p id="err-phone" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
              </div>
              <div>
                <label for="register-email" class="block text-xs font-semibold text-neutral-700 mb-1">Correo electrónico *</label>
                <input type="email" id="register-email" name="email" autocomplete="email" maxlength="190" required placeholder="fernando@empresa.ec" class="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                <p id="err-email" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                <button type="button" id="reg-email-suggestion" class="hidden mt-1 text-[11px] font-semibold text-orange-600 hover:text-orange-700 underline underline-offset-2 cursor-pointer"></button>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label for="register-password" class="block text-xs font-semibold text-neutral-700 mb-1">Contraseña *</label>
                  <div class="relative">
                    <input type="password" id="register-password" name="password" autocomplete="new-password" maxlength="72" required placeholder="Mín. 8 caracteres seguros" class="w-full text-xs sm:text-sm pl-3.5 pr-10 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                    <button type="button" id="toggle-reg-password" aria-label="Mostrar contraseña" class="absolute inset-y-0 right-0 px-3 flex items-center text-neutral-400 hover:text-neutral-700 cursor-pointer">
                      <svg class="w-4 h-4 eye-open" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                      <svg class="w-4 h-4 eye-closed hidden" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"/></svg>
                    </button>
                  </div>
                  <p id="err-password" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
                <div>
                  <label for="register-confirm-password" class="block text-xs font-semibold text-neutral-700 mb-1">Confirmar Contraseña *</label>
                  <div class="relative">
                    <input type="password" id="register-confirm-password" name="confirmPassword" autocomplete="new-password" maxlength="72" required placeholder="Repite la contraseña" class="w-full text-xs sm:text-sm pl-3.5 pr-10 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-red-500 transition-colors" />
                    <button type="button" id="toggle-reg-confirm" aria-label="Mostrar confirmación" class="absolute inset-y-0 right-0 px-3 flex items-center text-neutral-400 hover:text-neutral-700 cursor-pointer">
                      <svg class="w-4 h-4 eye-open" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                      <svg class="w-4 h-4 eye-closed hidden" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"/></svg>
                    </button>
                  </div>
                  <p id="err-confirmPassword" class="hidden mt-1 text-[11px] font-medium"></p>
                </div>
              </div>
              <!-- Medidor de Seguridad y Lista de Requisitos en Vivo -->
              <div id="reg-password-security-box" class="p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200/80 space-y-2.5">
                <div class="flex items-center justify-between text-[11px]">
                  <span class="font-semibold text-neutral-600">Seguridad de contraseña:</span>
                  <span id="reg-pwd-strength-label" class="font-bold text-neutral-500">Sin ingresar</span>
                </div>
                <div class="grid grid-cols-4 gap-1.5" id="reg-pwd-strength-bars">
                  <div class="h-1.5 rounded-full bg-neutral-200 transition-colors"></div>
                  <div class="h-1.5 rounded-full bg-neutral-200 transition-colors"></div>
                  <div class="h-1.5 rounded-full bg-neutral-200 transition-colors"></div>
                  <div class="h-1.5 rounded-full bg-neutral-200 transition-colors"></div>
                </div>
                <p id="reg-capslock-warning" class="hidden text-[11px] font-medium text-amber-700">⚠ Bloq Mayús está activado</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] pt-0.5">
                  <div id="chk-minLength" class="text-neutral-500 flex items-center gap-1.5"><span>○</span><span>8 a 72 caracteres</span></div>
                  <div id="chk-case" class="text-neutral-500 flex items-center gap-1.5"><span>○</span><span>Mayúscula y minúscula</span></div>
                  <div id="chk-number" class="text-neutral-500 flex items-center gap-1.5"><span>○</span><span>Al menos 1 número</span></div>
                  <div id="chk-safe" class="text-neutral-500 flex items-center gap-1.5"><span>○</span><span>Sin espacios ni datos personales</span></div>
                </div>
              </div>
              <div class="pt-1 space-y-1">
                <label class="flex items-start gap-2.5 cursor-pointer text-xs text-neutral-600">
                  <input type="checkbox" id="register-terms" name="acceptTerms" required class="mt-0.5 w-4 h-4 rounded text-red-600 bg-white border-neutral-300 focus:ring-0" />
                  <span>Acepto las políticas comerciales y términos de uso de OnFire Ecuador.</span>
                </label>
                <p id="err-acceptTerms" class="hidden text-[11px] font-medium text-red-600 pl-6"></p>
              </div>
              <button type="submit" id="register-submit-btn" class="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-xs sm:text-sm shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer">
                <span>Crear cuenta y continuar →</span>
              </button>
            </form>
            <div class="text-center text-xs text-neutral-500 pt-3 border-t border-neutral-100">
              ¿Ya tienes cuenta?
              <a href="#/login" class="font-bold text-red-600 hover:text-red-700 transition-colors ml-1">
                Iniciar sesión
              </a>
            </div>
          </div>
          <!-- Right Column: Visual Benefits Panel -->
          <div class="lg:col-span-5 bg-[#f6f8fb] border-t lg:border-t-0 lg:border-l border-neutral-200/80 p-8 sm:p-10 flex flex-col justify-center space-y-5">
            <div class="space-y-3 text-xs">
              <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 flex items-start gap-3">
                <span class="w-8 h-8 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold flex-shrink-0">🛒</span>
                <div>
                  <span class="font-bold text-neutral-900 block">Seguimiento de pedidos</span>
                  <span class="text-neutral-500 text-[11px]">Consulta despachos, facturación comercial y estado de pagos.</span>
                </div>
              </div>
              <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 flex items-start gap-3">
                <span class="w-8 h-8 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold flex-shrink-0">📋</span>
                <div>
                  <span class="font-bold text-neutral-900 block">Cotizaciones de proyectos</span>
                  <span class="text-neutral-500 text-[11px]">Revisa avances de ingeniería, propuestas y planos adjuntos.</span>
                </div>
              </div>
              <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 flex items-start gap-3">
                <span class="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold flex-shrink-0">🎓</span>
                <div>
                  <span class="font-bold text-neutral-900 block">Capacitaciones técnicas</span>
                  <span class="text-neutral-500 text-[11px]">Acceso directo a jornadas EN 54, NFPA y supresión DSPA.</span>
                </div>
              </div>
            </div>
            <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 flex items-center gap-3">
              <img src="assets/images/prod-cad-150-mini.svg" alt="Central Detnov" class="w-14 h-14 object-contain" />
              <div class="text-xs">
                <span class="font-bold text-neutral-900 block">Atención en Guayaquil y todo Ecuador</span>
                <span class="text-neutral-500 text-[11px]">Soporte directo con especialistas certificados.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
  mount() {
    mountGoogleAuthButton('register-google-btn', (user, isNew) => {
      toast.show({
        title: isNew ? '¡Cuenta creada con Google!' : `¡Bienvenido, ${user.name}!`,
        message: user.role === 'ADMIN' ? 'Sesión iniciada en el Panel Administrativo.' : 'Accediendo a Mi Cuenta.',
        type: 'success'
      });
      window.location.hash = user.role === 'ADMIN' ? '#/admin' : '#/cuenta';
    });
    const form = document.getElementById('register-form');
    if (!form) return;
    const fields = {
      firstName: document.getElementById('register-first-name'),
      lastName: document.getElementById('register-last-name'),
      company: document.getElementById('register-company'),
      phone: document.getElementById('register-phone'),
      email: document.getElementById('register-email'),
      password: document.getElementById('register-password'),
      confirmPassword: document.getElementById('register-confirm-password'),
      acceptTerms: document.getElementById('register-terms')
    };
    const errEls = {
      firstName: document.getElementById('err-firstName'),
      lastName: document.getElementById('err-lastName'),
      company: document.getElementById('err-company'),
      phone: document.getElementById('err-phone'),
      email: document.getElementById('err-email'),
      password: document.getElementById('err-password'),
      confirmPassword: document.getElementById('err-confirmPassword'),
      acceptTerms: document.getElementById('err-acceptTerms')
    };
    const formAlert = document.getElementById('register-form-alert');
    const formAlertText = document.getElementById('register-form-alert-text');
    const existingLoginLink = document.getElementById('register-existing-login-link');
    const emailSuggestionBtn = document.getElementById('reg-email-suggestion');
    const capsWarning = document.getElementById('reg-capslock-warning');
    const submitBtn = document.getElementById('register-submit-btn');
    const touched = new Set();
    const setInputStatus = (key, message = '', okText = '') => {
      const input = fields[key];
      const errEl = errEls[key];
      if (!errEl) return;
      if (input && input.type !== 'checkbox') {
        input.classList.remove('border-neutral-200', 'border-red-500', 'border-emerald-500', 'bg-red-50/40');
        if (message) {
          input.setAttribute('aria-invalid', 'true');
          input.classList.add('border-red-500', 'bg-red-50/40');
        } else {
          input.removeAttribute('aria-invalid');
          input.classList.add(okText ? 'border-emerald-500' : 'border-neutral-200');
        }
      }
      if (message) {
        errEl.className = 'mt-1 text-[11px] font-medium text-red-600';
        errEl.textContent = message;
      } else if (okText) {
        errEl.className = 'mt-1 text-[11px] font-medium text-emerald-700';
        errEl.textContent = okText;
      } else {
        errEl.className = 'hidden mt-1 text-[11px] font-medium text-red-600';
        errEl.textContent = '';
      }
    };
    const showAlert = (msg = '', showExistingLink = false) => {
      if (!formAlert || !formAlertText) return;
      if (!msg) {
        formAlert.classList.add('hidden');
        formAlertText.textContent = '';
        existingLoginLink?.classList.add('hidden');
        return;
      }
      formAlertText.textContent = msg;
      existingLoginLink?.classList.toggle('hidden', !showExistingLink);
      formAlert.classList.remove('hidden');
    };
    const updateChecklistItem = (id, passed, hasInput) => {
      const el = document.getElementById(id);
      if (!el) return;
      const icon = el.querySelector('span:first-child');
      if (!hasInput) {
        el.className = 'text-neutral-500 flex items-center gap-1.5';
        if (icon) icon.textContent = '○';
      } else if (passed) {
        el.className = 'text-emerald-700 font-semibold flex items-center gap-1.5';
        if (icon) icon.textContent = '✓';
      } else {
        el.className = 'text-red-600 flex items-center gap-1.5';
        if (icon) icon.textContent = '✕';
      }
    };
    const updatePasswordSecurityUI = () => {
      const pwd = fields.password?.value || '';
      const evalRes = authValidators.evaluatePassword(pwd, {
        firstName: fields.firstName?.value || '',
        lastName: fields.lastName?.value || '',
        email: fields.email?.value || ''
      });
      const labelEl = document.getElementById('reg-pwd-strength-label');
      const barsEl = document.getElementById('reg-pwd-strength-bars');
      const labelColors = ['text-red-600', 'text-orange-600', 'text-amber-600', 'text-emerald-600', 'text-emerald-700'];
      const barColors = ['bg-red-500', 'bg-orange-500', 'bg-amber-500', 'bg-emerald-500', 'bg-emerald-600'];
      if (labelEl) {
        labelEl.textContent = evalRes.strengthLabel;
        labelEl.className = `font-bold ${pwd ? labelColors[evalRes.score] : 'text-neutral-500'}`;
      }
      if (barsEl) {
        Array.from(barsEl.children).forEach((bar, idx) => {
          bar.className = `h-1.5 rounded-full transition-colors ${pwd && idx < evalRes.score ? barColors[evalRes.score] : 'bg-neutral-200'}`;
        });
      }
      const hasInput = pwd.length > 0;
      updateChecklistItem('chk-minLength', evalRes.checks.minLength && evalRes.checks.maxLength, hasInput);
      updateChecklistItem('chk-case', evalRes.checks.hasUpper && evalRes.checks.hasLower, hasInput);
      updateChecklistItem('chk-number', evalRes.checks.hasNumber, hasInput);
      updateChecklistItem('chk-safe', evalRes.checks.noSpaces && evalRes.checks.notCommon && evalRes.checks.notPersonal, hasInput);
      return evalRes;
    };
    const validateSingleField = (key) => {
      switch (key) {
        case 'firstName': {
          const r = authValidators.validatePersonName(fields.firstName?.value, 'Nombre');
          setInputStatus('firstName', r.valid ? '' : r.message);
          return r.valid;
        }
        case 'lastName': {
          const r = authValidators.validatePersonName(fields.lastName?.value, 'Apellido');
          setInputStatus('lastName', r.valid ? '' : r.message);
          return r.valid;
        }
        case 'company': {
          const r = authValidators.validateCompany(fields.company?.value);
          setInputStatus('company', r.valid ? '' : r.message);
          return r.valid;
        }
        case 'phone': {
          const r = authValidators.validatePhone(fields.phone?.value);
          setInputStatus('phone', r.valid ? '' : r.message, r.valid ? '✓ Teléfono válido' : '');
          return r.valid;
        }
        case 'email': {
          const r = authValidators.validateEmail(fields.email?.value, { allowDisposable: false });
          setInputStatus('email', r.valid ? '' : r.message);
          if (emailSuggestionBtn) {
            if (r.suggestion) {
              emailSuggestionBtn.textContent = `¿Quisiste decir ${r.suggestion}?`;
              emailSuggestionBtn.dataset.suggestion = r.suggestion;
              emailSuggestionBtn.classList.remove('hidden');
            } else {
              emailSuggestionBtn.classList.add('hidden');
            }
          }
          return r.valid;
        }
        case 'password': {
          const evalRes = updatePasswordSecurityUI();
          setInputStatus('password', evalRes.valid ? '' : evalRes.message);
          return evalRes.valid;
        }
        case 'confirmPassword': {
          const pwd = fields.password?.value || '';
          const conf = fields.confirmPassword?.value || '';
          if (!conf) {
            setInputStatus('confirmPassword', 'Confirma tu contraseña.');
            return false;
          }
          if (pwd !== conf) {
            setInputStatus('confirmPassword', '✕ Las contraseñas no coinciden.');
            return false;
          }
          setInputStatus('confirmPassword', '', '✓ Las contraseñas coinciden');
          return true;
        }
        case 'acceptTerms': {
          const ok = Boolean(fields.acceptTerms?.checked);
          setInputStatus('acceptTerms', ok ? '' : 'Debes aceptar las políticas comerciales y términos de uso.');
          return ok;
        }
        default:
          return true;
      }
    };
    const bindToggle = (btnId, inputEl, showLabel, hideLabel) => {
      const btn = document.getElementById(btnId);
      if (!btn || !inputEl) return;
      btn.addEventListener('click', () => {
        const show = inputEl.type === 'password';
        inputEl.type = show ? 'text' : 'password';
        btn.setAttribute('aria-label', show ? hideLabel : showLabel);
        btn.querySelector('.eye-open')?.classList.toggle('hidden', show);
        btn.querySelector('.eye-closed')?.classList.toggle('hidden', !show);
      });
    };
    bindToggle('toggle-reg-password', fields.password, 'Mostrar contraseña', 'Ocultar contraseña');
    bindToggle('toggle-reg-confirm', fields.confirmPassword, 'Mostrar confirmación', 'Ocultar confirmación');
    [fields.password, fields.confirmPassword].forEach(el => {
      if (!el || !capsWarning) return;
      const checkCaps = (ev) => {
        if (typeof ev.getModifierState === 'function') {
          capsWarning.classList.toggle('hidden', !ev.getModifierState('CapsLock'));
        }
      };
      el.addEventListener('keydown', checkCaps);
      el.addEventListener('keyup', checkCaps);
      el.addEventListener('blur', () => capsWarning.classList.add('hidden'));
    });
    emailSuggestionBtn?.addEventListener('click', () => {
      const sug = emailSuggestionBtn.dataset.suggestion;
      if (sug && fields.email) {
        fields.email.value = sug;
        touched.add('email');
        validateSingleField('email');
        emailSuggestionBtn.classList.add('hidden');
      }
    });
    ['firstName', 'lastName', 'company', 'phone', 'email', 'password', 'confirmPassword'].forEach(key => {
      const input = fields[key];
      if (!input) return;
      input.addEventListener('blur', () => {
        if (key === 'company' && !input.value.trim()) {
          setInputStatus('company', '');
          return;
        }
        if (input.value.trim() || touched.has(key)) {
          touched.add(key);
          validateSingleField(key);
        }
      });
      input.addEventListener('input', () => {
        showAlert('');
        if (key === 'password') {
          updatePasswordSecurityUI();
          if (touched.has('password')) validateSingleField('password');
          if ((fields.confirmPassword?.value || '').length > 0) {
            validateSingleField('confirmPassword');
          }
          return;
        }
        if (key === 'confirmPassword') {
          if ((input.value || '').length > 0 || touched.has('confirmPassword')) {
            touched.add('confirmPassword');
            validateSingleField('confirmPassword');
          }
          return;
        }
        if (key === 'firstName' || key === 'lastName' || key === 'email') {
          if ((fields.password?.value || '').length > 0) {
            updatePasswordSecurityUI();
            if (touched.has('password')) validateSingleField('password');
          }
        }
        if (key === 'email' && emailSuggestionBtn) {
          const quick = authValidators.validateEmail(input.value, { allowDisposable: false });
          if (quick.suggestion) {
            emailSuggestionBtn.textContent = `¿Quisiste decir ${quick.suggestion}?`;
            emailSuggestionBtn.dataset.suggestion = quick.suggestion;
            emailSuggestionBtn.classList.remove('hidden');
          } else {
            emailSuggestionBtn.classList.add('hidden');
          }
        }
        if (touched.has(key)) validateSingleField(key);
      });
    });
    fields.acceptTerms?.addEventListener('change', () => {
      touched.add('acceptTerms');
      validateSingleField('acceptTerms');
    });
    const originalSubmitHtml = submitBtn ? submitBtn.innerHTML : '';
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      showAlert('');
      const check = authValidators.validateRegisterForm({
        firstName: fields.firstName?.value || '',
        lastName: fields.lastName?.value || '',
        company: fields.company?.value || '',
        phone: fields.phone?.value || '',
        email: fields.email?.value || '',
        password: fields.password?.value || '',
        confirmPassword: fields.confirmPassword?.value || '',
        acceptTerms: Boolean(fields.acceptTerms?.checked)
      });
      ['firstName', 'lastName', 'company', 'phone', 'email', 'password', 'confirmPassword', 'acceptTerms'].forEach(k => {
        touched.add(k);
        if (check.errors[k]) {
          setInputStatus(k, check.errors[k]);
        } else {
          setInputStatus(k, '', k === 'phone' ? '✓ Teléfono válido' : (k === 'confirmPassword' ? '✓ Las contraseñas coinciden' : ''));
        }
      });
      updatePasswordSecurityUI();
      if (!check.valid) {
        const firstEl = check.firstInvalidField ? fields[check.firstInvalidField] : null;
        firstEl?.focus();
        showAlert(check.firstInvalidField ? check.errors[check.firstInvalidField] : 'Revisa los campos señalados.');
        return;
      }
      if (fields.firstName) fields.firstName.value = check.normalized.firstName;
      if (fields.lastName) fields.lastName.value = check.normalized.lastName;
      if (fields.phone) fields.phone.value = check.normalized.phone;
      if (fields.email) fields.email.value = check.normalized.email;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin"></span><span>Creando tu cuenta...</span>`;
      }
      try {
        const res = await store.registerClient({
          ...check.normalized,
          confirmPassword: fields.confirmPassword?.value || '',
          acceptTerms: Boolean(fields.acceptTerms?.checked)
        });
        if (res.success) {
          toast.show({
            title: '¡Cuenta creada exitosamente!',
            message: `Bienvenido a OnFire, ${res.user.name}.`,
            type: 'success'
          });
          window.location.hash = '#/cuenta';
        } else {
          if (res.field && fields[res.field]) {
            setInputStatus(res.field, res.message);
            fields[res.field].focus();
          }
          showAlert(res.message || 'No se pudo completar el registro.', res.status === 409);
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalSubmitHtml;
        }
      }
    });
  }
};
const customerPortalView = {
  currentTab: 'resumen',
  render(params = {}) {
    const user = store.getCurrentUser();
    if (!user) {
      return `
        <div class="min-h-screen bg-[#eef1f6] flex items-center justify-center px-4">
          <div class="max-w-md w-full p-8 rounded-3xl bg-white border border-neutral-200/80 shadow-sm text-center space-y-4">
            <div class="w-14 h-14 rounded-2xl bg-[#f8fafc] border border-neutral-200 flex items-center justify-center text-2xl mx-auto">
              🔒
            </div>
            <h2 class="text-xl font-black text-neutral-900">Debes iniciar sesión</h2>
            <p class="text-xs text-neutral-500">Accede con tu cuenta de cliente para visualizar tus pedidos y cotizaciones.</p>
            <a href="#/login?redirect=cuenta" class="inline-block px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition-colors">
              Iniciar sesión
            </a>
          </div>
        </div>
      `;
    }
    if (params.tab) {
      this.currentTab = params.tab;
    }
    const allOrders = store.getOrders();
    const allQuotes = store.getQuotes();
    const allTrainings = store.getTrainings();
    const myOrders = store.isBackendMode
      ? allOrders
      : (user.role === 'ADMIN'
          ? allOrders
          : allOrders.filter(o => o.customer && o.customer.email && o.customer.email.toLowerCase() === user.email.toLowerCase()));
    const myQuotes = store.isBackendMode
      ? allQuotes
      : (user.role === 'ADMIN'
          ? allQuotes
          : allQuotes.filter(q => q.email && q.email.toLowerCase() === user.email.toLowerCase()));
    const myTrainings = store.getMyTrainings(user.email);
    return `
      <div class="min-h-screen bg-[#eef1f6] text-neutral-900">
        <!-- Top Portal Header Bar -->
        <header class="bg-white border-b border-neutral-200/80 sticky top-0 z-30 shadow-xs">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <div class="flex items-center gap-4">
              <a href="#/" class="flex items-center gap-2.5 group">
                <img src="assets/images/logo-emblem.png" alt="OnFire Protect" class="w-9 h-9 object-contain shrink-0" />
                <div class="flex flex-col">
                  <span class="text-base font-black text-neutral-900 tracking-tight leading-none">ON <span class="text-red-600">FIRE</span></span>
                  <span class="text-[8px] uppercase tracking-[0.24em] font-bold text-neutral-500 mt-0.5">PROTECT</span>
                </div>
              </a>
              <span class="hidden sm:inline-block text-xs text-neutral-300">|</span>
              <span class="hidden sm:inline-block text-xs font-bold text-neutral-500">Mi Cuenta</span>
            </div>
            <div class="flex items-center gap-2.5">
              <a href="#/productos" class="px-3.5 py-1.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200/70 text-neutral-700 font-semibold text-xs transition-colors">
                Ver tienda ↗
              </a>
              ${user.role === 'ADMIN' ? `
                <a href="#/admin" class="px-3.5 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 font-bold text-xs transition-colors">
                  🛡️ Panel Admin
                </a>
              ` : ''}
              <button id="client-logout-btn" class="px-3.5 py-1.5 rounded-xl bg-white hover:bg-neutral-100 border border-neutral-200 text-neutral-700 font-semibold text-xs transition-colors">
                Cerrar sesión
              </button>
            </div>
          </div>
        </header>
        <div class="py-8 sm:py-10 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <!-- Welcome White Card -->
          <div class="p-6 sm:p-8 rounded-3xl bg-white border border-neutral-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-tr from-red-600 to-orange-500 flex items-center justify-center text-white font-black text-xl shadow-md shadow-red-600/20">
                ${store.escapeHtml(user.avatar || 'US')}
              </div>
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <h1 class="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight">
                    Hola, ${store.escapeHtml(user.name)}
                  </h1>
                  <span class="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">
                    ${store.escapeHtml(user.roleTitle || 'Cliente')}
                  </span>
                </div>
                <p class="text-xs text-neutral-500 mt-1">
                  ${user.company ? store.escapeHtml(user.company) + ' · ' : ''}${store.escapeHtml(user.email)}
                </p>
              </div>
            </div>
            <div class="flex items-center gap-2.5">
              <a href="#/cotizacion" class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-sm transition-all">
                + Solicitar cotización
              </a>
            </div>
          </div>
          <!-- Navigation Tabs Pill Bar -->
          <div class="p-1.5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs flex items-center gap-1.5 overflow-x-auto text-xs whitespace-nowrap">
            <button class="client-tab-btn px-4 py-2.5 rounded-xl font-bold transition-all ${this.currentTab === 'resumen' ? 'bg-neutral-900 text-white shadow-sm' : 'text-neutral-600 hover:text-neutral-900 hover:bg-[#f4f5f7]'}" data-tab="resumen">
              📊 Resumen
            </button>
            <button class="client-tab-btn px-4 py-2.5 rounded-xl font-bold transition-all ${this.currentTab === 'pedidos' ? 'bg-neutral-900 text-white shadow-sm' : 'text-neutral-600 hover:text-neutral-900 hover:bg-[#f4f5f7]'}" data-tab="pedidos">
              🛒 Mis Pedidos (${myOrders.length})
            </button>
            <button class="client-tab-btn px-4 py-2.5 rounded-xl font-bold transition-all ${this.currentTab === 'cotizaciones' ? 'bg-neutral-900 text-white shadow-sm' : 'text-neutral-600 hover:text-neutral-900 hover:bg-[#f4f5f7]'}" data-tab="cotizaciones">
              📋 Mis Cotizaciones (${myQuotes.length})
            </button>
            <button class="client-tab-btn px-4 py-2.5 rounded-xl font-bold transition-all ${this.currentTab === 'capacitaciones' ? 'bg-neutral-900 text-white shadow-sm' : 'text-neutral-600 hover:text-neutral-900 hover:bg-[#f4f5f7]'}" data-tab="capacitaciones">
              🎓 Mis Capacitaciones (${myTrainings.length})
            </button>
            <button class="client-tab-btn px-4 py-2.5 rounded-xl font-bold transition-all ${this.currentTab === 'perfil' ? 'bg-neutral-900 text-white shadow-sm' : 'text-neutral-600 hover:text-neutral-900 hover:bg-[#f4f5f7]'}" data-tab="perfil">
              ⚙️ Mis Datos / Perfil
            </button>
          </div>
          <!-- Tab Contents -->
          <div id="client-tab-content">
            ${this.renderTabContent(this.currentTab, { user, myOrders, myQuotes, myTrainings })}
          </div>
        </div>
      </div>
    `;
  },
  renderTabContent(tab, data) {
    const { user, myOrders, myQuotes, myTrainings } = data;
    if (tab === 'pedidos') {
      return `
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-black text-neutral-900">Historial de Pedidos Realizados</h3>
            <a href="#/productos" class="text-xs font-bold text-red-600 hover:text-red-700">Ir a la tienda →</a>
          </div>
          <div class="rounded-2xl bg-white border border-neutral-200/80 overflow-hidden shadow-xs">
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead class="bg-[#f8fafc] text-neutral-500 uppercase tracking-wider text-[10px] font-bold border-b border-neutral-200">
                  <tr>
                    <th class="py-3.5 px-4">Pedido</th>
                    <th class="py-3.5 px-4">Fecha</th>
                    <th class="py-3.5 px-4">Productos</th>
                    <th class="py-3.5 px-4">Total</th>
                    <th class="py-3.5 px-4">Método</th>
                    <th class="py-3.5 px-4">Estado</th>
                    <th class="py-3.5 px-4 text-right">Acción</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-neutral-100">
                  ${myOrders.length > 0 ? myOrders.map(order => `
                    <tr class="hover:bg-[#f8fafc] transition-colors">
                      <td class="py-3 px-4 font-mono font-bold text-red-600">#${store.escapeHtml(order.orderNumber)}</td>
                      <td class="py-3 px-4 text-neutral-600">${store.escapeHtml(order.date)}</td>
                      <td class="py-3 px-4 text-neutral-800">
                        ${(order.items || []).map(i => `${i.quantity}x ${store.escapeHtml(i.name.split(' ').slice(0, 2).join(' '))}`).join(', ')}
                      </td>
                      <td class="py-3 px-4 font-bold text-neutral-900">$${(Number(order.total) || 0).toFixed(2)} USD</td>
                      <td class="py-3 px-4 text-neutral-500">${store.escapeHtml(order.paymentMethod)}</td>
                      <td class="py-3 px-4">
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          order.status === 'Entregado' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                          order.status === 'Enviado' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                          order.status === 'Preparando' ? 'bg-orange-50 text-orange-700 border border-orange-200' :
                          'bg-neutral-100 text-neutral-700'
                        }">
                          ${store.escapeHtml(order.status)}
                        </span>
                      </td>
                      <td class="py-3 px-4 text-right">
                        <button class="view-order-detail-btn px-3 py-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-800 hover:text-white font-semibold text-[11px] transition-colors" data-order="${store.escapeHtml(order.orderNumber)}">
                          Ver detalle
                        </button>
                      </td>
                    </tr>
                  `).join('') : `
                    <tr>
                      <td colspan="7" class="py-10 text-center text-neutral-400">
                        Aún no has realizado compras en línea. <a href="#/productos" class="text-red-600 font-bold hover:underline">Explorar catálogo →</a>
                      </td>
                    </tr>
                  `}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    }
    if (tab === 'cotizaciones') {
      return `
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-black text-neutral-900">Mis Solicitudes de Cotización</h3>
            <a href="#/cotizacion" class="text-xs font-bold text-red-600 hover:text-red-700">+ Nueva cotización</a>
          </div>
          ${myQuotes.length > 0 ? `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${myQuotes.map(q => `
                <div class="p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-3">
                  <div class="flex items-center justify-between">
                    <span class="font-mono text-xs font-bold text-orange-600">#${store.escapeHtml(q.code)}</span>
                    <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      q.status === 'Ganada' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                      q.status === 'Cotización enviada' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                      'bg-orange-50 text-orange-700 border border-orange-200'
                    }">
                      ${store.escapeHtml(q.status)}
                    </span>
                  </div>
                  <div>
                    <h4 class="text-sm font-bold text-neutral-900">${store.escapeHtml(q.solution || q.requestType)}</h4>
                    <p class="text-xs text-neutral-500 line-clamp-2 mt-1">${store.escapeHtml(q.description || '')}</p>
                  </div>
                  <div class="pt-2 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
                    <span>📅 ${store.escapeHtml(q.date)}</span>
                    <span class="text-neutral-700 font-semibold">${store.escapeHtml(q.assignedTo || 'Por asignar')}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `
            <div class="p-10 rounded-2xl bg-white border border-neutral-200/80 text-center text-xs text-neutral-400 shadow-xs">
              No tienes solicitudes de cotización registradas todavía.
            </div>
          `}
        </div>
      `;
    }
    if (tab === 'capacitaciones') {
      return `
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-black text-neutral-900">Capacitaciones y Webinars Registrados</h3>
            <a href="#/capacitaciones" class="text-xs font-bold text-red-600 hover:text-red-700">Ver calendario →</a>
          </div>
          ${myTrainings.length > 0 ? `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${myTrainings.map(tr => `
                <div class="p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-3">
                  <div class="flex items-center justify-between">
                    <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Cupo Confirmado
                    </span>
                    <span class="text-xs text-neutral-500">${store.escapeHtml(tr.duration)}</span>
                  </div>
                  <h4 class="text-sm font-bold text-neutral-900 leading-snug">${store.escapeHtml(tr.title)}</h4>
                  <div class="text-xs text-neutral-600 space-y-1">
                    <div>📅 ${store.escapeHtml(tr.date)} · ${store.escapeHtml(tr.time)}</div>
                    <div>📍 ${store.escapeHtml(tr.modality)}</div>
                  </div>
                  <div class="pt-2 border-t border-neutral-100 flex justify-between items-center text-xs">
                    <span class="text-neutral-400">OnFire Formación Técnica</span>
                    <a href="#/capacitaciones" class="text-red-600 hover:text-red-700 font-semibold">Ver temario →</a>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `
            <div class="p-10 rounded-2xl bg-white border border-neutral-200/80 text-center text-xs text-neutral-400 shadow-xs">
              Aún no te has inscrito en jornadas técnicas. <a href="#/capacitaciones" class="text-red-600 font-bold hover:underline">Explorar capacitaciones →</a>
            </div>
          `}
        </div>
      `;
    }
    if (tab === 'perfil') {
      return `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div class="p-6 sm:p-8 rounded-3xl bg-white border border-neutral-200/80 shadow-xs space-y-5">
            <h3 class="text-lg font-black text-neutral-900 border-b border-neutral-100 pb-3">Información de Perfil</h3>
            <form id="client-profile-form" class="space-y-4" novalidate>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="prof-name" class="block text-xs font-semibold text-neutral-700 mb-1">Nombre Completo *</label>
                  <input type="text" id="prof-name" maxlength="100" value="${store.escapeHtml(user.name)}" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
                  <p id="err-prof-name" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
                <div>
                  <label for="prof-company" class="block text-xs font-semibold text-neutral-700 mb-1">Empresa</label>
                  <input type="text" id="prof-company" maxlength="120" value="${store.escapeHtml(user.company || '')}" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
                  <p id="err-prof-company" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-neutral-700 mb-1">Correo electrónico</label>
                  <input type="email" disabled value="${store.escapeHtml(user.email)}" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-neutral-100 border border-neutral-200 text-neutral-500 cursor-not-allowed" />
                </div>
                <div>
                  <label for="prof-phone" class="block text-xs font-semibold text-neutral-700 mb-1">Teléfono</label>
                  <input type="tel" id="prof-phone" maxlength="20" value="${store.escapeHtml(user.phone || '')}" placeholder="0991234567" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
                  <p id="err-prof-phone" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
              </div>
              <div class="pt-2">
                <button type="submit" id="save-profile-btn" class="px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-sm cursor-pointer">
                  Guardar cambios de perfil
                </button>
              </div>
            </form>
          </div>
          <div class="p-6 sm:p-8 rounded-3xl bg-white border border-neutral-200/80 shadow-xs space-y-5">
            <h3 class="text-lg font-black text-neutral-900 border-b border-neutral-100 pb-3">Seguridad de la Cuenta</h3>
            <form id="client-password-form" class="space-y-4" novalidate>
              <div>
                <label for="pwd-current" class="block text-xs font-semibold text-neutral-700 mb-1">Contraseña actual *</label>
                <input type="password" id="pwd-current" maxlength="128" placeholder="••••••••" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
                <p id="err-pwd-current" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="pwd-new" class="block text-xs font-semibold text-neutral-700 mb-1">Nueva contraseña *</label>
                  <input type="password" id="pwd-new" maxlength="72" placeholder="Mín. 8 caracteres seguros" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
                  <p id="err-pwd-new" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
                <div>
                  <label for="pwd-confirm" class="block text-xs font-semibold text-neutral-700 mb-1">Confirmar nueva *</label>
                  <input type="password" id="pwd-confirm" maxlength="72" placeholder="Repite nueva contraseña" class="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:bg-white focus:outline-none focus:border-red-500" />
                  <p id="err-pwd-confirm" class="hidden mt-1 text-[11px] font-medium text-red-600"></p>
                </div>
              </div>
              <p class="text-[11px] text-neutral-500">Debe incluir 8+ caracteres, mayúscula, minúscula y número, sin espacios ni tus datos personales.</p>
              <div class="pt-1">
                <button type="submit" id="save-password-btn" class="px-6 py-2.5 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-bold text-xs shadow-sm transition-colors cursor-pointer">
                  Actualizar contraseña
                </button>
              </div>
            </form>
          </div>
        </div>
      `;
    }
    return `
      <div class="space-y-6">
        <!-- Metric Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs flex items-center justify-between">
            <div>
              <span class="text-[11px] font-bold text-neutral-400 block uppercase tracking-wider">Pedidos Realizados</span>
              <span class="text-2xl font-black text-neutral-900 mt-1 block">${myOrders.length}</span>
            </div>
            <div class="w-12 h-12 rounded-xl bg-red-50 text-red-600 border border-red-200/70 flex items-center justify-center text-xl">
              🛒
            </div>
          </div>
          <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs flex items-center justify-between">
            <div>
              <span class="text-[11px] font-bold text-neutral-400 block uppercase tracking-wider">Cotizaciones</span>
              <span class="text-2xl font-black text-neutral-900 mt-1 block">${myQuotes.length}</span>
            </div>
            <div class="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 border border-orange-200/70 flex items-center justify-center text-xl">
              📋
            </div>
          </div>
          <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs flex items-center justify-between">
            <div>
              <span class="text-[11px] font-bold text-neutral-400 block uppercase tracking-wider">Capacitaciones</span>
              <span class="text-2xl font-black text-neutral-900 mt-1 block">${myTrainings.length}</span>
            </div>
            <div class="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 border border-blue-200/70 flex items-center justify-center text-xl">
              🎓
            </div>
          </div>
        </div>
        <!-- Recent Activity Summary Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Recent Orders -->
          <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
            <div class="flex items-center justify-between pb-2 border-b border-neutral-100">
              <h4 class="text-sm font-bold text-neutral-900">Últimos Pedidos</h4>
              <button class="client-tab-btn text-xs font-bold text-red-600 hover:text-red-700" data-tab="pedidos">Ver todos →</button>
            </div>
            <div class="space-y-2.5">
              ${myOrders.length > 0 ? myOrders.slice(0, 3).map(o => `
                <div class="p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200/70 flex items-center justify-between text-xs">
                  <div>
                    <span class="font-bold text-neutral-900 block">#${store.escapeHtml(o.orderNumber)}</span>
                    <span class="text-neutral-500">${store.escapeHtml(o.date)} · $${(Number(o.total) || 0).toFixed(2)} USD</span>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white text-neutral-700 border border-neutral-200">
                    ${store.escapeHtml(o.status)}
                  </span>
                </div>
              `).join('') : `
                <div class="p-6 rounded-xl bg-[#f8fafc] border border-dashed border-neutral-200 text-center text-xs text-neutral-400">
                  No tienes pedidos realizados todavía.
                </div>
              `}
            </div>
          </div>
          <!-- Recent Quotes -->
          <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
            <div class="flex items-center justify-between pb-2 border-b border-neutral-100">
              <h4 class="text-sm font-bold text-neutral-900">Últimas Cotizaciones</h4>
              <button class="client-tab-btn text-xs font-bold text-orange-600 hover:text-orange-700" data-tab="cotizaciones">Ver todas →</button>
            </div>
            <div class="space-y-2.5">
              ${myQuotes.length > 0 ? myQuotes.slice(0, 3).map(q => `
                <div class="p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200/70 flex items-center justify-between text-xs">
                  <div>
                    <span class="font-bold text-neutral-900 block">#${store.escapeHtml(q.code)}</span>
                    <span class="text-neutral-500">${store.escapeHtml(q.solution || q.requestType)}</span>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-50 text-orange-700 border border-orange-200">
                    ${store.escapeHtml(q.status)}
                  </span>
                </div>
              `).join('') : `
                <div class="p-6 rounded-xl bg-[#f8fafc] border border-dashed border-neutral-200 text-center text-xs text-neutral-400">
                  No tienes solicitudes de cotización registradas.
                </div>
              `}
            </div>
          </div>
        </div>
      </div>
    `;
  },
  mount(params = {}) {
    const user = store.getCurrentUser();
    if (!user) return;
    document.querySelectorAll('.client-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        this.currentTab = tab;
        const root = document.getElementById('view-content') || document.getElementById('app');
        if (root) {
          root.innerHTML = this.render();
          this.mount();
        }
      });
    });
    const logoutBtn = document.getElementById('client-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        store.logout();
        toast.show({
          title: "Sesión cerrada",
          message: "Has salido de tu cuenta de OnFire.",
          type: "info"
        });
        window.location.hash = '#/';
      });
    }
    const profForm = document.getElementById('client-profile-form');
    if (profForm) {
      profForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('prof-name');
        const compInput = document.getElementById('prof-company');
        const phoneInput = document.getElementById('prof-phone');
        const rName = authValidators.validatePersonName(nameInput?.value, 'Nombre completo');
        const rComp = authValidators.validateCompany(compInput?.value);
        const rPhone = (phoneInput?.value || '').trim() ? authValidators.validatePhone(phoneInput?.value) : { valid: true, value: '', message: '' };
        const showProfErr = (elId, msg) => {
          const el = document.getElementById(elId);
          if (el) {
            el.textContent = msg;
            el.classList.toggle('hidden', !msg);
          }
        };
        showProfErr('err-prof-name', rName.valid ? '' : rName.message);
        showProfErr('err-prof-company', rComp.valid ? '' : rComp.message);
        showProfErr('err-prof-phone', rPhone.valid ? '' : rPhone.message);
        if (!rName.valid || !rComp.valid || !rPhone.valid) return;
        try {
          await store.updateProfile({ name: rName.value, company: rComp.value || 'Particular', phone: rPhone.value });
          toast.show({
            title: "Perfil actualizado",
            message: "Tus datos personales se han guardado con éxito.",
            type: "success"
          });
        } catch (err) {
          toast.show({
            title: "Error al guardar",
            message: err.message || "No se pudo actualizar tu perfil.",
            type: "error"
          });
        }
      });
    }
    const pwdForm = document.getElementById('client-password-form');
    if (pwdForm) {
      pwdForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const curEl = document.getElementById('pwd-current');
        const newEl = document.getElementById('pwd-new');
        const confEl = document.getElementById('pwd-confirm');
        const showPwdErr = (id, msg) => {
          const el = document.getElementById(id);
          if (el) {
            el.textContent = msg;
            el.classList.toggle('hidden', !msg);
          }
        };
        const cur = curEl?.value || '';
        const nxt = newEl?.value || '';
        const cnf = confEl?.value || '';
        const parts = String(user.name || '').split(/\s+/);
        const evalRes = authValidators.evaluatePassword(nxt, { firstName: parts[0] || '', lastName: parts[1] || '', email: user.email });
        showPwdErr('err-pwd-current', cur ? '' : 'Ingresa tu contraseña actual.');
        showPwdErr('err-pwd-new', evalRes.valid ? '' : evalRes.message);
        showPwdErr('err-pwd-confirm', cnf === nxt ? '' : 'Las nuevas contraseñas no coinciden.');
        if (!cur || !evalRes.valid || cnf !== nxt) return;
        const saveBtn = document.getElementById('save-password-btn');
        if (saveBtn) saveBtn.disabled = true;
        try {
          const res = await store.changePassword(cur, nxt, cnf);
          if (res.success) {
            pwdForm.reset();
            toast.show({ title: 'Contraseña actualizada', message: res.message, type: 'success' });
          } else {
            if (res.field === 'currentPassword') showPwdErr('err-pwd-current', res.message);
            else if (res.field === 'newPassword') showPwdErr('err-pwd-new', res.message);
            else if (res.field === 'confirmPassword') showPwdErr('err-pwd-confirm', res.message);
            toast.show({ title: 'No se actualizó', message: res.message, type: 'error' });
          }
        } finally {
          if (saveBtn) saveBtn.disabled = false;
        }
      });
    }
    document.querySelectorAll('.view-order-detail-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const orderNum = btn.getAttribute('data-order');
        const order = store.getOrders().find(o => o.orderNumber === orderNum);
        if (!order) return;
        const existing = document.getElementById('client-order-detail-modal');
        if (existing) existing.remove();
        const modal = document.createElement('div');
        modal.id = 'client-order-detail-modal';
        modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-sm';
        modal.innerHTML = `
          <div class="w-full max-w-lg rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 space-y-4 text-neutral-900 text-xs">
            <div class="flex items-start justify-between border-b border-neutral-100 pb-3">
              <div>
                <span class="font-mono font-bold text-red-600">Pedido #${store.escapeHtml(order.orderNumber)}</span>
                <h4 class="text-base font-black text-neutral-900 mt-0.5">Detalle de Compra</h4>
              </div>
              <button type="button" id="close-order-detail-modal" class="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 cursor-pointer">✕</button>
            </div>
            <div class="space-y-2 max-h-48 overflow-y-auto">
              ${(order.items || []).map(i => `
                <div class="flex justify-between py-1.5 border-b border-neutral-100">
                  <span class="font-semibold text-neutral-800">${i.quantity} × ${store.escapeHtml(i.name)}</span>
                  <span class="font-bold text-neutral-900">$${((Number(i.price) || 0) * (Number(i.quantity) || 1)).toFixed(2)} USD</span>
                </div>
              `).join('')}
            </div>
            <div class="p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-1.5">
              <div class="flex justify-between"><span class="text-neutral-500">Fecha:</span><span class="font-semibold">${store.escapeHtml(order.date)}</span></div>
              <div class="flex justify-between"><span class="text-neutral-500">Estado:</span><span class="font-semibold">${store.escapeHtml(order.status)}</span></div>
              <div class="flex justify-between"><span class="text-neutral-500">Entrega:</span><span class="font-semibold">${store.escapeHtml((order.shipping?.address || '') + ', ' + (order.shipping?.city || ''))}</span></div>
              <div class="flex justify-between border-t border-neutral-200 pt-1.5 font-extrabold text-sm"><span>Total:</span><span class="text-red-600">$${(Number(order.total) || 0).toFixed(2)} USD</span></div>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
        document.getElementById('close-order-detail-modal')?.addEventListener('click', () => modal.remove());
        modal.addEventListener('click', (ev) => { if (ev.target === modal) modal.remove(); });
      });
    });
  }
};
const adminDashboardView = {
  selectedPeriod: '30d',
  render() {
    const user = store.getCurrentUser();
    const firstName = user && user.name ? user.name.split(' ')[0] : 'Administrador';
    const orders = store.getOrders();
    const quotes = store.getQuotes();
    const customers = store.getCustomers();
    const trainings = store.getTrainings();
    const leads = store.getLeads();
    const messages = store.getMessages();
    const activity = store.getActivity().slice(0, 5);
    const totalSales = orders
      .filter(o => o.status !== 'Cancelado')
      .reduce((acc, o) => acc + (Number(o.total) || 0), 0);
    const preparingOrders = orders.filter(o => o.status === 'Preparando' || o.status === 'Nuevo').length;
    const pendingQuotes = quotes.filter(q => q.status !== 'Ganada' && q.status !== 'Perdida').length;
    const totalEnrolled = trainings.reduce((acc, t) => acc + (Number(t.enrolled) || 0), 0);
    const totalLeadsCount = leads.length + messages.length;
    const stageNueva = quotes.filter(q => (q.stage || 'nueva') === 'nueva').length;
    const stageContactada = quotes.filter(q => q.stage === 'contactada').length;
    const stageEvaluacion = quotes.filter(q => q.stage === 'evaluacion').length;
    const stagePropuesta = quotes.filter(q => q.stage === 'propuesta' || q.stage === 'negociacion').length;
    const wonQuotes = quotes.filter(q => q.stage === 'ganada');
    const wonTotal = wonQuotes.reduce((acc, q) => acc + (Number(q.estimatedValue) || 0), 0);
    const isDemoLocal = !store.isBackendMode;
    const chartBars = isDemoLocal
      ? [
          { label: "Sem 1", val: 65, amount: "$2,450" },
          { label: "Sem 2", val: 40, amount: "$1,620" },
          { label: "Sem 3", val: 85, amount: "$3,890" },
          { label: "Sem 4", val: 95, amount: "$4,280" },
          { label: "Sem 5", val: 55, amount: "$2,100" },
          { label: "Sem 6", val: 75, amount: "$3,340" },
          { label: "Sem 7", val: 90, amount: "$4,150" }
        ]
      : orders.slice(0, 7).reverse().map((o, i) => ({
          label: `#${o.orderNumber.replace('ONF-', '')}`,
          val: Math.max(18, Math.min(100, Math.round(((Number(o.total) || 0) / Math.max(totalSales, 1)) * 100))),
          amount: `$${(Number(o.total) || 0).toFixed(0)}`
        }));
    const innerHtml = `
      <div class="space-y-8">
        <!-- Header & Top Highlight CTA -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-neutral-200/80">
          <div>
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span class="text-xs font-bold uppercase tracking-wider text-neutral-500">Panel de Control Activo</span>
            </div>
            <h1 class="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight mt-1">
              Buenos días, ${store.escapeHtml(firstName)}
            </h1>
            <p class="text-xs text-neutral-500 mt-0.5">
              Este es el estado operativo y comercial actual de OnFire Guayaquil.
            </p>
          </div>
          <!-- Highlight Action: EDITAR PÁGINA WEB -->
          <div class="flex items-center gap-3">
            <a href="#/admin/configuracion-web" class="px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-xs shadow-xs transition-colors inline-flex items-center gap-2">
              <span class="text-red-400">${adminIcon('blog', 'w-4 h-4')}</span>
              <span>Editar Página Web</span>
              <span class="px-1.5 py-0.5 rounded bg-white/10 text-neutral-300 text-[10px]">CMS</span>
            </a>
          </div>
        </div>
        <!-- 6 KPI CARDS -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          <div class="p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-1">
            <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">Ventas</span>
            <div class="text-xl sm:text-2xl font-black text-neutral-900 tabular-nums">$${totalSales.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}</div>
            <span class="text-[11px] font-medium text-neutral-500 flex items-center gap-1">
              <span class="font-semibold text-neutral-700">${orders.length}</span> pedidos totales
            </span>
          </div>
          <div class="p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-1">
            <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">Pedidos</span>
            <div class="text-xl sm:text-2xl font-black text-neutral-900 tabular-nums">${orders.length}</div>
            <span class="text-[11px] text-neutral-500 font-medium">${preparingOrders} por despachar</span>
          </div>
          <div class="p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-1">
            <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">Cotizaciones</span>
            <div class="text-xl sm:text-2xl font-black text-neutral-900 tabular-nums">${pendingQuotes}</div>
            <span class="text-[11px] text-neutral-500 font-medium">Pipeline activo</span>
          </div>
          <div class="p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-1">
            <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">Consultas</span>
            <div class="text-xl sm:text-2xl font-black text-neutral-900 tabular-nums">${totalLeadsCount}</div>
            <span class="text-[11px] text-neutral-500 font-medium">Leads y mensajes</span>
          </div>
          <div class="p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-1">
            <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">Clientes</span>
            <div class="text-xl sm:text-2xl font-black text-neutral-900 tabular-nums">${customers.length}</div>
            <span class="text-[11px] text-neutral-500 font-medium">B2B &amp; Online</span>
          </div>
          <div class="p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-1">
            <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">Inscritos Curso</span>
            <div class="text-xl sm:text-2xl font-black text-neutral-900 tabular-nums">${totalEnrolled}</div>
            <span class="text-[11px] text-neutral-500 font-medium">${trainings.length} programas</span>
          </div>
        </div>
        <!-- VENTAS CHART & PIPELINE GRID -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <!-- Sales Graph Card (7 cols) -->
          <div class="lg:col-span-7 p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-neutral-100">
              <div>
                <h3 class="text-sm font-bold text-neutral-900">Desempeño de Ventas Online &amp; Cotizaciones</h3>
                <p class="text-[11px] text-neutral-500">Ingresos consolidados en dólares (USD)</p>
              </div>
              <div class="flex items-center gap-1 bg-[#f4f5f7] p-1 rounded-xl border border-neutral-200 text-[11px]">
                <button class="dash-chart-btn px-2.5 py-1 rounded-lg ${this.selectedPeriod === '7d' ? 'bg-white text-neutral-900 font-bold shadow-xs' : 'text-neutral-500 hover:text-neutral-900'}" data-period="7d">7 días</button>
                <button class="dash-chart-btn px-2.5 py-1 rounded-lg ${this.selectedPeriod === '30d' ? 'bg-white text-neutral-900 font-bold shadow-xs' : 'text-neutral-500 hover:text-neutral-900'}" data-period="30d">30 días</button>
                <button class="dash-chart-btn px-2.5 py-1 rounded-lg ${this.selectedPeriod === '3m' ? 'bg-white text-neutral-900 font-bold shadow-xs' : 'text-neutral-500 hover:text-neutral-900'}" data-period="3m">3 meses</button>
                <button class="dash-chart-btn px-2.5 py-1 rounded-lg ${this.selectedPeriod === '12m' ? 'bg-white text-neutral-900 font-bold shadow-xs' : 'text-neutral-500 hover:text-neutral-900'}" data-period="12m">12 meses</button>
              </div>
            </div>
            ${chartBars.length > 0 ? `
              <div class="h-56 flex items-end justify-between gap-2 pt-6 px-2">
                ${chartBars.map(bar => `
                  <div class="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                    <span class="text-[9px] font-bold text-neutral-500 opacity-0 group-hover:opacity-100 transition-opacity">${bar.amount}</span>
                    <div class="w-full max-w-[32px] rounded-t-xl bg-gradient-to-t from-red-600 to-orange-500 hover:brightness-110 transition-all duration-300" style="height: ${bar.val}%"></div>
                    <span class="text-[10px] text-neutral-500 font-semibold">${bar.label}</span>
                  </div>
                `).join('')}
              </div>
            ` : `
              <div class="h-56 flex flex-col items-center justify-center text-center text-xs text-neutral-400 bg-[#f8fafc] rounded-xl border border-dashed border-neutral-200">
                <span class="w-10 h-10 rounded-xl bg-neutral-100 border border-neutral-200/70 text-neutral-500 flex items-center justify-center mb-2.5">${adminIcon('reports', 'w-5 h-5')}</span>
                <p class="font-semibold text-neutral-600">Aún no hay ventas registradas</p>
                <p class="text-[11px] text-neutral-400 mt-0.5">El gráfico se actualizará automáticamente con los pedidos reales.</p>
              </div>
            `}
          </div>
          <!-- Pipeline Summary Card (5 cols) -->
          <div class="lg:col-span-5 p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
            <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
              <div>
                <h3 class="text-sm font-bold text-neutral-900">Pipeline de Cotizaciones</h3>
                <p class="text-[11px] text-neutral-500">Embudo comercial de proyectos</p>
              </div>
              <a href="#/admin/cotizaciones" class="text-xs font-bold text-red-600 hover:text-red-700">Ver Kanban →</a>
            </div>
            <div class="space-y-2.5 text-xs">
              <div class="flex items-center justify-between p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200/70">
                <span class="flex items-center gap-2 text-neutral-700 font-medium">
                  <span class="w-2 h-2 rounded-full bg-blue-500"></span> Nuevas solicitudes
                </span>
                <span class="font-bold text-neutral-900">${stageNueva}</span>
              </div>
              <div class="flex items-center justify-between p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200/70">
                <span class="flex items-center gap-2 text-neutral-700 font-medium">
                  <span class="w-2 h-2 rounded-full bg-cyan-500"></span> Contactadas
                </span>
                <span class="font-bold text-neutral-900">${stageContactada}</span>
              </div>
              <div class="flex items-center justify-between p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200/70">
                <span class="flex items-center gap-2 text-neutral-700 font-medium">
                  <span class="w-2 h-2 rounded-full bg-orange-500"></span> En evaluación técnica
                </span>
                <span class="font-bold text-neutral-900">${stageEvaluacion}</span>
              </div>
              <div class="flex items-center justify-between p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200/70">
                <span class="flex items-center gap-2 text-neutral-700 font-medium">
                  <span class="w-2 h-2 rounded-full bg-purple-500"></span> Cotización enviada / Negociación
                </span>
                <span class="font-bold text-neutral-900">${stagePropuesta}</span>
              </div>
              <div class="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80">
                <span class="flex items-center gap-2 text-emerald-800 font-medium">
                  <span class="w-2 h-2 rounded-full bg-emerald-500"></span> Ganadas / Aprobadas
                </span>
                <span class="font-bold text-emerald-700">${wonQuotes.length} ($${wonTotal.toLocaleString('en-US', { minimumFractionDigits: 0 })})</span>
              </div>
            </div>
          </div>
        </div>
        <!-- PEDIDOS RECIENTES & ACTIVIDAD AUDITADA -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <!-- Recent Orders Table (8 cols) -->
          <div class="lg:col-span-8 p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
            <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
              <h3 class="text-sm font-bold text-neutral-900">Pedidos Recientes</h3>
              <a href="#/admin/pedidos" class="text-xs font-bold text-neutral-500 hover:text-neutral-900">Ver todos los pedidos →</a>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead class="text-[10px] uppercase font-bold text-neutral-400 border-b border-neutral-200">
                  <tr>
                    <th class="py-2.5 px-3">Pedido</th>
                    <th class="py-2.5 px-3">Cliente</th>
                    <th class="py-2.5 px-3">Fecha</th>
                    <th class="py-2.5 px-3">Total</th>
                    <th class="py-2.5 px-3">Método</th>
                    <th class="py-2.5 px-3">Estado</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-neutral-100">
                  ${orders.length > 0 ? orders.slice(0, 5).map(o => `
                    <tr class="hover:bg-[#f8fafc] transition-colors">
                      <td class="py-3 px-3 font-mono font-bold text-red-600">#${o.orderNumber}</td>
                      <td class="py-3 px-3 font-semibold text-neutral-900">${o.customer.firstName} ${o.customer.lastName}</td>
                      <td class="py-3 px-3 text-neutral-500">${o.date.split(' ')[0]}</td>
                      <td class="py-3 px-3 font-bold text-neutral-900">$${o.total.toFixed(2)}</td>
                      <td class="py-3 px-3 text-neutral-500">${o.paymentMethod.split('/')[0]}</td>
                      <td class="py-3 px-3">
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          o.status === 'Entregado' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                          o.status === 'Enviado' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                          o.status === 'Preparando' ? 'bg-orange-50 text-orange-700 border border-orange-200' :
                          'bg-neutral-100 text-neutral-700'
                        }">
                          ${o.status}
                        </span>
                      </td>
                    </tr>
                  `).join('') : `
                    <tr>
                      <td colspan="6" class="py-8 text-center text-neutral-400">No hay pedidos registrados todavía.</td>
                    </tr>
                  `}
                </tbody>
              </table>
            </div>
          </div>
          <!-- Recent Activity Log (4 cols) -->
          <div class="lg:col-span-4 p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-4">
            <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
              <h3 class="text-sm font-bold text-neutral-900">Actividad Reciente</h3>
              <a href="#/admin/actividad" class="text-xs font-bold text-neutral-500 hover:text-neutral-900">Auditoría →</a>
            </div>
            <div class="space-y-2.5">
              ${activity.map(act => `
                <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200/70 space-y-1 text-xs">
                  <div class="flex items-center justify-between text-[10px]">
                    <span class="font-bold text-red-600">${act.admin}</span>
                    <span class="text-neutral-400">${act.date}</span>
                  </div>
                  <p class="text-neutral-700 leading-snug">${act.action}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
        <!-- QUICK ACTION SHORTCUTS (Figma Action Tiles) -->
        <div class="p-5 sm:p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-3.5">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold uppercase tracking-wider text-neutral-400">Acciones Frecuentes</span>
            <span class="text-[11px] text-neutral-400 hidden sm:inline">Acceso rápido operativo</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <a href="#/admin/configuracion-web" class="group p-3.5 rounded-xl bg-white hover:bg-[#f8fafc] border border-neutral-200 hover:border-neutral-300 text-neutral-900 transition-all flex items-center gap-3">
              <div class="w-9 h-9 rounded-lg bg-red-50 border border-red-100 text-red-600 flex items-center justify-center shrink-0">
                ${adminIcon('web', 'w-4 h-4')}
              </div>
              <div class="min-w-0">
                <span class="text-xs font-semibold block truncate group-hover:text-red-600 transition-colors">Editar Página Web</span>
                <span class="text-[11px] text-neutral-500 block truncate">Editor CMS visual</span>
              </div>
            </a>
            <a href="#/admin/productos?action=new" class="group p-3.5 rounded-xl bg-white hover:bg-[#f8fafc] border border-neutral-200 hover:border-neutral-300 text-neutral-900 transition-all flex items-center gap-3">
              <div class="w-9 h-9 rounded-lg bg-neutral-100 border border-neutral-200/70 text-neutral-700 flex items-center justify-center shrink-0">
                ${adminIcon('products', 'w-4 h-4')}
              </div>
              <div class="min-w-0">
                <span class="text-xs font-semibold block truncate">Agregar Producto</span>
                <span class="text-[11px] text-neutral-500 block truncate">Catálogo tienda</span>
              </div>
            </a>
            <a href="#/admin/cotizaciones" class="group p-3.5 rounded-xl bg-white hover:bg-[#f8fafc] border border-neutral-200 hover:border-neutral-300 text-neutral-900 transition-all flex items-center gap-3">
              <div class="w-9 h-9 rounded-lg bg-neutral-100 border border-neutral-200/70 text-neutral-700 flex items-center justify-center shrink-0">
                ${adminIcon('quotes', 'w-4 h-4')}
              </div>
              <div class="min-w-0">
                <span class="text-xs font-semibold block truncate">Cotizaciones</span>
                <span class="text-[11px] text-neutral-500 block truncate">Pipeline de ventas</span>
              </div>
            </a>
            <a href="#/admin/capacitaciones?action=new" class="group p-3.5 rounded-xl bg-white hover:bg-[#f8fafc] border border-neutral-200 hover:border-neutral-300 text-neutral-900 transition-all flex items-center gap-3">
              <div class="w-9 h-9 rounded-lg bg-neutral-100 border border-neutral-200/70 text-neutral-700 flex items-center justify-center shrink-0">
                ${adminIcon('trainings', 'w-4 h-4')}
              </div>
              <div class="min-w-0">
                <span class="text-xs font-semibold block truncate">Crear Capacitación</span>
                <span class="text-[11px] text-neutral-500 block truncate">Cursos técnicos</span>
              </div>
            </a>
            <a href="#/admin/pedidos" class="group p-3.5 rounded-xl bg-white hover:bg-[#f8fafc] border border-neutral-200 hover:border-neutral-300 text-neutral-900 transition-all flex items-center gap-3">
              <div class="w-9 h-9 rounded-lg bg-neutral-100 border border-neutral-200/70 text-neutral-700 flex items-center justify-center shrink-0">
                ${adminIcon('orders', 'w-4 h-4')}
              </div>
              <div class="min-w-0">
                <span class="text-xs font-semibold block truncate">Ver Pedidos</span>
                <span class="text-[11px] text-neutral-500 block truncate">Despacho y SRI</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    `;
    return adminLayout.render(innerHtml, 'dashboard');
  },
  mount() {
    adminLayout.mount();
    document.querySelectorAll('.dash-chart-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const period = btn.getAttribute('data-period');
        this.selectedPeriod = period;
        const main = document.getElementById('view-content') || document.getElementById('app');
        if (main) {
          main.innerHTML = this.render();
          this.mount();
        }
      });
    });
  }
};
const CMS_DRAFT_KEY = 'onfire_cms_draft_v1';
const adminWebConfigView = {
  activeTab: 'hero',
  previewDevice: 'desktop',
  draftConfig: null,
  cloneConfig(cfg) {
    return JSON.parse(JSON.stringify(cfg || {}));
  },
  normalizeDraft(rawCfg) {
    const base = store.getDefaultSiteConfig();
    const cfg = this.cloneConfig(rawCfg || base);
    cfg.banner = { ...base.banner, ...(cfg.banner || {}) };
    cfg.whatsapp = { ...base.whatsapp, ...(cfg.whatsapp || {}) };
    cfg.company = { ...ONFIRE_DATA.company, ...(base.company || {}), ...(cfg.company || {}) };
    cfg.home = { ...base.home, ...(cfg.home || {}) };
    cfg.home.hero = { ...base.home.hero, ...(cfg.home.hero || {}) };
    cfg.home.sectionsOrder = Array.isArray(cfg.home.sectionsOrder) && cfg.home.sectionsOrder.length
      ? cfg.home.sectionsOrder
      : [...base.home.sectionsOrder];
    cfg.home.sectionsVisibility = { ...base.home.sectionsVisibility, ...(cfg.home.sectionsVisibility || {}) };
    cfg.home.benefits = Array.isArray(cfg.home.benefits) && cfg.home.benefits.length
      ? cfg.home.benefits
      : this.cloneConfig(base.home.benefits);
    return cfg;
  },
  loadInitialDraft(forceLive = false) {
    if (!forceLive) {
      try {
        const savedDraft = localStorage.getItem(CMS_DRAFT_KEY);
        if (savedDraft) {
          return this.normalizeDraft(JSON.parse(savedDraft));
        }
      } catch (e) {
      }
    }
    return this.normalizeDraft(store.getSiteConfig());
  },
  persistDraft() {
    if (!this.draftConfig) return;
    try {
      localStorage.setItem(CMS_DRAFT_KEY, JSON.stringify(this.draftConfig));
    } catch (e) {}
  },
  clearSavedDraft() {
    try {
      localStorage.removeItem(CMS_DRAFT_KEY);
    } catch (e) {}
  },
  hasPendingDraftChanges() {
    if (!this.draftConfig) return false;
    try {
      const liveNorm = this.normalizeDraft(store.getSiteConfig());
      const draftNorm = this.normalizeDraft(this.draftConfig);
      return JSON.stringify(liveNorm) !== JSON.stringify(draftNorm);
    } catch (e) {
      return false;
    }
  },
  render() {
    if (!this.draftConfig) {
      this.draftConfig = this.loadInitialDraft(false);
    } else {
      this.draftConfig = this.normalizeDraft(this.draftConfig);
    }
    const config = this.draftConfig;
    const hasUnsaved = this.hasPendingDraftChanges();
    const benefitsCount = (config.home.benefits || []).length;
    const sectionsList = [
      { id: 'hero', name: 'Hero Principal', icon: 'web', desc: 'Título, subtítulo, CTAs e imagen' },
      { id: 'sections', name: 'Orden y Visibilidad', icon: 'inventory', desc: 'Reordenar y activar/desactivar' },
      { id: 'banner', name: 'Banner Superior', icon: 'megaphone', desc: 'Aviso promocional o evento' },
      { id: 'whatsapp', name: 'Widget WhatsApp', icon: 'chat', desc: 'Número, saludo y estado' },
      { id: 'benefits', name: `Beneficios (${benefitsCount} Pilares)`, icon: 'shield', desc: 'Tecnología, soporte y stock' },
      { id: 'content', name: 'Títulos de Secciones', icon: 'edit', desc: 'Catálogo, Soluciones, CTAs' },
      { id: 'company', name: 'Identidad y Contacto', icon: 'building', desc: 'Dirección, teléfonos y horario' }
    ];
    const previewWidthMap = {
      desktop: { w: 1280, zoom: 0.31, label: 'ESCRITORIO (1280px)' },
      tablet: { w: 768, zoom: 0.50, label: 'TABLET (768px)' },
      mobile: { w: 375, zoom: 0.90, label: 'MÓVIL (375px)' }
    };
    const devSpec = previewWidthMap[this.previewDevice] || previewWidthMap.desktop;
    const contentHtml = `
      <div class="space-y-6">
        <!-- Top Toolbar Header -->
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white border border-neutral-200/80 p-4 sm:p-5 rounded-2xl shadow-xs">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-red-600 shrink-0">
              ${adminIcon('web', 'w-5 h-5')}
            </div>
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <h1 class="text-lg sm:text-xl font-black text-neutral-900">Configuración Web</h1>
                <span class="px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-100 text-neutral-600 border border-neutral-200/80">CMS en Vivo</span>
                <span id="cms-dirty-badge" class="${hasUnsaved ? 'inline-flex' : 'hidden'} items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                  <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                  Borrador sin publicar
                </span>
              </div>
              <p class="text-xs text-neutral-500">Previsualiza los cambios en la web real antes de publicarlos.</p>
            </div>
          </div>
          <!-- Action Buttons -->
          <div class="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <button id="cms-reset-btn" type="button" class="px-3.5 py-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 hover:text-neutral-900 text-xs font-semibold border border-neutral-200 transition-colors inline-flex items-center gap-1.5" title="Restablecer textos y orden originales">
              ${adminIcon('refresh', 'w-3.5 h-3.5')}
              <span>Restaurar</span>
            </button>
            <button id="cms-save-draft-btn" type="button" class="px-3.5 py-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-900 text-xs font-semibold border border-neutral-200 transition-colors inline-flex items-center gap-1.5">
              ${adminIcon('document', 'w-3.5 h-3.5')}
              <span>Guardar borrador</span>
            </button>
            <button id="cms-publish-btn" type="button" class="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-red-600 text-white text-xs font-semibold shadow-xs transition-colors inline-flex items-center gap-2">
              ${adminIcon('check', 'w-3.5 h-3.5')}
              <span>Publicar cambios</span>
            </button>
            <a href="#/" target="_blank" class="px-3.5 py-2 rounded-xl bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900 text-xs font-semibold border border-neutral-200 transition-colors inline-flex items-center gap-1.5">
              ${adminIcon('globe', 'w-3.5 h-3.5 text-neutral-500')}
              <span>Ver sitio</span>
            </a>
          </div>
        </div>
        <!-- 3-Column CMS Workspace -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <!-- COL 1: SECTIONS TREE & SELECTOR (3 cols) -->
          <div class="lg:col-span-3 space-y-4">
            <div class="bg-white border border-neutral-200/80 rounded-2xl p-4 shadow-xs">
              <span class="text-[11px] font-bold uppercase tracking-wider text-neutral-400 block mb-3 px-1">
                Componentes de la Web
              </span>
              <div class="space-y-1.5">
                ${sectionsList.map(sec => `
                  <button type="button" data-tab="${sec.id}" class="cms-tab-btn w-full p-2.5 rounded-xl text-left transition-all flex items-center justify-between group ${
                    this.activeTab === sec.id
                      ? 'bg-[#eef1f6] text-neutral-900 border border-neutral-300 font-bold shadow-xs'
                      : 'text-neutral-600 hover:text-neutral-900 hover:bg-[#f8fafc]'
                  }">
                    <div class="flex items-center gap-2.5 truncate">
                      <span class="w-7 h-7 rounded-lg ${this.activeTab === sec.id ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-[#f4f5f7] text-neutral-600'} flex items-center justify-center shrink-0">${adminIcon(sec.icon, 'w-3.5 h-3.5')}</span>
                      <div class="truncate">
                        <span class="text-xs block text-neutral-900 group-hover:text-red-600 transition-colors">${sec.name}</span>
                        <span class="text-[10px] text-neutral-500 truncate block">${sec.desc}</span>
                      </div>
                    </div>
                    <span class="text-neutral-400 group-hover:text-neutral-900">${adminIcon('chevron-right', 'w-3.5 h-3.5')}</span>
                  </button>
                `).join('')}
              </div>
            </div>
            <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 text-neutral-600 text-xs space-y-2 shadow-xs">
              <div class="flex items-center gap-2 text-neutral-900 font-bold">
                <span class="text-red-600">${adminIcon('shield', 'w-4 h-4')}</span>
                <span>Flujo de trabajo</span>
              </div>
              <p class="text-[11px] text-neutral-500 leading-relaxed">
                Cada cambio se refleja al instante en la vista previa central y en <strong class="text-neutral-900">Pantalla completa</strong> sin afectar la web pública hasta que pulses <strong class="text-neutral-900">Publicar cambios</strong>.
              </p>
            </div>
          </div>
          <!-- COL 2: LIVE RESPONSIVE REAL PREVIEW (5 cols) -->
          <div class="lg:col-span-5 space-y-3">
            <div class="bg-white border border-neutral-200/80 rounded-2xl p-3 shadow-xs flex flex-col">
              <!-- Preview Toolbar -->
              <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-neutral-100 text-xs">
                <div class="flex items-center gap-2">
                  <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span class="font-bold text-neutral-900">Vista Previa Real</span>
                </div>
                <div class="flex items-center gap-2">
                  <button type="button" id="cms-fullscreen-preview-btn" class="px-2.5 py-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-700 hover:text-white border border-neutral-200 text-[11px] font-semibold transition-colors">
                    Pantalla completa
                  </button>
                  <div class="flex items-center bg-[#f4f5f7] p-1 rounded-xl border border-neutral-200 text-neutral-500 gap-0.5">
                    <button type="button" id="prev-device-desktop" class="device-switch px-2 py-1 rounded-lg text-xs transition-colors ${this.previewDevice === 'desktop' ? 'bg-white text-neutral-900 font-bold shadow-xs' : 'hover:text-neutral-900'}" title="Escritorio (1280px)">
                      ${adminIcon('monitor', 'w-4 h-4')}
                    </button>
                    <button type="button" id="prev-device-tablet" class="device-switch px-2 py-1 rounded-lg text-xs transition-colors ${this.previewDevice === 'tablet' ? 'bg-white text-neutral-900 font-bold shadow-xs' : 'hover:text-neutral-900'}" title="Tablet (768px)">
                      ${adminIcon('tablet', 'w-4 h-4')}
                    </button>
                    <button type="button" id="prev-device-mobile" class="device-switch px-2 py-1 rounded-lg text-xs transition-colors ${this.previewDevice === 'mobile' ? 'bg-white text-neutral-900 font-bold shadow-xs' : 'hover:text-neutral-900'}" title="Móvil (375px)">
                      ${adminIcon('smartphone', 'w-4 h-4')}
                    </button>
                  </div>
                </div>
              </div>
              <!-- Real Scaled Viewport Frame -->
              <div id="cms-preview-scroll" class="py-3 px-2 flex justify-center bg-[#e9edf3] rounded-xl mt-3 h-[540px] overflow-x-auto overflow-y-auto">
                <div id="cms-preview-frame" class="transition-all duration-200 bg-white shadow-md overflow-hidden self-start ${
                  this.previewDevice === 'mobile'
                    ? 'border-[6px] border-neutral-900 rounded-3xl'
                    : this.previewDevice === 'tablet'
                    ? 'border-2 border-neutral-300 rounded-xl'
                    : 'rounded-lg border border-neutral-300'
                }" style="width:${devSpec.w}px; zoom:${devSpec.zoom};">
                  ${this.renderLivePreviewContent(config)}
                </div>
              </div>
              <div class="pt-3 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-500">
                <span>Modo: <strong class="text-neutral-800">${devSpec.label}</strong></span>
                <span class="text-emerald-600 font-mono font-semibold">Vista previa del borrador</span>
              </div>
            </div>
          </div>
          <!-- COL 3: PROPERTY INSPECTOR & FORM (4 cols) -->
          <div class="lg:col-span-4 space-y-4">
            <div class="bg-white border border-neutral-200/80 rounded-2xl p-4 sm:p-5 shadow-xs">
              <div class="flex items-center justify-between pb-3 border-b border-neutral-100 mb-4">
                <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2">
                  <span class="text-neutral-500">${adminIcon('settings', 'w-4 h-4')}</span>
                  <span>Editor de Propiedades</span>
                </h3>
                <span class="text-[10px] font-mono text-neutral-600 px-2 py-0.5 rounded bg-[#f4f5f7] border border-neutral-200">
                  ${this.activeTab.toUpperCase()}
                </span>
              </div>
              <form id="cms-inspector-form" class="space-y-4 text-xs" onsubmit="return false;">
                ${this.renderInspectorFields(this.activeTab, config)}
              </form>
            </div>
          </div>
        </div>
      </div>
    `;
    return adminLayout.render(contentHtml, 'configuracion-web');
  },
  renderInspectorFields(tab, config) {
    const heroImg = (config.home.hero && config.home.hero.image) || 'assets/images/prod-dod-220.svg';
    const companyLoc = config.company.location || config.company.address || ONFIRE_DATA.company.location;
    const companyHours = config.company.hours || config.company.schedule || ONFIRE_DATA.company.hours;
    switch (tab) {
      case 'hero':
        return `
          <div class="space-y-3.5">
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título Principal del Hero</label>
              <textarea id="field-hero-title" rows="3" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500 text-xs">${this.escapeHtml(config.home.hero.title)}</textarea>
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Subtítulo / Texto Descriptivo</label>
              <textarea id="field-hero-subtitle" rows="3" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500 text-xs">${this.escapeHtml(config.home.hero.subtitle)}</textarea>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold text-neutral-700 mb-1">Botón 1 (Texto)</label>
                <input type="text" id="field-hero-cta1-text" value="${this.escapeHtml(config.home.hero.ctaPrimaryText)}" class="w-full px-2.5 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
              </div>
              <div>
                <label class="block font-semibold text-neutral-700 mb-1">Botón 1 (URL)</label>
                <input type="text" id="field-hero-cta1-url" value="${this.escapeHtml(config.home.hero.ctaPrimaryUrl)}" class="w-full px-2.5 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold text-neutral-700 mb-1">Botón 2 (Texto)</label>
                <input type="text" id="field-hero-cta2-text" value="${this.escapeHtml(config.home.hero.ctaSecondaryText)}" class="w-full px-2.5 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
              </div>
              <div>
                <label class="block font-semibold text-neutral-700 mb-1">Botón 2 (URL)</label>
                <input type="text" id="field-hero-cta2-url" value="${this.escapeHtml(config.home.hero.ctaSecondaryUrl)}" class="w-full px-2.5 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
              </div>
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Estado de Monitor (Pedestal Derecho)</label>
              <input type="text" id="field-hero-status" value="${this.escapeHtml(config.home.hero.systemStatus)}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Imagen del Producto Hero</label>
              <select id="field-hero-image" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs">
                <option value="assets/images/prod-dod-220.svg" ${heroImg.includes('dod-220') ? 'selected' : ''}>Detector Óptico Detnov DOD-220</option>
                <option value="assets/images/prod-cad-150-mini.svg" ${heroImg.includes('cad-150') ? 'selected' : ''}>Central Analógica Detnov CAD-150</option>
                <option value="assets/images/prod-dspa-5-1.svg" ${heroImg.includes('dspa') ? 'selected' : ''}>Generador de Aerosol DSPA 5-1</option>
                <option value="assets/images/prod-sgd-010.svg" ${heroImg.includes('sgd-010') ? 'selected' : ''}>Sirena Direccionable Detnov SGD-010</option>
                ${heroImg && heroImg.startsWith('uploads/') ? `<option value="${this.escapeHtml(heroImg)}" selected>Imagen personalizada (${this.escapeHtml(heroImg.split('/').pop())})</option>` : ''}
              </select>
              <div class="mt-2">
                <label class="block text-[11px] font-medium text-neutral-500 mb-1">O subir imagen propia (JPG, PNG, WEBP, SVG):</label>
                <input type="file" id="field-hero-image-file" accept=".jpg,.jpeg,.png,.webp,.svg" class="w-full text-[11px] file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:bg-neutral-900 file:text-white file:font-semibold hover:file:bg-red-600 text-neutral-500" />
              </div>
            </div>
          </div>
        `;
      case 'sections':
        const namesMap = {
          hero: 'Hero Principal',
          benefits: 'Beneficios Clave',
          categories: 'Catálogo de Categorías',
          products: 'Equipamiento Destacado',
          solutions: 'Soluciones Especializadas',
          whyUs: '¿Por qué OnFire?',
          brands: 'Marcas y Tecnologías',
          quoteCta: 'CTA de Cotización de Proyectos',
          trainings: 'Jornadas de Capacitaciones',
          articles: 'Artículos Técnicos & Blog',
          faq: 'Preguntas Frecuentes',
          finalCta: 'Llamado a la Acción Final'
        };
        return `
          <div class="space-y-3">
            <p class="text-neutral-500 text-[11px] leading-relaxed">
              Activa o desactiva secciones visibles en la portada y reorganiza su orden de aparición:
            </p>
            <div class="space-y-2 max-h-[430px] overflow-y-auto pr-1">
              ${config.home.sectionsOrder.map((secKey, idx) => {
                const isVisible = config.home.sectionsVisibility[secKey] !== false;
                const name = namesMap[secKey] || secKey;
                return `
                  <div class="flex items-center justify-between p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-xs">
                    <div class="flex items-center gap-2 truncate">
                      <span class="text-neutral-400 font-mono text-[10px] w-4">${idx + 1}.</span>
                      <span class="font-medium text-neutral-900 truncate ${!isVisible ? 'line-through text-neutral-400' : ''}">${name}</span>
                    </div>
                    <div class="flex items-center gap-1.5 flex-shrink-0">
                      <button type="button" data-move-up="${secKey}" class="px-1.5 py-1 rounded bg-white border border-neutral-200 hover:bg-neutral-100 text-neutral-600 hover:text-neutral-900 disabled:opacity-30" title="Subir" ${idx === 0 ? 'disabled' : ''}>
                        ▲
                      </button>
                      <button type="button" data-move-down="${secKey}" class="px-1.5 py-1 rounded bg-white border border-neutral-200 hover:bg-neutral-100 text-neutral-600 hover:text-neutral-900 disabled:opacity-30" title="Bajar" ${idx === config.home.sectionsOrder.length - 1 ? 'disabled' : ''}>
                        ▼
                      </button>
                      <label class="relative inline-flex items-center cursor-pointer ml-1">
                        <input type="checkbox" data-sec-vis="${secKey}" class="sr-only peer" ${isVisible ? 'checked' : ''}>
                        <div class="w-8 h-4 bg-neutral-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-emerald-600"></div>
                      </label>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      case 'banner':
        return `
          <div class="space-y-3.5">
            <div class="flex items-center justify-between p-3 rounded-xl bg-[#f8fafc] border border-neutral-200">
              <div>
                <span class="font-bold text-neutral-900 block">Mostrar Banner Superior</span>
                <span class="text-[10px] text-neutral-500">Visible en la parte superior de toda la web</span>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" id="field-banner-enabled" class="sr-only peer" ${config.banner.enabled ? 'checked' : ''}>
                <div class="w-9 h-5 bg-neutral-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-red-600"></div>
              </label>
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Texto del Mensaje</label>
              <textarea id="field-banner-text" rows="2" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs">${this.escapeHtml(config.banner.text)}</textarea>
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Enlace de Destino</label>
              <input type="text" id="field-banner-link" value="${this.escapeHtml(config.banner.link)}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Estilo de Color</label>
              <select id="field-banner-color" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs">
                <option value="from-red-600 to-orange-600" ${String(config.banner.color).includes('red-600') ? 'selected' : ''}>Rojo a Naranja (OnFire Original)</option>
                <option value="from-amber-600 to-red-600" ${String(config.banner.color).includes('amber-600') ? 'selected' : ''}>Ámbar a Rojo (Alerta Suave)</option>
                <option value="from-blue-600 to-indigo-600" ${String(config.banner.color).includes('blue-600') ? 'selected' : ''}>Azul Institucional</option>
                <option value="from-emerald-600 to-teal-600" ${String(config.banner.color).includes('emerald-600') ? 'selected' : ''}>Esmeralda Seguridad</option>
              </select>
            </div>
          </div>
        `;
      case 'whatsapp':
        return `
          <div class="space-y-3.5">
            <div class="flex items-center justify-between p-3 rounded-xl bg-[#f8fafc] border border-neutral-200">
              <div>
                <span class="font-bold text-neutral-900 block">Widget WhatsApp Flotante</span>
                <span class="text-[10px] text-neutral-500">Botón emergente en esquina inferior derecha</span>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" id="field-wa-enabled" class="sr-only peer" ${config.whatsapp.enabled ? 'checked' : ''}>
                <div class="w-9 h-5 bg-neutral-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
              </label>
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Número Telefónico (Formato Internacional)</label>
              <input type="text" id="field-wa-phone" value="${this.escapeHtml(config.whatsapp.phone)}" placeholder="593989921290" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
              <p class="text-[10px] text-neutral-500 mt-1">Ecuador: código 593 sin signo más ni espacios.</p>
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Mensaje de Saludo Inicial</label>
              <textarea id="field-wa-greeting" rows="2" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs">${this.escapeHtml(config.whatsapp.greeting)}</textarea>
            </div>
          </div>
        `;
      case 'benefits':
        return `
          <div class="space-y-3.5 max-h-[440px] overflow-y-auto pr-1">
            <p class="text-neutral-500 text-[11px]">Personaliza los pilares de confianza que aparecen debajo del Hero:</p>
            ${(config.home.benefits || []).map((b, i) => `
              <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-2">
                <span class="font-bold text-red-600 text-[11px] block">Pilar #${i + 1}</span>
                <div>
                  <label class="block text-neutral-600 text-[10px] mb-0.5">Título</label>
                  <input type="text" data-benefit-title="${i}" value="${this.escapeHtml(b.title)}" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-900 text-xs" />
                </div>
                <div>
                  <label class="block text-neutral-600 text-[10px] mb-0.5">Descripción</label>
                  <textarea data-benefit-desc="${i}" rows="2" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-900 text-xs">${this.escapeHtml(b.description)}</textarea>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      case 'content':
        return `
          <div class="space-y-3.5 max-h-[440px] overflow-y-auto pr-1">
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título Sección Categorías</label>
              <input type="text" id="field-cat-title" value="${this.escapeHtml(config.home.categoriesTitle)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título Productos Destacados</label>
              <input type="text" id="field-prod-title" value="${this.escapeHtml(config.home.productsTitle)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título Soluciones Empresariales</label>
              <input type="text" id="field-sol-title" value="${this.escapeHtml(config.home.solutionsTitle)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título ¿Por qué OnFire?</label>
              <input type="text" id="field-why-title" value="${this.escapeHtml(config.home.whyUsTitle)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título Marcas y Tecnologías</label>
              <input type="text" id="field-brands-title" value="${this.escapeHtml(config.home.brandsTitle || 'Marcas y tecnologías')}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título CTA Cotización</label>
              <input type="text" id="field-quotecta-title" value="${this.escapeHtml(config.home.quoteCtaTitle)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Texto CTA Cotización</label>
              <textarea id="field-quotecta-text" rows="2" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs">${this.escapeHtml(config.home.quoteCtaText)}</textarea>
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título Llamado a la Acción Final</label>
              <input type="text" id="field-finalcta-title" value="${this.escapeHtml(config.home.finalCtaTitle)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Texto Llamado a la Acción Final</label>
              <textarea id="field-finalcta-text" rows="2" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs">${this.escapeHtml(config.home.finalCtaText)}</textarea>
            </div>
          </div>
        `;
      case 'company':
        return `
          <div class="space-y-3.5">
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Nombre / Razón Social</label>
              <input type="text" id="field-comp-legal" value="${this.escapeHtml(config.company.legalName || config.company.name || 'OnFire Protect Ecuador')}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">RUC (Ecuador)</label>
              <input type="text" id="field-comp-ruc" value="${this.escapeHtml(config.company.ruc || '')}" placeholder="Ej. 0990000000001" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Dirección Matriz</label>
              <input type="text" id="field-comp-addr" value="${this.escapeHtml(companyLoc)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Teléfono Principal</label>
              <input type="text" id="field-comp-phone" value="${this.escapeHtml(config.company.phone || ONFIRE_DATA.company.phone)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Correo Electrónico</label>
              <input type="text" id="field-comp-email" value="${this.escapeHtml(config.company.email || ONFIRE_DATA.company.email)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Horario de Atención</label>
              <input type="text" id="field-comp-sched" value="${this.escapeHtml(companyHours)}" class="w-full px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs" />
            </div>
          </div>
        `;
      default:
        return `<p class="text-neutral-500">Selecciona una sección de la izquierda.</p>`;
    }
  },
  renderLivePreviewContent(config) {
    const rawHeader = headerComponent.render('/', config)
      .replace(/class="fixed top-0 left-0 right-0 z-50 /g, 'class="relative z-10 ')
      .replace(/id="main-header" class="fixed [^"]+"/g, 'id="preview-main-header" class="relative z-10 py-3.5 bg-[#07090e] border-b border-white/[0.06]"');
    const rawHome = homeView.render(config)
      .replace(/pt-32 pb-16 sm:pt-36 sm:pb-20/g, 'pt-14 pb-16 sm:pt-16 sm:pb-20');
    const rawFooter = footerComponent.render(config);
    return `
      <div class="pointer-events-none select-none bg-[#07090e] relative">
        ${rawHeader}
        <div id="preview-home-canvas">${rawHome}</div>
        ${rawFooter}
        ${config.whatsapp && config.whatsapp.enabled ? `
          <div class="sticky bottom-4 float-right mr-4 mb-2 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-neutral-900 text-white border border-white/15 shadow-lg text-xs font-semibold">
            <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>WhatsApp · +${this.escapeHtml(String(config.whatsapp.phone || '').replace(/[^0-9]/g, ''))}</span>
          </div>
        ` : ''}
      </div>
    `;
  },
  openFullscreenPreviewModal() {
    this.syncInputsToDraft();
    const cfg = this.draftConfig;
    let modal = document.getElementById('cms-fullscreen-preview-modal');
    if (modal) modal.remove();
    modal = document.createElement('div');
    modal.id = 'cms-fullscreen-preview-modal';
    modal.className = 'fixed inset-0 z-[100] bg-white overflow-y-auto';
    modal.innerHTML = `
      <div class="sticky top-0 z-[110] bg-neutral-950 text-white border-b border-white/15 px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3 shadow-lg">
        <div class="flex items-center gap-3 text-xs">
          <span class="px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-300 border border-amber-400/30 font-semibold">
            Vista Previa de Borrador (sin publicar)
          </span>
          <span class="hidden md:inline text-neutral-400">Así se verá la página pública completa al guardar tus cambios.</span>
        </div>
        <div class="flex items-center gap-2.5">
          <button type="button" id="cms-fs-close-btn" class="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors">
            ← Volver al editor
          </button>
          <button type="button" id="cms-fs-publish-btn" class="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-colors">
            Publicar cambios ahora
          </button>
        </div>
      </div>
      <div class="relative">
        ${this.renderLivePreviewContent(cfg)}
      </div>
    `;
    document.body.appendChild(modal);
    const closeBtn = document.getElementById('cms-fs-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', () => modal.remove());
    const fsPublishBtn = document.getElementById('cms-fs-publish-btn');
    if (fsPublishBtn) {
      fsPublishBtn.addEventListener('click', async () => {
        fsPublishBtn.disabled = true;
        await this.publishDraftChanges();
        modal.remove();
      });
    }
  },
  async publishDraftChanges() {
    this.syncInputsToDraft();
    const publishBtn = document.getElementById('cms-publish-btn');
    if (publishBtn) publishBtn.disabled = true;
    try {
      await store.saveSiteConfig(this.cloneConfig(this.draftConfig));
      this.clearSavedDraft();
      this.updateDirtyBadge();
      store.logActivity("Publicó cambios visuales mediante el CMS de Configuración Web");
      toast.show({
        title: "Cambios publicados",
        message: "El sitio web público se ha actualizado inmediatamente con los nuevos contenidos.",
        type: "success"
      });
    } catch (err) {
      toast.show({
        title: "Error al publicar cambios",
        message: err.message || "No se pudo guardar la configuración en el servidor.",
        type: "error"
      });
    } finally {
      if (publishBtn) publishBtn.disabled = false;
    }
  },
  updateDirtyBadge() {
    const badge = document.getElementById('cms-dirty-badge');
    if (!badge) return;
    if (this.hasPendingDraftChanges()) {
      badge.classList.remove('hidden');
      badge.classList.add('inline-flex');
    } else {
      badge.classList.add('hidden');
      badge.classList.remove('inline-flex');
    }
  },
  mount() {
    adminLayout.mount();
    document.querySelectorAll('.cms-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.syncInputsToDraft();
        this.activeTab = btn.getAttribute('data-tab');
        this.refreshInspectorAndPreview();
      });
    });
    const devDesktop = document.getElementById('prev-device-desktop');
    const devTablet = document.getElementById('prev-device-tablet');
    const devMobile = document.getElementById('prev-device-mobile');
    if (devDesktop) devDesktop.addEventListener('click', () => { this.syncInputsToDraft(); this.previewDevice = 'desktop'; this.refreshInspectorAndPreview(); });
    if (devTablet) devTablet.addEventListener('click', () => { this.syncInputsToDraft(); this.previewDevice = 'tablet'; this.refreshInspectorAndPreview(); });
    if (devMobile) devMobile.addEventListener('click', () => { this.syncInputsToDraft(); this.previewDevice = 'mobile'; this.refreshInspectorAndPreview(); });
    const fsBtn = document.getElementById('cms-fullscreen-preview-btn');
    if (fsBtn) {
      fsBtn.addEventListener('click', () => this.openFullscreenPreviewModal());
    }
    this.bindLiveFormInputs();
    this.bindSectionsControls();
    const saveDraftBtn = document.getElementById('cms-save-draft-btn');
    if (saveDraftBtn) {
      saveDraftBtn.addEventListener('click', () => {
        this.syncInputsToDraft();
        this.persistDraft();
        this.updateDirtyBadge();
        toast.show({
          title: "Borrador guardado",
          message: "Tus cambios quedaron guardados como borrador local sin publicar todavía.",
          type: "info"
        });
      });
    }
    const publishBtn = document.getElementById('cms-publish-btn');
    if (publishBtn) {
      publishBtn.addEventListener('click', () => this.publishDraftChanges());
    }
    const resetBtn = document.getElementById('cms-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm("¿Deseas restaurar los textos, beneficios, banner y orden de secciones de Inicio a los valores predeterminados?")) {
          const currentLive = store.getSiteConfig() || {};
          const defaults = store.getDefaultSiteConfig();
          this.draftConfig = {
            ...defaults,
            maintenance: currentLive.maintenance || defaults.maintenance
          };
          this.persistDraft();
          this.refreshInspectorAndPreview();
          toast.show({
            title: "Borrador restablecido",
            message: "Se cargaron los textos originales en el editor. Pulsa 'Publicar cambios' cuando estés listo.",
            type: "info"
          });
        }
      });
    }
  },
  bindLiveFormInputs() {
    const form = document.getElementById('cms-inspector-form');
    if (!form) return;
    form.querySelectorAll('input:not([type="file"]), textarea, select').forEach(input => {
      input.addEventListener('input', () => {
        this.syncInputsToDraft();
        this.updatePreviewOnly();
      });
      input.addEventListener('change', () => {
        this.syncInputsToDraft();
        this.updatePreviewOnly();
      });
    });
    const heroFileInput = document.getElementById('field-hero-image-file');
    if (heroFileInput) {
      heroFileInput.addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        try {
          const res = await store.uploadFile(file, 'products');
          if (res && res.url) {
            this.draftConfig.home.hero.image = res.url;
            this.persistDraft();
            this.refreshInspectorAndPreview();
            toast.show({
              title: "Imagen subida al servidor",
              message: "Ya puedes verla en la vista previa. Pulsa 'Publicar cambios' para aplicarla en Inicio.",
              type: "success"
            });
          }
        } catch (err) {
          toast.show({ title: "Error al subir imagen", message: err.message, type: "error" });
        }
      });
    }
  },
  syncInputsToDraft() {
    const config = this.draftConfig;
    if (!config) return;
    const title = document.getElementById('field-hero-title');
    if (title) config.home.hero.title = title.value;
    const subtitle = document.getElementById('field-hero-subtitle');
    if (subtitle) config.home.hero.subtitle = subtitle.value;
    const cta1Text = document.getElementById('field-hero-cta1-text');
    if (cta1Text) config.home.hero.ctaPrimaryText = cta1Text.value;
    const cta1Url = document.getElementById('field-hero-cta1-url');
    if (cta1Url) config.home.hero.ctaPrimaryUrl = cta1Url.value;
    const cta2Text = document.getElementById('field-hero-cta2-text');
    if (cta2Text) config.home.hero.ctaSecondaryText = cta2Text.value;
    const cta2Url = document.getElementById('field-hero-cta2-url');
    if (cta2Url) config.home.hero.ctaSecondaryUrl = cta2Url.value;
    const status = document.getElementById('field-hero-status');
    if (status) config.home.hero.systemStatus = status.value;
    const image = document.getElementById('field-hero-image');
    if (image) config.home.hero.image = image.value;
    const bannerEnabled = document.getElementById('field-banner-enabled');
    if (bannerEnabled) config.banner.enabled = bannerEnabled.checked;
    const bannerText = document.getElementById('field-banner-text');
    if (bannerText) config.banner.text = bannerText.value;
    const bannerLink = document.getElementById('field-banner-link');
    if (bannerLink) config.banner.link = bannerLink.value;
    const bannerColor = document.getElementById('field-banner-color');
    if (bannerColor) config.banner.color = bannerColor.value;
    const waEnabled = document.getElementById('field-wa-enabled');
    if (waEnabled) config.whatsapp.enabled = waEnabled.checked;
    const waPhone = document.getElementById('field-wa-phone');
    if (waPhone) config.whatsapp.phone = waPhone.value;
    const waGreeting = document.getElementById('field-wa-greeting');
    if (waGreeting) config.whatsapp.greeting = waGreeting.value;
    document.querySelectorAll('[data-benefit-title]').forEach(input => {
      const idx = parseInt(input.getAttribute('data-benefit-title'), 10);
      if (config.home.benefits[idx]) config.home.benefits[idx].title = input.value;
    });
    document.querySelectorAll('[data-benefit-desc]').forEach(input => {
      const idx = parseInt(input.getAttribute('data-benefit-desc'), 10);
      if (config.home.benefits[idx]) config.home.benefits[idx].description = input.value;
    });
    const catTitle = document.getElementById('field-cat-title');
    if (catTitle) config.home.categoriesTitle = catTitle.value;
    const prodTitle = document.getElementById('field-prod-title');
    if (prodTitle) config.home.productsTitle = prodTitle.value;
    const solTitle = document.getElementById('field-sol-title');
    if (solTitle) config.home.solutionsTitle = solTitle.value;
    const whyTitle = document.getElementById('field-why-title');
    if (whyTitle) config.home.whyUsTitle = whyTitle.value;
    const brandsTitle = document.getElementById('field-brands-title');
    if (brandsTitle) config.home.brandsTitle = brandsTitle.value;
    const quoteTitle = document.getElementById('field-quotecta-title');
    if (quoteTitle) config.home.quoteCtaTitle = quoteTitle.value;
    const quoteText = document.getElementById('field-quotecta-text');
    if (quoteText) config.home.quoteCtaText = quoteText.value;
    const finalTitle = document.getElementById('field-finalcta-title');
    if (finalTitle) config.home.finalCtaTitle = finalTitle.value;
    const finalText = document.getElementById('field-finalcta-text');
    if (finalText) config.home.finalCtaText = finalText.value;
    const compLegal = document.getElementById('field-comp-legal');
    if (compLegal) {
      config.company.legalName = compLegal.value;
      config.company.name = compLegal.value || config.company.name;
    }
    const compRuc = document.getElementById('field-comp-ruc');
    if (compRuc) config.company.ruc = compRuc.value;
    const compAddr = document.getElementById('field-comp-addr');
    if (compAddr) {
      config.company.location = compAddr.value;
      config.company.address = compAddr.value;
    }
    const compPhone = document.getElementById('field-comp-phone');
    if (compPhone) config.company.phone = compPhone.value;
    const compEmail = document.getElementById('field-comp-email');
    if (compEmail) config.company.email = compEmail.value;
    const compSched = document.getElementById('field-comp-sched');
    if (compSched) {
      config.company.hours = compSched.value;
      config.company.schedule = compSched.value;
    }
    this.persistDraft();
  },
  bindSectionsControls() {
    const config = this.draftConfig;
    if (!config) return;
    document.querySelectorAll('[data-move-up]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-move-up');
        const idx = config.home.sectionsOrder.indexOf(key);
        if (idx > 0) {
          const temp = config.home.sectionsOrder[idx - 1];
          config.home.sectionsOrder[idx - 1] = key;
          config.home.sectionsOrder[idx] = temp;
          this.persistDraft();
          this.refreshInspectorAndPreview();
        }
      });
    });
    document.querySelectorAll('[data-move-down]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-move-down');
        const idx = config.home.sectionsOrder.indexOf(key);
        if (idx < config.home.sectionsOrder.length - 1) {
          const temp = config.home.sectionsOrder[idx + 1];
          config.home.sectionsOrder[idx + 1] = key;
          config.home.sectionsOrder[idx] = temp;
          this.persistDraft();
          this.refreshInspectorAndPreview();
        }
      });
    });
    document.querySelectorAll('[data-sec-vis]').forEach(chk => {
      chk.addEventListener('change', () => {
        const key = chk.getAttribute('data-sec-vis');
        config.home.sectionsVisibility[key] = chk.checked;
        this.persistDraft();
        this.updatePreviewOnly();
        this.refreshInspectorAndPreview();
      });
    });
  },
  updatePreviewOnly() {
    const frame = document.getElementById('cms-preview-frame');
    if (frame) {
      frame.innerHTML = this.renderLivePreviewContent(this.draftConfig);
    }
    this.updateDirtyBadge();
  },
  refreshInspectorAndPreview() {
    const appRoot = document.getElementById('app-root');
    if (appRoot) {
      appRoot.innerHTML = this.render();
      this.mount();
    }
  },
  escapeHtml(str) {
    return store.escapeHtml(str);
  }
};
const adminProductsView = {
  currentFilterCategory: 'all',
  searchQuery: '',
  render() {
    const products = store.getProducts();
    const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
    if (urlParams.has('search')) {
      this.searchQuery = urlParams.get('search');
    }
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
          <div class="flex items-center gap-2">
            <button id="btn-export-products" class="px-3 py-2 rounded-xl bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-200 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 shadow-xs">
              ${adminIcon('download', 'w-3.5 h-3.5 text-neutral-500')}
              <span>Exportar CSV</span>
            </button>
            <button id="btn-new-product" class="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition-all">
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
                  <th class="px-4 py-3.5">Equipo / Producto</th>
                  <th class="px-4 py-3.5">SKU / Modelo</th>
                  <th class="px-4 py-3.5">Marca</th>
                  <th class="px-4 py-3.5">Categoría</th>
                  <th class="px-4 py-3.5">Precio USD</th>
                  <th class="px-4 py-3.5">Stock</th>
                  <th class="px-4 py-3.5">Estado</th>
                  <th class="px-4 py-3.5 text-right">Acciones</th>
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
                      <td class="px-4 py-3">
                        <div class="flex items-center gap-3">
                          <div class="w-10 h-10 rounded-xl bg-[#f4f5f7] border border-neutral-200/70 p-1 flex items-center justify-center flex-shrink-0">
                            <img src="${p.thumbnail || 'assets/images/prod-dod-220.svg'}" alt="${p.name}" class="w-8 h-8 object-contain" />
                          </div>
                          <div>
                            <span class="font-bold text-neutral-900 block group-hover:text-red-600 transition-colors">${p.name}</span>
                            <span class="text-[10px] text-neutral-500">${p.type || 'Equipo Certificado'}</span>
                          </div>
                        </div>
                      </td>
                      <td class="px-4 py-3 font-mono font-semibold text-neutral-700">
                        ${p.sku || p.id}
                      </td>
                      <td class="px-4 py-3 font-bold text-neutral-800">
                        ${p.brand}
                      </td>
                      <td class="px-4 py-3 text-neutral-500">
                        ${p.categoryName || p.category}
                      </td>
                      <td class="px-4 py-3 font-black text-neutral-900">
                        ${p.price != null ? `$${Number(p.price).toFixed(2)}` : '<span class="text-orange-600 text-[11px] font-semibold">Cotización</span>'}
                      </td>
                      <td class="px-4 py-3 font-mono font-bold ${isOut ? 'text-red-600' : isLow ? 'text-amber-600' : 'text-neutral-800'}">
                        ${stock} un.
                      </td>
                      <td class="px-4 py-3">
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          isOut
                            ? 'bg-red-50 text-red-700 border border-red-200'
                            : isLow
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        }">
                          ${isOut ? 'Agotado' : isLow ? 'Stock Crítico' : 'Disponible'}
                        </span>
                      </td>
                      <td class="px-4 py-3 text-right">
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
                    <option value="Securiton">Securiton</option>
                    <option value="DSPA">DSPA</option>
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
                  <label class="block font-semibold text-neutral-700 mb-1">Precio Unitario ($ USD) *</label>
                  <input type="number" step="0.01" id="prod-price" required placeholder="65.00" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500 text-xs" />
                </div>
                <div>
                  <label class="block font-semibold text-neutral-700 mb-1">Stock Inicial *</label>
                  <input type="number" id="prod-stock" required value="20" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 focus:outline-none focus:bg-white focus:border-red-500 text-xs" />
                </div>
                <div>
                  <label class="block font-semibold text-neutral-700 mb-1">Imagen del Producto (Preset o Subir)</label>
                  <select id="prod-img" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs">
                    <option value="assets/images/prod-dod-220.svg">Detector DOD-220</option>
                    <option value="assets/images/prod-cad-150-mini.svg">Central CAD-150</option>
                    <option value="assets/images/prod-dspa-5-1.svg">Generador DSPA</option>
                    <option value="assets/images/prod-sgd-010.svg">Sirena SGD-010</option>
                    <option value="assets/images/prod-pcd-100.svg">Pulsador PCD-100</option>
                    <option value="assets/images/prod-asd-535.svg">Aspiración ASD-535</option>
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
    const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
    if (urlParams.get('action') === 'new') {
      this.openProductModal();
    }
    const searchInput = document.getElementById('products-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        this.reload();
      });
    }
    const catFilter = document.getElementById('products-category-filter');
    if (catFilter) {
      catFilter.addEventListener('change', (e) => {
        this.currentFilterCategory = e.target.value;
        this.reload();
      });
    }
    const newBtn = document.getElementById('btn-new-product');
    if (newBtn) {
      newBtn.addEventListener('click', () => this.openProductModal());
    }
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
    document.querySelectorAll('[data-edit-prod]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-edit-prod');
        const prod = store.getProductById(id);
        if (prod) this.openProductModal(prod);
      });
    });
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
      const thumb = prod.thumbnail || 'assets/images/prod-dod-220.svg';
      const hasOption = Array.from(imgInput.options).some(o => o.value === thumb);
      imgInput.value = hasOption ? thumb : 'assets/images/prod-dod-220.svg';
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
      imgInput.value = 'assets/images/prod-dod-220.svg';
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
const adminQuotesView = {
  viewMode: 'kanban',
  searchQuery: '',
  activeQuote: null,
  stages: [
    { id: 'nueva', label: '1. Nueva Solicitud', color: 'border-amber-200 bg-amber-50 text-amber-700' },
    { id: 'evaluacion', label: '2. Evaluación Técnica', color: 'border-blue-200 bg-blue-50 text-blue-700' },
    { id: 'propuesta', label: '3. Propuesta Enviada', color: 'border-orange-200 bg-orange-50 text-orange-700' },
    { id: 'negociacion', label: '4. En Negociación', color: 'border-purple-200 bg-purple-50 text-purple-700' },
    { id: 'ganada', label: '5. Ganada / Aprobada', color: 'border-emerald-200 bg-emerald-50 text-emerald-700' },
    { id: 'declinada', label: '6. Declinada', color: 'border-red-200 bg-red-50 text-red-700' }
  ],
  render() {
    const quotes = store.getQuotes();
    const filtered = quotes.filter(q => {
      if (!this.searchQuery) return true;
      const s = this.searchQuery.toLowerCase();
      const clientName = q.client || q.contact || '';
      const reqText = q.description || q.solution || q.requirement || '';
      return q.code.toLowerCase().includes(s) ||
        (q.company && q.company.toLowerCase().includes(s)) ||
        clientName.toLowerCase().includes(s) ||
        reqText.toLowerCase().includes(s);
    });
    const totalValue = quotes.reduce((acc, q) => acc + (q.estimatedValue || 0), 0);
    const wonQuotesCount = quotes.filter(q => q.stage === 'ganada').length;
    const closedQuotesCount = quotes.filter(q => q.stage === 'ganada' || q.stage === 'declinada').length;
    const closeRate = closedQuotesCount > 0
      ? Math.round((wonQuotesCount / closedQuotesCount) * 1000) / 10
      : (quotes.length > 0 ? Math.round((wonQuotesCount / quotes.length) * 1000) / 10 : 0);
    const contentHtml = `
      <div class="space-y-6">
        <!-- Header & Action Row -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Pipeline de Cotizaciones</h1>
              <span class="px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-100 text-neutral-600 border border-neutral-200/80 tabular-nums">
                ${quotes.length} activas
              </span>
            </div>
            <p class="text-xs text-neutral-500">Embudo comercial para proyectos contra incendios y venta técnica en Guayaquil.</p>
          </div>
          <div class="flex items-center gap-2">
            <div class="flex items-center bg-white border border-neutral-200 p-1 rounded-xl text-xs shadow-xs">
              <button id="btn-view-kanban" class="px-3 py-1.5 rounded-lg font-semibold inline-flex items-center gap-1.5 transition-all ${this.viewMode === 'kanban' ? 'bg-neutral-900 text-white shadow-xs' : 'text-neutral-500 hover:text-neutral-900'}">
                ${adminIcon('dashboard', 'w-3.5 h-3.5')}
                <span>Kanban</span>
              </button>
              <button id="btn-view-table" class="px-3 py-1.5 rounded-lg font-semibold inline-flex items-center gap-1.5 transition-all ${this.viewMode === 'table' ? 'bg-neutral-900 text-white shadow-xs' : 'text-neutral-500 hover:text-neutral-900'}">
                ${adminIcon('quotes', 'w-3.5 h-3.5')}
                <span>Tabla</span>
              </button>
            </div>
            <button id="btn-new-quote" class="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition-all">
              <span>+ Nueva Cotización</span>
            </button>
          </div>
        </div>
        <!-- Summary KPI Strip -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">Pipeline Total Estimado</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">$${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD</span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">Nuevas sin Atender</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">
              ${quotes.filter(q => q.stage === 'nueva').length} solicitudes
            </span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">En Negociación</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">
              ${quotes.filter(q => q.stage === 'negociacion').length} proyectos
            </span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">Tasa de Cierre</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">${closeRate}%</span>
          </div>
        </div>
        <!-- Filter / Search input -->
        <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs flex items-center justify-between gap-3 text-xs">
          <div class="w-full sm:w-80 relative">
            <input type="text" id="quotes-search-input" value="${this.searchQuery}" placeholder="Buscar por código, empresa o contacto..." class="w-full pl-9 pr-4 py-2 rounded-xl bg-[#f4f5f7] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
            <svg class="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
          <span class="text-neutral-500 text-[11px] hidden sm:block">Haz clic en la tarjeta o flecha para avanzar de etapa comercial</span>
        </div>
        <!-- VIEW MODE CONTENT -->
        ${this.viewMode === 'kanban' ? this.renderKanbanView(filtered) : this.renderTableView(filtered)}
        <!-- Quote Detail / Edit Modal -->
        <div id="quote-modal-backdrop" class="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 hidden">
          <div id="quote-modal-content" class="w-full max-w-2xl rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto text-neutral-900">
            <!-- Modal loaded dynamically -->
          </div>
        </div>
      </div>
    `;
    return adminLayout.render(contentHtml, 'cotizaciones');
  },
  renderKanbanView(quotes) {
    return `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 items-start overflow-x-auto pb-4">
        ${this.stages.map(st => {
          const stageQuotes = quotes.filter(q => (q.stage || 'nueva') === st.id);
          const stageTotal = stageQuotes.reduce((acc, q) => acc + (q.estimatedValue || 0), 0);
          return `
            <div class="rounded-2xl bg-[#f8fafc] border border-neutral-200/90 flex flex-col min-h-[460px]">
              <!-- Column Header -->
              <div class="p-3 border-b border-neutral-200/80 flex items-center justify-between bg-white rounded-t-2xl">
                <div>
                  <span class="text-xs font-bold text-neutral-900 block">${st.label}</span>
                  <span class="text-[10px] text-neutral-500 font-mono">$${stageTotal.toLocaleString('en-US')} USD</span>
                </div>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${st.color}">
                  ${stageQuotes.length}
                </span>
              </div>
              <!-- Cards Container -->
              <div class="p-2.5 space-y-2.5 flex-1 overflow-y-auto max-h-[600px]">
                ${stageQuotes.length === 0 ? `
                  <div class="py-10 text-center text-neutral-400 text-[11px] italic">
                    Sin cotizaciones
                  </div>
                ` : stageQuotes.map(q => {
                  const clientName = q.client || q.contact || 'Contacto Registrado';
                  const reqText = q.description || q.solution || q.requirement || 'Sistema de detección y extinción';
                  const phoneClean = (q.phone || '0987654321').replace(/[^0-9]/g, '');
                  return `
                  <div data-quote-card="${q.code}" class="p-3 rounded-xl bg-white border border-neutral-200/80 hover:border-neutral-300 shadow-xs space-y-2.5 cursor-pointer hover:shadow-md transition-all group">
                    <div class="flex items-center justify-between text-[11px]">
                      <span class="font-mono font-bold text-orange-600">#${q.code}</span>
                      <span class="text-neutral-400 text-[10px]">${(q.date || '').split(' ')[0]}</span>
                    </div>
                    <div>
                      <h4 class="text-xs font-bold text-neutral-900 group-hover:text-red-600 transition-colors line-clamp-1">${q.company}</h4>
                      <p class="text-[10px] text-neutral-500 line-clamp-1">${clientName} · ${q.city || 'Guayaquil'}</p>
                    </div>
                    <div class="p-2 rounded-lg bg-[#f4f5f7] text-[10px] text-neutral-600 line-clamp-2">
                      ${reqText}
                    </div>
                    <div class="flex items-center justify-between pt-2 border-t border-neutral-100 text-[11px]">
                      <span class="font-bold text-neutral-900 font-mono">$${(q.estimatedValue || 0).toLocaleString('en-US')}</span>
                      <div class="flex items-center gap-1">
                        <a href="https://wa.me/${phoneClean}?text=Hola%20${encodeURIComponent(clientName)},%20te%20saludamos%20de%20OnFire%20Guayaquil%20respecto%20a%20tu%20cotización%20${q.code}" target="_blank" onclick="event.stopPropagation();" class="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-colors" title="Contactar por WhatsApp">
                          ${adminIcon('chat', 'w-3.5 h-3.5')}
                        </a>
                        <button data-advance-quote="${q.code}" class="p-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-600 hover:text-white transition-colors" title="Avanzar etapa">
                          ${adminIcon('chevron-right', 'w-3.5 h-3.5')}
                        </button>
                      </div>
                    </div>
                  </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  },
  renderTableView(quotes) {
    return `
      <div class="bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-xs">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-[#f8fafc] text-neutral-500 uppercase text-[10px] font-bold tracking-wider border-b border-neutral-200">
              <tr>
                <th class="px-4 py-3.5">Código</th>
                <th class="px-4 py-3.5">Fecha</th>
                <th class="px-4 py-3.5">Empresa / Cliente</th>
                <th class="px-4 py-3.5">Ciudad</th>
                <th class="px-4 py-3.5">Requerimiento</th>
                <th class="px-4 py-3.5">Valor Estimado</th>
                <th class="px-4 py-3.5">Etapa Actual</th>
                <th class="px-4 py-3.5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-neutral-100">
              ${quotes.map(q => `
                <tr class="hover:bg-[#f8fafc] transition-colors">
                  <td class="px-4 py-3 font-mono font-bold text-orange-600">
                    #${q.code}
                  </td>
                  <td class="px-4 py-3 text-neutral-500">
                    ${q.date}
                  </td>
                  <td class="px-4 py-3">
                    <span class="font-bold text-neutral-900 block">${q.company}</span>
                    <span class="text-[10px] text-neutral-500">${q.client || q.contact || 'Contacto Registrado'}</span>
                  </td>
                  <td class="px-4 py-3 text-neutral-700">
                    ${q.city || 'Guayaquil'}
                  </td>
                  <td class="px-4 py-3 text-neutral-600 max-w-xs truncate">
                    ${q.description || q.solution || q.requirement || 'Sistema contra incendios'}
                  </td>
                  <td class="px-4 py-3 font-mono font-bold text-neutral-900">
                    $${(q.estimatedValue || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td class="px-4 py-3">
                    <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#f4f5f7] text-neutral-700 border border-neutral-200">
                      ${q.status}
                    </span>
                  </td>
                  <td class="px-4 py-3 text-right">
                    <div class="flex items-center justify-end gap-1.5">
                      <button data-quote-card="${q.code}" class="p-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700" title="Ver detalles">
                        ${adminIcon('eye', 'w-3.5 h-3.5')}
                      </button>
                      <a href="https://wa.me/${(q.phone || '0987654321').replace(/[^0-9]/g, '')}?text=Hola%20${encodeURIComponent(q.client || q.contact || 'Cliente')},%20te%20saludamos%20de%20OnFire" target="_blank" class="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white" title="WhatsApp">
                        ${adminIcon('chat', 'w-3.5 h-3.5')}
                      </a>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },
  mount() {
    adminLayout.mount();
    // Mode switchers
    const btnKanban = document.getElementById('btn-view-kanban');
    const btnTable = document.getElementById('btn-view-table');
    if (btnKanban) btnKanban.addEventListener('click', () => { this.viewMode = 'kanban'; this.reload(); });
    if (btnTable) btnTable.addEventListener('click', () => { this.viewMode = 'table'; this.reload(); });
    // Search input
    const searchInput = document.getElementById('quotes-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        this.reload();
      });
    }
    // Advance Stage button in Kanban cards
    document.querySelectorAll('[data-advance-quote]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const code = btn.getAttribute('data-advance-quote');
        this.advanceQuoteStage(code);
      });
    });
    // Card click -> Open Detail Modal
    document.querySelectorAll('[data-quote-card]').forEach(card => {
      card.addEventListener('click', () => {
        const code = card.getAttribute('data-quote-card');
        const quotes = store.getQuotes();
        const found = quotes.find(q => q.code === code);
        if (found) this.openQuoteModal(found);
      });
    });
    // New quote quick button
    const newBtn = document.getElementById('btn-new-quote');
    if (newBtn) {
      newBtn.addEventListener('click', () => {
        const newCode = 'COT-2026-' + Math.floor(1000 + Math.random() * 9000);
        const comp = prompt("Nombre de la Empresa / Cliente:", "Nueva Empresa S.A.");
        if (comp) {
          const newQuote = {
            code: newCode,
            date: new Date().toLocaleDateString('es-EC') + ' 10:00',
            company: comp,
            contact: "Ing. Responsable",
            email: "contacto@" + comp.toLowerCase().replace(/[^a-z]/g, '') + ".ec",
            phone: "0991234567",
            city: "Guayaquil",
            requirement: "Cotización de sistema de protección contra incendios",
            estimatedValue: 4500.00,
            status: "Nueva Solicitud",
            stage: "nueva",
            notes: [{ author: "Admin", text: "Registrado manualmente en el panel", date: new Date().toLocaleDateString('es-EC') }]
          };
          store.addQuote(newQuote);
          toast.show({
            title: "Cotización creada",
            message: `Se ha generado la cotización #${newCode}.`,
            type: "success"
          });
          this.reload();
        }
      });
      const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
      if (urlParams.get('action') === 'new') {
        window.history.replaceState(null, '', '#/admin/cotizaciones');
        setTimeout(() => newBtn.click(), 50);
      }
    }
  },
  advanceQuoteStage(code) {
    const quotes = store.getQuotes();
    const q = quotes.find(item => item.code === code);
    if (!q) return;
    const currentIdx = this.stages.findIndex(st => st.id === (q.stage || 'nueva'));
    const nextIdx = (currentIdx + 1) % this.stages.length;
    const nextStage = this.stages[nextIdx];
    store.updateQuoteStatus(code, nextStage.label, nextStage.id);
    toast.show({
      title: "Etapa actualizada",
      message: `Cotización #${code} avanzada a '${nextStage.label}'.`,
      type: "info"
    });
    this.reload();
  },
  openQuoteModal(q) {
    const backdrop = document.getElementById('quote-modal-backdrop');
    const container = document.getElementById('quote-modal-content');
    if (!backdrop || !container) return;
    container.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
        <div>
          <span class="text-orange-600 font-mono font-bold text-xs">#${q.code}</span>
          <h3 class="text-base font-bold text-neutral-900">${q.company}</h3>
        </div>
        <button id="modal-quote-close" class="text-neutral-400 hover:text-neutral-900">✕</button>
      </div>
      <div class="grid grid-cols-2 gap-4 text-xs">
        <div>
          <span class="text-neutral-400 block">Contacto:</span>
          <span class="text-neutral-900 font-semibold">${q.client || q.contact || 'Contacto Registrado'}</span>
        </div>
        <div>
          <span class="text-neutral-400 block">Ciudad:</span>
          <span class="text-neutral-900 font-semibold">${q.city || 'Guayaquil'}</span>
        </div>
        <div>
          <span class="text-neutral-400 block">Correo:</span>
          <span class="text-neutral-900 font-semibold">${q.email}</span>
        </div>
        <div>
          <span class="text-neutral-400 block">Teléfono:</span>
          <span class="text-neutral-900 font-semibold">${q.phone}</span>
        </div>
        <div class="col-span-2">
          <span class="text-neutral-400 block mb-1">Requerimiento:</span>
          <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-700">
            ${q.description || q.solution || q.requirement || 'Sistema contra incendios'}
          </div>
          ${q.attachmentName ? `
            <div class="mt-2 flex items-center justify-between p-2.5 rounded-xl bg-white border border-neutral-200">
              <span class="text-[11px] text-neutral-700 font-medium truncate inline-flex items-center gap-1.5">${adminIcon('paperclip', 'w-3.5 h-3.5 text-neutral-500')} ${store.escapeHtml(q.attachmentName)}</span>
              ${q.attachmentUrl ? `<a href="${store.protectedMediaUrl(q.attachmentUrl)}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-bold text-red-600 hover:underline flex-shrink-0 ml-2">Descargar archivo ↗</a>` : '<span class="text-[10px] text-neutral-400">Adjunto local</span>'}
            </div>
          ` : ''}
        </div>
      </div>
      <!-- Stage Selector -->
      <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 flex items-center justify-between text-xs">
        <span class="font-bold text-neutral-900">Etapa comercial:</span>
        <select id="modal-stage-select" class="px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-900 text-xs font-medium">
          ${this.stages.map(st => `
            <option value="${st.id}" ${q.stage === st.id ? 'selected' : ''}>${st.label}</option>
          `).join('')}
        </select>
      </div>
      <!-- Notes Timeline -->
      <div class="space-y-2 text-xs">
        <span class="font-bold text-neutral-900 block">Bitácora de Seguimiento &amp; Notas:</span>
        <div class="space-y-1.5 max-h-36 overflow-y-auto pr-1">
          ${(q.notes || []).map(n => `
            <div class="p-2.5 rounded-lg bg-[#f8fafc] border border-neutral-200 text-[11px]">
              <div class="flex justify-between text-neutral-400 text-[10px]">
                <strong class="text-neutral-700">${n.author}</strong>
                <span>${n.date}</span>
              </div>
              <p class="text-neutral-700 mt-1">${n.text}</p>
            </div>
          `).join('')}
        </div>
        <!-- Add note input -->
        <div class="flex gap-2 pt-2">
          <input type="text" id="modal-new-note" placeholder="Agregar nota de seguimiento..." class="flex-1 px-3 py-1.5 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:outline-none focus:border-red-500" />
          <button id="modal-add-note-btn" class="px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-xs">
            Agregar
          </button>
        </div>
      </div>
      <div class="pt-4 border-t border-neutral-100 flex items-center justify-between">
        <a href="https://wa.me/${q.phone.replace(/[^0-9]/g, '')}?text=Hola%20${encodeURIComponent(q.contact || q.client || 'Cliente')},%20te%20escribimos%20de%20OnFire%20Guayaquil" target="_blank" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-1.5">
          ${adminIcon('chat', 'w-3.5 h-3.5')}
          <span>Conversar por WhatsApp</span>
        </a>
        <button id="modal-save-quote-btn" class="px-4 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs">
          Guardar Cambios
        </button>
      </div>
    `;
    backdrop.classList.remove('hidden');
    // Close listener
    const closeBtn = document.getElementById('modal-quote-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => backdrop.classList.add('hidden'));
    }
    // Save stage change
    const stageSelect = document.getElementById('modal-stage-select');
    const saveBtn = document.getElementById('modal-save-quote-btn');
    if (saveBtn && stageSelect) {
      saveBtn.addEventListener('click', () => {
        const newStageId = stageSelect.value;
        const stageObj = this.stages.find(s => s.id === newStageId);
        store.updateQuoteStatus(q.code, stageObj ? stageObj.label : newStageId, newStageId);
        backdrop.classList.add('hidden');
        toast.show({
          title: "Cotización actualizada",
          message: `La cotización #${q.code} fue actualizada a '${stageObj ? stageObj.label : newStageId}'.`,
          type: "success"
        });
        this.reload();
      });
    }
    // Add note
    const noteBtn = document.getElementById('modal-add-note-btn');
    const noteInput = document.getElementById('modal-new-note');
    if (noteBtn && noteInput) {
      noteBtn.addEventListener('click', () => {
        const text = noteInput.value.trim();
        if (text) {
          store.addQuoteNote(q.code, text);
          noteInput.value = '';
          toast.show({ title: "Nota agregada", message: "La nota se registró en la bitácora.", type: "info" });
          const updated = store.getQuotes().find(item => item.code === q.code);
          if (updated) this.openQuoteModal(updated);
        }
      });
    }
  },
  reload() {
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = this.render();
      this.mount();
    }
  }
};
// ==================== js/views/adminOrdersView.js ====================
/**
 * ONFIRE - GESTIÓN DE PEDIDOS Y FACTURACIÓN (ADMIN)
 * Seguimiento de órdenes online, estados de despacho, comprobantes SRI y detalle de clientes
 */
const adminOrdersView = {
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
              ${orders.filter(o => o.status === 'Preparando').length} pedidos
            </span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">En Tránsito / Enviados</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">
              ${orders.filter(o => o.status === 'Enviado').length} pedidos
            </span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">Completados</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">
              ${orders.filter(o => o.status === 'Entregado').length} entregados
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
                  <th class="px-4 py-3.5">Pedido #</th>
                  <th class="px-4 py-3.5">Fecha</th>
                  <th class="px-4 py-3.5">Cliente / Empresa</th>
                  <th class="px-4 py-3.5">Entrega</th>
                  <th class="px-4 py-3.5">Pago</th>
                  <th class="px-4 py-3.5">Total</th>
                  <th class="px-4 py-3.5">Estado Despacho</th>
                  <th class="px-4 py-3.5 text-right">Detalle</th>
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
                  return `
                    <tr class="hover:bg-[#f8fafc] transition-colors">
                      <td class="px-4 py-3 font-mono font-bold text-red-600">
                        #${o.orderNumber}
                      </td>
                      <td class="px-4 py-3 text-neutral-500">
                        ${o.date}
                      </td>
                      <td class="px-4 py-3">
                        <span class="font-bold text-neutral-900 block">${o.customer.firstName} ${o.customer.lastName}</span>
                        <span class="text-[10px] text-neutral-500">${o.customer.company || 'Particular'}</span>
                      </td>
                      <td class="px-4 py-3 text-neutral-700">
                        ${o.shipping.method === 'retiro' ? 'Retiro en Oficina' : `${o.shipping.city || 'Guayaquil'}`}
                      </td>
                      <td class="px-4 py-3">
                        <span class="text-[10px] text-neutral-700 block font-medium">${o.paymentMethod}</span>
                        <span class="text-[9px] text-emerald-600 font-bold">● ${o.paymentStatus || 'Pagado'}</span>
                      </td>
                      <td class="px-4 py-3 font-mono font-black text-neutral-900">
                        $${o.total.toFixed(2)}
                      </td>
                      <td class="px-4 py-3">
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${statusColors[o.status] || 'bg-neutral-100 text-neutral-700 border-neutral-200'}">
                          ${o.status}
                        </span>
                      </td>
                      <td class="px-4 py-3 text-right">
                        <button data-view-order="${o.orderNumber}" class="px-2.5 py-1 rounded-lg bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-700 hover:text-white font-semibold text-[11px] transition-colors">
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
      <!-- Order Status Changer -->
      <div class="p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 flex items-center justify-between text-xs">
        <div>
          <span class="font-bold text-neutral-900 block">Estado del Despacho:</span>
          <span class="text-[10px] text-neutral-500">Actualiza el avance de entrega para el cliente</span>
        </div>
        <select id="modal-order-status-select" class="px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-900 text-xs font-bold">
          <option value="Preparando" ${o.status === 'Preparando' ? 'selected' : ''}>Preparando</option>
          <option value="Enviado" ${o.status === 'Enviado' ? 'selected' : ''}>Enviado</option>
          <option value="Entregado" ${o.status === 'Entregado' ? 'selected' : ''}>Entregado</option>
          <option value="Cancelado" ${o.status === 'Cancelado' ? 'selected' : ''}>Cancelado</option>
        </select>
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
        <div class="flex items-center gap-2">
          <button id="modal-print-invoice" class="px-3 py-1.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 text-xs font-semibold inline-flex items-center gap-1.5">
            ${adminIcon('document', 'w-3.5 h-3.5 text-neutral-600')}
            <span>Ver Factura SRI</span>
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
    const saveBtn = document.getElementById('modal-save-order-status');
    const select = document.getElementById('modal-order-status-select');
    if (saveBtn && select) {
      saveBtn.addEventListener('click', () => {
        store.updateOrderStatus(o.orderNumber, select.value);
        backdrop.classList.add('hidden');
        toast.show({
          title: "Estado actualizado",
          message: `El pedido #${o.orderNumber} pasó a '${select.value}'.`,
          type: "success"
        });
        this.reload();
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
const adminCustomersView = {
  searchQuery: '',
  _skipNextSync: false,
  render() {
    const customers = store.getCustomers();
    const filtered = customers.filter(c => {
      if (!this.searchQuery) return true;
      const s = this.searchQuery.toLowerCase();
      return c.name.toLowerCase().includes(s) ||
        c.company.toLowerCase().includes(s) ||
        c.email.toLowerCase().includes(s) ||
        c.city.toLowerCase().includes(s);
    });
    const contentHtml = `
      <div class="space-y-6">
        <!-- Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Directorio de Clientes</h1>
              <span class="px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-100 text-neutral-600 border border-neutral-200/80 tabular-nums">
                ${customers.length} cuentas
              </span>
            </div>
            <p class="text-xs text-neutral-500">Visión 360° de empresas compradoras, instaladores certificados y clientes finales.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button id="btn-sync-customers-crm" class="px-3 py-2 rounded-xl bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-200 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 shadow-xs" title="Sincronizar contactos en tiempo real con HubSpot CRM">
              ${adminIcon('refresh', 'w-3.5 h-3.5 text-neutral-500')}
              <span>Sincronizar CRM</span>
            </button>
            <button id="btn-export-customers" class="px-3 py-2 rounded-xl bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-200 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 shadow-xs">
              ${adminIcon('download', 'w-3.5 h-3.5 text-neutral-500')}
              <span>Exportar contactos</span>
            </button>
            <button id="btn-new-customer" class="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-xs shadow-sm">
              + Nuevo Cliente
            </button>
          </div>
        </div>
        <!-- Search Bar -->
        <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs flex items-center justify-between gap-3 text-xs">
          <div class="w-full sm:w-80 relative">
            <input type="text" id="customers-search-input" value="${this.searchQuery}" placeholder="Buscar por cliente, empresa, ciudad..." class="w-full pl-9 pr-4 py-2 rounded-xl bg-[#f4f5f7] border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-red-500" />
            <svg class="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
          <span class="text-neutral-500 text-[11px] hidden sm:block">Total acumulado: $${customers.reduce((a,c) => a + (c.totalSpent||0), 0).toLocaleString('en-US')} USD</span>
        </div>
        <!-- Table -->
        <div class="bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-[#f8fafc] text-neutral-500 uppercase text-[10px] font-bold tracking-wider border-b border-neutral-200">
                <tr>
                  <th class="px-4 py-3.5">Cliente / Contacto</th>
                  <th class="px-4 py-3.5">Empresa</th>
                  <th class="px-4 py-3.5">Ciudad</th>
                  <th class="px-4 py-3.5">Pedidos</th>
                  <th class="px-4 py-3.5">Total Facturado</th>
                  <th class="px-4 py-3.5">Cotizaciones</th>
                  <th class="px-4 py-3.5">Tipo</th>
                  <th class="px-4 py-3.5 text-right">Ficha 360°</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-100">
                ${filtered.map(c => `
                  <tr class="hover:bg-[#f8fafc] transition-colors">
                    <td class="px-4 py-3">
                      <div class="flex items-center gap-2.5">
                        <div class="w-8 h-8 rounded-lg bg-[#f4f5f7] border border-neutral-200 flex items-center justify-center font-bold text-neutral-700 text-xs">
                          ${c.name.split(' ').map(n=>n[0]).join('').slice(0,2)}
                        </div>
                        <div>
                          <span class="font-bold text-neutral-900 block">${c.name}</span>
                          <span class="text-[10px] text-neutral-500">${c.email}</span>
                        </div>
                      </div>
                    </td>
                    <td class="px-4 py-3 font-semibold text-neutral-800">
                      ${c.company}
                    </td>
                    <td class="px-4 py-3 text-neutral-600">
                      ${c.city}
                    </td>
                    <td class="px-4 py-3 font-mono font-bold text-neutral-800">
                      ${c.ordersCount || 0}
                    </td>
                    <td class="px-4 py-3 font-mono font-black text-emerald-600">
                      $${(c.totalSpent || 0).toFixed(2)}
                    </td>
                    <td class="px-4 py-3 font-mono text-neutral-600">
                      ${c.quotesCount || 0}
                    </td>
                    <td class="px-4 py-3">
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#f4f5f7] text-neutral-700 border border-neutral-200">
                        ${c.type || 'Cliente'}
                      </span>
                    </td>
                    <td class="px-4 py-3 text-right">
                      <button data-customer-view="${c.id}" class="px-2.5 py-1 rounded-lg bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-700 hover:text-white font-semibold text-[11px] transition-colors">
                        Ver perfil ↗
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
        <!-- Customer Modal Backdrop -->
        <div id="customer-modal-backdrop" class="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 hidden">
          <div id="customer-modal-content" class="w-full max-w-lg rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto text-neutral-900">
            <!-- Modal loaded dynamically -->
          </div>
        </div>
      </div>
    `;
    return adminLayout.render(contentHtml, 'clientes');
  },
  mount() {
    adminLayout.mount();
    const shouldAutoSync = store.isBackendMode && !this._skipNextSync;
    this._skipNextSync = false;
    if (shouldAutoSync) {
      store.syncCustomersFromBackend().then(() => {
        const modalHidden = document.getElementById('customer-modal-backdrop')?.classList.contains('hidden');
        const searching = document.activeElement && document.activeElement.id === 'customers-search-input';
        if (window.location.hash.startsWith('#/admin/clientes') && modalHidden && !searching) {
          this.reload(true);
        }
      });
    }
    const syncBtn = document.getElementById('btn-sync-customers-crm');
    if (syncBtn) {
      syncBtn.addEventListener('click', async () => {
        syncBtn.disabled = true;
        const origHtml = syncBtn.innerHTML;
        syncBtn.innerHTML = `${adminIcon('refresh', 'w-3.5 h-3.5 text-neutral-500 animate-spin')}<span>Sincronizando...</span>`;
        if (store.isBackendMode) {
          await store.syncCustomersFromBackend();
        }
        toast.show({ title: "CRM actualizado", message: "Contactos sincronizados en tiempo real con HubSpot y MySQL.", type: "success" });
        this.reload(true);
        syncBtn.disabled = false;
        syncBtn.innerHTML = origHtml;
      });
    }
    const search = document.getElementById('customers-search-input');
    if (search) {
      search.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        this.reload(true);
      });
    }
    document.querySelectorAll('[data-customer-view]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-customer-view');
        const customers = store.getCustomers();
        const found = customers.find(c => c.id === id);
        if (found) this.openCustomerModal(found);
      });
    });
    const newBtn = document.getElementById('btn-new-customer');
    if (newBtn) {
      newBtn.addEventListener('click', () => {
        const name = prompt("Nombre completo del nuevo cliente:", "Ing. Javier Torres");
        if (name) {
          const comp = prompt("Empresa / Institución:", "Ingeniería & Proyectos Cía. Ltda.");
          const defaultEmail = name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12) + "@empresa.ec";
          const email = prompt("Correo electrónico (para sincronizar con HubSpot CRM):", defaultEmail);
          if (!email) return;
          const phone = prompt("Teléfono / WhatsApp:", "0998765432") || "";
          const newCust = {
            id: "CLI-" + Math.floor(100 + Math.random() * 900),
            name: name,
            company: comp || "Particular",
            email: email.trim().toLowerCase(),
            phone: phone.trim(),
            city: "Guayaquil",
            address: "Parque Industrial Inmaconsa",
            status: "Activo",
            type: "Cliente Corporativo",
            ordersCount: 0,
            totalSpent: 0,
            lastOrder: "-",
            quotesCount: 0,
            trainingsCount: 0,
            notes: "Cliente registrado desde consola administrativa."
          };
          store.saveCustomer(newCust);
          toast.show({ title: "Cliente agregado", message: `Se registró y envió a HubSpot CRM la cuenta de ${name}.`, type: "success" });
          this.reload(true);
        }
      });
      const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
      if (urlParams.get('action') === 'new') {
        window.history.replaceState(null, '', '#/admin/clientes');
        setTimeout(() => newBtn.click(), 50);
      }
    }
    const expBtn = document.getElementById('btn-export-customers');
    if (expBtn) {
      expBtn.addEventListener('click', () => {
        const list = store.getCustomers();
        store.downloadCsv(
          'clientes-onfire.csv',
          ['ID', 'Nombre', 'Empresa', 'Email', 'Teléfono', 'Ciudad', 'Pedidos', 'Total Facturado'],
          list.map(c => [c.id, c.name, c.company, c.email, c.phone, c.city, c.ordersCount || 0, c.totalSpent || 0])
        );
        toast.show({ title: "Contactos exportados", message: "Archivo clientes-onfire.csv descargado.", type: "success" });
      });
    }
  },
  openCustomerModal(c) {
    const backdrop = document.getElementById('customer-modal-backdrop');
    const container = document.getElementById('customer-modal-content');
    if (!backdrop || !container) return;
    container.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
        <div>
          <span class="text-blue-600 font-mono font-bold text-xs">ID: ${c.id}</span>
          <h3 class="text-base font-bold text-neutral-900">${c.name}</h3>
        </div>
        <button id="modal-cust-close" class="text-neutral-400 hover:text-neutral-900">✕</button>
      </div>
      <div class="p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 grid grid-cols-2 gap-3 text-xs">
        <div>
          <span class="text-neutral-400 block">Empresa:</span>
          <span class="text-neutral-900 font-bold">${c.company}</span>
        </div>
        <div>
          <span class="text-neutral-400 block">Ciudad:</span>
          <span class="text-neutral-900 font-semibold">${c.city}</span>
        </div>
        <div>
          <span class="text-neutral-400 block">Email:</span>
          <span class="text-neutral-900 font-semibold">${c.email}</span>
        </div>
        <div>
          <span class="text-neutral-400 block">Teléfono:</span>
          <span class="text-neutral-900 font-semibold">${c.phone}</span>
        </div>
      </div>
      <!-- Financial Summary -->
      <div class="grid grid-cols-3 gap-2 text-center text-xs">
        <div class="p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200">
          <span class="text-neutral-500 text-[10px] block">Pedidos</span>
          <span class="text-base font-bold text-neutral-900 tabular-nums">${c.ordersCount || 0}</span>
        </div>
        <div class="p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200">
          <span class="text-neutral-500 text-[10px] block">Cotizaciones</span>
          <span class="text-base font-bold text-neutral-900 tabular-nums">${c.quotesCount || 0}</span>
        </div>
        <div class="p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200">
          <span class="text-neutral-500 text-[10px] block">Total Invertido</span>
          <span class="text-base font-bold text-neutral-900 tabular-nums">$${(c.totalSpent || 0).toFixed(2)}</span>
        </div>
      </div>
      <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 text-xs">
        <span class="text-neutral-500 font-bold block mb-1">Notas Comerciales:</span>
        <p class="text-neutral-700 leading-relaxed">${c.notes || 'Sin observaciones registradas.'}</p>
      </div>
      <div class="pt-3 border-t border-neutral-100 flex items-center justify-between">
        <a href="https://wa.me/${c.phone.replace(/[^0-9]/g, '')}?text=Hola%20${encodeURIComponent(c.name)},%20te%20saludamos%20de%20OnFire%20Guayaquil" target="_blank" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-1.5">
          ${adminIcon('chat', 'w-3.5 h-3.5')}
          <span>Abrir WhatsApp</span>
        </a>
        <button id="modal-cust-done" class="px-4 py-1.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-800 text-xs font-semibold">
          Cerrar
        </button>
      </div>
    `;
    backdrop.classList.remove('hidden');
    const closeBtn = document.getElementById('modal-cust-close');
    const doneBtn = document.getElementById('modal-cust-done');
    if (closeBtn) closeBtn.addEventListener('click', () => backdrop.classList.add('hidden'));
    if (doneBtn) doneBtn.addEventListener('click', () => backdrop.classList.add('hidden'));
  },
  reload(skipSync = false) {
    this._skipNextSync = skipSync;
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = this.render();
      this.mount();
    }
  }
};
const adminInventoryView = {
  currentWarehouse: 'all',
  render() {
    const products = store.getProducts();
    const lowStock = products.filter(p => (p.stock || 20) <= 5);
    const totalUnits = products.reduce((acc, p) => {
      const s = p.stock !== undefined ? p.stock : 20;
      const gye = Math.ceil(s * 0.65);
      const daule = s - gye;
      return acc + (this.currentWarehouse === 'gye' ? gye : this.currentWarehouse === 'daule' ? daule : s);
    }, 0);
    const totalInventoryValue = products.reduce((acc, p) => {
      const s = p.stock !== undefined ? p.stock : 20;
      const gye = Math.ceil(s * 0.65);
      const daule = s - gye;
      const unitCount = this.currentWarehouse === 'gye' ? gye : this.currentWarehouse === 'daule' ? daule : s;
      return acc + (unitCount * (p.price != null ? p.price : 120));
    }, 0);
    const contentHtml = `
      <div class="space-y-6">
        <!-- Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Inventario y Bodegas</h1>
              <span class="px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-100 text-neutral-600 border border-neutral-200/80">
                Guayaquil &amp; Daule
              </span>
            </div>
            <p class="text-xs text-neutral-500">Control de existencias físicas para proyectos y reposición inmediata de equipamiento contra incendios.</p>
          </div>
          <div class="flex items-center gap-2">
            <button id="btn-sync-inventory" class="px-3.5 py-2 rounded-xl bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-200 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 shadow-xs">
              ${adminIcon('refresh', 'w-3.5 h-3.5 text-neutral-500')}
              <span>Sincronizar ERP</span>
            </button>
          </div>
        </div>
        <!-- KPI Strip -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">Unidades en Stock</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">${totalUnits} unidades</span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">Valoración de Inventario</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">$${totalInventoryValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">Alertas de Stock Bajo</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">${lowStock.length} productos</span>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
            <span class="text-neutral-500 font-semibold text-[11px] block">Centros Logísticos</span>
            <span class="text-lg font-black text-neutral-900 tabular-nums mt-0.5 block">2 Bodegas</span>
          </div>
        </div>
        <!-- Warehouse Tabs -->
        <div class="flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-2xl border border-neutral-200/80 text-xs w-fit shadow-xs">
          <button data-wh="all" class="wh-tab px-3.5 py-1.5 rounded-xl font-bold transition-all ${this.currentWarehouse === 'all' ? 'bg-neutral-900 text-white shadow-xs' : 'text-neutral-500 hover:text-neutral-900'}">
            Todas las Bodegas (${products.length})
          </button>
          <button data-wh="gye" class="wh-tab px-3.5 py-1.5 rounded-xl font-semibold inline-flex items-center gap-1.5 transition-all ${this.currentWarehouse === 'gye' ? 'bg-neutral-900 text-white shadow-xs' : 'text-neutral-500 hover:text-neutral-900'}">
            ${adminIcon('location', 'w-3.5 h-3.5')}
            <span>Bodega Matriz Guayaquil</span>
          </button>
          <button data-wh="daule" class="wh-tab px-3.5 py-1.5 rounded-xl font-semibold inline-flex items-center gap-1.5 transition-all ${this.currentWarehouse === 'daule' ? 'bg-neutral-900 text-white shadow-xs' : 'text-neutral-500 hover:text-neutral-900'}">
            ${adminIcon('location', 'w-3.5 h-3.5')}
            <span>Bodega Parque Logístico Daule</span>
          </button>
        </div>
        <!-- Inventory Table -->
        <div class="bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-[#f8fafc] text-neutral-500 uppercase text-[10px] font-bold tracking-wider border-b border-neutral-200">
                <tr>
                  <th class="px-4 py-3.5">SKU</th>
                  <th class="px-4 py-3.5">Producto</th>
                  <th class="px-4 py-3.5">Marca</th>
                  ${this.currentWarehouse !== 'daule' ? '<th class="px-4 py-3.5">Bodega Guayaquil</th>' : ''}
                  ${this.currentWarehouse !== 'gye' ? '<th class="px-4 py-3.5">Bodega Daule</th>' : ''}
                  <th class="px-4 py-3.5">Stock ${this.currentWarehouse === 'gye' ? 'Guayaquil' : this.currentWarehouse === 'daule' ? 'Daule' : 'Total'}</th>
                  <th class="px-4 py-3.5">Mínimo Req.</th>
                  <th class="px-4 py-3.5 text-right">Ajuste Rápido</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-100">
                ${products.map(p => {
                  const stockTotal = p.stock !== undefined ? p.stock : 20;
                  const gyeStock = Math.ceil(stockTotal * 0.65);
                  const dauleStock = stockTotal - gyeStock;
                  const activeStock = this.currentWarehouse === 'gye' ? gyeStock : this.currentWarehouse === 'daule' ? dauleStock : stockTotal;
                  return `
                    <tr class="hover:bg-[#f8fafc] transition-colors">
                      <td class="px-4 py-3 font-mono font-bold text-neutral-700">
                        ${store.escapeHtml(p.sku || p.id)}
                      </td>
                      <td class="px-4 py-3">
                        <span class="font-bold text-neutral-900 block">${store.escapeHtml(p.name)}</span>
                        <span class="text-[10px] text-neutral-500">${store.escapeHtml(p.categoryName || p.category)}</span>
                      </td>
                      <td class="px-4 py-3 font-bold text-neutral-700">
                        ${store.escapeHtml(p.brand)}
                      </td>
                      ${this.currentWarehouse !== 'daule' ? `<td class="px-4 py-3 font-mono text-neutral-700">${gyeStock} un.</td>` : ''}
                      ${this.currentWarehouse !== 'gye' ? `<td class="px-4 py-3 font-mono text-neutral-700">${dauleStock} un.</td>` : ''}
                      <td class="px-4 py-3 font-mono font-black ${activeStock <= 5 ? 'text-amber-600' : 'text-emerald-600'}">
                        ${activeStock} un.
                      </td>
                      <td class="px-4 py-3 font-mono text-neutral-400">
                        5 un.
                      </td>
                      <td class="px-4 py-3 text-right">
                        <div class="flex items-center justify-end gap-1">
                          <button data-adjust-stock="${p.id}" data-change="-5" class="px-2 py-1 rounded bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 font-mono text-xs" title="Restar 5 unidades">
                            -5
                          </button>
                          <button data-adjust-stock="${p.id}" data-change="+10" class="px-2 py-1 rounded bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white font-mono text-xs transition-colors" title="Sumar 10 unidades">
                            +10
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    return adminLayout.render(contentHtml, 'inventario');
  },
  mount() {
    adminLayout.mount();
    document.querySelectorAll('.wh-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        this.currentWarehouse = btn.getAttribute('data-wh');
        this.reload();
      });
    });
    document.querySelectorAll('[data-adjust-stock]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-adjust-stock');
        const change = parseInt(btn.getAttribute('data-change'), 10);
        const products = store.getProducts();
        const p = products.find(item => item.id === id);
        if (p) {
          const current = p.stock !== undefined ? p.stock : 20;
          const updated = Math.max(0, current + change);
          store.saveProduct({ ...p, stock: updated });
          toast.show({
            title: "Stock ajustado",
            message: `${p.name}: nuevo stock = ${updated} un.`,
            type: "info"
          });
          this.reload();
        }
      });
    });
    const syncBtn = document.getElementById('btn-sync-inventory');
    if (syncBtn) {
      syncBtn.addEventListener('click', () => {
        toast.show({
          title: "Sincronización de Bodegas",
          message: "Inventario conciliado con bodegas físicas en Guayaquil.",
          type: "success"
        });
      });
    }
  },
  reload() {
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = this.render();
      this.mount();
    }
  }
};
const adminTrainingsView = {
  render() {
    const trainings = store.getTrainings();
    const contentHtml = `
      <div class="space-y-6">
        <!-- Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Capacitaciones y Certificaciones</h1>
              <span class="px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-100 text-neutral-600 border border-neutral-200/80">
                Academia OnFire
              </span>
            </div>
            <p class="text-xs text-neutral-500">Jornadas técnicas presenciales en Guayaquil y talleres online para ingenieros e instaladores.</p>
          </div>
          <div class="flex items-center gap-2">
            <button id="btn-new-training" class="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-xs shadow-sm">
              + Nueva Jornada
            </button>
          </div>
        </div>
        <!-- Trainings Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${trainings.map(t => {
            const enrolledCount = Number(t.enrolled) || 0;
            const capacityCount = Number(t.capacity) || 25;
            const priceLabel = Number(t.price) > 0 ? `$${Number(t.price).toFixed(2)} USD` : (t.cost || 'Gratuito');
            return `
              <div class="rounded-2xl bg-white border border-neutral-200/80 p-5 space-y-4 shadow-xs flex flex-col justify-between">
                <div class="space-y-3">
                  <div class="flex items-center justify-between">
                    <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#f4f5f7] text-neutral-700 border border-neutral-200">
                      ${store.escapeHtml(t.modality || 'Presencial Guayaquil')}
                    </span>
                    <span class="text-xs font-mono font-bold text-emerald-600">${store.escapeHtml(priceLabel)}</span>
                  </div>
                  <h3 class="text-sm font-bold text-neutral-900 leading-snug">${store.escapeHtml(t.title)}</h3>
                  <p class="text-xs text-neutral-500 line-clamp-2">${store.escapeHtml(t.summary || t.description || t.targetAudience || 'Formación técnica especializada para profesionales.')}</p>
                </div>
                <div class="pt-3 border-t border-neutral-100 space-y-2 text-xs">
                  <div class="flex justify-between text-neutral-500">
                    <span>Fecha:</span>
                    <span class="text-neutral-900 font-medium">${store.escapeHtml(t.date || 'Próxima convocatoria')}</span>
                  </div>
                  <div class="flex justify-between text-neutral-500">
                    <span>Cupos Ocupados:</span>
                    <span class="text-neutral-900 font-mono font-bold">${enrolledCount} / ${capacityCount} participantes</span>
                  </div>
                  <div class="flex items-center gap-2 pt-2">
                    <button data-view-attendees="${store.escapeHtml(t.id)}" class="flex-1 py-1.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-800 hover:text-white text-xs font-semibold transition-colors">
                      Ver Inscritos (${enrolledCount})
                    </button>
                    <button data-edit-training="${store.escapeHtml(t.id)}" class="p-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700" title="Editar">
                      ${adminIcon('edit', 'w-3.5 h-3.5')}
                    </button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        <!-- Training Modal Backdrop -->
        <div id="training-modal-backdrop" class="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 hidden">
          <div id="training-modal-content" class="w-full max-w-lg rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto text-neutral-900">
            <!-- Modal Content -->
          </div>
        </div>
      </div>
    `;
    return adminLayout.render(contentHtml, 'capacitaciones');
  },
  mount() {
    adminLayout.mount();
    document.querySelectorAll('[data-view-attendees]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-view-attendees');
        this.openAttendeesModal(id);
      });
    });
    document.querySelectorAll('[data-edit-training]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-edit-training');
        const tr = store.getTrainings().find(item => item.id === id);
        if (!tr) return;
        const newTitle = prompt('Título de la capacitación:', tr.title);
        if (newTitle === null) return;
        const newDate = prompt('Fecha / Convocatoria:', tr.date || 'Próximamente');
        if (newDate === null) return;
        store.saveTraining({ ...tr, title: newTitle.trim() || tr.title, date: newDate.trim() || tr.date });
        toast.show({ title: "Capacitación actualizada", message: "Los cambios fueron guardados.", type: "success" });
        this.reload();
      });
    });
    const newBtn = document.getElementById('btn-new-training');
    if (newBtn) {
      newBtn.addEventListener('click', () => {
        const title = prompt("Título del curso o taller:", "Certificación Técnica en Detección Analógica Detnov CAD-150");
        if (title) {
          const newT = {
            id: 'cap-' + Date.now(),
            title: title,
            date: "15 de Noviembre, 2026",
            modality: "Presencial Guayaquil",
            price: 0,
            capacity: 25,
            enrolled: 0,
            status: "Inscripciones Abiertas",
            statusType: "open",
            targetAudience: "Ingenieros e integradores de sistemas."
          };
          store.saveTraining(newT);
          toast.show({ title: "Capacitación creada", message: `Se agendó '${title}'.`, type: "success" });
          this.reload();
        }
      });
      const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
      if (urlParams.get('action') === 'new') {
        window.history.replaceState(null, '', '#/admin/capacitaciones');
        setTimeout(() => newBtn.click(), 50);
      }
    }
  },
  async openAttendeesModal(trainingId) {
    const backdrop = document.getElementById('training-modal-backdrop');
    const container = document.getElementById('training-modal-content');
    if (!backdrop || !container) return;
    let attendees = [];
    if (store.isBackendMode) {
      try {
        attendees = await store.getTrainingRegistrations(trainingId);
      } catch (err) {
        attendees = [];
      }
    }
    container.innerHTML = `
      <div class="flex items-center justify-between pb-3 border-b border-neutral-100">
        <div>
          <span class="text-amber-600 font-mono text-[10px] font-bold">Listado Oficial de Asistentes</span>
          <h3 class="text-sm font-bold text-neutral-900">Inscripciones Registradas (${attendees.length})</h3>
        </div>
        <button id="modal-train-close" class="text-neutral-400 hover:text-neutral-900">✕</button>
      </div>
      <div class="space-y-2 max-h-60 overflow-y-auto text-xs">
        ${attendees.length > 0 ? attendees.map(a => `
          <div class="p-2.5 rounded-xl bg-[#f8fafc] border border-neutral-200 flex items-center justify-between gap-2">
            <div>
              <span class="font-bold text-neutral-900 block">${store.escapeHtml(a.name)}</span>
              <span class="text-[10px] text-neutral-500">${store.escapeHtml(a.company)} · ${store.escapeHtml(a.email)} · ${store.escapeHtml(a.phone)}</span>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex-shrink-0">
              Confirmado
            </span>
          </div>
        `).join('') : `
          <div class="p-8 rounded-xl bg-[#f8fafc] border border-dashed border-neutral-200 text-center text-neutral-400">
            No hay participantes inscritos en esta jornada todavía.
          </div>
        `}
      </div>
      <div class="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs">
        <button id="btn-export-attendees" class="px-3 py-1.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 font-semibold inline-flex items-center gap-1.5">
          ${adminIcon('download', 'w-3.5 h-3.5')}
          <span>Exportar Asistencia (CSV)</span>
        </button>
        <button id="modal-train-done" class="px-4 py-1.5 rounded-xl bg-red-600 text-white font-bold">
          Cerrar
        </button>
      </div>
    `;
    backdrop.classList.remove('hidden');
    const closeBtn = document.getElementById('modal-train-close');
    const doneBtn = document.getElementById('modal-train-done');
    const expBtn = document.getElementById('btn-export-attendees');
    if (closeBtn) closeBtn.addEventListener('click', () => backdrop.classList.add('hidden'));
    if (doneBtn) doneBtn.addEventListener('click', () => backdrop.classList.add('hidden'));
    if (expBtn) expBtn.addEventListener('click', () => {
      store.downloadCsv(
        `asistentes-${trainingId}.csv`,
        ['Nombre', 'Empresa', 'Cargo', 'Email', 'Teléfono', 'Fecha'],
        attendees.map(a => [a.name, a.company, a.role || '', a.email, a.phone, a.date])
      );
      toast.show({ title: "Asistencia descargada", message: "Archivo CSV exportado correctamente.", type: "success" });
    });
  },
  reload() {
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = this.render();
      this.mount();
    }
  }
};
const adminIntegrationsView = {
  render() {
    const quotesCount = store.getQuotes().length;
    const contentHtml = `
      <div class="space-y-6">
        <!-- Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Integraciones &amp; Conectividad</h1>
              <span class="px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-100 text-neutral-600 border border-neutral-200/80">
                5 servicios
              </span>
            </div>
            <p class="text-xs text-neutral-500">APIs externas, sincronización automática de oportunidades comerciales y facturación tributaria.</p>
          </div>
          <button id="btn-sync-all-integrations" class="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-semibold text-xs shadow-xs inline-flex items-center gap-2 transition-colors">
            ${adminIcon('refresh', 'w-3.5 h-3.5')}
            <span>Sincronizar Todo</span>
          </button>
        </div>
        <!-- Integrations Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- 1. HUBSPOT CRM -->
          <div class="rounded-2xl bg-white border border-neutral-200/80 p-5 space-y-4 shadow-xs">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 border border-orange-100 flex items-center justify-center shrink-0">
                  ${adminIcon('integrations', 'w-5 h-5')}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2 flex-wrap">
                    HubSpot CRM
                    <span id="hubspot-status-badge" class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-neutral-100 text-neutral-600 border border-neutral-200">
                      ${store.isBackendMode ? 'Verificando...' : 'Modo Demo'}
                    </span>
                  </h3>
                  <p class="text-[11px] text-neutral-500">Sincronización real de Contactos, Leads y Negocios (Deals)</p>
                </div>
              </div>
              <button type="button" id="btn-toggle-hubspot-cfg" class="px-2.5 py-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 text-[11px] font-semibold transition-colors inline-flex items-center gap-1.5 shrink-0">
                ${adminIcon('settings', 'w-3.5 h-3.5 text-neutral-500')}
                <span>Configurar</span>
              </button>
            </div>
            <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-2 text-xs">
              <div class="flex justify-between text-neutral-500">
                <span>Estado de API:</span>
                <span id="hubspot-api-status" class="text-neutral-700 font-semibold">${store.isBackendMode ? 'Consultando...' : 'Simulado (localStorage)'}</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Portal HubSpot ID:</span>
                <span id="hubspot-portal-label" class="text-neutral-900 font-mono font-medium">52411473</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Token Privado:</span>
                <span id="hubspot-token-preview" class="text-neutral-700 font-mono text-[11px]">No configurado</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Última Sincronización:</span>
                <span id="hubspot-last-sync" class="text-neutral-700 font-mono">—</span>
              </div>
            </div>
            <!-- Panel de configuración Token HubSpot -->
            <form id="hubspot-config-form" class="hidden p-3.5 rounded-xl bg-orange-50/60 border border-orange-200/80 space-y-3">
              <div class="text-[11px] text-neutral-700 leading-relaxed">
                Crea una <strong>Aplicación Privada</strong> en HubSpot (<em>Configuración → Integraciones → Aplicaciones privadas</em>) con permisos de <code>contacts</code> y <code>deals</code> (lectura/escritura) y pega aquí tu Access Token:
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div class="sm:col-span-2">
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Access Token (App Privada)</label>
                  <input type="password" id="hubspot-token-input" placeholder="pat-na1-xxxxxxxx-xxxx-..." class="w-full px-3 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-orange-500" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Portal ID</label>
                  <input type="text" id="hubspot-portal-input" value="52411473" placeholder="52411473" class="w-full px-3 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-orange-500" />
                </div>
              </div>
              <div class="flex items-center justify-end gap-2">
                <button type="submit" id="btn-save-hubspot" class="px-3.5 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition-colors">
                  Guardar y Probar Conexión
                </button>
              </div>
            </form>
            <!-- HubSpot Sync Action & Live Terminal Output -->
            <div class="space-y-2">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <button id="btn-sync-hubspot" class="px-3.5 py-1.5 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-semibold text-xs inline-flex items-center gap-1.5 transition-colors">
                  ${adminIcon('refresh', 'w-3.5 h-3.5')}
                  <span>Sincronizar Ahora con HubSpot</span>
                </button>
                <span class="text-[10px] text-neutral-500">${quotesCount} cotizaciones registradas</span>
              </div>
              <!-- Terminal Log (Kept dark console for high contrast) -->
              <div id="hubspot-log-box" class="p-3 rounded-xl bg-neutral-950 border border-neutral-800 font-mono text-[11px] text-neutral-400 space-y-1 max-h-36 overflow-y-auto hidden">
              </div>
            </div>
          </div>
          <!-- 2. WHATSAPP BUSINESS CLOUD API -->
          <div class="rounded-2xl bg-white border border-neutral-200/80 p-5 space-y-4 shadow-xs">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center shrink-0">
                  ${adminIcon('chat', 'w-5 h-5')}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2 flex-wrap">
                    WhatsApp Business API
                    <span id="wa-status-badge" class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-neutral-100 text-neutral-600 border border-neutral-200">
                      ${store.isBackendMode ? 'Verificando...' : 'Modo Demo'}
                    </span>
                  </h3>
                  <p id="wa-display-phone" class="text-[11px] text-neutral-500">Línea Oficial: +593 98 992 1290</p>
                </div>
              </div>
              <button type="button" id="btn-toggle-wa-cfg" class="px-2.5 py-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 text-[11px] font-semibold transition-colors inline-flex items-center gap-1.5 shrink-0">
                ${adminIcon('settings', 'w-3.5 h-3.5 text-neutral-500')}
                <span>Configurar</span>
              </button>
            </div>
            <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-2 text-xs">
              <div class="flex justify-between items-center gap-2 text-neutral-500">
                <span class="shrink-0">Estado Meta Cloud:</span>
                <span id="wa-api-status" class="text-neutral-700 font-semibold truncate">${store.isBackendMode ? 'Consultando...' : 'Solo enlace wa.me'}</span>
              </div>
              <div class="flex justify-between items-center gap-2 text-neutral-500">
                <span class="shrink-0">Webhook URL:</span>
                <div class="flex items-center gap-1.5 min-w-0">
                  <span id="wa-webhook-url" class="text-neutral-700 font-mono text-[11px] truncate">https://onfireprotect.com/api/whatsapp_webhook.php</span>
                  <button type="button" id="btn-copy-wa-webhook" class="p-1 rounded bg-neutral-200 hover:bg-neutral-300 text-neutral-700 shrink-0" title="Copiar Webhook URL">${adminIcon('copy', 'w-3 h-3')}</button>
                </div>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Verify Token:</span>
                <span id="wa-verify-preview" class="text-neutral-800 font-mono text-[11px]">onfire-wa-verify-2026</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Plantilla / Calidad:</span>
                <span id="wa-template-quality" class="text-neutral-700 font-mono text-[11px]">hello_world · Pendiente</span>
              </div>
            </div>
            <!-- Formulario configuración Meta Cloud API -->
            <form id="wa-config-form" class="hidden p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200/80 space-y-2.5">
              <div class="text-[11px] text-neutral-700 leading-relaxed">
                Ingresa las credenciales de tu app en <strong>developers.facebook.com → WhatsApp → Configuración de la API</strong>:
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Phone Number ID</label>
                  <input type="text" id="wa-phone-id-input" placeholder="123456789012345" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-emerald-500" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">WABA ID (Opcional)</label>
                  <input type="text" id="wa-waba-id-input" placeholder="987654321098765" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-emerald-500" />
                </div>
              </div>
              <div>
                <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Access Token (Meta Cloud API)</label>
                <input type="password" id="wa-token-input" placeholder="EAAG..." class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-emerald-500" />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Verify Token</label>
                  <input type="text" id="wa-verify-input" value="onfire-wa-verify-2026" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-emerald-500" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Plantilla</label>
                  <input type="text" id="wa-template-input" value="hello_world" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-emerald-500" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Idioma</label>
                  <input type="text" id="wa-lang-input" value="en_US" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-emerald-500" />
                </div>
              </div>
              <div>
                <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Teléfono Admin para Alertas (Opcional)</label>
                <input type="text" id="wa-admin-phone-input" placeholder="+593989921290" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-emerald-500" />
              </div>
              <div class="flex justify-end pt-1">
                <button type="submit" id="btn-save-wa" class="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors">
                  Guardar y Probar Meta API
                </button>
              </div>
            </form>
            <!-- Prueba real de envío Meta API + acceso rápido wa.me -->
            <div class="space-y-2">
              <div class="flex items-center gap-2 flex-wrap">
                <input type="text" id="wa-test-phone-input" placeholder="Destino ej: +593991234567" class="flex-1 min-w-[150px] px-3 py-1.5 rounded-xl bg-[#f4f5f7] border border-neutral-200 text-xs font-mono text-neutral-900 focus:outline-none focus:border-emerald-500" />
                <button type="button" id="btn-send-wa-api" class="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs inline-flex items-center gap-1.5 transition-colors">
                  ${adminIcon('send', 'w-3.5 h-3.5')}
                  <span>Enviar Prueba API</span>
                </button>
                <button type="button" id="btn-test-whatsapp" class="px-3 py-1.5 rounded-xl bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-700 hover:text-white text-xs font-semibold transition-colors" title="Abrir chat wa.me">
                  wa.me ↗
                </button>
              </div>
              <div id="wa-log-box" class="p-3 rounded-xl bg-neutral-950 border border-neutral-800 font-mono text-[11px] text-neutral-400 space-y-1 max-h-32 overflow-y-auto hidden"></div>
            </div>
          </div>
          <!-- 3. SRI FACTURACIÓN ELECTRÓNICA ECUADOR -->
          <div class="rounded-2xl bg-white border border-neutral-200/80 p-5 space-y-4 shadow-xs">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shrink-0">
                  ${adminIcon('building', 'w-5 h-5')}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2 flex-wrap">
                    SRI Facturación Electrónica
                    <span id="sri-env-badge" class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                      ${store.isBackendMode ? 'Verificando...' : 'Ambiente Pruebas'}
                    </span>
                  </h3>
                  <p id="sri-company-subtitle" class="text-[11px] text-neutral-500">RUC: 0992345678001 · Guayaquil, Ecuador</p>
                </div>
              </div>
              <button type="button" id="btn-toggle-sri-cfg" class="px-2.5 py-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 text-[11px] font-semibold transition-colors inline-flex items-center gap-1.5 shrink-0">
                ${adminIcon('settings', 'w-3.5 h-3.5 text-neutral-500')}
                <span>Configurar</span>
              </button>
            </div>
            <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-2 text-xs">
              <div class="flex justify-between text-neutral-500">
                <span>Web Services SRI:</span>
                <span id="sri-ws-status" class="text-neutral-700 font-semibold">${store.isBackendMode ? 'Consultando...' : 'celcer.sri.gob.ec'}</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Serie / Punto Emisión:</span>
                <span id="sri-series-label" class="text-neutral-900 font-mono font-medium">001-001 · IVA 15%</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Firma Electrónica:</span>
                <span id="sri-signature-label" class="text-emerald-600 font-semibold">Security Data (Válida hasta 2028)</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Última Verificación:</span>
                <span id="sri-last-check" class="text-neutral-700 font-mono">—</span>
              </div>
            </div>
            <!-- Panel configuración SRI -->
            <form id="sri-config-form" class="hidden p-3.5 rounded-xl bg-blue-50/60 border border-blue-200/80 space-y-2.5">
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Ambiente SRI</label>
                  <select id="sri-env-input" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs text-neutral-900 focus:outline-none focus:border-blue-500">
                    <option value="1">1 - Pruebas (celcer)</option>
                    <option value="2">2 - Producción (cel)</option>
                  </select>
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Establecimiento</label>
                  <input type="text" id="sri-estab-input" maxlength="3" value="001" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Punto Emisión</label>
                  <input type="text" id="sri-pto-input" maxlength="3" value="001" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900" />
                </div>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Contabilidad</label>
                  <select id="sri-acc-input" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs text-neutral-900">
                    <option value="SI">SI - Obligado</option>
                    <option value="NO">NO</option>
                  </select>
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Entidad Firma</label>
                  <input type="text" id="sri-provider-input" value="Security Data" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs text-neutral-900" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Vigencia</label>
                  <input type="text" id="sri-expiry-input" value="2028" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900" />
                </div>
              </div>
              <div class="flex items-center justify-between gap-2 pt-1">
                <a href="#/admin/configuracion" class="text-[11px] font-semibold text-blue-700 hover:underline">Editar RUC y Razón Social →</a>
                <button type="submit" id="btn-save-sri" class="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors">
                  Guardar y Probar SRI
                </button>
              </div>
            </form>
            <div class="space-y-2">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <button id="btn-check-sri" class="px-3.5 py-1.5 rounded-xl bg-neutral-900 hover:bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors">
                  ${adminIcon('building', 'w-3.5 h-3.5')}
                  <span>Verificar Conexión SRI</span>
                </button>
                <a href="#/admin/pedidos" class="text-[11px] font-semibold text-neutral-500 hover:text-neutral-900">Ver RIDE / XML en Pedidos →</a>
              </div>
              <div id="sri-log-box" class="p-3 rounded-xl bg-neutral-950 border border-neutral-800 font-mono text-[11px] text-neutral-400 space-y-1 max-h-28 overflow-y-auto hidden"></div>
            </div>
          </div>
          <!-- 4. PASARELA DE PAGOS PAYPHONE -->
          <div class="rounded-2xl bg-white border border-neutral-200/80 p-5 space-y-4 shadow-xs">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-red-50 text-red-600 border border-red-100 flex items-center justify-center shrink-0">
                  ${adminIcon('credit-card', 'w-5 h-5')}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2 flex-wrap">
                    PayPhone &amp; Tarjetas
                    <span id="pp-status-badge" class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-neutral-100 text-neutral-600 border border-neutral-200">
                      ${store.isBackendMode ? 'Verificando...' : 'Modo Demo'}
                    </span>
                  </h3>
                  <p class="text-[11px] text-neutral-500">Visa, Mastercard, Diners, Discover (USD)</p>
                </div>
              </div>
              <button type="button" id="btn-toggle-pp-cfg" class="px-2.5 py-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 text-[11px] font-semibold transition-colors inline-flex items-center gap-1.5 shrink-0">
                ${adminIcon('settings', 'w-3.5 h-3.5 text-neutral-500')}
                <span>Configurar</span>
              </button>
            </div>
            <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 space-y-2 text-xs">
              <div class="flex justify-between text-neutral-500">
                <span>Estado de API:</span>
                <span id="pp-api-status" class="text-neutral-700 font-semibold">${store.isBackendMode ? 'Consultando...' : 'Pago simulado local'}</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Modo de Operación:</span>
                <span id="pp-mode-label" class="text-neutral-900 font-medium">Sandbox / Pruebas</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Store ID / Token:</span>
                <span id="pp-store-preview" class="text-neutral-700 font-mono text-[11px]">Sin configurar</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Cuenta Acreditación:</span>
                <span class="text-neutral-700 font-medium">Configurada en PayPhone</span>
              </div>
            </div>
            <!-- Panel configuración PayPhone -->
            <form id="pp-config-form" class="hidden p-3.5 rounded-xl bg-red-50/60 border border-red-200/80 space-y-2.5">
              <div class="text-[11px] text-neutral-700 leading-relaxed">
                Obtén tu <strong>Token</strong> y <strong>Store ID</strong> en <em>developer.payphone.app</em> para cobrar con tarjeta en el Checkout:
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div class="sm:col-span-2">
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Bearer Token PayPhone</label>
                  <input type="password" id="pp-token-input" placeholder="eyJhbGciOi..." class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-red-500" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Store ID</label>
                  <input type="text" id="pp-store-input" placeholder="Ej. 123456" class="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-red-500" />
                </div>
              </div>
              <div class="flex items-center justify-between gap-2 pt-1">
                <select id="pp-mode-input" class="px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs text-neutral-900">
                  <option value="sandbox">Modo Pruebas (Sandbox)</option>
                  <option value="production">Modo Producción</option>
                </select>
                <button type="submit" id="btn-save-pp" class="px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors">
                  Guardar y Probar Token
                </button>
              </div>
            </form>
            <div class="space-y-2">
              <button id="btn-test-payphone" class="px-3.5 py-1.5 rounded-xl bg-neutral-900 hover:bg-red-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors">
                ${adminIcon('credit-card', 'w-3.5 h-3.5')}
                <span>Comprobar Token PayPhone</span>
              </button>
              <div id="pp-log-box" class="p-3 rounded-xl bg-neutral-950 border border-neutral-800 font-mono text-[11px] text-neutral-400 space-y-1 max-h-28 overflow-y-auto hidden"></div>
            </div>
          </div>
          <!-- 5. GOOGLE CLOUD SUITE (OAuth + Gemini IA + GA4 + Maps) -->
          <div class="rounded-2xl bg-white border border-neutral-200/80 p-5 space-y-4 shadow-xs md:col-span-2">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center justify-center shrink-0">
                  <svg class="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/>
                    <path fill="#34A853" d="M12 24c3.3 0 6.07-1.09 8.09-2.96l-3.88-3.05c-1.09.73-2.49 1.16-4.21 1.16-3.23 0-5.97-2.18-6.95-5.12H1.04v3.14C3.05 21.17 7.21 24 12 24Z"/>
                    <path fill="#FBBC05" d="M5.05 14.03c-.25-.73-.39-1.51-.39-2.31s.14-1.58.39-2.31V6.27H1.04A11.97 11.97 0 0 0 0 11.72c0 1.94.46 3.77 1.04 5.45l4.01-3.14Z"/>
                    <path fill="#EA4335" d="M12 4.75c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.06 1.19 15.3 0 12 0 7.21 0 3.05 2.83 1.04 6.27l4.01 3.14C6.03 6.93 8.77 4.75 12 4.75Z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2 flex-wrap">
                    Google Cloud Suite · OnFire Protect
                    <span id="google-status-badge" class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-neutral-100 text-neutral-600 border border-neutral-200">
                      ${store.isBackendMode ? 'Verificando...' : 'Modo Demo'}
                    </span>
                  </h3>
                  <p class="text-[11px] text-neutral-500">Google Sign-In OAuth, Asesor Técnico Gemini IA, Google Analytics 4 y Maps Places</p>
                </div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <button type="button" id="btn-test-gemini" class="px-2.5 py-1.5 rounded-lg bg-neutral-900 hover:bg-red-600 text-white text-[11px] font-semibold transition-colors inline-flex items-center gap-1">
                  <span>Probar Gemini IA</span>
                </button>
                <button type="button" id="btn-toggle-google-cfg" class="px-2.5 py-1.5 rounded-lg bg-[#f4f5f7] hover:bg-neutral-200 text-neutral-700 text-[11px] font-semibold transition-colors inline-flex items-center gap-1.5">
                  ${adminIcon('settings', 'w-3.5 h-3.5 text-neutral-500')}
                  <span>Configurar</span>
                </button>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 text-xs">
              <div>
                <span class="text-neutral-500 block text-[11px]">Google Sign-In:</span>
                <span id="google-api-status" class="text-neutral-900 font-semibold">${store.isBackendMode ? 'Consultando...' : 'Demo Local'}</span>
                <span id="google-clientid-preview" class="text-neutral-500 font-mono text-[10px] block truncate">Sin configurar</span>
              </div>
              <div>
                <span class="text-neutral-500 block text-[11px]">Gemini IA (3.5 Flash Lite):</span>
                <span id="google-gemini-status" class="text-neutral-900 font-semibold">Respaldo Catálogo</span>
                <span id="google-gemini-preview" class="text-neutral-500 font-mono text-[10px] block truncate">Sin API Key</span>
              </div>
              <div>
                <span class="text-neutral-500 block text-[11px]">Google Analytics 4:</span>
                <span id="google-ga4-status" class="text-neutral-900 font-semibold">Opcional</span>
                <span id="google-ga4-preview" class="text-neutral-500 font-mono text-[10px] block truncate">Sin Measurement ID</span>
              </div>
              <div>
                <span class="text-neutral-500 block text-[11px]">Mapa + Direcciones EC:</span>
                <span id="google-maps-status" class="text-emerald-600 font-semibold">● Activo (Gratuito)</span>
                <span id="google-maps-preview" class="text-neutral-500 font-mono text-[10px] block truncate" title="Origen OAuth autorizado">Origen: <span id="google-origin-label">https://onfireprotect.com</span></span>
              </div>
            </div>
            <form id="google-config-form" autocomplete="off" class="hidden p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-3">
              <div class="text-[11px] text-neutral-600 leading-relaxed">
                Todo pertenece a tu proyecto <strong>OnFire Protect</strong> en Google Cloud Console (Origen autorizado: <code class="px-1 py-0.5 rounded bg-white border border-neutral-200 font-mono text-[10px]" id="google-origin-hint">https://onfireprotect.com</code>). Deja un campo secreto vacío si no deseas sobrescribirlo.
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Google Sign-In OAuth Client ID</label>
                  <input type="text" id="google-clientid-input" autocomplete="off" placeholder="1234567890-xxxxxxxx.apps.googleusercontent.com" class="w-full px-3 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-red-500" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Google Analytics 4 (Measurement ID)</label>
                  <input type="text" id="google-ga4-input" autocomplete="off" placeholder="G-XXXXXXXXXX" class="w-full px-3 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-red-500" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Gemini API Key (Para Asesor Técnico IA)</label>
                  <input type="password" id="google-gemini-input" autocomplete="new-password" placeholder="AQ.Ab8... / AIzaSy..." class="w-full px-3 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-red-500" />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase text-neutral-600 mb-1">Google Maps Key (Opcional · Ya usa EC gratuito)</label>
                  <input type="password" id="google-maps-input" autocomplete="new-password" placeholder="Opcional (ya tiene autocompletado gratis)" class="w-full px-3 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:border-red-500" />
                </div>
              </div>
              <div class="flex justify-end">
                <button type="submit" id="btn-save-google" class="px-4 py-2 rounded-lg bg-neutral-900 hover:bg-red-600 text-white text-xs font-bold transition-colors shrink-0">
                  Guardar Configuración Google
                </button>
              </div>
            </form>
            <div id="google-log-box" class="p-3 rounded-xl bg-neutral-950 border border-neutral-800 font-mono text-[11px] text-neutral-400 space-y-1 max-h-24 overflow-y-auto hidden"></div>
          </div>
        </div>
      </div>
    `;
    return adminLayout.render(contentHtml, 'integraciones');
  },
  mount() {
    adminLayout.mount();
    const statusBadge = document.getElementById('hubspot-status-badge');
    const apiStatusEl = document.getElementById('hubspot-api-status');
    const portalLabelEl = document.getElementById('hubspot-portal-label');
    const tokenPreviewEl = document.getElementById('hubspot-token-preview');
    const lastSyncEl = document.getElementById('hubspot-last-sync');
    const toggleCfgBtn = document.getElementById('btn-toggle-hubspot-cfg');
    const cfgForm = document.getElementById('hubspot-config-form');
    const tokenInput = document.getElementById('hubspot-token-input');
    const portalInput = document.getElementById('hubspot-portal-input');
    const saveHubspotBtn = document.getElementById('btn-save-hubspot');
    const syncHubspotBtn = document.getElementById('btn-sync-hubspot');
    const logBox = document.getElementById('hubspot-log-box');
    const escapeHtml = (str) => String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    const applyHubspotStatus = (st) => {
      if (!st) return;
      if (portalLabelEl && st.portalId) portalLabelEl.textContent = st.portalId;
      if (portalInput && st.portalId) portalInput.value = st.portalId;
      if (tokenPreviewEl) tokenPreviewEl.textContent = st.configured ? (st.tokenPreview || 'Configurado') : 'Sin configurar';
      if (lastSyncEl) lastSyncEl.textContent = st.lastSync || 'Nunca';
      if (statusBadge && apiStatusEl) {
        if (st.connected) {
          statusBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200';
          statusBadge.textContent = 'Conectado';
          apiStatusEl.className = 'text-emerald-600 font-semibold';
          apiStatusEl.textContent = `● ${st.apiStatus} (Latencia ${st.latencyMs}ms)`;
        } else if (!st.configured) {
          statusBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-200';
          statusBadge.textContent = 'Falta Token';
          apiStatusEl.className = 'text-amber-600 font-semibold';
          apiStatusEl.textContent = 'Pendiente configurar token';
          if (cfgForm) cfgForm.classList.remove('hidden');
        } else {
          statusBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-red-50 text-red-700 border border-red-200';
          statusBadge.textContent = 'Error';
          apiStatusEl.className = 'text-red-600 font-semibold';
          apiStatusEl.textContent = st.error || st.apiStatus || 'Error de conexión';
        }
      }
    };
    if (toggleCfgBtn && cfgForm) {
      toggleCfgBtn.addEventListener('click', () => {
        cfgForm.classList.toggle('hidden');
      });
    }
    if (store.isBackendMode) {
      apiClient.get('hubspot.php?action=status')
        .then(applyHubspotStatus)
        .catch(() => {
          if (apiStatusEl) apiStatusEl.textContent = 'No disponible';
        });
    }
    if (cfgForm && saveHubspotBtn) {
      cfgForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!store.isBackendMode) {
          toast.show({ title: 'Modo Demo', message: 'La conexión real requiere entorno PHP/MySQL activo.', type: 'info' });
          return;
        }
        const token = tokenInput ? tokenInput.value.trim() : '';
        const portalId = portalInput ? portalInput.value.trim() : '52411473';
        saveHubspotBtn.disabled = true;
        saveHubspotBtn.textContent = 'Validando con HubSpot...';
        try {
          const res = await apiClient.post('hubspot.php?action=save', { token, portalId, enabled: true });
          applyHubspotStatus(res);
          if (tokenInput) tokenInput.value = '';
          cfgForm.classList.add('hidden');
          toast.show({
            title: 'HubSpot CRM Conectado',
            message: `Conexión verificada (Portal ${res.portalId}, ${res.latencyMs}ms).`,
            type: 'success'
          });
        } catch (err) {
          toast.show({ title: 'Error al conectar HubSpot', message: err.message || 'Token inválido', type: 'error' });
        } finally {
          saveHubspotBtn.disabled = false;
          saveHubspotBtn.textContent = 'Guardar y Probar Conexión';
        }
      });
    }
    if (syncHubspotBtn && logBox) {
      syncHubspotBtn.addEventListener('click', async () => {
        syncHubspotBtn.disabled = true;
        syncHubspotBtn.innerHTML = `<span>⏳ Sincronizando con HubSpot...</span>`;
        logBox.classList.remove('hidden');
        logBox.innerHTML = `<div class="text-neutral-400">&gt; Enviando registros a api.hubapi.com...</div>`;
        if (!store.isBackendMode) {
          setTimeout(() => {
            syncHubspotBtn.disabled = false;
            syncHubspotBtn.innerHTML = `${adminIcon('refresh', 'w-3.5 h-3.5')}<span>Sincronizar Ahora con HubSpot</span>`;
            logBox.innerHTML = `<div class="text-amber-400">&gt; Modo demo local: conecta la BD y el token para sincronizar con HubSpot real.</div>`;
          }, 600);
          return;
        }
        try {
          const res = await apiClient.post('hubspot.php?action=sync', {});
          const lines = Array.isArray(res.logs) ? res.logs : [];
          logBox.innerHTML = lines.map((line, idx) => {
            const isEdge = idx === 0 || idx === lines.length - 1;
            return `<div class="${isEdge ? 'text-emerald-400' : 'text-neutral-300'}">${escapeHtml(line)}</div>`;
          }).join('');
          if (lastSyncEl && res.lastSync) lastSyncEl.textContent = res.lastSync;
          toast.show({
            title: 'HubSpot CRM Sincronizado',
            message: `${res.syncedContacts || 0} contactos y ${res.syncedDeals || 0} negocios sincronizados.`,
            type: 'success'
          });
        } catch (err) {
          logBox.innerHTML = `<div class="text-red-400">&gt; Error: ${escapeHtml(err.message)}</div>`;
          if (cfgForm) cfgForm.classList.remove('hidden');
          toast.show({ title: 'No se pudo sincronizar', message: err.message || 'Configura el token primero', type: 'error' });
        } finally {
          syncHubspotBtn.disabled = false;
          syncHubspotBtn.innerHTML = `${adminIcon('refresh', 'w-3.5 h-3.5')}<span>Sincronizar Ahora con HubSpot</span>`;
        }
      });
    }
    const syncAllBtn = document.getElementById('btn-sync-all-integrations');
    if (syncAllBtn) {
      syncAllBtn.addEventListener('click', () => {
        if (syncHubspotBtn && store.isBackendMode) {
          syncHubspotBtn.click();
        } else {
          toast.show({
            title: "Sincronización Total Ejecutada",
            message: "HubSpot, WhatsApp y SRI actualizados correctamente.",
            type: "success"
          });
        }
      });
    }
    const waStatusBadge = document.getElementById('wa-status-badge');
    const waDisplayPhone = document.getElementById('wa-display-phone');
    const waApiStatus = document.getElementById('wa-api-status');
    const waWebhookUrlEl = document.getElementById('wa-webhook-url');
    const waVerifyPreview = document.getElementById('wa-verify-preview');
    const waTplQuality = document.getElementById('wa-template-quality');
    const toggleWaCfgBtn = document.getElementById('btn-toggle-wa-cfg');
    const waCfgForm = document.getElementById('wa-config-form');
    const waPhoneIdInput = document.getElementById('wa-phone-id-input');
    const waWabaIdInput = document.getElementById('wa-waba-id-input');
    const waTokenInput = document.getElementById('wa-token-input');
    const waVerifyInput = document.getElementById('wa-verify-input');
    const waTplInput = document.getElementById('wa-template-input');
    const waLangInput = document.getElementById('wa-lang-input');
    const waAdminPhoneInput = document.getElementById('wa-admin-phone-input');
    const saveWaBtn = document.getElementById('btn-save-wa');
    const copyWaWebhookBtn = document.getElementById('btn-copy-wa-webhook');
    const waTestPhoneInput = document.getElementById('wa-test-phone-input');
    const sendWaApiBtn = document.getElementById('btn-send-wa-api');
    const waLogBox = document.getElementById('wa-log-box');
    const waTest = document.getElementById('btn-test-whatsapp');
    const applyWhatsappStatus = (st) => {
      if (!st) return;
      if (waDisplayPhone && st.displayPhone) {
        waDisplayPhone.textContent = `Línea Oficial: ${st.displayPhone}${st.verifiedName ? ' · ' + st.verifiedName : ''}`;
      }
      if (waWebhookUrlEl && st.webhookUrl) waWebhookUrlEl.textContent = st.webhookUrl;
      if (waVerifyPreview && st.verifyToken) waVerifyPreview.textContent = st.verifyToken;
      if (waTplQuality) waTplQuality.textContent = `${st.templateName || 'hello_world'} · ${st.qualityRating || 'Pendiente'}`;
      if (waPhoneIdInput && st.phoneNumberId) waPhoneIdInput.value = st.phoneNumberId;
      if (waWabaIdInput && st.wabaId) waWabaIdInput.value = st.wabaId;
      if (waVerifyInput && st.verifyToken) waVerifyInput.value = st.verifyToken;
      if (waTplInput && st.templateName) waTplInput.value = st.templateName;
      if (waLangInput && st.templateLang) waLangInput.value = st.templateLang;
      if (waAdminPhoneInput && st.adminNotifyPhone) waAdminPhoneInput.value = st.adminNotifyPhone;
      if (waStatusBadge && waApiStatus) {
        if (st.connected) {
          waStatusBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200';
          waStatusBadge.textContent = 'Conectado';
          waApiStatus.className = 'text-emerald-600 font-semibold';
          waApiStatus.textContent = `● ${st.apiStatus} (Latencia ${st.latencyMs}ms)`;
        } else if (!st.configured) {
          waStatusBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-200';
          waStatusBadge.textContent = 'Falta Configurar';
          waApiStatus.className = 'text-amber-600 font-semibold';
          waApiStatus.textContent = 'Pendiente credenciales Meta';
        } else {
          waStatusBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-red-50 text-red-700 border border-red-200';
          waStatusBadge.textContent = 'Error';
          waApiStatus.className = 'text-red-600 font-semibold';
          waApiStatus.textContent = st.error || st.apiStatus || 'Error Meta API';
        }
      }
    };
    if (toggleWaCfgBtn && waCfgForm) {
      toggleWaCfgBtn.addEventListener('click', () => waCfgForm.classList.toggle('hidden'));
    }
    if (copyWaWebhookBtn && waWebhookUrlEl) {
      copyWaWebhookBtn.addEventListener('click', () => {
        navigator.clipboard?.writeText(waWebhookUrlEl.textContent.trim());
        toast.show({ title: 'Copiado', message: 'URL del Webhook copiada al portapapeles.', type: 'success' });
      });
    }
    if (store.isBackendMode) {
      apiClient.get('whatsapp.php?action=status')
        .then(applyWhatsappStatus)
        .catch(() => {
          if (waApiStatus) waApiStatus.textContent = 'No disponible';
        });
    }
    if (waCfgForm && saveWaBtn) {
      waCfgForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!store.isBackendMode) {
          toast.show({ title: 'Modo Demo', message: 'La conexión real requiere entorno PHP/MySQL activo.', type: 'info' });
          return;
        }
        saveWaBtn.disabled = true;
        saveWaBtn.textContent = 'Validando con Meta...';
        try {
          const res = await apiClient.post('whatsapp.php?action=save', {
            phoneNumberId: waPhoneIdInput ? waPhoneIdInput.value.trim() : '',
            wabaId: waWabaIdInput ? waWabaIdInput.value.trim() : '',
            token: waTokenInput ? waTokenInput.value.trim() : '',
            verifyToken: waVerifyInput ? waVerifyInput.value.trim() : 'onfire-wa-verify-2026',
            templateName: waTplInput ? waTplInput.value.trim() : 'hello_world',
            templateLang: waLangInput ? waLangInput.value.trim() : 'en_US',
            adminNotifyPhone: waAdminPhoneInput ? waAdminPhoneInput.value.trim() : '',
            enabled: true
          });
          applyWhatsappStatus(res);
          if (waTokenInput) waTokenInput.value = '';
          waCfgForm.classList.add('hidden');
          toast.show({
            title: 'WhatsApp Cloud API Conectado',
            message: `Línea verificada: ${res.displayPhone} (${res.latencyMs}ms).`,
            type: 'success'
          });
        } catch (err) {
          toast.show({ title: 'Error conectando Meta API', message: err.message || 'Credenciales inválidas', type: 'error' });
        } finally {
          saveWaBtn.disabled = false;
          saveWaBtn.textContent = 'Guardar y Probar Meta API';
        }
      });
    }
    if (sendWaApiBtn && waLogBox) {
      sendWaApiBtn.addEventListener('click', async () => {
        const to = waTestPhoneInput ? waTestPhoneInput.value.trim() : '';
        if (!to) {
          toast.show({ title: 'Falta teléfono', message: 'Escribe un número destino (ej. +593991234567).', type: 'info' });
          return;
        }
        if (!store.isBackendMode) {
          waLogBox.classList.remove('hidden');
          waLogBox.innerHTML = `<div class="text-amber-400">&gt; Modo demo local: configura Meta API en producción.</div>`;
          return;
        }
        sendWaApiBtn.disabled = true;
        sendWaApiBtn.textContent = '⏳ Enviando...';
        waLogBox.classList.remove('hidden');
        waLogBox.innerHTML = `<div class="text-neutral-400">&gt; Enviando plantilla a ${escapeHtml(to)} vía graph.facebook.com...</div>`;
        try {
          const res = await apiClient.post('whatsapp.php?action=test', { to, mode: 'template' });
          waLogBox.innerHTML = `
            <div class="text-emerald-400">&gt; 200 OK (${res.latencyMs}ms) · Destino: +${escapeHtml(res.to)}</div>
            <div class="text-neutral-300">&gt; Message ID: ${escapeHtml(res.messageId)}</div>
          `;
          toast.show({ title: 'Mensaje enviado', message: `WhatsApp enviado a +${res.to}.`, type: 'success' });
        } catch (err) {
          waLogBox.innerHTML = `<div class="text-red-400">&gt; Error: ${escapeHtml(err.message)}</div>`;
          toast.show({ title: 'Error enviando prueba', message: err.message || 'Verifica token y número de prueba', type: 'error' });
        } finally {
          sendWaApiBtn.disabled = false;
          sendWaApiBtn.innerHTML = `${adminIcon('send', 'w-3.5 h-3.5')}<span>Enviar Prueba API</span>`;
        }
      });
    }
    if (waTest) {
      waTest.addEventListener('click', () => {
        const cfg = store.getSiteConfig();
        const phone = (cfg?.whatsapp?.phone || ONFIRE_DATA.company.phoneClean).replace(/[^0-9]/g, '');
        window.open(`https://wa.me/${phone}?text=Prueba%20de%20integraci%C3%B3n%20OnFire%20Guayaquil`, '_blank');
      });
    }
    const sriEnvBadge = document.getElementById('sri-env-badge');
    const sriCompanySub = document.getElementById('sri-company-subtitle');
    const sriWsStatus = document.getElementById('sri-ws-status');
    const sriSeriesLabel = document.getElementById('sri-series-label');
    const sriSigLabel = document.getElementById('sri-signature-label');
    const sriLastCheck = document.getElementById('sri-last-check');
    const toggleSriCfgBtn = document.getElementById('btn-toggle-sri-cfg');
    const sriCfgForm = document.getElementById('sri-config-form');
    const sriEnvInput = document.getElementById('sri-env-input');
    const sriEstabInput = document.getElementById('sri-estab-input');
    const sriPtoInput = document.getElementById('sri-pto-input');
    const sriAccInput = document.getElementById('sri-acc-input');
    const sriProviderInput = document.getElementById('sri-provider-input');
    const sriExpiryInput = document.getElementById('sri-expiry-input');
    const saveSriBtn = document.getElementById('btn-save-sri');
    const sriBtn = document.getElementById('btn-check-sri');
    const sriLogBox = document.getElementById('sri-log-box');
    const applySriStatus = (st) => {
      if (!st) return;
      if (sriEnvBadge) {
        sriEnvBadge.textContent = st.environmentLabel || 'Ambiente Pruebas';
        sriEnvBadge.className = st.environment === '2'
          ? 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200'
          : 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-blue-50 text-blue-700 border border-blue-200';
      }
      if (sriCompanySub && st.company) {
        sriCompanySub.textContent = `RUC: ${st.company.ruc || '0992345678001'} · ${st.company.legalName || 'OnFire Ecuador'}`;
      }
      if (sriWsStatus) {
        sriWsStatus.className = st.wsConnected ? 'text-emerald-600 font-semibold' : 'text-red-600 font-semibold';
        sriWsStatus.textContent = st.wsConnected ? `● ${st.wsStatus} (${st.latencyMs}ms)` : (st.error || st.wsStatus || 'Sin respuesta');
      }
      if (sriSeriesLabel) {
        sriSeriesLabel.textContent = `${st.establishment || '001'}-${st.emissionPoint || '001'} · IVA 15%`;
      }
      if (sriSigLabel) {
        sriSigLabel.textContent = `${st.signatureProvider || 'Security Data'} (Válida hasta ${st.signatureExpiry || '2028'})`;
      }
      if (sriLastCheck) sriLastCheck.textContent = st.lastCheckAt || '—';
      if (sriEnvInput && st.environment) sriEnvInput.value = st.environment;
      if (sriEstabInput && st.establishment) sriEstabInput.value = st.establishment;
      if (sriPtoInput && st.emissionPoint) sriPtoInput.value = st.emissionPoint;
      if (sriAccInput && st.accountingRequired) sriAccInput.value = st.accountingRequired;
      if (sriProviderInput && st.signatureProvider) sriProviderInput.value = st.signatureProvider;
      if (sriExpiryInput && st.signatureExpiry) sriExpiryInput.value = st.signatureExpiry;
    };
    if (toggleSriCfgBtn && sriCfgForm) {
      toggleSriCfgBtn.addEventListener('click', () => sriCfgForm.classList.toggle('hidden'));
    }
    if (store.isBackendMode) {
      apiClient.get('sri.php?action=status')
        .then(applySriStatus)
        .catch(() => { if (sriWsStatus) sriWsStatus.textContent = 'No disponible'; });
    }
    if (sriCfgForm && saveSriBtn) {
      sriCfgForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!store.isBackendMode) {
          toast.show({ title: 'Modo Demo', message: 'Guarda la configuración en servidor PHP/MySQL.', type: 'info' });
          return;
        }
        saveSriBtn.disabled = true;
        saveSriBtn.textContent = 'Probando SRI...';
        try {
          const res = await apiClient.post('sri.php?action=save', {
            environment: sriEnvInput?.value || '1',
            establishment: sriEstabInput?.value || '001',
            emissionPoint: sriPtoInput?.value || '001',
            accountingRequired: sriAccInput?.value || 'SI',
            signatureProvider: sriProviderInput?.value || 'Security Data',
            signatureExpiry: sriExpiryInput?.value || '2028'
          });
          applySriStatus(res);
          sriCfgForm.classList.add('hidden');
          toast.show({ title: 'Configuración SRI guardada', message: `Estado Web Services: ${res.wsStatus} (${res.latencyMs}ms).`, type: res.wsConnected ? 'success' : 'info' });
        } catch (err) {
          toast.show({ title: 'Error SRI', message: err.message || 'No se pudo guardar', type: 'error' });
        } finally {
          saveSriBtn.disabled = false;
          saveSriBtn.textContent = 'Guardar y Probar SRI';
        }
      });
    }
    if (sriBtn && sriLogBox) {
      sriBtn.addEventListener('click', async () => {
        sriLogBox.classList.remove('hidden');
        if (!store.isBackendMode) {
          sriLogBox.innerHTML = `<div class="text-amber-400">&gt; Modo demo local: conecta servidor PHP para probar SOAP SRI real.</div>`;
          return;
        }
        sriBtn.disabled = true;
        sriBtn.textContent = '⏳ Consultando SRI...';
        sriLogBox.innerHTML = `<div class="text-neutral-400">&gt; Verificando WSDL oficial del SRI Ecuador...</div>`;
        try {
          const res = await apiClient.post('sri.php?action=check', {});
          applySriStatus(res);
          sriLogBox.innerHTML = `
            <div class="${res.wsConnected ? 'text-emerald-400' : 'text-red-400'}">&gt; ${escapeHtml(res.endpoint)}</div>
            <div class="text-neutral-300">&gt; Estado: ${escapeHtml(res.wsStatus)} · Latencia: ${res.latencyMs}ms · Serie ${escapeHtml(res.establishment)}-${escapeHtml(res.emissionPoint)}</div>
          `;
          toast.show({
            title: 'Servicios SRI Ecuador',
            message: res.wsConnected ? `Web Services SRI operativos (${res.latencyMs}ms).` : (res.error || 'SRI sin respuesta'),
            type: res.wsConnected ? 'success' : 'error'
          });
        } catch (err) {
          sriLogBox.innerHTML = `<div class="text-red-400">&gt; Error: ${escapeHtml(err.message)}</div>`;
        } finally {
          sriBtn.disabled = false;
          sriBtn.innerHTML = `${adminIcon('building', 'w-3.5 h-3.5')}<span>Verificar Conexión SRI</span>`;
        }
      });
    }
    const ppStatusBadge = document.getElementById('pp-status-badge');
    const ppApiStatus = document.getElementById('pp-api-status');
    const ppModeLabel = document.getElementById('pp-mode-label');
    const ppStorePreview = document.getElementById('pp-store-preview');
    const togglePpCfgBtn = document.getElementById('btn-toggle-pp-cfg');
    const ppCfgForm = document.getElementById('pp-config-form');
    const ppTokenInput = document.getElementById('pp-token-input');
    const ppStoreInput = document.getElementById('pp-store-input');
    const ppModeInput = document.getElementById('pp-mode-input');
    const savePpBtn = document.getElementById('btn-save-pp');
    const ppBtn = document.getElementById('btn-test-payphone');
    const ppLogBox = document.getElementById('pp-log-box');
    const applyPayphoneStatus = (st) => {
      if (!st) return;
      if (ppModeLabel) ppModeLabel.textContent = st.mode === 'production' ? 'Producción (Cobro real)' : 'Sandbox / Pruebas';
      if (ppModeInput && st.mode) ppModeInput.value = st.mode;
      if (ppStoreInput && st.storeId) ppStoreInput.value = st.storeId;
      if (ppStorePreview) {
        ppStorePreview.textContent = st.configured ? `${st.storeId} · ${st.tokenPreview}` : 'Sin configurar';
      }
      if (ppStatusBadge && ppApiStatus) {
        if (st.connected) {
          ppStatusBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200';
          ppStatusBadge.textContent = 'Conectado';
          ppApiStatus.className = 'text-emerald-600 font-semibold';
          ppApiStatus.textContent = `● ${st.apiStatus} (Latencia ${st.latencyMs}ms)`;
        } else if (!st.configured) {
          ppStatusBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-200';
          ppStatusBadge.textContent = 'Falta Token';
          ppApiStatus.className = 'text-amber-600 font-semibold';
          ppApiStatus.textContent = 'Pendiente Token / Store ID';
        } else {
          ppStatusBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-red-50 text-red-700 border border-red-200';
          ppStatusBadge.textContent = 'Error';
          ppApiStatus.className = 'text-red-600 font-semibold';
          ppApiStatus.textContent = st.error || st.apiStatus || 'Error PayPhone';
        }
      }
    };
    if (togglePpCfgBtn && ppCfgForm) {
      togglePpCfgBtn.addEventListener('click', () => ppCfgForm.classList.toggle('hidden'));
    }
    if (store.isBackendMode) {
      apiClient.get('payphone.php?action=status')
        .then(applyPayphoneStatus)
        .catch(() => { if (ppApiStatus) ppApiStatus.textContent = 'No disponible'; });
    }
    if (ppCfgForm && savePpBtn) {
      ppCfgForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!store.isBackendMode) {
          toast.show({ title: 'Modo Demo', message: 'La conexión real requiere entorno PHP/MySQL activo.', type: 'info' });
          return;
        }
        savePpBtn.disabled = true;
        savePpBtn.textContent = 'Validando...';
        try {
          const res = await apiClient.post('payphone.php?action=save', {
            token: ppTokenInput?.value.trim() || '',
            storeId: ppStoreInput?.value.trim() || '',
            mode: ppModeInput?.value || 'sandbox',
            enabled: true
          });
          applyPayphoneStatus(res);
          if (ppTokenInput) ppTokenInput.value = '';
          ppCfgForm.classList.add('hidden');
          toast.show({ title: 'PayPhone Conectado', message: `Token verificado (${res.latencyMs}ms).`, type: 'success' });
        } catch (err) {
          toast.show({ title: 'Error PayPhone', message: err.message || 'Credenciales inválidas', type: 'error' });
        } finally {
          savePpBtn.disabled = false;
          savePpBtn.textContent = 'Guardar y Probar Token';
        }
      });
    }
    if (ppBtn && ppLogBox) {
      ppBtn.addEventListener('click', async () => {
        ppLogBox.classList.remove('hidden');
        if (!store.isBackendMode) {
          ppLogBox.innerHTML = `<div class="text-amber-400">&gt; Modo demo local: configura PayPhone en producción.</div>`;
          return;
        }
        ppBtn.disabled = true;
        ppBtn.textContent = '⏳ Verificando...';
        ppLogBox.innerHTML = `<div class="text-neutral-400">&gt; Validando token contra pay.payphonetodoesposible.com...</div>`;
        try {
          const res = await apiClient.get('payphone.php?action=status');
          applyPayphoneStatus(res);
          if (res.connected) {
            ppLogBox.innerHTML = `
              <div class="text-emerald-400">&gt; ${escapeHtml(res.apiStatus)} (${res.latencyMs}ms) · Store: ${escapeHtml(res.storeId)}</div>
              <div class="text-neutral-300">&gt; Checkout listo para pagos con tarjeta (${escapeHtml(res.mode)}).</div>
            `;
            toast.show({ title: 'PayPhone Activo', message: `Pasarela operativa (${res.latencyMs}ms).`, type: 'success' });
          } else {
            ppLogBox.innerHTML = `<div class="text-amber-400">&gt; ${escapeHtml(res.error || 'Configura Token y Store ID en Configurar')}</div>`;
            if (ppCfgForm) ppCfgForm.classList.remove('hidden');
          }
        } catch (err) {
          ppLogBox.innerHTML = `<div class="text-red-400">&gt; Error: ${escapeHtml(err.message)}</div>`;
        } finally {
          ppBtn.disabled = false;
          ppBtn.innerHTML = `${adminIcon('credit-card', 'w-3.5 h-3.5')}<span>Comprobar Token PayPhone</span>`;
        }
      });
    }
    const googleBadge = document.getElementById('google-status-badge');
    const googleApiStatus = document.getElementById('google-api-status');
    const googlePreview = document.getElementById('google-clientid-preview');
    const googleGeminiStatus = document.getElementById('google-gemini-status');
    const googleGeminiPreview = document.getElementById('google-gemini-preview');
    const googleGa4Status = document.getElementById('google-ga4-status');
    const googleGa4Preview = document.getElementById('google-ga4-preview');
    const googleMapsStatus = document.getElementById('google-maps-status');
    const googleOriginLabel = document.getElementById('google-origin-label');
    const googleOriginHint = document.getElementById('google-origin-hint');
    const toggleGoogleBtn = document.getElementById('btn-toggle-google-cfg');
    const testGeminiBtn = document.getElementById('btn-test-gemini');
    const googleLogBox = document.getElementById('google-log-box');
    const googleForm = document.getElementById('google-config-form');
    const googleInput = document.getElementById('google-clientid-input');
    const googleGa4Input = document.getElementById('google-ga4-input');
    const googleGeminiInput = document.getElementById('google-gemini-input');
    const googleMapsInput = document.getElementById('google-maps-input');
    const saveGoogleBtn = document.getElementById('btn-save-google');
    const currentOrigin = (window.location.origin && window.location.origin !== 'null')
      ? window.location.origin
      : 'https://onfireprotect.com';
    if (googleOriginLabel) googleOriginLabel.textContent = currentOrigin;
    if (googleOriginHint) googleOriginHint.textContent = currentOrigin;
    const applyGoogleStatus = (st) => {
      if (!st) return;
      if (googlePreview) googlePreview.textContent = st.configured ? (st.clientIdPreview || 'Configurado') : 'Sin configurar';
      if (googleInput && st.clientId) googleInput.value = st.clientId;
      if (googleGa4Input && st.ga4MeasurementId) googleGa4Input.value = st.ga4MeasurementId;
      if (googleGeminiStatus && googleGeminiPreview) {
        googleGeminiStatus.textContent = st.geminiConfigured ? '● Gemini IA Activo' : 'Respaldo Catálogo';
        googleGeminiStatus.className = st.geminiConfigured ? 'text-emerald-600 font-semibold' : 'text-neutral-900 font-semibold';
        googleGeminiPreview.textContent = st.geminiConfigured ? (st.geminiPreview || 'Configurada') : 'Sin API Key';
      }
      if (googleGeminiInput) {
        googleGeminiInput.placeholder = st.geminiConfigured
          ? `Guardada (${st.geminiPreview || 'configurada'}) — déjalo vacío para mantenerla`
          : 'AQ.Ab8... / AIzaSy...';
      }
      if (googleGa4Status && googleGa4Preview) {
        googleGa4Status.textContent = st.ga4Configured ? '● GA4 Midiéndose' : 'Sin configurar';
        googleGa4Status.className = st.ga4Configured ? 'text-emerald-600 font-semibold' : 'text-neutral-900 font-semibold';
        googleGa4Preview.textContent = st.ga4MeasurementId || 'Sin Measurement ID';
      }
      if (googleMapsStatus) {
        googleMapsStatus.textContent = st.mapsConfigured ? '● Places Google Activo' : '● Activo (Gratuito)';
        googleMapsStatus.className = 'text-emerald-600 font-semibold';
      }
      if (googleBadge && googleApiStatus) {
        if (st.connected) {
          googleBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200';
          googleBadge.textContent = 'Activo';
          googleApiStatus.className = 'text-emerald-600 font-semibold';
          googleApiStatus.textContent = '● Google Sign-In Activo';
        } else {
          googleBadge.className = 'px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-200';
          googleBadge.textContent = 'Falta Client ID';
          googleApiStatus.className = 'text-amber-600 font-semibold';
          googleApiStatus.textContent = 'Pendiente Client ID';
        }
      }
    };
    if (toggleGoogleBtn && googleForm) {
      toggleGoogleBtn.addEventListener('click', () => {
        googleForm.classList.toggle('hidden');
        if (!googleForm.classList.contains('hidden')) {
          if (googleGeminiInput) googleGeminiInput.value = '';
          if (googleMapsInput) googleMapsInput.value = '';
        }
      });
    }
    if (store.isBackendMode) {
      apiClient.get('google.php?action=status')
        .then(applyGoogleStatus)
        .catch(() => {
          if (googleApiStatus) googleApiStatus.textContent = 'No disponible';
        });
    }
    if (testGeminiBtn && googleLogBox) {
      testGeminiBtn.addEventListener('click', async () => {
        googleLogBox.classList.remove('hidden');
        if (!store.isBackendMode) {
          googleLogBox.innerHTML = `<div class="text-amber-400">&gt; Modo demo local: el Asesor Técnico usa coincidencia de catálogo.</div>`;
          return;
        }
        testGeminiBtn.disabled = true;
        googleLogBox.innerHTML = `<div class="text-neutral-400">&gt; Consultando Gemini 3.5 Flash Lite en generativelanguage.googleapis.com...</div>`;
        try {
          const res = await apiClient.post('google.php?action=test_gemini', {});
          googleLogBox.innerHTML = `<div class="text-emerald-400">&gt; Gemini ${escapeHtml(res.model)} OK (${res.latencyMs}ms): "${escapeHtml(res.reply)}"</div>`;
          toast.show({ title: 'Gemini IA Conectado', message: `Modelo respondiente en ${res.latencyMs}ms.`, type: 'success' });
        } catch (err) {
          googleLogBox.innerHTML = `<div class="text-amber-400">&gt; ${escapeHtml(err.message)}</div>`;
          if (googleForm) googleForm.classList.remove('hidden');
        } finally {
          testGeminiBtn.disabled = false;
        }
      });
    }
    if (googleForm && saveGoogleBtn) {
      googleForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!store.isBackendMode) {
          toast.show({ title: 'Modo Demo', message: 'El guardado real de Google Cloud Suite requiere servidor PHP activo.', type: 'info' });
          return;
        }
        saveGoogleBtn.disabled = true;
        saveGoogleBtn.textContent = 'Guardando...';
        try {
          const res = await apiClient.post('google.php?action=save', {
            clientId: googleInput ? googleInput.value.trim() : '',
            ga4MeasurementId: googleGa4Input ? googleGa4Input.value.trim() : '',
            geminiApiKey: googleGeminiInput ? googleGeminiInput.value.trim() : '',
            mapsApiKey: googleMapsInput ? googleMapsInput.value.trim() : '',
            enabled: true
          });
          applyGoogleStatus(res);
          if (googleGeminiInput) googleGeminiInput.value = '';
          if (googleMapsInput) googleMapsInput.value = '';
          await store.hydrateFromBackend();
          googleForm.classList.add('hidden');
          toast.show({
            title: 'Google Cloud Suite Actualizada',
            message: 'Credenciales de Google guardadas correctamente en producción.',
            type: 'success'
          });
        } catch (err) {
          toast.show({ title: 'Error Google Cloud', message: err.message || 'Verifica los valores ingresados', type: 'error' });
        } finally {
          saveGoogleBtn.disabled = false;
          saveGoogleBtn.textContent = 'Guardar Configuración Google';
        }
      });
    }
  }
};
const adminSettingsView = {
  render() {
    const config = store.getSiteConfig();
    const notifications = config.notifications || { newOrder: true, newQuote: true, lowStock: true };
    const maintenance = config.maintenance || {
      enabled: false,
      title: 'Sitio en Mantenimiento y Actualización',
      message: 'Estamos realizando mejoras técnicas en nuestra plataforma para ofrecerte una mejor experiencia. Muy pronto estaremos completamente en línea.',
      etaText: 'Atención comercial y cotizaciones disponibles por nuestros canales directos.',
      previewKey: 'onfire-preview'
    };
    const originBase = (window.location.origin && window.location.origin !== 'null') ? window.location.origin : 'https://onfireprotect.com';
    const previewUrl = `${originBase}/?preview=${encodeURIComponent(maintenance.previewKey || 'onfire-preview')}`;
    const contentHtml = `
      <div class="space-y-6 max-w-4xl">
        <!-- Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl sm:text-2xl font-black text-neutral-900">Configuración del Sistema</h1>
            <p class="text-xs text-neutral-500">Ajustes generales de la empresa, modo mantenimiento, parámetros SRI y alertas.</p>
          </div>
          <button id="btn-save-settings" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-sm">
            Guardar Configuración
          </button>
        </div>
        <!-- 0. Maintenance Mode & Admin Preview -->
        <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 space-y-4 shadow-xs">
          <div class="flex items-center justify-between gap-3 pb-3 border-b border-neutral-100">
            <div class="flex items-center gap-2.5">
              <span class="w-7 h-7 rounded-lg bg-neutral-100 border border-neutral-200/70 text-neutral-700 flex items-center justify-center">${adminIcon('shield', 'w-4 h-4')}</span>
              <div>
                <h2 class="text-sm font-bold text-neutral-900">Modo Mantenimiento (Sitio en Desarrollo)</h2>
                <p class="text-[11px] text-neutral-500">Muestra pantalla en actualización a visitantes mientras tú ves el sitio completo.</p>
              </div>
            </div>
            <span id="maint-status-pill" class="px-2.5 py-1 rounded-full text-[10px] font-bold border ${maintenance.enabled ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}">
              ${maintenance.enabled ? 'Mantenimiento Activo' : 'Sitio Público'}
            </span>
          </div>
          <label class="flex items-center justify-between p-3.5 rounded-xl bg-[#f8fafc] border border-neutral-200 cursor-pointer">
            <div>
              <span class="font-bold text-neutral-900 text-xs block">Activar pantalla de mantenimiento para visitantes públicos</span>
              <span class="text-[11px] text-neutral-500">Con tu sesión de Administrador o el enlace de vista previa seguirás viendo toda la web normal.</span>
            </div>
            <input type="checkbox" id="set-maint-enabled" ${maintenance.enabled ? 'checked' : ''} class="w-4 h-4 rounded border-neutral-300 text-red-600 focus:ring-0" />
          </label>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Título en Pantalla de Mantenimiento</label>
              <input type="text" id="set-maint-title" value="${store.escapeHtml(maintenance.title || '')}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:outline-none focus:border-red-500" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Llave Secreta de Vista Previa (?preview=...)</label>
              <input type="text" id="set-maint-key" value="${store.escapeHtml(maintenance.previewKey || 'onfire-preview')}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 font-mono text-xs focus:bg-white focus:outline-none focus:border-red-500" />
            </div>
            <div class="sm:col-span-2">
              <label class="block font-semibold text-neutral-700 mb-1">Mensaje para Visitantes</label>
              <textarea id="set-maint-message" rows="2" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:outline-none focus:border-red-500">${store.escapeHtml(maintenance.message || '')}</textarea>
            </div>
          </div>
          <div class="p-3 rounded-xl bg-[#f8fafc] border border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div class="min-w-0">
              <span class="text-[10px] font-bold uppercase text-neutral-400 block">Enlace privado para probar sin iniciar sesión Admin (ej. móvil / incógnito):</span>
              <code id="maint-preview-url" class="text-[11px] font-mono text-neutral-800 break-all">${store.escapeHtml(previewUrl)}</code>
            </div>
            <button type="button" id="btn-copy-preview-url" class="px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-red-600 text-white text-[11px] font-semibold transition-colors shrink-0 inline-flex items-center gap-1.5">
              ${adminIcon('copy', 'w-3.5 h-3.5')}
              <span>Copiar enlace</span>
            </button>
          </div>
        </div>
        <!-- 1. Fiscal and Commercial Parameters -->
        <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 space-y-4 shadow-xs">
          <div class="flex items-center gap-2.5 pb-3 border-b border-neutral-100">
            <span class="w-7 h-7 rounded-lg bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center">${adminIcon('building', 'w-4 h-4')}</span>
            <h2 class="text-sm font-bold text-neutral-900">Parámetros Comerciales &amp; SRI</h2>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Razón Social</label>
              <input type="text" id="set-legal-name" value="${store.escapeHtml(config.company.legalName || config.company.name || '')}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:outline-none focus:border-red-500" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">RUC Registrado</label>
              <input type="text" id="set-ruc" value="${store.escapeHtml(config.company.ruc || '')}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:outline-none focus:border-red-500" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Moneda Oficial de Transacción</label>
              <input type="text" disabled value="USD - Dólar Estadounidense ($)" class="w-full px-3 py-2 rounded-xl bg-[#f4f5f7] border border-neutral-200 text-neutral-500 text-xs cursor-not-allowed" />
            </div>
            <div>
              <label class="block font-semibold text-neutral-700 mb-1">Tarifa General del IVA (Ecuador)</label>
              <input type="text" disabled value="15% IVA (Ley Orgánica SRI)" class="w-full px-3 py-2 rounded-xl bg-[#f4f5f7] border border-neutral-200 text-neutral-500 text-xs cursor-not-allowed" />
            </div>
            <div class="sm:col-span-2">
              <label class="block font-semibold text-neutral-700 mb-1">Dirección Matriz</label>
              <input type="text" id="set-address" value="${store.escapeHtml(config.company.address || '')}" class="w-full px-3 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 text-neutral-900 text-xs focus:bg-white focus:outline-none focus:border-red-500" />
            </div>
          </div>
        </div>
        <!-- 2. Notifications & Alerts -->
        <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 space-y-4 shadow-xs">
          <div class="flex items-center gap-2.5 pb-3 border-b border-neutral-100">
            <span class="w-7 h-7 rounded-lg bg-neutral-100 border border-neutral-200/70 text-neutral-700 flex items-center justify-center">${adminIcon('bell', 'w-4 h-4')}</span>
            <h2 class="text-sm font-bold text-neutral-900">Notificaciones y Alertas Automáticas</h2>
          </div>
          <div class="space-y-3 text-xs">
            <label class="flex items-center justify-between p-3 rounded-xl bg-[#f8fafc] border border-neutral-200/70 cursor-pointer">
              <div>
                <span class="font-bold text-neutral-900 block">Aviso inmediato por nuevo pedido</span>
                <span class="text-[10px] text-neutral-500">Notificar cuando un cliente realiza una compra en línea</span>
              </div>
              <input type="checkbox" id="set-alert-order" ${notifications.newOrder !== false ? 'checked' : ''} class="rounded border-neutral-300 text-red-600 focus:ring-0" />
            </label>
            <label class="flex items-center justify-between p-3 rounded-xl bg-[#f8fafc] border border-neutral-200/70 cursor-pointer">
              <div>
                <span class="font-bold text-neutral-900 block">Alerta de nueva cotización entrante</span>
                <span class="text-[10px] text-neutral-500">Notificar a ejecutivos técnicos comerciales en Guayaquil</span>
              </div>
              <input type="checkbox" id="set-alert-quote" ${notifications.newQuote !== false ? 'checked' : ''} class="rounded border-neutral-300 text-red-600 focus:ring-0" />
            </label>
            <label class="flex items-center justify-between p-3 rounded-xl bg-[#f8fafc] border border-neutral-200/70 cursor-pointer">
              <div>
                <span class="font-bold text-neutral-900 block">Alerta de stock crítico</span>
                <span class="text-[10px] text-neutral-500">Avisar cuando un equipo tenga 5 o menos unidades en bodega</span>
              </div>
              <input type="checkbox" id="set-alert-stock" ${notifications.lowStock !== false ? 'checked' : ''} class="rounded border-neutral-300 text-red-600 focus:ring-0" />
            </label>
          </div>
        </div>
        ${store.isBackendMode ? `
          <div class="p-6 rounded-2xl bg-white border border-neutral-200/80 space-y-3 shadow-xs">
            <h2 class="text-sm font-bold text-neutral-900">Sincronización con Servidor MySQL (Hostinger)</h2>
            <p class="text-xs text-neutral-500">
              Los cambios se guardan directamente en tu base de datos MySQL. Si modificaste registros directamente en phpMyAdmin, puedes recargar el caché de la sesión aquí.
            </p>
            <button id="btn-sync-mysql" class="px-4 py-2 rounded-xl bg-[#f4f5f7] hover:bg-neutral-900 text-neutral-800 hover:text-white font-bold text-xs transition-colors inline-flex items-center gap-2">
              ${adminIcon('refresh', 'w-3.5 h-3.5')}
              <span>Recargar datos desde MySQL</span>
            </button>
          </div>
        ` : `
          <div class="p-6 rounded-2xl bg-red-50/70 border border-red-200 space-y-4 shadow-xs">
            <div class="flex items-center gap-2.5 pb-3 border-b border-red-200/70">
              <span class="w-7 h-7 rounded-lg bg-red-100 border border-red-200 text-red-700 flex items-center justify-center">${adminIcon('alert', 'w-4 h-4')}</span>
              <div>
                <h2 class="text-sm font-bold text-red-900">Zona de Restauración de la Demostración</h2>
                <span class="text-[10px] text-red-700">Permite dejar la plataforma local limpia como el primer día</span>
              </div>
            </div>
            <p class="text-xs text-red-800 leading-relaxed">
              Si realizaste modificaciones locales de prueba, puedes regresar toda la información local al estado original.
            </p>
            <div class="pt-1">
              <button id="btn-reset-demo-data" class="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs shadow-sm transition-all flex items-center gap-2">
                <span>↺ Restablecer datos de demostración</span>
              </button>
            </div>
          </div>
        `}
      </div>
    `;
    return adminLayout.render(contentHtml, 'configuracion');
  },
  mount() {
    adminLayout.mount();
    const maintKeyInput = document.getElementById('set-maint-key');
    const maintUrlEl = document.getElementById('maint-preview-url');
    const copyPrevBtn = document.getElementById('btn-copy-preview-url');
    const originBase = (window.location.origin && window.location.origin !== 'null') ? window.location.origin : 'https://onfireprotect.com';
    if (maintKeyInput && maintUrlEl) {
      maintKeyInput.addEventListener('input', () => {
        const keyVal = maintKeyInput.value.trim() || 'onfire-preview';
        maintUrlEl.textContent = `${originBase}/?preview=${encodeURIComponent(keyVal)}`;
      });
    }
    if (copyPrevBtn && maintUrlEl) {
      copyPrevBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(maintUrlEl.textContent || '');
          toast.show({ title: 'Enlace copiado', message: 'Compártelo o ábrelo en incógnito para ver el sitio en desarrollo.', type: 'success' });
        } catch (_) {
          toast.show({ title: 'Enlace de vista previa', message: maintUrlEl.textContent || '', type: 'info' });
        }
      });
    }
    const saveBtn = document.getElementById('btn-save-settings');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const cfg = JSON.parse(JSON.stringify(store.getSiteConfig()));
        const maintEnabled = !!document.getElementById('set-maint-enabled')?.checked;
        const maintKey = (document.getElementById('set-maint-key')?.value || 'onfire-preview').trim() || 'onfire-preview';
        cfg.maintenance = {
          ...(cfg.maintenance || {}),
          enabled: maintEnabled,
          title: (document.getElementById('set-maint-title')?.value || '').trim() || 'Sitio en Mantenimiento y Actualización',
          message: (document.getElementById('set-maint-message')?.value || '').trim() || 'Estamos realizando mejoras técnicas en nuestra plataforma.',
          previewKey: maintKey
        };
        cfg.company.legalName = document.getElementById('set-legal-name')?.value || cfg.company.legalName;
        cfg.company.ruc = document.getElementById('set-ruc')?.value || cfg.company.ruc;
        cfg.company.address = document.getElementById('set-address')?.value || cfg.company.address;
        cfg.notifications = {
          newOrder: !!document.getElementById('set-alert-order')?.checked,
          newQuote: !!document.getElementById('set-alert-quote')?.checked,
          lowStock: !!document.getElementById('set-alert-stock')?.checked
        };
        store.saveSiteConfig(cfg);
        const pill = document.getElementById('maint-status-pill');
        if (pill) {
          pill.className = `px-2.5 py-1 rounded-full text-[10px] font-bold border ${maintEnabled ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}`;
          pill.textContent = maintEnabled ? 'Mantenimiento Activo' : 'Sitio Público';
        }
        toast.show({
          title: "Configuración guardada",
          message: maintEnabled ? "Modo mantenimiento activado para visitantes públicos." : "Parámetros guardados y sitio visible para todo el público.",
          type: "success"
        });
      });
    }
    const syncBtn = document.getElementById('btn-sync-mysql');
    if (syncBtn) {
      syncBtn.addEventListener('click', async () => {
        await store.hydrateFromBackend();
        toast.show({ title: "Sincronizado", message: "Datos actualizados desde MySQL.", type: "success" });
        const app = document.getElementById('app');
        if (app) { app.innerHTML = this.render(); this.mount(); }
      });
    }
    const resetBtn = document.getElementById('btn-reset-demo-data');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm("¿Estás seguro de que deseas restablecer todos los datos locales de demostración?")) {
          store.resetToDefaults();
          toast.show({
            title: "Datos restablecidos con éxito",
            message: "La plataforma OnFire ha vuelto a su configuración original.",
            type: "success"
          });
          setTimeout(() => {
            window.location.hash = '#/admin';
          }, 800);
        }
      });
    }
  }
};
const adminLeadsView = {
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
const adminMessagesView = {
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
const adminContentView = {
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
const adminMediaView = {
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
                    : `<img src="${store.safeUrl(m.path, 'assets/images/prod-dod-220.svg')}" alt="${store.escapeHtml(m.name)}" class="w-16 h-16 object-contain group-hover:scale-110 transition-transform" />`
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
const adminSeoView = {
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
const adminReportsView = {
  render() {
    const orders = store.getOrders();
    const quotes = store.getQuotes();
    const products = store.getProducts();
    const validOrders = orders.filter(o => o.status !== 'Cancelado');
    const totalRevenue = validOrders.reduce((acc, o) => acc + (Number(o.total) || 0), 0);
    const avgTicket = validOrders.length > 0 ? totalRevenue / validOrders.length : 0;
    const wonCount = quotes.filter(q => q.stage === 'ganada').length;
    const approvalRate = quotes.length > 0 ? Math.round((wonCount / quotes.length) * 1000) / 10 : 0;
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
const adminUsersView = {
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
const adminActivityView = {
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
// ==================== js/router.js ====================
/**
 * ONFIRE - ENRUTADOR CLIENT-SIDE BASADO EN HASH (#/) CON CONTROL DE ROLES
 * Gestiona rutas públicas, portal de clientes y panel administrativo con guards de seguridad.
 */
// Vistas públicas
// Vistas de Autenticación & Cliente
// Vistas Administrativas
class Router {
  constructor() {
    this.appContainer = null;
    this.currentView = null;
    this.routes = [
      // Públicas
      { pattern: /^\/?$/, view: homeView, title: 'OnFire | Protección y Sistemas Contra Incendios · Guayaquil, Ecuador' },
      { pattern: /^\/productos$/, view: productsView, title: 'Catálogo de Productos | OnFire' },
      { pattern: /^\/producto\/([a-zA-Z0-9\-_]+)$/, view: productDetailView, paramKeys: ['id'], title: 'Ficha de Producto | OnFire' },
      { pattern: /^\/soluciones$/, view: solutionsView, title: 'Soluciones para Empresas y Proyectos | OnFire' },
      { pattern: /^\/cotizacion$/, view: quoteView, title: 'Solicitar Cotización | OnFire' },
      { pattern: /^\/servicios$/, view: servicesView, title: 'Servicios Especializados | OnFire' },
      { pattern: /^\/capacitaciones$/, view: trainingsView, title: 'Capacitaciones y Certificaciones | OnFire' },
      { pattern: /^\/nosotros$/, view: aboutView, title: 'Quiénes Somos | OnFire' },
      { pattern: /^\/contacto$/, view: contactView, title: 'Contacto Comercial | OnFire' },
      { pattern: /^\/carrito$/, view: cartView, title: 'Carrito de Compra | OnFire' },
      { pattern: /^\/checkout$/, view: checkoutView, title: 'Finalizar Pedido | OnFire' },
      { pattern: /^\/confirmacion$/, view: confirmationView, title: '¡Pedido Recibido! | OnFire' },
      // Autenticación & Portal Cliente
      { pattern: /^\/login$/, view: loginView, title: 'Acceso a Cuenta | OnFire', standalone: true },
      { pattern: /^\/registro$/, view: registerView, title: 'Registro de Cliente | OnFire', standalone: true },
      { pattern: /^\/cuenta$/, view: customerPortalView, title: 'Portal de Cliente | OnFire', standalone: true, authRequired: true },
      // Administración (SaaS Shell)
      { pattern: /^\/admin$/, view: adminDashboardView, title: 'Panel de Control | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/configuracion-web$/, view: adminWebConfigView, title: 'Configuración Web (CMS) | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/productos$/, view: adminProductsView, title: 'Gestión de Productos | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/cotizaciones$/, view: adminQuotesView, title: 'Pipeline de Cotizaciones | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/pedidos$/, view: adminOrdersView, title: 'Gestión de Pedidos | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/clientes$/, view: adminCustomersView, title: 'Directorio de Clientes | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/inventario$/, view: adminInventoryView, title: 'Inventario y Bodegas | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/capacitaciones$/, view: adminTrainingsView, title: 'Capacitaciones Técnicas | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/integraciones$/, view: adminIntegrationsView, title: 'Integraciones & APIs | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/configuracion$/, view: adminSettingsView, title: 'Configuración General | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/leads$/, view: adminLeadsView, title: 'Contactos y Leads | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/mensajes$/, view: adminMessagesView, title: 'Buzón de Mensajes | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/contenido$/, view: adminContentView, title: 'Artículos Técnicos & Blog | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/medios$/, view: adminMediaView, title: 'Archivos y Medios | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/seo$/, view: adminSeoView, title: 'SEO y Posicionamiento | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/reportes$/, view: adminReportsView, title: 'Reportes y Métricas | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/usuarios$/, view: adminUsersView, title: 'Usuarios y Permisos | OnFire Admin', adminOnly: true },
      { pattern: /^\/admin\/actividad$/, view: adminActivityView, title: 'Registro de Actividad | OnFire Admin', adminOnly: true }
    ];
  }
  init(containerId = 'app-root') {
    this.appContainer = document.getElementById(containerId);
    this.initScrollTopButton();
    window.addEventListener('hashchange', () => this.handleRoute());
    this.handleRoute();
  }
  initScrollTopButton() {
    if (typeof document === 'undefined' || document.getElementById('onfire-scroll-top-btn')) return;
    const btn = document.createElement('button');
    btn.id = 'onfire-scroll-top-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Regresar arriba');
    btn.title = 'Regresar arriba';
    btn.className = 'hidden fixed bottom-24 right-6 z-30 w-10 h-10 rounded-xl bg-white/95 hover:bg-neutral-950 text-neutral-800 hover:text-white border border-neutral-300/80 shadow-lg backdrop-blur-md items-center justify-center transition-all duration-200 cursor-pointer';
    btn.innerHTML = `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7"/></svg>`;
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.body.appendChild(btn);
    const updateBtn = () => {
      const { path } = this.parseHash();
      const isPublic = !path.startsWith('/admin') && path !== '/login' && path !== '/registro';
      const isMaintenanceBlocked = store.isMaintenanceActive() && !store.hasMaintenanceBypass() && isPublic;
      const waBtn = document.getElementById('wa-toggle-btn');
      const waPillVisible = waBtn && !waBtn.classList.contains('hidden') && !waBtn.closest('#onfire-whatsapp-widget')?.classList.contains('hidden');
      btn.classList.toggle('bottom-24', Boolean(waPillVisible));
      btn.classList.toggle('bottom-6', !waPillVisible);
      if (isPublic && !isMaintenanceBlocked && window.scrollY > 300) {
        btn.classList.remove('hidden');
        btn.classList.add('inline-flex');
      } else {
        btn.classList.add('hidden');
        btn.classList.remove('inline-flex');
      }
    };
    this._updateScrollTopBtn = updateBtn;
    window.addEventListener('scroll', updateBtn, { passive: true });
    updateBtn();
  }
  parseHash() {
    let hash = window.location.hash.slice(1) || '/';
    const [pathWithSlash, queryString] = hash.split('?');
    const path = pathWithSlash.startsWith('/') ? pathWithSlash : '/' + pathWithSlash;
    const queryParams = {};
    if (queryString) {
      const pairs = queryString.split('&');
      for (const pair of pairs) {
        const [k, v] = pair.split('=');
        if (k) queryParams[decodeURIComponent(k)] = decodeURIComponent(v || '');
      }
    }
    return { path, queryParams };
  }
  handleRoute() {
    const { path, queryParams } = this.parseHash();
    const user = store.getCurrentUser();
    if (path.startsWith('/admin')) {
      if (!user || user.role !== 'ADMIN') {
        window.location.hash = `#/login?redirect=${encodeURIComponent(path)}`;
        return;
      }
    }
    if (path === '/cuenta' && !user) {
      window.location.hash = `#/login?redirect=/cuenta`;
      return;
    }
    let matchedRoute = null;
    let pathParams = {};
    for (const r of this.routes) {
      const match = path.match(r.pattern);
      if (match) {
        matchedRoute = r;
        if (r.paramKeys) {
          r.paramKeys.forEach((key, idx) => {
            pathParams[key] = match[idx + 1];
          });
        }
        break;
      }
    }
    if (!matchedRoute) {
      matchedRoute = this.routes[0];
    }
    const mergedParams = { ...queryParams, ...pathParams };
    let pageTitle = matchedRoute.title || 'OnFire | Protección Contra Incendios';
    const siteCfg = store.getSiteConfig();
    if (matchedRoute.view === homeView && siteCfg && siteCfg.seo && siteCfg.seo.title) {
      pageTitle = siteCfg.seo.title;
    } else if (matchedRoute.view === productDetailView && mergedParams.id) {
      const prod = store.getProductById(mergedParams.id);
      if (prod && prod.name) {
        pageTitle = `${prod.name} | OnFire`;
      }
    }
    if (siteCfg && siteCfg.seo && siteCfg.seo.description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', siteCfg.seo.description);
    }
    document.title = pageTitle;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', pageTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && siteCfg && siteCfg.seo && siteCfg.seo.description) {
      ogDesc.setAttribute('content', siteCfg.seo.description);
    }
    store.trackPageView(path, pageTitle);
    whatsappWidget.syncVisibility(path);
    const isMaintenanceOn = store.isMaintenanceActive();
    const hasBypass = store.hasMaintenanceBypass(mergedParams);
    const isExemptRoute = path.startsWith('/admin') || path === '/login';
    if (isMaintenanceOn && !hasBypass && !isExemptRoute) {
      document.title = `${(siteCfg.maintenance && siteCfg.maintenance.title) || 'En Mantenimiento'} | OnFire Protect`;
      whatsappWidget.syncVisibility(path);
      this.appContainer.innerHTML = this.renderMaintenanceScreen(siteCfg);
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (matchedRoute.adminOnly) {
      const viewHtml = matchedRoute.view.render(mergedParams);
      this.appContainer.innerHTML = `
        <div id="app" class="min-h-screen bg-[#eef1f6]">
          ${viewHtml}
        </div>
      `;
      if (matchedRoute.view.mount) {
        matchedRoute.view.mount(mergedParams);
      }
    } else if (matchedRoute.standalone) {
      const viewHtml = matchedRoute.view.render(mergedParams);
      this.appContainer.innerHTML = `
        <div id="app" class="min-h-screen bg-[#eef1f6] text-neutral-900">
          ${viewHtml}
        </div>
      `;
      if (matchedRoute.view.mount) {
        matchedRoute.view.mount(mergedParams);
      }
    } else {
      const headerHtml = headerComponent.render(path);
      const viewHtml = matchedRoute.view.render(mergedParams);
      const footerHtml = footerComponent.render();
      const previewBadgeHtml = (isMaintenanceOn && hasBypass) ? this.renderAdminPreviewPill(user) : '';
      this.appContainer.innerHTML = `
        ${headerHtml}
        <main id="view-content" class="min-h-screen">
          ${viewHtml}
        </main>
        ${footerHtml}
        ${previewBadgeHtml}
      `;
      headerComponent.mount();
      footerComponent.mount();
      if (matchedRoute.view.mount) {
        matchedRoute.view.mount(mergedParams);
      }
      const exitPreviewBtn = document.getElementById('btn-exit-maint-preview');
      if (exitPreviewBtn) {
        exitPreviewBtn.addEventListener('click', () => {
          store.clearMaintenanceBypass();
          window.history.replaceState(null, '', window.location.pathname + window.location.hash);
          this.handleRoute();
        });
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (this._updateScrollTopBtn) this._updateScrollTopBtn();
  }
  renderAdminPreviewPill(user) {
    const isAdmin = user && user.role === 'ADMIN';
    return `
      <div class="fixed bottom-5 left-5 z-40 max-w-xs sm:max-w-sm rounded-2xl bg-neutral-950/95 border border-neutral-800 shadow-2xl px-3.5 py-2.5 flex items-center gap-3 text-[11px] text-neutral-200 backdrop-blur-md">
        <span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0"></span>
        <div class="leading-tight">
          <span class="font-bold text-white block">Modo Mantenimiento activo</span>
          <span class="text-neutral-400 text-[10px]">${isAdmin ? 'Solo visible para Admin/Vista previa' : 'Navegando con enlace de vista previa'}</span>
        </div>
        ${isAdmin ? `
          <a href="#/admin/configuracion" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold shrink-0 transition-colors">
            Configurar
          </a>
        ` : `
          <button type="button" id="btn-exit-maint-preview" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-red-600 text-white font-semibold shrink-0 transition-colors">
            Salir
          </button>
        `}
      </div>
    `;
  }
  renderMaintenanceScreen(siteCfg) {
    const m = (siteCfg && siteCfg.maintenance) || {};
    const title = store.escapeHtml(m.title || 'Sitio en Mantenimiento y Actualización');
    const message = store.escapeHtml(m.message || 'Estamos realizando mejoras técnicas en nuestra plataforma para ofrecerte una mejor experiencia. Muy pronto estaremos completamente en línea.');
    const eta = store.escapeHtml(m.etaText || 'Atención comercial y cotizaciones disponibles por nuestros canales directos.');
    const waPhone = ((siteCfg && siteCfg.whatsapp && siteCfg.whatsapp.phone) || ONFIRE_DATA.company.phoneClean).replace(/[^0-9]/g, '');
    const priorityBrands = ['Bosch', 'Securiton', 'Detnov', 'Apollo', 'Hochiki', 'Kidde'];
    const trustLogos = priorityBrands
      .map(name => ONFIRE_DATA.brands.find(b => b.name === name))
      .filter(Boolean);
    return `
      <div class="min-h-screen bg-[#fcfcfd] text-neutral-900 flex flex-col justify-between border-t-[3px] border-red-600">
        <!-- Architectural Top Bar -->
        <header class="w-full border-b border-neutral-200/90 bg-white">
          <div class="max-w-5xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-4">
            <div class="inline-flex items-center gap-3">
              <img src="assets/images/logo-emblem.png" alt="OnFire Protect" class="w-8 h-8 object-contain shrink-0" />
              <div class="flex flex-col">
                <span class="text-[15px] font-black text-neutral-950 tracking-tight leading-none">ON <span class="text-red-600">FIRE</span></span>
                <span class="text-[8px] uppercase tracking-[0.26em] font-bold text-neutral-500 mt-0.5">PROTECT</span>
              </div>
            </div>
          </div>
        </header>
        <!-- Main Swiss Editorial Body -->
        <main class="w-full max-w-5xl mx-auto px-6 sm:px-10 py-6 sm:py-8 space-y-7">
          <!-- Hero Notice -->
          <section class="max-w-3xl">
            <div class="inline-flex items-center gap-2.5 text-xs font-medium text-neutral-500 mb-3">
              <span class="w-2 h-2 bg-red-600 inline-block shrink-0"></span>
              <span>Aviso de actualización técnica</span>
            </div>
            <h1 class="text-3xl sm:text-[42px] font-extrabold text-neutral-950 tracking-[-0.03em] leading-[1.06]">
              ${title}
            </h1>
            <p class="mt-3 text-sm sm:text-base text-neutral-600 leading-[1.6] max-w-2xl font-normal">
              ${message}
            </p>
            <div class="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a href="https://wa.me/${waPhone}?text=${encodeURIComponent('Hola OnFire Protect, me comunico desde su sitio web en mantenimiento.')}" target="_blank" rel="noopener noreferrer" class="px-5 py-3 rounded-md bg-neutral-950 hover:bg-neutral-800 text-white font-semibold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2.5">
                <svg class="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 00-8.44 15.08L2.05 22l5.06-1.33A9.91 9.91 0 1012.04 2zm0 18.08a8.18 8.18 0 01-4.17-1.14l-.3-.18-3.09.81.82-3.01-.19-.31a8.18 8.18 0 1115.11-4.35 8.19 8.19 0 01-8.18 8.18zm4.48-6.13c-.24-.12-1.45-.72-1.67-.8-.23-.08-.39-.12-.55.12-.17.24-.64.8-.78.96-.14.17-.29.19-.53.07-.25-.12-1.03-.38-1.97-1.22-.73-.65-1.22-1.45-1.36-1.7-.14-.24-.01-.37.11-.5.11-.11.24-.28.37-.43.12-.14.16-.24.24-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.24-.86.84-.86 2.04 0 1.21.88 2.38 1 2.54.13.17 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.54.1.47-.07 1.45-.59 1.66-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.47-.29z"/></svg>
                <span>Escribir por WhatsApp</span>
              </a>
              <a href="mailto:${store.escapeHtml(ONFIRE_DATA.company.email)}" class="px-5 py-3 rounded-md bg-white hover:bg-neutral-50 border border-neutral-300 hover:border-neutral-400 text-neutral-900 font-medium text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2.5">
                <svg class="w-4 h-4 text-neutral-500 shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                <span>${store.escapeHtml(ONFIRE_DATA.company.email)}</span>
              </a>
            </div>
          </section>
          <!-- 3-Column Architectural Hairline Ledger -->
          <section class="border-y border-neutral-200 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-200">
            <div class="py-5 md:pr-8">
              <p class="text-xs font-medium text-neutral-400 mb-1">Oficina matriz</p>
              <p class="text-sm font-semibold text-neutral-900 leading-snug">Mucho Lote 2, C.C. San Antonio Local 29</p>
              <p class="text-xs text-neutral-500 mt-0.5">Av. Costanera · Guayaquil, Ecuador</p>
              <a href="https://www.google.com/maps/search/?api=1&query=Av.+Costanera+C.C.+San+Antonio%2C+Guayaquil%2C+Ecuador" target="_blank" rel="noopener noreferrer" class="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700 underline underline-offset-4 decoration-red-600/30 hover:decoration-red-600 transition-colors">
                <span>Abrir en Google Maps</span>
              </a>
            </div>
            <div class="py-5 md:px-8">
              <p class="text-xs font-medium text-neutral-400 mb-1">Horario de atención</p>
              <p class="text-sm font-semibold text-neutral-900 leading-snug">${store.escapeHtml(ONFIRE_DATA.company.hours)}</p>
              <p class="text-xs text-neutral-500 mt-0.5">Asesoría en proyectos y suministro</p>
            </div>
            <div class="py-5 md:pl-8">
              <p class="text-xs font-medium text-neutral-400 mb-1">Canales operativos</p>
              <p class="text-sm font-semibold text-neutral-900 leading-snug">Cotizaciones y soporte técnico</p>
              <p class="text-xs text-neutral-500 mt-0.5 leading-relaxed">${eta}</p>
            </div>
          </section>
          <!-- Unboxed Certified Partner Logos -->
          <section class="space-y-3.5">
            <p class="text-xs font-medium text-neutral-500">
              Respaldo en sistemas certificados EN 54 y NFPA 72
            </p>
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-x-8 gap-y-4 items-center">
              ${trustLogos.map(b => `
                <div class="flex items-center justify-start sm:justify-center h-9">
                  <img src="${b.logo}" alt="${store.escapeHtml(b.name)}" class="max-h-6 sm:max-h-7 w-auto max-w-full object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-200" />
                </div>
              `).join('')}
            </div>
          </section>
        </main>
        <!-- Minimal Corporate Footer -->
        <footer class="w-full border-t border-neutral-200/90 bg-white">
          <div class="max-w-5xl mx-auto px-6 sm:px-10 py-4 flex items-center justify-between text-xs text-neutral-500">
            <span>© ${new Date().getFullYear()} OnFire Protect Ecuador. Todos los derechos reservados.</span>
          </div>
        </footer>
      </div>
    `;
  }
}
const router = new Router();
async function startApp() {
  await store.hydrateFromBackend();
  router.init('app-root');
  console.log('%cONFIRE PROTECT | GUAYAQUIL, ECUADOR', 'color: #ef4444; font-weight: bold; font-size: 14px;');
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
})();
