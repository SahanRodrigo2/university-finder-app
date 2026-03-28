import MentorshipService from '../services/MentorshipService.js';
import Mentor from '../models/Mentor.js';

export const getAllMentors = async (req, res) => {
  try {
    const { specialization, minRating, maxPrice, minPrice, search, sortBy, page, limit } = req.query;

    const filters = {
      specialization,
      minRating: minRating ? parseFloat(minRating) : null,
      maxPrice: maxPrice ? parseFloat(maxPrice) : null,
      minPrice: minPrice ? parseFloat(minPrice) : null,
      search,
      sortBy: sortBy || '-rating.averageRating',
      page: page ? parseInt(page) : 1,
      limit: limit ? parseInt(limit) : 10
    };

    const result = await MentorshipService.getAllMentors(filters);

    res.json({
      success: true,
      mentors: result.mentors,
      pagination: result.pagination
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const getMentorById = async (req, res) => {
  try {
    const { mentorId } = req.params;

    const mentor = await MentorshipService.getMentorById(mentorId);

    res.json({
      success: true,
      mentor
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      error: error.message
    });
  }
};

export const createMentorProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { personalInfo, expertise, pricing, availability, preferences } = req.body;

    // Validate required fields
    if (!personalInfo || !expertise || !pricing || !availability) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields'
      });
    }

    const mentor = await MentorshipService.createMentorProfile(userId, {
      personalInfo,
      expertise,
      pricing,
      availability,
      preferences
    });

    res.status(201).json({
      success: true,
      mentor
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const updateMentorProfile = async (req, res) => {
  try {
    const { mentorId } = req.params;
    const updateData = req.body;

    // Verify mentor belongs to user
    const mentor = await Mentor.findById(mentorId);
    if (!mentor || mentor.userId.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        error: 'Unauthorized'
      });
    }

    const updatedMentor = await MentorshipService.updateMentorProfile(mentorId, updateData);

    res.json({
      success: true,
      mentor: updatedMentor
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const checkAvailability = async (req, res) => {
  try {
    const { mentorId } = req.params;
    const { startTime, duration } = req.body;

    if (!startTime || !duration) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields'
      });
    }

    const availability = await MentorshipService.checkAvailability(
      mentorId,
      new Date(startTime),
      duration
    );

    res.json({
      success: true,
      available: availability.available,
      reason: availability.reason
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const getMentorByUserId = async (req, res) => {
  try {
    const userId = req.user.userId;

    const mentor = await Mentor.findOne({ userId });

    if (!mentor) {
      return res.status(404).json({
        success: false,
        error: 'Mentor profile not found'
      });
    }

    res.json({
      success: true,
      mentor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
