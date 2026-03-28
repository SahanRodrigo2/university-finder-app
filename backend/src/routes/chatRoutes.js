import express from 'express';
import { authenticate } from '../middleware/auth.js';
import chatController from '../controllers/chatController.js';

const router = express.Router();

// All routes protected with authentication
router.use(authenticate);

// Conversation management
router.post('/start', chatController.getOrCreateConversation.bind(chatController));
router.get('/:conversationId', chatController.getConversationHistory.bind(chatController));
router.get('/', chatController.getUserConversations.bind(chatController));
router.post('/:conversationId/close', chatController.closeConversation.bind(chatController));
router.get('/:conversationId/summary', chatController.getConversationSummary.bind(chatController));

// Message handling
router.post('/:conversationId/message', chatController.sendMessage.bind(chatController));

// Metadata and metadata
router.put('/:conversationId/metadata', chatController.updateMetadata.bind(chatController));
router.post('/:conversationId/rate', chatController.rateConversation.bind(chatController));

// Interview simulation
router.post('/:conversationId/interview', chatController.simulateInterview.bind(chatController));

// Intent information
router.get('/intents/:category', chatController.getIntentsByCategory.bind(chatController));

export default router;
