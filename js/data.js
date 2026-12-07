/**
 * ONFIRE - BASE DE DATOS Y CATÁLOGO TÉCNICO
 * Empresa: OnFire (Guayaquil, Ecuador)
 * Especialidad: Protección y sistemas contra incendios, detección, alarma, extinción, capacitación y soluciones técnicas.
 */

export const ONFIRE_DATA = {
  company: {
    name: "OnFire",
    tagline: "Tecnología, conocimiento y soluciones para protección contra incendios",
    location: "Av. Costanera C.C. San Antonio, Guayaquil, Ecuador",
    phone: "+593 98 992 1290",
    phoneClean: "593989921290",
    email: "soporte@onfireprotect.com",
    quoteEmail: "soporte@onfireprotect.com",
    hours: "Lunes a Viernes: 08:30 - 17:30",
    addressSummary: "Av. Costanera C.C. San Antonio · Guayaquil, Ecuador",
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
      origin: "Alemania",
      logo: "assets/images/brands/bosch.png",
      tagline: "Sistemas de alarma inteligente y audioevacuación",
      specialty: "Paneles modulares de alta escalabilidad y periféricos direccionables."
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
      origin: "Fire Alarm Systems",
      logo: "assets/images/brands/jadebird.png",
      tagline: "Sistemas de detección y alarma contra incendios",
      specialty: "Centrales, módulos e instrumentación direccionable para obra comercial."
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
      specialty: "Soluciones de seguridad y detección con normativas internacionales."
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
      type: "quote", // quote based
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
      techSheetUrl: "#fichatecnica-mad-450"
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
      title: "Supresión por Aerosol Condensado (DSPA)",
      tagline: "Extinción no presurizada, ecológica y sin tuberías",
      summary: "Soluciones de supresión de vanguardia mediante micropartículas de sales potásicas que sofocan la reacción en cadena del fuego sin agotar el oxígeno.",
      description: "La tecnología DSPA representa un salto cualitativo en la protección de activos críticos. Al no requerir depósitos presurizados, válvulas complejas ni extensas redes de tubería, se convierte en la opción más rápida, económica y segura de proteger tableros eléctricos, cuartos de servidores y maquinaria.",
      benefits: [
        "Cero impacto ambiental: ODP = 0 (capa de ozono) y GWP = 0 (calentamiento global).",
        "Seguro para equipos electrónicos: no conductor de la electricidad y no corrosivo.",
        "Instalación sin interrupción operativa y sin necesidad de pruebas hidrostáticas.",
        "Vida útil de hasta 15 años con bajísimo costo de mantenimiento preventivo."
      ],
      applications: [
        "Tableros de control eléctrico y salas de generadores diésel.",
        "Centros de datos (Data Centers), racks de TI y salas de servidores.",
        "Compartimentos de maquinaria pesada y cuartos de baterías."
      ],
      relatedProducts: ["dspa-5-1", "dspa-11-1"],
      icon: "shield-alert"
    },
    {
      id: "proyectos-ingenieria",
      title: "Soluciones para Proyectos Empresariales",
      tagline: "Ingeniería integral desde el dimensionamiento hasta la puesta en marcha",
      summary: "Asesoramiento técnico para proyectistas, integradores y empresas que requieren sistemas de protección adaptados a requerimientos constructivos exigentes.",
      description: "Acompañamos a su equipo de infraestructura y seguridad en la selección de tecnologías idóneas. Evaluamos planos, áreas de riesgo, factores ambientales y cargas de fuego para proponer la arquitectura técnica más eficiente y escalable.",
      benefits: [
        "Revisión y compatibilidad con normativas de construcción y cuerpos de bomberos.",
        "Optimización de costos combinando lazos analógicos y zonas convencionales.",
        "Canales directos de soporte técnico en Guayaquil y soporte para comisionamiento.",
        "Capacitación para el personal operativo del cliente."
      ],
      applications: [
        "Nuevos desarrollos inmobiliarios e industriales en Guayaquil y a nivel nacional.",
        "Modernización y retrofitting de sistemas de alarma obsoletos.",
        "Proyectos llave en mano con integradores y contratistas eléctricos."
      ],
      relatedProducts: ["detnov-cad-150-2", "detnov-mad-401"],
      icon: "layers"
    }
  ],

  services: [
    {
      id: "asesoria-especializada",
      title: "Asesoría Técnica Especializada",
      icon: "clipboard-check",
      description: "Orientación técnica y evaluación preliminar para definir la mejor configuración tecnológica contra incendios según las características de cada inmueble o proyecto.",
      scope: [
        "Interpretación de planos y distribución preliminar de sensores.",
        "Selección de tecnología adecuada (convencional, analógica o supresión).",
        "Alineación con criterios de prevención y seguridad de la industria."
      ]
    },
    {
      id: "soporte-tecnico",
      title: "Soporte Técnico y Puesta en Marcha",
      icon: "wrench",
      description: "Acompañamiento a instaladores, ingenieros e integradores para la configuración, direccionamiento, detección de fallos y comisionamiento de paneles y periféricos.",
      scope: [
        "Programación de lazos analógicos y maniobras causa-efecto.",
        "Diagnóstico de averías de lazo, tierras o resistencias de línea.",
        "Pruebas funcionales de disparo y reporte de supervisión."
      ]
    },
    {
      id: "soluciones-proyectos",
      title: "Soluciones para Proyectos",
      icon: "briefcase",
      description: "Dimensionamiento y suministro estructurado para proyectos comerciales, industriales y residenciales que requieren cotizaciones por volumen o soluciones a medida.",
      scope: [
        "Listas de materiales detalladas y fichas técnicas unificadas.",
        "Planes de entrega por etapas de obra constructiva.",
        "Canales de cotización ágiles con atención personalizada."
      ]
    },
    {
      id: "atencion-empresarial",
      title: "Atención Empresarial y Canales Corporativos",
      icon: "building-2",
      description: "Atención prioritaria para administradores de edificios, empresas de mantenimiento, jefaturas de seguridad industrial e integradores de seguridad electrónica.",
      scope: [
        "Canal exclusivo de WhatsApp y asesor técnico asignado.",
        "Cotizaciones formales en formato PDF para aprobación gerencial.",
        "Condiciones de entrega en Guayaquil y despachos a nivel nacional."
      ]
    }
  ],

  trainings: [
    {
      id: "cap-paneles-detnov",
      title: "Configuración y Puesta en Marcha de Paneles de Detección Inteligente",
      modality: "Presencial (Guayaquil) y Streaming en directo",
      date: "18 de Noviembre de 2026",
      time: "09:00 - 13:00 (Hora Ecuador)",
      duration: "4 horas académicas",
      status: "Inscripciones abiertas",
      statusType: "open", // open, coming_soon, closed
      targetAudience: "Técnicos instaladores, integradores de seguridad electrónica e ingenieros de proyectos.",
      summary: "Aprende de forma práctica los procedimientos de programación, direccionamiento de periféricos, detección de fallas de lazo y maniobras de activación en paneles analógicos Detnov.",
      topics: [
        "Topología y cálculo de longitudes de lazo analógico.",
        "Configuración de algoritmos de discriminación de humo y temperatura.",
        "Asignación de módulos de entrada/salida y supervisión de sistemas de rociadores.",
        "Uso de software de programación y herramientas de diagnóstico."
      ],
      requirements: "Conocimientos básicos en electricidad o sistemas de baja tensión. Se entrega certificado digital de asistencia.",
      speaker: "Ingeniero Especialista en Sistemas de Detección OnFire"
    },
    {
      id: "cap-supresion-dspa",
      title: "Diseño y Aplicación de Sistemas de Supresión por Aerosol Condensado DSPA",
      modality: "Virtual en vivo (Acceso interactivo)",
      date: "03 de Diciembre de 2026",
      time: "15:00 - 18:00 (Hora Ecuador)",
      duration: "3 horas técnicas",
      status: "Inscripciones abiertas",
      statusType: "open",
      targetAudience: "Jefes de seguridad industrial, consultores de ingeniería, diseñadores eléctricos y contratistas.",
      summary: "Descubre los fundamentos termoquímicos de la extinción por aerosol seco, cálculo de densidades de diseño volumétrico y aplicaciones críticas en tableros y centros de cómputo.",
      topics: [
        "Mecanismo de corte de la reacción en cadena de la llama.",
        "Cálculo de volumen neto y selección de generadores DSPA 11 y DSPA 5.",
        "Criterios de seguridad personal y compatibilidad con equipos electrónicos.",
        "Integración con paneles de detección para disparo eléctrico secuencial."
      ],
      requirements: "Dirigido a profesionales del sector de protección y prevención de incendios.",
      speaker: "Especialista en Tecnologías de Supresión de Incendios"
    },
    {
      id: "cap-criterios-edificaciones",
      title: "Criterios Esenciales de Detección y Alarma en Edificaciones Comerciales",
      modality: "Híbrida (Guayaquil / Conexión digital)",
      date: "21 de Enero de 2027",
      time: "09:30 - 12:30 (Hora Ecuador)",
      duration: "3 horas",
      status: "Próximamente",
      statusType: "coming_soon",
      targetAudience: "Administradores de condominios, arquitectos, peritos de seguridad ocupacional.",
      summary: "Sesión enfocada en las buenas prácticas de ubicación de sensores ópticos, pulsadores y sirenas para optimizar la seguridad y cumplir con inspecciones de bomberos.",
      topics: [
        "Zonificación de inmuebles según tipo de ocupación.",
        "Evitar falsas alarmas recurrentes por corrientes de aire o vapor.",
        "Planes de evacuación visual y sonora coordinada.",
        "Requisitos de mantenimiento periódico y bitácora de eventos."
      ],
      requirements: "Abierto a profesionales vinculados a la administración y seguridad de inmuebles.",
      speaker: "Equipo Técnico OnFire"
    }
  ],

  articles: [
    {
      id: "como-funciona-sistema-deteccion",
      title: "¿Cómo funciona un sistema de detección de incendios?",
      category: "Detección",
      readTime: "4 min de lectura",
      date: "Octubre 2026",
      summary: "Conoce los principios de funcionamiento entre los sistemas analógicos direccionables y convencionales, y cómo los sensores ópticos y térmicos identifican un conato en segundos.",
      content: `Un sistema de detección de incendios es el cerebro preventivo de cualquier edificación moderna. Su misión principal es identificar la presencia de calor anómalo, partículas de humo o combustión en su fase más temprana, permitiendo activar protocolos de evacuación y aviso antes de que las llamas tomen fuerza.

En los sistemas **analógicos direccionables**, cada detector actúa como un sensor inteligente que envía continuamente lecturas de valor analógico a la central de control. Esto permite que el panel distinga entre un incremento paulatino de polvo o vapor (que solo requiere limpieza preventiva) y una concentración real de humo combustible. Además, la central indica con nombre exacto el lugar del evento (ej. "Piso 3 - Sala de Servidores").

Por otro lado, los sistemas **convencionales** dividen el edificio en zonas físicas (ej. Zona 1: Planta Baja), siendo una alternativa sumamente costo-eficiente para locales más pequeños donde la inspección visual de la zona es inmediata.

Contar con equipos certificados bajo normativas reconocidas (como EN 54 o NFPA 72) asegura que los tiempos de respuesta y la fiabilidad de las comunicaciones cumplan con los más rigurosos estándares de seguridad humana.`
    },
    {
      id: "diferencias-deteccion-alarma-extincion",
      title: "Diferencias entre detección, alarma y extinción",
      category: "Ingeniería Contra Incendios",
      readTime: "5 min de lectura",
      date: "Octubre 2026",
      summary: "Identificar el rol de cada etapa es fundamental para diseñar una protección integral que garantice evacuación oportuna y mitigación efectiva del fuego.",
      content: `A menudo se confunden los términos o se asume que un solo equipo realiza todas las funciones. Sin embargo, una protección integral contra incendios se articula en tres etapas complementarias:

1. **Detección (Identificar):**
Es la fase sensorial. Los detectores ópticos, térmicos, por aspiración o pulsadores manuales detectan la anomalía inicial y envían la señal a la central. Su objetivo es advertir el peligro cuando aún es controlable.

2. **Alarma y Notificación (Avisar):**
Es la fase de comunicación humana. Las sirenas acústicas, las campanas, las luces estroboscópicas y los mensajes de voz guían a las personas hacia las salidas de emergencia. La alarma salva vidas facilitando la evacuación rápida y ordenada.

3. **Extinción y Supresión (Combatir):**
Es la fase de neutralización física. Comprende desde los extintores portátiles manuales hasta sistemas automáticos de extinción por aerosol condensado (como DSPA) o rociadores de agua. Se activan para contener o extinguir el fuego en el área protegida sin poner en peligro a los ocupantes.

En OnFire asesoramos a empresas y proyectistas para que estas tres fases trabajen en perfecta sincronía, garantizando la seguridad de vidas y la preservación de activos.`
    },
    {
      id: "buenas-practicas-prevencion-incendios",
      title: "Buenas prácticas para fortalecer la prevención contra incendios",
      category: "Prevención & Seguridad",
      readTime: "3 min de lectura",
      date: "Octubre 2026",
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
      answer: "Sí. Los productos habilitados para venta directa cuentan con precio publicado y pueden agregarse al carrito para procesar la compra desde nuestra tienda digital."
    },
    {
      question: "¿Todos los productos tienen precio publicado?",
      answer: "No todos. Determinados equipos especializados, paneles de gran capacidad o sistemas de extinción requieren conocer previamente las características y dimensiones del proyecto para preparar una cotización precisa y adecuada a sus necesidades."
    },
    {
      question: "¿Puedo solicitar asesoría?",
      answer: "Sí. Nuestro equipo técnico brinda orientación para ayudarle a elegir los equipos idóneos. Puede comunicarse a través de nuestros formularios en línea o directamente mediante nuestro canal de WhatsApp."
    },
    {
      question: "¿Puedo solicitar una cotización para mi empresa?",
      answer: "Sí. La sección de cotizaciones permite enviar información detallada sobre el requerimiento de su empresa o proyecto, incluyendo la opción de adjuntar planos o documentación técnica."
    },
    {
      question: "¿OnFire ofrece capacitaciones?",
      answer: "Sí. Impartimos capacitaciones técnicas y webinars especializados sobre configuración de paneles, diseño de supresión y buenas prácticas en seguridad contra incendios. Las actividades disponibles pueden consultarse en la sección de capacitaciones."
    },
    {
      question: "¿Dónde se encuentra OnFire?",
      answer: "OnFire está ubicada en Av. Costanera C.C. San Antonio, Guayaquil, Ecuador, brindando atención técnica, comercial y despacho de soluciones para empresas y proyectos a nivel nacional."
    }
  ],

  whyChooseUs: [
    {
      title: "Atención técnica especializada",
      desc: "Orientación profesional enfocada en comprender la necesidad real de su instalación antes de proponer un equipo.",
      icon: "user-check"
    },
    {
      title: "Tecnología para protección contra incendios",
      desc: "Selección de fabricantes internacionales con certificaciones reconocidas bajo normativas EN 54 y NFPA.",
      icon: "cpu"
    },
    {
      title: "Soluciones adaptables",
      desc: "Desde la compra directa de dispositivos individuales hasta arquitecturas completas para proyectos corporativos.",
      icon: "sliders"
    },
    {
      title: "Canales directos de atención",
      desc: "Comunicación ágil y directa vía WhatsApp, correo corporativo y seguimiento personalizado en Guayaquil.",
      icon: "message-circle"
    },
    {
      title: "Conocimiento técnico compartido",
      desc: "Compromiso con la cultura de prevención mediante capacitaciones, webinars y contenido especializado.",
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
