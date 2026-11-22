/**
 * Centralized HTTP error middleware.
 *
 * Converts Zod, Multer, CORS, and unexpected failures into consistent public
 * JSON responses while retaining detailed server-side logs.
 */
const { ZodError } = require('zod');
const multer = require('multer');
const { logger } = require('../logger');

function formatZodErrors(error) {
  const errors = {};
  for (const issue of error.issues) {
    const key = issue.path.join('.') || 'form';
    errors[key] = issue.message;
  }
  return errors;
}

function errorHandler(error, _req, res, _next) {
  if (error instanceof ZodError) {
    res.status(400).json({ status: false, errors: formatZodErrors(error) });
    return;
  }

  if (error instanceof multer.MulterError) {
    const message = error.code === 'LIMIT_FILE_SIZE'
      ? 'File size must be less than 5MB'
      : 'File upload failed';
    res.status(400).json({ status: false, message });
    return;
  }

  if (error?.message?.includes('Only PDF')) {
    res.status(400).json({ status: false, message: error.message });
    return;
  }

  if (error.message === 'Origin not allowed by CORS') {
    res.status(403).json({ status: false, message: error.message });
    return;
  }

  logger.error({ err: error }, 'Unhandled API error');
  res.status(500).json({
    status: false,
    message: 'An unexpected error occurred'
  });
}

module.exports = { errorHandler };
