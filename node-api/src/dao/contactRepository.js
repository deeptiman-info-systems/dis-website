/**
 * Contact DAO.
 *
 * Encapsulates Prisma access for the contacts table. Services and controllers
 * never execute Prisma operations directly.
 */
const { prisma } = require('../db');

async function createContact(data) {
  return prisma.contact.create({ data });
}

module.exports = { createContact };
