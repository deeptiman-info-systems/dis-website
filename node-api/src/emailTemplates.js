/**
 * HTML email templates for contact, consultation, and career workflows.
 *
 * User-provided values are escaped before rendering to prevent HTML injection
 * in outbound email bodies.
 */
function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function contactAdminEmail(data, services) {
  return `
    <h2>New Contact Inquiry</h2><hr>
    <p><strong>Full Name:</strong> ${escapeHtml(data.full_name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p><strong>Mobile:</strong> ${escapeHtml(data.mobile)}</p>
    <p><strong>WhatsApp:</strong> ${escapeHtml(data.whatsapp || '')}</p>
    <p><strong>Country:</strong> ${escapeHtml(data.country)}</p>
    <p><strong>Company Name:</strong> ${escapeHtml(data.company_name)}</p>
    <p><strong>Services:</strong> ${escapeHtml(services)}</p>
    <p><strong>Message:</strong><br>${escapeHtml(data.message).replaceAll('\n', '<br>')}</p>
  `;
}

function contactCustomerEmail(data, services) {
  return `
    <h2>Hello ${escapeHtml(data.full_name)},</h2>
    <p>Thank you for contacting us.</p>
    <p>Our team has received your inquiry and will connect with you shortly.</p>
    <hr><h3>Your Submitted Details</h3>
    <p><strong>Company:</strong> ${escapeHtml(data.company_name)}</p>
    <p><strong>Services:</strong> ${escapeHtml(services)}</p>
    <p>Regards,<br>Deeptimaan Info Systems</p>
  `;
}

function consultationAdminEmail(data) {
  return `
    <h2>New Consultation Request</h2><hr>
    <p><strong>Name:</strong> ${escapeHtml(data.fullName)}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p><strong>Company:</strong> ${escapeHtml(data.companyName)}</p>
    <p><strong>Requirement:</strong><br>${escapeHtml(data.requirement).replaceAll('\n', '<br>')}</p>
    <p><strong>Date:</strong> ${escapeHtml(data.bookingDate)}</p>
    <p><strong>Slot:</strong> ${escapeHtml(data.bookingSlot)}</p>
  `;
}

function consultationCustomerEmail(data) {
  return `
    <h2>Hello ${escapeHtml(data.fullName)},</h2>
    <p>Thank you for booking a consultation with us.</p>
    <p>Our team will contact you shortly.</p>
    <hr><h3>Booking Details</h3>
    <p><strong>Date:</strong> ${escapeHtml(data.bookingDate)}</p>
    <p><strong>Time:</strong> ${escapeHtml(data.bookingSlot)}</p>
    <p>Regards,<br>Deeptimaan Info Systems</p>
  `;
}

function careerAdminEmail(data, fileName) {
  return `
    <h2>New Career Application</h2><hr>
    <p><strong>Full Name:</strong> ${escapeHtml(data.full_name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p><strong>Position:</strong> ${escapeHtml(data.position)}</p>
    <p><strong>Experience:</strong> ${escapeHtml(data.experience)}</p>
    <p><strong>Cover Letter:</strong><br>${escapeHtml(data.cover_letter).replaceAll('\n', '<br>')}</p>
    <p><strong>Resume:</strong> ${escapeHtml(fileName)}</p>
  `;
}

function careerCustomerEmail(data) {
  return `
    <h2>Hello ${escapeHtml(data.full_name)},</h2>
    <p>Thank you for applying at Deeptimaan Info Systems.</p>
    <p>We have received your application for the position of <strong>${escapeHtml(data.position)}</strong>.</p>
    <p>Our HR team will review your profile and contact you shortly if shortlisted.</p>
    <p>Regards,<br>Deeptimaan Info Systems</p>
  `;
}

module.exports = {
  contactAdminEmail,
  contactCustomerEmail,
  consultationAdminEmail,
  consultationCustomerEmail,
  careerAdminEmail,
  careerCustomerEmail
};
