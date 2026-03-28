import Mentor from '../models/Mentor.js';
import MentorshipSession from '../models/MentorshipSession.js';
import { User } from '../models/User.js';

class MentorshipService {
  // Get all mentors with filtering and search
  async getAllMentors(filters = {}) {
    try {
      const query = { 'status.active': true, 'verification.verified': true };

      if (filters.specialization) {
        query['expertise.specializations'] = filters.specialization;
      }

      if (filters.minRating) {
        query['rating.averageRating'] = { $gte: filters.minRating };
      }

      if (filters.maxPrice) {
        query['pricing.hourlyRate'] = { $lte: filters.maxPrice * 100 };
      }

      if (filters.minPrice) {
        if (query['pricing.hourlyRate']) {
          query['pricing.hourlyRate'].$gte = filters.minPrice * 100;
        } else {
          query['pricing.hourlyRate'] = { $gte: filters.minPrice * 100 };
        }
      }

      if (filters.search) {
        query.$or = [
          { 'personalInfo.fullName': { $regex: filters.search, $options: 'i' } },
          { 'expertise.bio': { $regex: filters.search, $options: 'i' } }
        ];
      }

      const sortBy = filters.sortBy || '-rating.averageRating';
      const page = filters.page || 1;
      const limit = filters.limit || 10;
      const skip = (page - 1) * limit;

      const mentors = await Mentor.find(query)
        .sort(sortBy)
        .skip(skip)
        .limit(limit)
        .select('-stripeInfo -status.suspensionReason');

      const total = await Mentor.countDocuments(query);

      return {
        mentors,
        pagination: {
          total,
          page,
          pages: Math.ceil(total / limit),
          limit
        }
      };
    } catch (error) {
      throw new Error(`Failed to get mentors: ${error.message}`);
    }
  }

  // Get mentor details by ID
  async getMentorById(mentorId) {
    try {
      const mentor = await Mentor.findById(mentorId).select('-stripeInfo.bankAccount');

      if (!mentor || !mentor.status.active) {
        throw new Error('Mentor not found');
      }

      // Calculate available time slots for next 7 days
      mentor.availableSlots = this._getAvailableSlots(mentor, 7);

      return mentor;
    } catch (error) {
      throw new Error(`Failed to get mentor: ${error.message}`);
    }
  }

  // Create mentor profile
  async createMentorProfile(userId, mentorData) {
    try {
      const existingMentor = await Mentor.findOne({ userId });
      if (existingMentor) {
        throw new Error('Mentor profile already exists for this user');
      }

      const mentor = new Mentor({
        userId,
        personalInfo: mentorData.personalInfo,
        expertise: mentorData.expertise,
        pricing: mentorData.pricing,
        availability: mentorData.availability,
        preferences: mentorData.preferences
      });

      await mentor.save();

      return mentor;
    } catch (error) {
      throw new Error(`Failed to create mentor profile: ${error.message}`);
    }
  }

  // Update mentor profile
  async updateMentorProfile(mentorId, updateData) {
    try {
      const mentor = await Mentor.findByIdAndUpdate(
        mentorId,
        { $set: updateData },
        { new: true, runValidators: true }
      );

      if (!mentor) {
        throw new Error('Mentor not found');
      }

      return mentor;
    } catch (error) {
      throw new Error(`Failed to update mentor profile: ${error.message}`);
    }
  }

  // Check availability for booking
  async checkAvailability(mentorId, startTime, duration) {
    try {
      const mentor = await Mentor.findById(mentorId);
      if (!mentor) {
        throw new Error('Mentor not found');
      }

      const startDate = new Date(startTime);
      const endDate = new Date(startDate.getTime() + duration * 60000);

      // Check if date is explicitly marked unavailable
      const isUnavailable = mentor.availability.unavailableDates.some(
        (date) => date.toDateString() === startDate.toDateString()
      );

      if (isUnavailable) {
        return { available: false, reason: 'Mentor unavailable on this date' };
      }

      // Check for conflicting sessions
      const conflictingSessions = await MentorshipSession.findOne({
        mentorId,
        'booking.startTime': { $lt: endDate },
        'booking.endTime': { $gt: startDate },
        'sessionStatus.status': { $ne: 'cancelled' }
      });

      if (conflictingSessions) {
        return { available: false, reason: 'Time slot already booked' };
      }

      return { available: true };
    } catch (error) {
      throw new Error(`Failed to check availability: ${error.message}`);
    }
  }

