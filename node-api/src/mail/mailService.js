/**
 * Application mail service.
 *
 * Converts template-aware mail operations into failure-safe delivery calls.
 * Submission flows continue successfully even if SMTP is temporarily unavailable.
 */
const { sendMail } = require('../mailer');
const { logger } = require('../logger');

async function sendSafely(mail) {
  try {
    await sendMail(mail);
    return true;
  } catch (error) {
    logger.warn({ err: error }, 'SMTP delivery failed');
    return false;
  }
}

module.exports = { sendSafely };
