/**
 * Contact business service.
 *
 * Validates application data, persists it through the contact DAO, and sends
 * admin/customer notifications without coupling HTTP concerns to business logic.
 */
const { contactSchema } = require('../validation');
const { createContact } = require('../dao/contactRepository');
const { sendSafely } = require('../mail/mailService');
const templates = require('../emailTemplates');
const { config } = require('../config');

async function submitContact(payload) {
  const data = contactSchema.parse(payload);
  const services = data.services.join(', ');

  const result = await createContact({
    fullName: data.full_name,
    email: data.email,
    mobile: data.mobile,
    whatsapp: data.whatsapp || '',
    country: data.country,
    companyName: data.company_name,
    services,
    message: data.message
  });

  const adminMail = await sendSafely({
    to: config.mail.adminEmail,
    replyTo: { name: data.full_name, address: data.email },
    subject: 'New Contact Inquiry',
    html: templates.contactAdminEmail(data, services)
  });

  const customerMail = await sendSafely({
    to: data.email,
    subject: 'We Received Your Inquiry',
    html: templates.contactCustomerEmail(data, services)
  });

  return { id: result.id, adminMail, customerMail };
}

module.exports = { submitContact };
