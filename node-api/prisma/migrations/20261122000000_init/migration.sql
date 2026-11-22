CREATE TABLE IF NOT EXISTS `consultations` (
  `id` INTEGER NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `company_name` VARCHAR(255),
  `requirement` TEXT,
  `booking_date` DATE,
  `booking_slot` VARCHAR(50),
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX `idx_consultations_email` ON `consultations`(`email`);
CREATE INDEX `idx_consultations_booking_date` ON `consultations`(`booking_date`);
CREATE INDEX `idx_consultations_created_at` ON `consultations`(`created_at`);

CREATE TABLE IF NOT EXISTS `contacts` (
  `id` INTEGER NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `mobile` VARCHAR(20),
  `whatsapp` VARCHAR(20),
  `country` VARCHAR(100),
  `company_name` VARCHAR(255),
  `services` TEXT,
  `message` TEXT,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX `idx_contacts_email` ON `contacts`(`email`);
CREATE INDEX `idx_contacts_country` ON `contacts`(`country`);
CREATE INDEX `idx_contacts_created_at` ON `contacts`(`created_at`);

CREATE TABLE IF NOT EXISTS `career_applications` (
  `id` INTEGER NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `position` VARCHAR(255) NOT NULL,
  `experience` VARCHAR(50),
  `resume` VARCHAR(255),
  `cover_letter` TEXT,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX `idx_career_email` ON `career_applications`(`email`);
CREATE INDEX `idx_career_position` ON `career_applications`(`position`);
CREATE INDEX `idx_career_created_at` ON `career_applications`(`created_at`);
