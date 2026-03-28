import { z } from 'zod';

/**
 * User Registration Schema
 */
export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
      'Password must contain uppercase, lowercase, number, and special character'
    ),
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  role: z.enum(['student', 'mentor', 'admin']).optional().default('student'),
});

/**
 * User Login Schema
 */
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

/**
 * Student Profile Schema
 */
export const studentProfileSchema = z.object({
  alStream: z.enum(['Science', 'Commerce', 'Arts']),
  subjects: z
    .array(
      z.object({
        name: z.string(),
        result: z.enum(['A', 'B', 'C', 'S', 'F']),
        marks: z.number().min(0).max(100),
      })
    )
    .min(3, 'At least 3 subjects required'),
  zScore: z.number().min(0).max(2.0, 'Z-Score must be between 0 and 2.0'),
  careerAmbition: z.string().optional(),
  budgetRange: z.object({
    min: z.number().positive(),
    max: z.number().positive(),
    currency: z.enum(['LKR', 'USD']).optional().default('LKR'),
  }),
  preferredLocation: z.array(z.string()).optional(),
  languages: z.array(z.string()).optional(),
  interests: z.array(z.string()).optional(),
  skills: z.array(z.string()).optional(),
});

/**
 * University Schema
 */
export const universitySchema = z.object({
  name: z.string().min(3, 'University name is required'),
  type: z.enum(['Government', 'Private']),
  location: z.string(),
  district: z.string(),
  website: z.string().url().optional(),
  contactEmail: z.string().email().optional(),
  cutoffZScore: z.number().min(0).max(2.0),
  scholarshipsAvailable: z.boolean().optional(),
  facilities: z.array(z.string()).optional(),
});

/**
 * Course Schema
 */
export const courseSchema = z.object({
  universityId: z.string(),
  name: z.string().min(3),
  stream: z.enum(['Science', 'Commerce', 'Arts', 'Engineering']),
  duration: z.number().positive(),
  minimumZScore: z.number().min(0).max(2.0),
  tuitionFee: z.object({
    amount: z.number().positive(),
    currency: z.enum(['LKR', 'USD']).optional().default('LKR'),
    perYear: z.boolean(),
  }),
  careerOutcomes: z.array(z.string()).optional(),
  employmentRate: z.number().min(0).max(1).optional(),
});

/**
 * Validator middleware
 */
export const validate = (schema) => {
  return (req, res, next) => {
    try {
      const data = schema.parse(req.body);
      req.validatedData = data;
      next();
    } catch (error) {
      if (error.errors) {
        return res.status(400).json({
          success: false,
          message: 'Validation error',
          errors: error.errors,
        });
      }
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        error: error.message,
      });
    }
  };
};
