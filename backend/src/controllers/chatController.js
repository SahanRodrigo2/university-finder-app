import ChatService from '../services/ChatService.js';

class ChatController {
  // Get or create conversation
  async getOrCreateConversation(req, res) {
    try {
      const { chatType, jobDescription, jobTitle } = req.body;
      const userId = req.user.userId;

      if (!chatType) {
        return res.status(400).json({ message: 'chatType is required' });
      }

      const validChatTypes = ['career', 'interview_prep', 'job_interview', 'university_help', 'general'];
      if (!validChatTypes.includes(chatType)) {
        return res.status(400).json({ message: 'Invalid chatType' });
      }

      const conversation = await ChatService.getOrCreateConversation(
        userId,
        chatType,
        jobDescription || null,
        jobTitle || null
      );

      res.status(200).json({
        success: true,
        data: {
          conversationId: conversation._id,
          chatType: conversation.chatType,
          messages: conversation.messages,
          metadata: conversation.metadata,
        },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Get conversation history
  async getConversationHistory(req, res) {
    try {
      const { conversationId } = req.params;
      const userId = req.user.userId;

      const conversation = await ChatService.getConversationHistory(conversationId, userId);

      res.status(200).json({
        success: true,
        data: conversation,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Send message to chatbot
  async sendMessage(req, res) {
    try {
      const { conversationId, message } = req.body;
      const userId = req.user.userId;

      if (!conversationId || !message) {
        return res.status(400).json({ message: 'conversationId and message are required' });
      }

      if (message.trim().length === 0) {
        return res.status(400).json({ message: 'Message cannot be empty' });
      }

      if (message.length > 5000) {
        return res.status(400).json({ message: 'Message is too long (max 5000 characters)' });
      }

      const result = await ChatService.processMessage(conversationId, userId, message);

      res.status(200).json({
        success: true,
        data: {
          conversationId: result.conversationId,
          userMessage: result.userMessage,
          botResponse: result.botResponse,
          intent: result.intent,
        },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Get user conversations
  async getUserConversations(req, res) {
    try {
      const { chatType } = req.query;
      const userId = req.user.userId;

      const conversations = await ChatService.getUserConversations(userId, chatType);

      res.status(200).json({
        success: true,
        data: conversations,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Update conversation metadata
  async updateMetadata(req, res) {
    try {
      const { conversationId } = req.params;
      const userId = req.user.userId;
      const metadata = req.body;

      if (!metadata || Object.keys(metadata).length === 0) {
        return res.status(400).json({ message: 'Metadata is required' });
      }

      const updated = await ChatService.updateConversationMetadata(
        conversationId,
        userId,
        metadata
      );

      res.status(200).json({
        success: true,
        data: updated,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Rate conversation
  async rateConversation(req, res) {
    try {
      const { conversationId } = req.params;
      const { rating, feedback } = req.body;
      const userId = req.user.userId;

      if (!rating || rating < 1 || rating > 5) {
        return res.status(400).json({ message: 'Rating must be between 1 and 5' });
      }

      const rated = await ChatService.rateConversation(
        conversationId,
        userId,
        rating,
        feedback || null
      );

      res.status(200).json({
        success: true,
        data: {
          conversationId: rated._id,
          rating: rated.rating,
          feedback: rated.feedback,
        },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Close conversation
  async closeConversation(req, res) {
    try {
      const { conversationId } = req.params;
      const userId = req.user.userId;

      const closed = await ChatService.closeConversation(conversationId, userId);

      res.status(200).json({
        success: true,
        message: 'Conversation closed',
        data: {
          conversationId: closed._id,
          status: closed.status,
        },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Get conversation summary
  async getConversationSummary(req, res) {
    try {
      const { conversationId } = req.params;
      const userId = req.user.userId;

      const summary = await ChatService.getConversationSummary(conversationId, userId);

      res.status(200).json({
        success: true,
        data: summary,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Get intents by category
  async getIntentsByCategory(req, res) {
    try {
      const { category } = req.params;

      const validCategories = ['career', 'interview_prep', 'job_interview', 'university_help'];
      if (!validCategories.includes(category)) {
        return res.status(400).json({ message: 'Invalid category' });
      }

      const intents = ChatService.getIntentsByCategory(category);

      res.status(200).json({
        success: true,
        data: intents,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Simulate interview
  async simulateInterview(req, res) {
    try {
      const { conversationId } = req.params;
      const { questionType } = req.body;
      const userId = req.user.userId;

      const result = await ChatService.simulateInterview(
        conversationId,
        userId,
        questionType || 'behavioral'
      );

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

export default new ChatController();
