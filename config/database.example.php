<?php
/**
 * ONFIRE - PLANTILLA DE CONFIGURACIÓN DE BASE DE DATOS (HOSTINGER)
 * Copia este archivo como config/database.php y coloca tus credenciales de hPanel -> Bases de Datos MySQL.
 */

return [
    'db_host' => getenv('ONFIRE_DB_HOST') ?: 'localhost',
    'db_port' => getenv('ONFIRE_DB_PORT') ?: '3306',
    'db_name' => getenv('ONFIRE_DB_NAME') ?: 'u123456789_onfire',
    'db_user' => getenv('ONFIRE_DB_USER') ?: 'u123456789_admin',
    'db_pass' => getenv('ONFIRE_DB_PASS') ?: 'CAMBIA_ESTA_CONTRASENA',
    'db_charset' => 'utf8mb4',

    // Clave de seguridad para ejecutar /api/setup.php por primera vez (cámbiala o elimina setup.php tras instalar)
    'setup_token' => getenv('ONFIRE_SETUP_TOKEN') ?: 'ONFIRE-SETUP-2026',

    // Límites de subida de archivos (10 MB por defecto)
    'max_upload_bytes' => 10 * 1024 * 1024,
    'allowed_origins' => []
];
