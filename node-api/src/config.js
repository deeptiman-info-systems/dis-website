/**
 * Central environment configuration.
 *
 * This file loads .env only for local development and exposes typed runtime
 * values to the database, mailer, server, and route modules.
 */
const path = require('node:path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

function required(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

function commaSeparatedOrigins(value) {
  if (!value) return [];
  if (value === '*') return ['*'];
  return value.split(',').map((item) => item.trim()).filter(Boolean);
}

const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 3000),
  host: process.env.HOST || '0.0.0.0',
  trustProxy: process.env.TRUST_PROXY ? Number(process.env.TRUST_PROXY) : 1,
  corsOrigins: commaSeparatedOrigins(process.env.CORS_ORIGINS),
  database: {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || '',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'DIS-Website',
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT || 10),
    waitForConnections: true,
    charset: 'utf8mb4'
  },
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT || 465),
    secure: process.env.SMTP_SECURE !== 'false',
    auth: {
      user: process.env.SMTP_USER || '',
      pass: process.env.SMTP_PASSWORD || ''
    }
  },
  mail: {
    fromEmail: process.env.MAIL_FROM_EMAIL || 'noreply@deeptimaan.com',
    fromName: process.env.MAIL_FROM_NAME || 'Deeptimaan Info Systems',
    adminEmail: process.env.ADMIN_EMAIL || 'contact@deeptimaan.com'
  },
  uploadDir: path.resolve(__dirname, '../', process.env.UPLOAD_DIR || './uploads/resumes')
};

module.exports = {
  config,
  required
};
