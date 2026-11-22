/**
 * Contact API routes.
 *
 * Registers both modern and legacy PHP-compatible request paths.
 */
const express = require('express');
const { writeLimiter } = require('../middleware/rateLimiter');
const { createContact } = require('../controllers/contactController');

const router = express.Router();

router.post(
  ['/api/contact', '/api/contacts', '/backend/api/save-contact.php'],
  writeLimiter,
  createContact
);

module.exports = router;
