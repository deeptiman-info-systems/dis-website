/**
 * SMTP delivery adapter.
 *
 * This module keeps Nodemailer configuration and delivery behavior in one
 * place so API routes remain independent of transport implementation.
 */
const nodemailer = require('nodemailer');
const { config } = require('./config');

const transporter = nodemailer.createTransport({
  host: config.smtp.host,
  port: config.smtp.port,
  secure: config.smtp.secure,
  auth: config.smtp.auth.user ? config.smtp.auth : undefined,
  pool: true,
  maxConnections: 3,
  maxMessages: 100
});

async function sendMail({ to, replyTo, subject, html, attachments = [] }) {
  return transporter.sendMail({
    from: {
      name: config.mail.fromName,
      address: config.mail.fromEmail
    },
    to,
    replyTo,
    subject,
    html,
    attachments
  });
}

async function verifyMail() {
  if (!config.smtp.host) return false;
  await transporter.verify();
  return true;
}

module.exports = { transporter, sendMail, verifyMail };
