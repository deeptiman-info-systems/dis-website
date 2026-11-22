/**
 * Public form submission rate limiter.
 *
 * Applies a bounded request window to contact, consultation, and career write
 * endpoints to reduce abuse without affecting GET health checks.
 */
const rateLimit = require('express-rate-limit');

const writeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 60,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { status: false, message: 'Too many requests. Please try again later.' }
});

module.exports = { writeLimiter };
