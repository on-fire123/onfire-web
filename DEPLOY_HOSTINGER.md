# Guía de Despliegue en Hostinger (PHP 8+ & MySQL)

Esta guía explica cómo subir **OnFire** a un plan de **Hosting Web Compartido / Business de Hostinger** (`public_html`).

---

## 1. Archivos que debes subir a `public_html/`
Sube todo el contenido del proyecto excepto carpetas temporales de pruebas locales (`test_results/`, `chrome_temp/`, `run_e2e_tests.py`, `build_bundle.py`):

- `index.html`
- `.htaccess`
- `api/` (todos los archivos `.php`)
- `assets/`
- `config/` (`database.php` y `database.example.php`)
- `css/`
- `js/` (`bundle.js` y módulos)
- `sql/` (`schema.sql` y `seed_data.json`)
- `uploads/` (carpeta con `.htaccess` de seguridad incluido)

> **Permisos:** Asegúrate en File Manager de Hostinger que la carpeta `uploads/` tenga permisos `755` para guardar imágenes, PDFs y comprobantes.

---

## 2. Crear la Base de Datos MySQL en Hostinger (hPanel)
1. Ingresa a **hPanel → Bases de Datos → Gestión**.
2. Crea una nueva base de datos MySQL y su usuario (anota exactamente: **Nombre de BD**, **Usuario MySQL** y **Contraseña**; el host en Hostinger suele ser `localhost`).
3. Edita el archivo [`config/database.php`](config/database.php) con esos datos:
   ```php
   'db_host' => 'localhost',
   'db_name' => 'uXXXXXXX_onfire',
   'db_user' => 'uXXXXXXX_admin',
   'db_pass' => 'TU_CONTRASENA_MYSQL',
   'setup_token' => 'CAMBIA_ESTE_TOKEN_SEGURO',
   ```

---

## 3. Inicializar Tablas y Datos Iniciales (1 clic)
Abre en tu navegador:
`https://tudominio.com/api/setup.php?token=CAMBIA_ESTE_TOKEN_SEGURO`

El instalador en modo producción limpio:
- Ejecuta automáticamente `sql/schema.sql` (crea las 11 tablas en MySQL).
- Carga **únicamente** la configuración base del CMS, los 10 productos técnicos reales y las 3 capacitaciones (con 0 inscritos), **sin pedidos, cotizaciones, clientes ni leads ficticios de demostración**.
- Crea las carpetas `uploads/products`, `uploads/datasheets`, `uploads/quotes`, `uploads/receipts` y `uploads/media`.
- Crea la cuenta inicial de **Administrador**:
  - **Email:** `admin@onfire.ec`
  - **Contraseña:** `OnFireAdmin2026!`
*(Si en algún entorno de prueba quisieras cargar pedidos/cotizaciones de ejemplo, puedes añadir `&demo=1` al final de la URL.)*

> **Seguridad obligatoria tras instalar:** Inicia sesión en `/#/login` y cambia o elimina `api/setup.php` (o cambia `setup_token` a una cadena aleatoria), y actualiza las contraseñas por defecto.

---

## 4. Subida Real de Archivos Habilitada
Con este backend activo en `http://` o `https://`, ya funcionan en servidor real:
- **Productos (`#/admin/productos`)**: subida de imagen propia (JPG/PNG/WEBP/SVG) y ficha técnica PDF.
- **Configuración Web (`#/admin/configuracion-web`)**: subida de imagen personalizada para el Hero.
- **Biblioteca de Medios (`#/admin/medios`)**: subida, copia de ruta y eliminación real en servidor.
- **Cotizaciones (`#/cotizacion`)**: subida real de planos/especificaciones PDF o imágenes (hasta 10 MB) descargables desde el Kanban Admin.
- **Checkout (`#/checkout`)**: carga opcional de comprobante bancario revisable en `#/admin/pedidos`.

---

## 5. Despliegue Automático (GitHub → Hostinger con Git + Webhook)
El repositorio está configurado para desplegarse automáticamente en Hostinger mediante **hPanel → Avanzado → Git + Webhook**:
1. En **Administrador de archivos**, vacía `public_html/` (borra `default.php` inicial de Hostinger) antes del primer despliegue.
2. En **hPanel → Avanzado → Git**:
   - Repositorio: URL SSH de tu repo privado (`git@github.com:on-fire123/onfire-web.git`), añadiendo la clave SSH que muestra Hostinger en **GitHub → Settings → Deploy keys**.
   - Rama: `main` | Directorio de instalación: vacío (para publicar directo en `public_html/`).
3. Pulsa **Auto-Despliegue**, copia la URL de Webhook de Hostinger y agrégala en **GitHub → Settings → Webhooks → Add webhook** (`application/json`, evento *Just the push event*).

*(Nota: `.htaccess` bloquea el acceso público HTTP a `.git/` y `.github/`, y `.gitignore` protege `config/database.php` y `uploads/*` para que ningún `git pull` los sobrescriba).*
