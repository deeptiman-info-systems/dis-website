/**
 * HTTP process entry point.
 *
 * Starts the Express app on the configured host and port, prepares persistent
 * upload storage, and performs graceful shutdown for hosting platforms.
 */
const http = require('node:http');
const fs = require('node:fs/promises');
const app = require('./app');
const { config } = require('./config');
const { closePool } = require('./db');
const pino = require('pino');

const logger = pino({ level: process.env.LOG_LEVEL || 'info' });
const server = http.createServer(app);

async function start() {
  // Create the resume directory before accepting requests.
  await fs.mkdir(config.uploadDir, { recursive: true, mode: 0o700 });

  server.listen(config.port, config.host, () => {
    logger.info({ host: config.host, port: config.port }, 'DIS Node API started');
  });
}

start().catch((error) => {
  logger.fatal({ err: error }, 'Failed to initialize DIS Node API');
  process.exit(1);
});

let shuttingDown = false;
async function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  logger.info({ signal }, 'Shutting down');
  server.close(async () => {
    await closePool();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
