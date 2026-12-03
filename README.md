# ONFIRE PROTECT — Plataforma Web Comercial & Técnica

Propuesta frontend de nueva página web para **OnFire**, empresa especializada en protección y sistemas contra incendios, comercialización de equipos certificados, soluciones técnicas, consultoría y capacitaciones en **Guayaquil, Ecuador**.

---

## 🚀 Cómo Visualizar el Prototipo

El proyecto está construido íntegramente en tecnología web moderna (**Single Page Application con Vanilla JavaScript ES Modules + Tailwind CSS + Lucide Icons**), por lo que **no requiere instalación de dependencias Node.js ni procesos de compilación**.

### Opción 1: Servidor Local (Recomendado)
Abre una terminal en la carpeta del proyecto y ejecuta:
```bash
python -m http.server 8080
```
Luego abre tu navegador en:
```
http://localhost:8080
```

### Opción 2: Apertura Directa en Navegador
Haz doble clic sobre el archivo `index.html` para abrirlo directamente en cualquier navegador moderno (Chrome, Edge, Safari, Firefox). Gracias al enrutador basado en Hash (`#/`), todas las rutas y vistas funcionan de manera autónoma.

---

## 🎯 Los 3 Recorridos Comerciales Prioritarios

La plataforma implementa de forma completa y funcional los tres recorridos principales requeridos para la presentación comercial:

### 1. Recorrido 1 — Compra Directa
1. **Inicio** (`#/`): Explora el Hero con composición tecnológica, beneficios y productos destacados.
2. **Catálogo de Productos** (`#/productos`): Filtra por categoría, marca (Detnov, DSPA, etc.), orden o modalidad de venta.
3. **Ficha de Producto** (`#/producto/detnov-dod-220`): Visualiza galería con vistas técnicas, especificaciones EN 54, aplicaciones y descarga interactiva de ficha técnica.
4. **Carrito de Compras** (`#/carrito` y Quick Drawer lateral): Modifica cantidades, elimina ítems, calcula subtotal, entrega en Ecuador e IVA 15% con persistencia en `localStorage`.
5. **Checkout** (`#/checkout`): Flujo estructurado por pasos (Información, Entrega en Guayaquil/Ecuador, Facturación electrónica con RUC/Cédula y Pasarela de pago simulada con tarjeta o transferencia bancaria).
6. **Confirmación** (`#/confirmacion`): Pantalla de confirmación oficial con código de pedido `#ONF-XXXX`, detalle desglosado y botón para seguimiento directo en WhatsApp.

### 2. Recorrido 2 — Proyecto Empresarial & Cotización
1. **Inicio** (`#/`): Accede a la sección de soluciones o botón "Solicitar cotización".
2. **Soluciones para Empresas** (`#/soluciones`): Enfoque técnico de ingeniería en detección inteligente, notificación y supresión por aerosol condensado DSPA.
3. **Selección de Solución**: Haz clic en "Solicitar cotización para esta solución".
4. **Formulario de Cotización** (`#/cotizacion`): Pre-selecciona automáticamente el requerimiento. Permite adjuntar planos o documentos técnicos con vista previa y marcar preferencia de contacto vía WhatsApp.
5. **Confirmación de Solicitud**: Generación de código `#COT-2026-XXXX` con estructura de datos preparada para integración directa con **HubSpot CRM**.

### 3. Recorrido 3 — Capacitación y Formación Técnica
1. **Inicio** (`#/`): Vista previa de eventos en la sección de capacitación.
2. **Capacitaciones** (`#/capacitaciones`): Catálogo de actividades formativas con estado ("Inscripciones abiertas", "Próximamente"), fechas, modalidad (presencial Guayaquil / virtual) y temarios.
3. **Inscripción Interactiva**: Clic en "Inscribirme en esta actividad" abre un modal con campos corporativos (Nombre, Empresa, Cargo, Correo, Teléfono).
4. **Confirmación de Cupo**: Pantalla de registro exitoso con número de acreditación `#INS-2026-XXXX` y enlace directo para confirmación por WhatsApp.

---

## 🛠️ Características Principales Implementadas

