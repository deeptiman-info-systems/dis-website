/**
 * Career application business service.
 *
 * Coordinates file persistence, career DAO writes, and mail notifications.
 * Database or mail failures clean up the newly saved resume when appropriate.
 */
const path = require('node:path');
const fs = require('node:fs/promises');
const { careerSchema } = require('../validation');
const { createCareerApplication } = require('../dao/careerRepository');
const { sendSafely } = require('../mail/mailService');
const templates = require('../emailTemplates');
const { config } = require('../config');

function careerFileName(fullName, originalName) {
  const cleanName = fullName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  const extension = path.extname(originalName).toLowerCase();
  const timestamp = new Date().toISOString().replace(/[-:T.Z]/g, '').slice(0, 14);
  return `${cleanName}_${timestamp}${extension}`;
}

async function submitCareer(payload, resume) {
  if (!resume) {
    const error = new Error('Resume file is required');
    error.statusCode = 400;
    error.validationErrors = { resume: 'Resume file is required' };
    throw error;
  }

  const data = careerSchema.parse(payload);
  const fileName = careerFileName(data.full_name, resume.originalname);
  const savedPath = path.join(config.uploadDir, fileName);
  await fs.writeFile(savedPath, resume.buffer, { flag: 'wx', mode: 0o600 });

  try {
    await createCareerApplication({
      fullName: data.full_name,
      email: data.email,
      position: data.position,
      experience: data.experience,
      resume: fileName,
      coverLetter: data.cover_letter
    });
  } catch (error) {
    await fs.unlink(savedPath).catch(() => {});
    throw error;
  }

  const adminMail = await sendSafely({
    to: config.mail.adminEmail,
    replyTo: { name: data.full_name, address: data.email },
    subject: 'New Career Application',
    html: templates.careerAdminEmail(data, fileName),
    attachments: [{ filename: resume.originalname, content: resume.buffer }]
  });

  const customerMail = await sendSafely({
    to: data.email,
    subject: 'Application Received Successfully',
    html: templates.careerCustomerEmail(data)
  });

  return { fileName, adminMail, customerMail };
}

module.exports = { submitCareer };
