/**
 * Career resume multipart upload middleware.
 *
 * Buffers only allowed PDF/DOC/DOCX files, enforces the 5 MB limit, and keeps
 * resume bytes out of request logs.
 */
const multer = require('multer');
const path = require('node:path');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter(_req, file, callback) {
    const allowedMimeTypes = new Set([
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ]);
    const allowedExtensions = new Set(['.pdf', '.doc', '.docx']);
    if (!allowedMimeTypes.has(file.mimetype)
      && !allowedExtensions.has(path.extname(file.originalname).toLowerCase())) {
      callback(new Error('Only PDF, DOC and DOCX files are allowed'));
      return;
    }
    callback(null, true);
  }
});

module.exports = { careerUpload: upload.single('resume') };
