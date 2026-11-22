/**
 * Shared request schemas for all public write endpoints.
 *
 * Zod validates and normalizes request data before it reaches database or
 * filesystem operations. This prevents malformed or oversized payloads.
 */
const { z } = require('zod');

const phoneSchema = z.string().trim().regex(/^[0-9]{10,15}$/, 'Invalid mobile number');

const contactSchema = z.object({
  full_name: z.string().trim().min(3, 'Full name must be at least 3 characters').max(255),
  email: z.string().trim().email('Invalid email format').max(255),
  mobile: phoneSchema,
  whatsapp: z.union([phoneSchema, z.literal('')]).optional(),
  country: z.string().trim().min(1, 'Country is required').max(100),
  company_name: z.string().trim().min(1, 'Company name is required').max(255),
  services: z.array(z.string().trim().min(1)).min(1, 'Please select at least one service'),
  message: z.string().trim().min(1, 'Message is required').max(500, 'Message cannot exceed 500 characters')
}).strict();

const consultationSchema = z.object({
  fullName: z.string().trim().min(1, 'FullName is required').max(255),
  email: z.string().trim().email('Invalid email format').max(255),
  companyName: z.string().trim().min(1, 'CompanyName is required').max(255),
  requirement: z.string().trim().min(1, 'Requirement is required').max(2000),
  bookingDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Booking date must use YYYY-MM-DD'),
  bookingSlot: z.string().trim().min(1, 'BookingSlot is required').max(50)
}).strict();

const careerSchema = z.object({
  full_name: z.string().trim().min(3, 'Full name must be minimum 3 characters').max(255),
  email: z.string().trim().email('Invalid email address').max(255),
  position: z.string().trim().min(1, 'Position is required').max(255),
  experience: z.string().trim().min(1, 'Experience is required').max(50),
  cover_letter: z.string().trim().min(20, 'Cover letter must be minimum 20 characters').max(5000)
});

module.exports = { contactSchema, consultationSchema, careerSchema };
