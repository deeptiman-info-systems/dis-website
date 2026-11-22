/**
 * Consultation HTTP controller.
 *
 * Maps HTTP requests to the consultation service and preserves Angular
 * response fields.
 */
const { submitConsultation } = require('../services/consultationService');

async function createConsultation(req, res, next) {
  try {
    const result = await submitConsultation(req.body);
    res.status(201).json({
      success: true,
      message: 'Consultation booked successfully. Our team will contact you shortly.',
      id: result.id,
      adminMail: result.adminMail,
      customerMail: result.customerMail
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { createConsultation };
