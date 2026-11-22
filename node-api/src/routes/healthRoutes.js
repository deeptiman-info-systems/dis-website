/**
 * Health and readiness routes.
 *
 * Separates process liveness from database readiness for hosting platforms.
 */
const express = require('express');
const { healthCheck } = require('../db');
const { logger } = require('../logger');

const router = express.Router();

router.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'dis-node-api',
    timestamp: new Date().toISOString()
  });
});

router.get('/ready', async (_req, res) => {
  try {
    await healthCheck();
    res.status(200).json({ status: 'ready' });
  } catch (error) {
    logger.error({ err: error }, 'Database readiness check failed');
    res.status(503).json({ status: 'not_ready' });
  }
});

module.exports = router;
