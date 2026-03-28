// Chat API Service
const API_BASE = '/api/v1/chat';

export const chatAPI = {
  // Start or get conversation
  startConversation: async (chatType, jobDescription = null, jobTitle = null) => {
    try {
      const token = localStorage.getItem('accessToken');
      const response = await fetch(`${API_BASE}/start`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          chatType,
          jobDescription,
          jobTitle,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to start conversation');
      }

      return await response.json();
    } catch (error) {
      console.error('Error starting conversation:', error);
      throw error;
    }
  },

  // Get conversation history
  getConversation: async (conversationId) => {
    try {
      const token = localStorage.getItem('accessToken');
      const response = await fetch(`${API_BASE}/${conversationId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to fetch conversation');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching conversation:', error);
      throw error;
    }
  },

  // Send message to chatbot
  sendMessage: async (conversationId, message) => {
    try {
      const token = localStorage.getItem('accessToken');
      const response = await fetch(`${API_BASE}/${conversationId}/message`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ conversationId, message }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to send message');
      }

      return await response.json();
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  },

  // Get user conversations
  getUserConversations: async (chatType = null) => {
    try {
      const token = localStorage.getItem('accessToken');
      let url = `${API_BASE}`;
      if (chatType) {
        url += `?chatType=${chatType}`;
      }

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to fetch conversations');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching conversations:', error);
      throw error;
    }
  },

  // Update conversation metadata
  updateMetadata: async (conversationId, metadata) => {
    try {
      const token = localStorage.getItem('accessToken');
      const response = await fetch(`${API_BASE}/${conversationId}/metadata`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(metadata),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to update metadata');
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating metadata:', error);
      throw error;
    }
  },

  // Rate conversation
  rateConversation: async (conversationId, rating, feedback = null) => {
    try {
      const token = localStorage.getItem('accessToken');
      const response = await fetch(`${API_BASE}/${conversationId}/rate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ rating, feedback }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to rate conversation');
      }

      return await response.json();
    } catch (error) {
      console.error('Error rating conversation:', error);
      throw error;
    }
  },

  // Close conversation
  closeConversation: async (conversationId) => {
    try {
      const token = localStorage.getItem('accessToken');
      const response = await fetch(`${API_BASE}/${conversationId}/close`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to close conversation');
      }

      return await response.json();
    } catch (error) {
      console.error('Error closing conversation:', error);
      throw error;
    }
  },

  // Get conversation summary
  getConversationSummary: async (conversationId) => {
    try {
      const token = localStorage.getItem('accessToken');
      const response = await fetch(`${API_BASE}/${conversationId}/summary`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to fetch summary');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching summary:', error);
      throw error;
    }
  },

  // Get intents by category
  getIntentsByCategory: async (category) => {
    try {
      const token = localStorage.getItem('accessToken');
      const response = await fetch(`${API_BASE}/intents/${category}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to fetch intents');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching intents:', error);
      throw error;
    }
  },

  // Simulate interview
  simulateInterview: async (conversationId, questionType = 'behavioral') => {
    try {
      const token = localStorage.getItem('accessToken');
      const response = await fetch(`${API_BASE}/${conversationId}/interview`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ questionType }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to simulate interview');
      }

      return await response.json();
    } catch (error) {
      console.error('Error simulating interview:', error);
      throw error;
    }
  },
};

export default chatAPI;
