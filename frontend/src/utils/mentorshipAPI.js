const API_URL = 'http://localhost:5000/api/v1';

const getToken = () => localStorage.getItem('accessToken');

// ==================== MENTOR API ====================

export const mentorAPI = {
  // Get all mentors with filters
  getAllMentors: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams();
      if (filters.specialization) queryParams.append('specialization', filters.specialization);
      if (filters.minRating) queryParams.append('minRating', filters.minRating);
      if (filters.maxPrice) queryParams.append('maxPrice', filters.maxPrice);
      if (filters.minPrice) queryParams.append('minPrice', filters.minPrice);
      if (filters.search) queryParams.append('search', filters.search);
      if (filters.sortBy) queryParams.append('sortBy', filters.sortBy);
      if (filters.page) queryParams.append('page', filters.page);
      if (filters.limit) queryParams.append('limit', filters.limit);

      const response = await fetch(`${API_URL}/mentorship/mentors?${queryParams}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        }
      });

      if (!response.ok) throw new Error('Failed to fetch mentors');
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Get single mentor
  getMentorById: async (mentorId) => {
    try {
      const response = await fetch(`${API_URL}/mentorship/mentors/${mentorId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        }
      });

      if (!response.ok) throw new Error('Failed to fetch mentor');
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Get mentor profile for current user
  getMentorProfile: async () => {
    try {
      const response = await fetch(`${API_URL}/mentorship/mentors/profile/me`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        }
      });

      if (!response.ok) throw new Error('Failed to fetch mentor profile');
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Create mentor profile
  createMentorProfile: async (profileData) => {
    try {
      const response = await fetch(`${API_URL}/mentorship/mentors/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify(profileData)
      });

      if (!response.ok) throw new Error('Failed to create mentor profile');
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Update mentor profile
  updateMentorProfile: async (mentorId, updateData) => {
    try {
      const response = await fetch(`${API_URL}/mentorship/mentors/${mentorId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify(updateData)
      });

      if (!response.ok) throw new Error('Failed to update mentor profile');
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Check availability
  checkAvailability: async (mentorId, startTime, duration) => {
    try {
      const response = await fetch(`${API_URL}/mentorship/mentors/${mentorId}/check-availability`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify({ startTime, duration })
      });

      if (!response.ok) throw new Error('Failed to check availability');
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

// ==================== SESSION API ====================

export const sessionAPI = {
  // Book a session
  bookSession: async (sessionData) => {
    try {
      const response = await fetch(`${API_URL}/mentorship/sessions/book`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify(sessionData)
      });

      const data = await response.json();
      if (!response.ok) {
        return { success: false, error: data.error || 'Failed to book session' };
      }
      return data;
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Get student sessions
  getStudentSessions: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams();
      if (filters.status) queryParams.append('status', filters.status);
      if (filters.fromDate) queryParams.append('fromDate', filters.fromDate);
      if (filters.toDate) queryParams.append('toDate', filters.toDate);
      if (filters.page) queryParams.append('page', filters.page);
      if (filters.limit) queryParams.append('limit', filters.limit);

      const response = await fetch(`${API_URL}/mentorship/sessions?${queryParams}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        }
      });

      if (!response.ok) throw new Error('Failed to fetch sessions');
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Get single session
  getSession: async (sessionId) => {
    try {
      const response = await fetch(`${API_URL}/mentorship/sessions/${sessionId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        }
      });

      if (!response.ok) throw new Error('Failed to fetch session');
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Cancel session
  cancelSession: async (sessionId, reason) => {
    try {
      const response = await fetch(`${API_URL}/mentorship/sessions/${sessionId}/cancel`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify({ reason })
      });

      if (!response.ok) throw new Error('Failed to cancel session');
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Reschedule session
  rescheduleSession: async (sessionId, newStartTime, newDuration) => {
    try {
      const response = await fetch(`${API_URL}/mentorship/sessions/${sessionId}/reschedule`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify({ newStartTime, newDuration })
      });

      if (!response.ok) throw new Error('Failed to reschedule session');
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Add session notes
  addSessionNotes: async (sessionId, content, keyTakeaways) => {
    try {
      const response = await fetch(`${API_URL}/mentorship/sessions/${sessionId}/notes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify({ content, keyTakeaways })
      });

      if (!response.ok) throw new Error('Failed to add notes');
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Add feedback/review
  addFeedback: async (sessionId, rating, review, helpfulRating) => {
    try {
      const response = await fetch(`${API_URL}/mentorship/sessions/${sessionId}/feedback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify({ rating, review, helpfulRating })
      });

      if (!response.ok) throw new Error('Failed to add feedback');
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

// ==================== PAYMENT API ====================

export const paymentAPI = {
  // Create payment intent
  createPaymentIntent: async (sessionId, mentorId, amount) => {
    try {
      const response = await fetch(`${API_URL}/mentorship/payments/create-intent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify({ sessionId, mentorId, amount })
      });

      if (!response.ok) throw new Error('Failed to create payment intent');
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Confirm payment
  confirmPayment: async (paymentIntentId, paymentMethodDetails) => {
    try {
      const response = await fetch(`${API_URL}/mentorship/payments/confirm`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify({ paymentIntentId, paymentMethodDetails })
      });

      if (!response.ok) throw new Error('Failed to confirm payment');
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Get payment history
  getPaymentHistory: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams();
      if (filters.status) queryParams.append('status', filters.status);
      if (filters.fromDate) queryParams.append('fromDate', filters.fromDate);
      if (filters.toDate) queryParams.append('toDate', filters.toDate);
      if (filters.page) queryParams.append('page', filters.page);
      if (filters.limit) queryParams.append('limit', filters.limit);

      const response = await fetch(`${API_URL}/mentorship/payments?${queryParams}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        }
      });

      if (!response.ok) throw new Error('Failed to fetch payments');
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Get payment by ID
  getPaymentById: async (paymentId) => {
    try {
      const response = await fetch(`${API_URL}/mentorship/payments/${paymentId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        }
      });

      if (!response.ok) throw new Error('Failed to fetch payment');
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Generate invoice
  generateInvoice: async (paymentId) => {
    try {
      const response = await fetch(`${API_URL}/mentorship/payments/${paymentId}/invoice`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        }
      });

      if (!response.ok) throw new Error('Failed to generate invoice');
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};