  // Book a session
  async bookSession(studentId, mentorId, sessionData) {
    try {
      // Verify mentor exists
      const mentor = await Mentor.findById(mentorId);
      if (!mentor || !mentor.status.active) {
        throw new Error('Mentor not available');
      }

      // Check availability
      const availability = await this.checkAvailability(
        mentorId,
        sessionData.startTime,
        sessionData.duration
      );

      if (!availability.available) {
        throw new Error(availability.reason);
      }

      // Create session
      const session = new MentorshipSession({
        studentId,
        mentorId,
        booking: {
          sessionTitle: sessionData.sessionTitle,
          description: sessionData.description,
          startTime: sessionData.startTime,
          endTime: new Date(new Date(sessionData.startTime).getTime() + sessionData.duration * 60000),
          duration: sessionData.duration,
          sessionFormat: sessionData.sessionFormat,
          location: sessionData.location
        },
        payment: {
          amount: Math.round((mentor.pricing.hourlyRate / 60) * sessionData.duration),
          status: 'pending'
        }
      });

      await session.save();

      return session;
    } catch (error) {
      throw new Error(`Failed to book session: ${error.message}`);
    }
  }

  // Get student's session history
  async getStudentSessions(studentId, filters = {}) {
    try {
      const query = { studentId };

      if (filters.status) {
        query['sessionStatus.status'] = filters.status;
      }

      if (filters.fromDate && filters.toDate) {
        query['booking.startTime'] = {
          $gte: new Date(filters.fromDate),
          $lte: new Date(filters.toDate)
        };
      }

      const page = filters.page || 1;
      const limit = filters.limit || 10;
      const skip = (page - 1) * limit;

      const sessions = await MentorshipSession.find(query)
        .populate('mentorId', 'personalInfo expertise rating')
        .sort({ 'booking.startTime': -1 })
        .skip(skip)
        .limit(limit);

      const total = await MentorshipSession.countDocuments(query);

      return {
        sessions,
        pagination: {
          total,
          page,
          pages: Math.ceil(total / limit),
          limit
        }
      };
    } catch (error) {
      throw new Error(`Failed to get student sessions: ${error.message}`);
    }
  }

  // Get mentor's session history
  async getMentorSessions(mentorId, filters = {}) {
    try {
      const query = { mentorId };

      if (filters.status) {
        query['sessionStatus.status'] = filters.status;
      }

      const page = filters.page || 1;
      const limit = filters.limit || 10;
      const skip = (page - 1) * limit;

      const sessions = await MentorshipSession.find(query)
        .populate('studentId', 'email name')
        .sort({ 'booking.startTime': -1 })
        .skip(skip)
        .limit(limit);

      const total = await MentorshipSession.countDocuments(query);

      return {
        sessions,
        pagination: {
          total,
          page,
          pages: Math.ceil(total / limit),
          limit
        }
      };
    } catch (error) {
      throw new Error(`Failed to get mentor sessions: ${error.message}`);
    }
  }

  // Get single session
  async getSession(sessionId) {
    try {
      const session = await MentorshipSession.findById(sessionId)
        .populate('studentId', 'email name')
        .populate('mentorId', 'personalInfo expertise');

      if (!session) {
        throw new Error('Session not found');
      }

      return session;
    } catch (error) {
      throw new Error(`Failed to get session: ${error.message}`);
    }
  }

  // Cancel session
  async cancelSession(sessionId, cancelledBy, reason) {
    try {
      const session = await MentorshipSession.findById(sessionId);
      if (!session) {
        throw new Error('Session not found');
      }

      if (session.sessionStatus.status !== 'scheduled') {
        throw new Error('Only scheduled sessions can be cancelled');
      }

      session.sessionStatus = {
        status: 'cancelled',
        cancelledAt: new Date(),
        cancellationReason: reason,
        cancelledBy
      };

      // Mark payment as refundable if within cancellation window (24 hours)
      const now = new Date();
      const hoursUntilSession = (session.booking.startTime - now) / (1000 * 60 * 60);

      if (hoursUntilSession >= 24) {
        session.payment.status = 'refunded';
      }

      await session.save();

      return session;
    } catch (error) {
      throw new Error(`Failed to cancel session: ${error.message}`);
    }
  }

  // Add session notes (by mentor or student)
  async addSessionNotes(sessionId, notes, addedBy) {
    try {
      const session = await MentorshipSession.findById(sessionId);
      if (!session) {
        throw new Error('Session not found');
      }

      if (addedBy === 'mentor') {
        session.sessionNotes.mentorNotes = notes.content;
        session.sessionNotes.keyTakeaways = notes.keyTakeaways || [];
      } else if (addedBy === 'student') {
        session.sessionNotes.studentNotes = notes.content;
      }

      await session.save();

      return session;
    } catch (error) {
      throw new Error(`Failed to add session notes: ${error.message}`);
    }
  }

