import express from 'express';
import {
  getUniversities,
  getUniversityById,
  createUniversity,
  updateUniversity,
  deleteUniversity,
  searchUniversities,
} from '../controllers/universityController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getUniversities);
router.get('/search', searchUniversities);
router.get('/:id', getUniversityById);

// Protected routes (require authentication)
router.post('/', authenticate, createUniversity);
router.put('/:id', authenticate, updateUniversity);
router.delete('/:id', authenticate, deleteUniversity);

export default router;
