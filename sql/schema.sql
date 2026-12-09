-- ============================================================================
-- ONFIRE ECUADOR - ESQUEMA RELACIONAL MYSQL 8 / MARIADB (HOSTINGER)
-- Codificación: utf8mb4_unicode_ci
-- ============================================================================

SET NAMES utf8mb4;
SET time_zone = '-05:00';

CREATE TABLE IF NOT EXISTS `site_config` (
  `id` TINYINT UNSIGNED NOT NULL PRIMARY KEY,
  `version` INT UNSIGNED NOT NULL DEFAULT 3,
  `config_json` LONGTEXT NOT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `users` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `name` VARCHAR(140) NOT NULL,
  `email` VARCHAR(190) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('ADMIN', 'CLIENTE') NOT NULL DEFAULT 'CLIENTE',
  `role_title` VARCHAR(120) NOT NULL DEFAULT 'Cliente Registrado',
  `company` VARCHAR(160) DEFAULT 'Particular',
  `phone` VARCHAR(40) DEFAULT '',
  `avatar` VARCHAR(16) DEFAULT 'OF',
  `status` VARCHAR(32) NOT NULL DEFAULT 'Activo',
  `last_login` VARCHAR(64) DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `products` (
  `id` VARCHAR(80) NOT NULL PRIMARY KEY,
  `slug` VARCHAR(120) NOT NULL UNIQUE,
  `sku` VARCHAR(80) DEFAULT NULL,
  `name` VARCHAR(220) NOT NULL,
  `brand` VARCHAR(100) NOT NULL DEFAULT 'Detnov',
  `category` VARCHAR(100) NOT NULL DEFAULT 'Detección y Alarma',
  `category_name` VARCHAR(120) DEFAULT NULL,
  `type` ENUM('direct_sale', 'quote') NOT NULL DEFAULT 'direct_sale',
  `price` DECIMAL(12,2) DEFAULT NULL,
  `stock` INT NOT NULL DEFAULT 20,
  `thumbnail` VARCHAR(500) NOT NULL DEFAULT 'assets/images/prod-dod-220.svg',
  `gallery_json` TEXT DEFAULT NULL,
  `datasheet_url` VARCHAR(500) DEFAULT NULL,
  `short_desc` VARCHAR(500) DEFAULT NULL,
  `description` TEXT DEFAULT NULL,
  `features_json` TEXT DEFAULT NULL,
  `specs_json` TEXT DEFAULT NULL,
  `applications_json` TEXT DEFAULT NULL,
  `featured` TINYINT(1) NOT NULL DEFAULT 0,
  `in_stock` TINYINT(1) NOT NULL DEFAULT 1,
  `availability` VARCHAR(64) NOT NULL DEFAULT 'Disponible',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `orders` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `order_number` VARCHAR(40) NOT NULL UNIQUE,
  `user_id` VARCHAR(64) DEFAULT NULL,
  `customer_email` VARCHAR(190) NOT NULL,
  `customer_json` TEXT NOT NULL,
  `shipping_json` TEXT NOT NULL,
  `tax_json` TEXT DEFAULT NULL,
  `payment_method` VARCHAR(120) NOT NULL,
  `payment_status` VARCHAR(64) NOT NULL DEFAULT 'Pagado',
  `status` VARCHAR(64) NOT NULL DEFAULT 'Nuevo',
  `receipt_url` VARCHAR(500) DEFAULT NULL,
  `items_json` LONGTEXT NOT NULL,
  `subtotal` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `shipping_cost` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `taxes` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `total` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `order_date` VARCHAR(80) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_orders_email` (`customer_email`),
  INDEX `idx_orders_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `quotes` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `code` VARCHAR(50) NOT NULL UNIQUE,
  `client_name` VARCHAR(160) NOT NULL,
  `company` VARCHAR(180) DEFAULT 'Particular',
  `email` VARCHAR(190) NOT NULL,
  `phone` VARCHAR(40) DEFAULT '',
  `city` VARCHAR(80) DEFAULT 'Guayaquil',
  `request_type` VARCHAR(80) DEFAULT 'Proyecto',
  `solution` VARCHAR(220) DEFAULT NULL,
  `description` TEXT DEFAULT NULL,
  `status` VARCHAR(64) NOT NULL DEFAULT 'Nueva',
  `stage` VARCHAR(40) NOT NULL DEFAULT 'nueva',
  `assigned_to` VARCHAR(120) DEFAULT 'Por asignar',
  `estimated_value` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `quote_date` VARCHAR(64) NOT NULL,
  `prefer_whatsapp` TINYINT(1) NOT NULL DEFAULT 1,
  `has_attachment` TINYINT(1) NOT NULL DEFAULT 0,
  `attachment_name` VARCHAR(255) DEFAULT NULL,
  `attachment_url` VARCHAR(500) DEFAULT NULL,
  `notes_json` LONGTEXT DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_quotes_email` (`email`),
  INDEX `idx_quotes_stage` (`stage`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `customers` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `name` VARCHAR(160) NOT NULL,
  `company` VARCHAR(180) DEFAULT 'Particular',
  `email` VARCHAR(190) NOT NULL UNIQUE,
  `phone` VARCHAR(40) DEFAULT '',
  `city` VARCHAR(80) DEFAULT 'Guayaquil',
  `address` VARCHAR(255) DEFAULT '',
  `status` VARCHAR(40) NOT NULL DEFAULT 'Activo',
  `customer_type` VARCHAR(60) NOT NULL DEFAULT 'Cliente Online',
  `orders_count` INT UNSIGNED NOT NULL DEFAULT 0,
  `total_spent` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `last_order` VARCHAR(64) DEFAULT '',
  `quotes_count` INT UNSIGNED NOT NULL DEFAULT 0,
  `trainings_count` INT UNSIGNED NOT NULL DEFAULT 0,
  `notes` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `trainings` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `title` VARCHAR(220) NOT NULL,
  `category` VARCHAR(100) DEFAULT 'Formación Técnica',
  `modality` VARCHAR(100) DEFAULT 'Presencial · Guayaquil',
  `date_label` VARCHAR(100) NOT NULL,
  `time_label` VARCHAR(80) DEFAULT '09:00 - 13:00',
  `duration` VARCHAR(60) DEFAULT '4 horas',
  `instructor` VARCHAR(140) DEFAULT 'Equipo Ingeniería OnFire',
  `target_audience` VARCHAR(220) DEFAULT 'Ingenieros y personal técnico',
  `topics_json` TEXT DEFAULT NULL,
  `price` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `capacity` INT UNSIGNED NOT NULL DEFAULT 25,
  `enrolled` INT UNSIGNED NOT NULL DEFAULT 0,
  `status` VARCHAR(60) NOT NULL DEFAULT 'Inscripciones Abiertas',
  `status_type` VARCHAR(32) NOT NULL DEFAULT 'open',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `training_registrations` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `training_id` VARCHAR(64) NOT NULL,
  `first_name` VARCHAR(100) NOT NULL,
  `last_name` VARCHAR(100) NOT NULL,
  `company` VARCHAR(160) DEFAULT '',
  `job_role` VARCHAR(120) DEFAULT '',
  `email` VARCHAR(190) NOT NULL,
  `phone` VARCHAR(40) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_tr_training` (`training_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `leads_messages` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `kind` ENUM('lead', 'message') NOT NULL DEFAULT 'message',
  `reason` VARCHAR(120) DEFAULT 'Consulta Comercial',
  `name` VARCHAR(160) NOT NULL,
  `company` VARCHAR(160) DEFAULT '',
  `email` VARCHAR(190) NOT NULL,
  `phone` VARCHAR(40) DEFAULT '',
  `topic` VARCHAR(255) DEFAULT '',
  `message` TEXT DEFAULT NULL,
  `source` VARCHAR(120) DEFAULT 'Formulario Web',
  `status` VARCHAR(40) NOT NULL DEFAULT 'Nuevo',
  `unread` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `media_files` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `file_name` VARCHAR(200) NOT NULL,
  `original_name` VARCHAR(255) NOT NULL,
  `mime_type` VARCHAR(120) NOT NULL,
  `file_size` INT UNSIGNED NOT NULL DEFAULT 0,
  `file_url` VARCHAR(500) NOT NULL,
  `folder` VARCHAR(60) NOT NULL DEFAULT 'media',
  `uploaded_by` VARCHAR(120) DEFAULT 'Sistema',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `activity_logs` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `admin_name` VARCHAR(140) NOT NULL,
  `action_text` VARCHAR(500) NOT NULL,
  `ip_address` VARCHAR(64) DEFAULT '',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `password_resets` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `email` VARCHAR(190) NOT NULL,
  `token_hash` VARCHAR(64) NOT NULL,
  `expires_at` DATETIME NOT NULL,
  `used_at` DATETIME DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_pr_email` (`email`),
  INDEX `idx_pr_token` (`token_hash`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
