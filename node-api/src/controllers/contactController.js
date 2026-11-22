/**
 * Contact HTTP controller.
 *
 * Maps HTTP requests to the contact service and preserves the existing
 * PHP-compatible success response contract.
 */
const { submitContact } = require('../services/contactService');

async function createContact(req, res, next) {
  try {
    const result = await submitContact(req.body);
    res.status(201).json({
      status: true,
      message: 'Contact saved successfully',
      id: result.id,
      adminMail: result.adminMail,
      customerMail: result.customerMail
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { createContact };
