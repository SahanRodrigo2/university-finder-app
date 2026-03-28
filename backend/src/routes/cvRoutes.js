import express from 'express';
import { cvController } from '../controllers/cvController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All CV routes require authentication
router.use(authenticate);

/**
 * POST /api/v1/cv/generate
 * Generate CV from student profile
 * Body: { studentProfileId, templateStyle? }
 */
router.post('/generate', cvController.generateCV);

/**
 * POST /api/v1/cv/generate-from-data
 * Generate CV from custom form data
 * Body: { studentProfileId, templateStyle?, ...cvData }
 */
router.post('/generate-from-data', cvController.generateCVFromData);

/**
 * GET /api/v1/cv
 * Get all user CVs
 */
router.get('/', cvController.getUserCVs);

/**
 * GET /api/v1/cv/:cvId
 * Get specific CV by ID
 */
router.get('/:cvId', cvController.getCVById);

/**
 * PUT /api/v1/cv/:cvId/section/:sectionName
 * Update specific CV section
 * Body: section data (varies by section)
 */
router.put('/:cvId/section/:sectionName', cvController.updateCVSection);

/**
 * PATCH /api/v1/cv/:cvId/status
 * Update CV status (draft, completed, published)
 * Body: { status }
 */
router.patch('/:cvId/status', cvController.updateCVStatus);

/**
 * POST /api/v1/cv/enhance-text
 * Enhance text with AI
 * Body: { text, context? }
 */
router.post('/enhance-text', cvController.enhanceText);

/**
 * DELETE /api/v1/cv/:cvId
 * Delete CV
 */
router.delete('/:cvId', cvController.deleteCV);

/**
 * GET /api/v1/cv/:cvId/pdf
 * Download CV as PDF
 */
router.get('/:cvId/pdf', cvController.downloadCVPDF);

export default router;
