/**
 * Career application DAO.
 *
 * Encapsulates Prisma access for career applications and keeps resume metadata
 * mapped to the career_applications database model.
 */
const { prisma } = require('../db');

async function createCareerApplication(data) {
  return prisma.careerApplication.create({ data });
}

module.exports = { createCareerApplication };