- **Header Sticky Inteligente**: Compacta su altura al hacer scroll, incluye buscador interactivo, botón destacado de cotización y carrito con contador reactivo con microinteracciones.
- **WhatsApp Flotante Configurable**: Widget con selector interactivo de 5 motivos (Comprar producto, Solicitar cotización, Asesoría técnica, Soporte, Capacitaciones) y enlace dinámico directo.
- **Ficha Técnica Oficial con Impresión/PDF**: Vista emergente interactiva para cada producto con especificaciones certificadas del fabricante y botón de impresión en formato técnico.
- **Diferenciación Comercial Clara**: 
  - **Venta directa**: Precio visible, cantidad y compra online.
  - **Venta especializada / Proyecto**: "Precio bajo cotización" con derivación al formulario de ingeniería y asesoría técnica.
- **Buscador en Tiempo Real**: Modal de búsqueda rápida que filtra productos y soluciones técnicas con atajo `ESC`.
- **Estructura HubSpot CRM Ready**: Los formularios de cotización, contacto e inscripción preparan internamente payloads estructurados compatibles con las propiedades de Leads de HubSpot.
- **Identidad OnFire**: Paleta de color tecnológica (fondo oscuro `#07090e`, rojo de acción `#ef4444`, naranja complementario `#f97316`), sin imágenes de catástrofe, enfocado en prevención, ingeniería y seguridad humana.

---

## 📁 Estructura del Código

```
OnFire_demo/
├── index.html                  # Contenedor SPA principal con Tailwind CDN y Google Fonts
├── css/
│   └── styles.css              # Tipografía, animaciones de profundidad, scrollbars y print stylesheet
├── js/
│   ├── app.js                  # Punto de entrada de la aplicación
│   ├── data.js                 # Catálogo técnico verificado (Detnov, DSPA, normativas, capacitaciones)
│   ├── cart.js                 # Store reactivo del carrito con persistencia en localStorage
│   ├── router.js               # Enrutador cliente basado en hash con soporte de rutas dinámicas
│   ├── components/
│   │   ├── header.js           # Header sticky, menú móvil y drawer
│   │   ├── footer.js           # Footer corporativo completo con datos de Guayaquil
│   │   ├── whatsapp.js         # Widget flotante interactivo de WhatsApp
│   │   ├── toast.js            # Sistema no invasivo de notificaciones toast
│   │   └── modals.js           # Ficha técnica oficial, inscripción y búsqueda rápida
│   └── views/
│       ├── homeView.js         # Portada de alto impacto con hero y secciones completas
│       ├── productsView.js     # Tienda / catálogo con filtros por categoría, marca y tipo
│       ├── productDetailView.js# Ficha de producto premium con galería y especificaciones
│       ├── solutionsView.js    # Página técnica de ingeniería para proyectos
│       ├── quoteView.js        # Cotizador con carga de planos y preparado para CRM
│       ├── servicesView.js     # Pilares de soporte, asesoría y atención empresarial
│       ├── trainingsView.js    # Actividades y registro a capacitaciones
│       ├── aboutView.js        # Quiénes somos, enfoque y valores corporativos
│       ├── contactView.js      # Formulario de contacto y canal directo Guayaquil
│       ├── cartView.js         # Carrito de compra con cálculo de impuestos y entrega
│       ├── checkoutView.js     # Checkout por pasos (Contacto, Entrega, Facturación, Pago)
│       └── confirmationView.js # Confirmación de compra con resumen de factura
└── assets/
    └── images/                 # Gráficos vectoriales SVG de alta definición para equipos
```

---

## 🔒 Cumplimiento de Criterios

- Cero textos genéricos o de relleno (*Lorem Ipsum*).
- Cero términos de maqueta (*demo*, *placeholder*, *prototipo*, *mockup*).
- Datos técnicos y nombres oficiales basados en la documentación técnica de **Detnov** (centrales CAD-150, detectores DOD-220, pulsadores PCD-100, sirenas SGD-010) y **DSPA** (aerosoles condensados 5-1 y 11-1).
- Contextualizado en **Guayaquil, Ecuador** (moneda oficial USD, IVA 15%, soporte para facturación con RUC y provincias del país).
- 100% navegable y utilizable en frontend.