  // Add feedback/review
  async addFeedback(sessionId, feedback, addedBy) {
    try {
      const session = await MentorshipSession.findById(sessionId);
      if (!session) {
        throw new Error('Session not found');
      }

      if (addedBy === 'student') {
        session.feedback.studentRating = feedback.rating;
        session.feedback.studentReview = feedback.review;
        session.feedback.studentReviewedAt = new Date();
        session.feedback.helpfulRating = feedback.helpfulRating;

        // Update mentor's average rating
        const mentor = await Mentor.findById(session.mentorId);
        const allReviews = await MentorshipSession.find({
          mentorId: session.mentorId,
          'feedback.studentRating': { $exists: true, $ne: null }
        });

        const totalRating = allReviews.reduce((sum, s) => sum + (s.feedback.studentRating || 0), 0);
        mentor.rating.averageRating = totalRating / allReviews.length;
        mentor.rating.totalReviews = allReviews.length;

        await mentor.save();
      }

      await session.save();

      return session;
    } catch (error) {
      throw new Error(`Failed to add feedback: ${error.message}`);
    }
  }

  // Reschedule session
  async rescheduleSession(sessionId, newStartTime, newDuration, rescheduledBy) {
    try {
      const session = await MentorshipSession.findById(sessionId);
      if (!session) {
        throw new Error('Session not found');
      }

      // Check availability for new time
      const availability = await this.checkAvailability(session.mentorId, newStartTime, newDuration);
      if (!availability.available) {
        throw new Error(availability.reason);
      }

      // Create new session with rescheduled info
      const newSession = new MentorshipSession({
        studentId: session.studentId,
        mentorId: session.mentorId,
        booking: {
          sessionTitle: session.booking.sessionTitle,
          description: session.booking.description,
          startTime: newStartTime,
          endTime: new Date(new Date(newStartTime).getTime() + newDuration * 60000),
          duration: newDuration,
          sessionFormat: session.booking.sessionFormat,
          location: session.booking.location
        },
        payment: {
          amount: session.payment.amount,
          status: 'pending'
        },
        rescheduleInfo: {
          rescheduledFrom: sessionId,
          rescheduledBy
        }
      });

      await newSession.save();

      // Update original session
      session.rescheduleInfo.rescheduledTo = newSession._id;
      session.sessionStatus.status = 'cancelled';
      session.sessionStatus.cancellationReason = 'Rescheduled';

      await session.save();

      return newSession;
    } catch (error) {
      throw new Error(`Failed to reschedule session: ${error.message}`);
    }
  }

  // Mark session as completed
  async completeSession(sessionId) {
    try {
      const session = await MentorshipSession.findById(sessionId);
      if (!session) {
        throw new Error('Session not found');
      }

      session.sessionStatus.status = 'completed';
      session.sessionStatus.completedAt = new Date();

      // Update mentor statistics
      const mentor = await Mentor.findById(session.mentorId);
      mentor.statistics.totalSessions += 1;

      const uniqueStudents = await MentorshipSession.distinct('studentId', {
        mentorId: session.mentorId,
        'sessionStatus.status': 'completed'
      });

      mentor.statistics.totalStudents = uniqueStudents.length;

      await mentor.save();
      await session.save();

      return session;
    } catch (error) {
      throw new Error(`Failed to complete session: ${error.message}`);
    }
  }

  // Private helper to calculate available slots
  _getAvailableSlots(mentor, daysAhead = 7) {
    const slots = [];
    const now = new Date();

    for (let day = 1; day <= daysAhead; day++) {
      const currentDate = new Date(now);
      currentDate.setDate(currentDate.getDate() + day);

      const dayOfWeek = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'][
        currentDate.getDay()
      ];

      const daySchedule = mentor.availability.weeklySchedule[dayOfWeek] || [];

      const isUnavailable = mentor.availability.unavailableDates.some(
        (date) => date.toDateString() === currentDate.toDateString()
      );

      if (!isUnavailable && daySchedule.length > 0) {
        daySchedule.forEach((timeSlot) => {
          slots.push({
            date: currentDate.toISOString().split('T')[0],
            startTime: timeSlot.start,
            endTime: timeSlot.end
          });
        });
      }
    }

    return slots;
  }
}

export default new MentorshipService();
