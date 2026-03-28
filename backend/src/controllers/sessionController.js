import MentorshipService from '../services/MentorshipService.js';
import MentorshipSession from '../models/MentorshipSession.js';

export const bookSession = async (req, res) => {
  try {
    const studentId = req.user.userId;
    const { mentorId, sessionTitle, description, startTime, duration, sessionFormat, location } =
      req.body;

    // Validate required fields
    if (!mentorId || !sessionTitle || !startTime || !duration || !sessionFormat) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields'
      });
    }

    const session = await MentorshipService.bookSession(studentId, mentorId, {
      sessionTitle,
      description,
      startTime: new Date(startTime),
      duration: parseInt(duration),
      sessionFormat,
      location
    });

    res.status(201).json({
      success: true,
      session
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const getStudentSessions = async (req, res) => {
  try {
    const studentId = req.user.userId;
    const { status, fromDate, toDate, page, limit } = req.query;

    const filters = {
      status,
      fromDate,
      toDate,
      page: page ? parseInt(page) : 1,
      limit: limit ? parseInt(limit) : 10
    };

    const result = await MentorshipService.getStudentSessions(studentId, filters);

    res.json({
      success: true,
      sessions: result.sessions,
      pagination: result.pagination
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const getMentorSessions = async (req, res) => {
  try {
    const mentorId = req.params.mentorId;
    const { status, page, limit } = req.query;

    // Verify mentor belongs to user
    const mentor = await MentorshipService.getMentorById(mentorId);
    if (mentor.userId.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        error: 'Unauthorized'
      });
    }

    const filters = {
      status,
      page: page ? parseInt(page) : 1,
      limit: limit ? parseInt(limit) : 10
    };

    const result = await MentorshipService.getMentorSessions(mentorId, filters);

    res.json({
      success: true,
      sessions: result.sessions,
      pagination: result.pagination
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const getSession = async (req, res) => {
  try {
    const { sessionId } = req.params;

    const session = await MentorshipService.getSession(sessionId);

    // Verify user is part of this session
    if (session.studentId._id.toString() !== req.user.userId && session.mentorId._id.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        error: 'Unauthorized'
      });
    }

    res.json({
      success: true,
      session
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      error: error.message
    });
  }
};

export const cancelSession = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { reason } = req.body;

    const session = await MentorshipService.getSession(sessionId);

    // Verify user is part of this session
    if (session.studentId._id.toString() !== req.user.userId && session.mentorId._id.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        error: 'Unauthorized'
      });
    }

    const cancelledSession = await MentorshipService.cancelSession(
      sessionId,
      session.studentId._id.toString() === req.user.userId ? 'student' : 'mentor',
      reason
    );

    res.json({
      success: true,
      session: cancelledSession
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const addSessionNotes = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { content, keyTakeaways } = req.body;

    const session = await MentorshipService.getSession(sessionId);

    // Verify mentor is adding notes
    if (session.mentorId._id.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        error: 'Only mentor can add notes'
      });
    }

    const updatedSession = await MentorshipService.addSessionNotes(sessionId, { content, keyTakeaways }, 'mentor');

    res.json({
      success: true,
      session: updatedSession
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const addFeedback = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { rating, review, helpfulRating } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        error: 'Rating must be between 1 and 5'
      });
    }

    const session = await MentorshipService.getSession(sessionId);

    // Verify student is adding feedback
    if (session.studentId._id.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        error: 'Only student can add feedback'
      });
    }

    const updatedSession = await MentorshipService.addFeedback(sessionId, { rating, review, helpfulRating }, 'student');

    res.json({
      success: true,
      session: updatedSession
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const rescheduleSession = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { newStartTime, newDuration } = req.body;

    if (!newStartTime || !newDuration) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields'
      });
    }

    const session = await MentorshipService.getSession(sessionId);

    // Verify user is part of this session
    if (session.studentId._id.toString() !== req.user.userId && session.mentorId._id.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        error: 'Unauthorized'
      });
    }

    const newSession = await MentorshipService.rescheduleSession(
      sessionId,
      new Date(newStartTime),
      parseInt(newDuration),
      session.studentId._id.toString() === req.user.userId ? 'student' : 'mentor'
    );

    res.status(201).json({
      success: true,
      session: newSession
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const completeSession = async (req, res) => {
  try {
    const { sessionId } = req.params;

    const session = await MentorshipService.getSession(sessionId);

    // Verify mentor is completing session
    if (session.mentorId._id.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        error: 'Only mentor can mark session complete'
      });
    }

    const completedSession = await MentorshipService.completeSession(sessionId);

    res.json({
      success: true,
      session: completedSession
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};
