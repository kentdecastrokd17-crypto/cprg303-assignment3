import { z } from 'zod';

/**
 * Employee Information Form schema.
 *
 * Demonstrates:
 *  - required-field validation
 *  - min/max length validation
 *  - format validation (email, phone, postal code)
 */
export const employeeSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, 'Full name is required')
    .min(2, 'Full name must be at least 2 characters')
    .max(60, 'Full name must be under 60 characters'),

  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Enter a valid email address (e.g. name@example.com)'),

  phone: z
    .string()
    .trim()
    .min(1, 'Phone number is required')
    .regex(
      /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/,
      'Enter a valid phone number (e.g. (403) 555-1234)'
    ),

  jobTitle: z
    .string()
    .trim()
    .min(1, 'Job title is required')
    .min(2, 'Job title must be at least 2 characters')
    .max(50, 'Job title must be under 50 characters'),

  department: z.string().trim().min(1, 'Please select a department'),

  postalCode: z
    .string()
    .trim()
    .min(1, 'Postal code is required')
    .regex(
      /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/,
      'Enter a valid Canadian postal code (e.g. T2N 1N4)'
    ),

  startDate: z
    .string()
    .trim()
    .min(1, 'Start date is required')
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use the format YYYY-MM-DD'),
});

export type EmployeeFormValues = z.infer<typeof employeeSchema>;

export const departmentOptions = [
  'Engineering',
  'Human Resources',
  'Sales',
  'Marketing',
  'Finance',
  'Operations',
] as const;
