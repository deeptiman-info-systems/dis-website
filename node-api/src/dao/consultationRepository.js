/**
 * Consultation DAO.
 *
 * Encapsulates Prisma access for the consultations table.
 */
const { prisma } = require('../db');

async function createConsultation(data) {
  return prisma.consultation.create({ data });
}

module.exports = { createConsultation };
