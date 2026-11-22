/**
 * Career HTTP controller.
 *
 * Passes validated HTTP multipart data and resume bytes to the career service.
 */
const { submitCareer } = require('../services/careerService');

async function createCareerApplication(req, res, next) {
  try {
    const result = await submitCareer(req.body, req.file);
    res.status(201).json({
      status: true,
      message: 'Application submitted successfully',
      file_name: result.fileName,
      adminMail: result.adminMail,
      customerMail: result.customerMail
    });
  } catch (error) {
    if (error.statusCode === 400) {
      res.status(400).json({ status: false, errors: error.validationErrors });
      return;
    }
    next(error);
  }
}

module.exports = { createCareerApplication };
