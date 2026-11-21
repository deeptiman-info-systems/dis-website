-- ============================================================================
-- DIS Website Database Tables
-- ============================================================================
-- This SQL script creates all necessary tables for the DIS Website backend
-- Database: DIS-Website
-- Created for: Consultation Booking, Contact Form, Career Applications
-- ============================================================================

-- ============================================================================
-- TABLE 1: consultations
-- Purpose: Stores consultation booking requests from the booking form
-- ============================================================================
CREATE TABLE IF NOT EXISTS consultations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  company_name VARCHAR(255),
  requirement TEXT,
  booking_date DATE,
  booking_slot VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_booking_date (booking_date),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE 2: contacts
-- Purpose: Stores contact form submissions and inquiry requests
-- ============================================================================
CREATE TABLE IF NOT EXISTS contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  mobile VARCHAR(20),
  whatsapp VARCHAR(20),
  country VARCHAR(100),
  company_name VARCHAR(255),
  services TEXT,
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_country (country),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE 3: career_applications
-- Purpose: Stores career/job application submissions
-- ============================================================================
CREATE TABLE IF NOT EXISTS career_applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  position VARCHAR(255) NOT NULL,
  experience VARCHAR(50),
  resume LONGTEXT,
  cover_letter LONGTEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_position (position),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- VERIFICATION QUERIES
-- ============================================================================
-- Run these queries after creating tables to verify they were set up correctly:
--
-- SELECT TABLE_NAME, COLUMN_NAME, COLUMN_TYPE, IS_NULLABLE, COLUMN_KEY 
-- FROM INFORMATION_SCHEMA.COLUMNS 
-- WHERE TABLE_SCHEMA = 'DIS-Website' 
-- AND TABLE_NAME IN ('consultations', 'contacts', 'career_applications')
-- ORDER BY TABLE_NAME, ORDINAL_POSITION;
--
-- SELECT TABLE_NAME, TABLE_ROWS, TABLE_SIZE 
-- FROM information_schema.TABLES 
-- WHERE TABLE_SCHEMA = 'DIS-Website' 
-- AND TABLE_NAME IN ('consultations', 'contacts', 'career_applications');
-- ============================================================================
