import express from 'express';
import {
  getStudentProfile,
  createOrUpdateStudentProfile,
  updateStudentProfile,
  deleteStudentProfile,
} from '../controllers/studentController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Protected routes
router.get('/profile', authenticate, getStudentProfile);
router.post('/profile', authenticate, createOrUpdateStudentProfile);
router.put('/profile/:id', authenticate, updateStudentProfile);
router.delete('/profile', authenticate, deleteStudentProfile);

export default router;
