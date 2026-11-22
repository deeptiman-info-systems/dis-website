/**
 * Contract tests for request schemas and public health behavior.
 *
 * These tests protect the existing Angular and PHP-compatible API payload
 * shapes during migration and do not require database or SMTP credentials.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const supertest = require('supertest');
const app = require('../src/app');
const { contactSchema, consultationSchema, careerSchema } = require('../src/validation');

test('contact schema accepts the existing Angular payload', () => {
  const payload = {
    full_name: 'Test User',
    email: 'test@example.com',
    mobile: '9999999999',
    whatsapp: '9999999999',
    country: 'India',
    company_name: 'Example Ltd',
    services: ['IT Staffing'],
    message: 'We need a dedicated engineering team.'
  };
  assert.doesNotThrow(() => contactSchema.parse(payload));
});

test('consultation schema accepts the existing Angular payload', () => {
  const payload = {
    fullName: 'Test User',
    email: 'test@example.com',
    companyName: 'Example Ltd',
    requirement: 'Cloud migration',
    bookingDate: '2026-12-01',
    bookingSlot: '10:00 AM'
  };
  assert.doesNotThrow(() => consultationSchema.parse(payload));
});

test('career schema validates required fields', () => {
  assert.equal(careerSchema.safeParse({
    full_name: 'T',
    email: 'invalid',
    position: '',
    experience: '',
    cover_letter: 'short'
  }).success, false);
});

test('health endpoint returns service status', async () => {
  const response = await supertest(app).get('/health').expect(200);
  assert.equal(response.body.status, 'ok');
  assert.equal(response.body.service, 'dis-node-api');
});
