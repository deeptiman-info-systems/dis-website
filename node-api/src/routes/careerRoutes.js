/**
 * Career API routes.
 *
 * Adds resume multipart parsing before passing the request to the controller.
 */
const express = require('express');
const { writeLimiter } = require('../middleware/rateLimiter');
const { careerUpload } = require('../middleware/careerUpload');
const { createCareerApplication } = require('../controllers/careerController');

const router = express.Router();

router.post(
  ['/api/careers', '/api/career', '/backend/api/career.php'],
  writeLimiter,
  careerUpload,
  createCareerApplication
);

module.exports = router;
