import express from 'express';
import { getCareers, getCareerById, searchCareers } from '../controllers/careerController.js';

const router = express.Router();

// Public routes
router.get('/', getCareers);
router.get('/search', searchCareers);
router.get('/:id', getCareerById);

export default router;
