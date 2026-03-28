import express from 'express';
import { authenticate } from '../middleware/auth.js';
import {
  getUniversityRecommendations,
  getCareerRecommendations,
  getCertificationRecommendations,
} from '../controllers/ruleRecommendationController.js';

const router = express.Router();

// All routes require the student to be logged in (authenticate middleware).

/**
 * GET /api/v1/rule-recommendations/universities
 * Returns university + degree program recommendations for the logged-in student.
 * The student must have a saved profile (StudentProfile collection).
 */
router.get('/universities', authenticate, getUniversityRecommendations);

/**
 * GET /api/v1/rule-recommendations/careers
 * Returns career path recommendations for the logged-in student.
 */
router.get('/careers', authenticate, getCareerRecommendations);

/**
 * GET /api/v1/rule-recommendations/certifications
 * Identifies skill gaps from career recommendations and returns
 * certification courses (Technical + Soft Skills) that fill those gaps.
 */
router.get('/certifications', authenticate, getCertificationRecommendations);

export default router;
