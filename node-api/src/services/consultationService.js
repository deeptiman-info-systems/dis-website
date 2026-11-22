/**
 * Consultation business service.
 *
 * Validates and persists a consultation, then sends admin and customer mail.
 */
const { consultationSchema } = require('../validation');
const { createConsultation } = require('../dao/consultationRepository');
const { sendSafely } = require('../mail/mailService');
const templates = require('../emailTemplates');
const { config } = require('../config');

async function submitConsultation(payload) {
  const data = consultationSchema.parse(payload);

  const result = await createConsultation({
    fullName: data.fullName,
    email: data.email,
    companyName: data.companyName,
    requirement: data.requirement,
    bookingDate: new Date(`${data.bookingDate}T00:00:00Z`),
    bookingSlot: data.bookingSlot
  });

  const adminMail = await sendSafely({
    to: config.mail.adminEmail,
    replyTo: { name: data.fullName, address: data.email },
    subject: 'New Consultation Booking',
    html: templates.consultationAdminEmail(data)
  });

  const customerMail = await sendSafely({
    to: data.email,
    subject: 'Consultation Request Received',
    html: templates.consultationCustomerEmail(data)
  });

  return { id: result.id, adminMail, customerMail };
}

module.exports = { submitConsultation };
