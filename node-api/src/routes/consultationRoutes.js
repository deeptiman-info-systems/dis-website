/**
 * Consultation API routes.
 *
 * Supports the existing Angular route shape and a PHP-compatible URL.
 */
const express = require('express');
const { writeLimiter } = require('../middleware/rateLimiter');
const { createConsultation } = require('../controllers/consultationController');

const router = express.Router();

router.post(
  ['/api/consultations', '/api/consultation', '/backend/api/book-consultation.php'],
  writeLimiter,
  createConsultation
);

module.exports = router;
