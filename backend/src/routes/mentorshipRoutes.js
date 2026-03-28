import express from 'express';
import { authenticate } from '../middleware/auth.js';
import * as mentorController from '../controllers/mentorController.js';
import * as sessionController from '../controllers/sessionController.js';
import * as paymentController from '../controllers/paymentController.js';

const router = express.Router();

// ==================== MENTOR ROUTES ====================

// Public routes
router.get('/mentors', mentorController.getAllMentors);
router.get('/mentors/:mentorId', mentorController.getMentorById);

// Mentor profile routes (protected)
router.post('/mentors/create', authenticate, mentorController.createMentorProfile);
router.get('/mentors/profile/me', authenticate, mentorController.getMentorByUserId);
router.put('/mentors/:mentorId', authenticate, mentorController.updateMentorProfile);

// Availability check
router.post('/mentors/:mentorId/check-availability', authenticate, mentorController.checkAvailability);

// ==================== SESSION ROUTES ====================

// Session management (protected)
router.post('/sessions/book', authenticate, sessionController.bookSession);
router.get('/sessions', authenticate, sessionController.getStudentSessions);
router.get('/sessions/:sessionId', authenticate, sessionController.getSession);
router.patch('/sessions/:sessionId/cancel', authenticate, sessionController.cancelSession);
router.patch('/sessions/:sessionId/reschedule', authenticate, sessionController.rescheduleSession);
router.patch('/sessions/:sessionId/complete', authenticate, sessionController.completeSession);

// Session notes and feedback
router.post('/sessions/:sessionId/notes', authenticate, sessionController.addSessionNotes);
router.post('/sessions/:sessionId/feedback', authenticate, sessionController.addFeedback);

// Mentor session history
router.get('/mentors/:mentorId/sessions', authenticate, sessionController.getMentorSessions);

// ==================== PAYMENT ROUTES ====================

// Payment processing (protected)
router.post('/payments/create-intent', authenticate, paymentController.createPaymentIntent);
router.post('/payments/confirm', authenticate, paymentController.confirmPayment);
router.post('/payments/refund', authenticate, paymentController.refundPayment);

// Payment history and details
router.get('/payments', authenticate, paymentController.getPaymentHistory);
router.get('/payments/:paymentId', authenticate, paymentController.getPaymentById);

// Invoice and payout
router.get('/payments/:paymentId/invoice', authenticate, paymentController.generateInvoice);
router.post('/mentors/:mentorId/payout', authenticate, paymentController.processMentorPayout);

// Stripe webhook (no auth needed)
router.post('/webhooks/stripe', express.raw({ type: 'application/json' }), paymentController.handleStripeWebhook);

export default router;
