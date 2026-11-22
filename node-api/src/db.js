/**
 * Prisma MariaDB/MySQL ORM client.
 *
 * Prisma owns connection management and provides typed, parameterized
 * create/query operations plus migration tooling.
 */
const { PrismaClient } = require('@prisma/client');
const { PrismaMariaDb } = require('@prisma/adapter-mariadb');
const { config } = require('./config');

const adapter = new PrismaMariaDb({
  host: config.database.host,
  port: config.database.port,
  user: config.database.user,
  password: config.database.password,
  database: config.database.database,
  connectionLimit: config.database.connectionLimit
});

const prisma = new PrismaClient({
  adapter,
  log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error']
});

async function healthCheck() {
  await prisma.$queryRaw`SELECT 1 AS ok`;
}

async function closePool() {
  await prisma.$disconnect();
}

module.exports = { prisma, healthCheck, closePool };
