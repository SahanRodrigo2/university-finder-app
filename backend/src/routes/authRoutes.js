import express from 'express';
import { validate, registerSchema, loginSchema } from '../validators/schemas.js';
import {
  register,
  login,
  getCurrentUser,
  updateProfile,
  changePassword,
} from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

/**
 * POST /api/v1/auth/register
 * Register a new user
 */
router.post('/register', validate(registerSchema), register);

/**
 * POST /api/v1/auth/login
 * Login user
 */
router.post('/login', validate(loginSchema), login);

/**
 * GET /api/v1/auth/me
 * Get current user profile
 */
router.get('/me', authenticate, getCurrentUser);

/**
 * PUT /api/v1/auth/profile
 * Update user profile
 */
router.put('/profile', authenticate, updateProfile);

/**
 * POST /api/v1/auth/change-password
 * Change password
 */
router.post('/change-password', authenticate, changePassword);

export default router;
