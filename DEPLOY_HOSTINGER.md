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

## 5. Despliegue Automático (GitHub → Hostinger vía FTP/FTPS)
El repositorio incluye el workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) que, en cada `git push` a `main`, regenera `js/bundle.js` y sincroniza los archivos hacia Hostinger con `lftp` (login TLS cifrado + reintentos automáticos) sin sobrescribir `config/database.php` ni `uploads/`.

### Configurar secretos en GitHub (una sola vez)
1. En Hostinger ve a **hPanel → Archivos → Cuentas FTP** y copia:
   - **Servidor FTP (Host/IP)** (por ejemplo `ftp.tudominio.com` o la IP que muestra hPanel)
   - **Usuario FTP** (por ejemplo `u123456789` o `u123456789.tudominio.com`)
   - **Contraseña FTP**
   - Verifica el **Directorio** asignado a esa cuenta FTP (normalmente `public_html` o `/`).
2. En tu repositorio de GitHub ve a **Settings → Secrets and variables → Actions → New repository secret** y crea:
   - `FTP_SERVER`: el servidor FTP o IP de Hostinger.
   - `FTP_USERNAME`: tu usuario FTP de Hostinger.
   - `FTP_PASSWORD`: tu contraseña FTP.
   - *(Opcional)* `FTP_SERVER_DIR`: solo si tu cuenta FTP apunta **directamente** dentro de `public_html` (en ese caso pon `./`). Si no lo creas, usará `public_html/` por defecto.

### Primer despliegue de producción
1. Sube o edita `config/database.php` **una sola vez** en Hostinger (`public_html/config/database.php`) con los datos reales de MySQL de hPanel. El despliegue automático nunca lo sobrescribirá ni lo borrará porque está excluido en `.gitignore` y en `deploy.yml`.
2. Haz `git push origin main` y revisa la pestaña **Actions** en GitHub para confirmar que el despliegue finalizó en verde.
3. Si aún no habías inicializado la base de datos, ejecuta `https://tudominio.com/api/setup.php?token=TU_TOKEN` (sección 3).
