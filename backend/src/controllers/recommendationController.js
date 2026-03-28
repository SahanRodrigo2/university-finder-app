import { StudentProfile } from '../models/StudentProfile.js';
import RecommendationEngine from '../services/RecommendationEngine.js';

/**
 * Get university recommendations for student
 */
export const getUniversityRecommendations = async (req, res) => {
  try {
    const { userId } = req.user;

    // Get student profile
    const studentProfile = await StudentProfile.findOne({ userId });
    if (!studentProfile) {
      return res.status(404).json({
        success: false,
        error: 'Student profile not found. Please complete your profile first.',
      });
    }

    // Generate recommendations
    const recommendations = await RecommendationEngine.getUniversityRecommendations(
      {
        userId,
        ...studentProfile.toObject(),
      },
      10
    );

    return res.status(200).json({
      success: true,
      message: 'University recommendations generated',
      data: {
        totalRecommendations: recommendations.length,
        recommendations,
        generatedAt: new Date(),
      },
    });
  } catch (error) {
    console.error('Error getting university recommendations:', error);
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/**
 * Get career recommendations for student
 */
export const getCareerRecommendations = async (req, res) => {
  try {
    const { userId } = req.user;

    // Get student profile
    const studentProfile = await StudentProfile.findOne({ userId });
    if (!studentProfile) {
      return res.status(404).json({
        success: false,
        error: 'Student profile not found. Please complete your profile first.',
      });
    }

    // Generate recommendations
    const recommendations = await RecommendationEngine.getCareerRecommendations(
      {
        userId,
        ...studentProfile.toObject(),
      },
      10
    );

    return res.status(200).json({
      success: true,
      message: 'Career recommendations generated',
      data: {
        totalRecommendations: recommendations.length,
        recommendations,
        generatedAt: new Date(),
      },
    });
  } catch (error) {
    console.error('Error getting career recommendations:', error);
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/**
 * Submit feedback on recommendations
 */
export const submitRecommendationFeedback = async (req, res) => {
  try {
    const { recommendationId, helpful, rating, comments } = req.body;

    if (!recommendationId) {
      return res.status(400).json({
        success: false,
        error: 'Recommendation ID is required',
      });
    }

    const result = await RecommendationEngine.saveFeedback(
      req.user.userId,
      recommendationId,
      {
        helpful,
        rating,
        comments,
      }
    );

    return res.status(200).json({
      success: true,
      message: 'Thank you for your feedback!',
      data: result,
    });
  } catch (error) {
    console.error('Error submitting feedback:', error);
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/**
 * Get personalized dashboard recommendations (combined)
 */
export const getPersonalizedDashboard = async (req, res) => {
  try {
    const { userId } = req.user;

    // Get student profile
    const studentProfile = await StudentProfile.findOne({ userId });
    if (!studentProfile) {
      return res.status(404).json({
        success: false,
        error: 'Student profile not found. Please complete your profile first.',
      });
    }

    const profileData = {
      userId,
      ...studentProfile.toObject(),
    };

    // Get all three types of recommendations in parallel
    const [universityRecs, careerRecs, degreeRecs] = await Promise.all([
      RecommendationEngine.getUniversityRecommendations(profileData, 5),
      RecommendationEngine.getCareerRecommendations(profileData, 5),
      RecommendationEngine.getDegreeRecommendations(profileData, 8),
    ]);

    return res.status(200).json({
      success: true,
      message: 'Personalized recommendations loaded',
      data: {
        student: {
          name: `${studentProfile.academicStream} Stream`,
          zScore: studentProfile.zScore,
          careerAmbition: studentProfile.careerAmbitions,
        },
        topUniversities: universityRecs.slice(0, 5),
        topCareers: careerRecs.slice(0, 5),
        topDegrees: degreeRecs.slice(0, 8),
        matchingSummary: {
          bestUniversityMatch: universityRecs[0],
          bestCareerMatch: careerRecs[0],
          bestDegreeMatch: degreeRecs[0],
        },
        generatedAt: new Date(),
      },
    });
  } catch (error) {
    console.error('Error getting personalized dashboard:', error);
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/**
 * Get certification course recommendations for student
 */
export const getCertificationRecommendations = async (req, res) => {
  try {
    const { userId } = req.user;

    // Get student profile
    const studentProfile = await StudentProfile.findOne({ userId });
    if (!studentProfile) {
      return res.status(404).json({
        success: false,
        error: 'Student profile not found. Please complete your profile first.',
      });
    }

    // Generate certification recommendations
    const recommendations = await RecommendationEngine.getCertificationRecommendations(
      {
        userId,
        ...studentProfile.toObject(),
      },
      15
    );

    // Group recommendations by skillType
    const technicalSkills = recommendations.filter(rec => rec.details?.skillType === 'Technical');
    const softSkills = recommendations.filter(rec => rec.details?.skillType === 'Soft Skills');

    return res.status(200).json({
      success: true,
      message: 'Certification course recommendations generated based on skill gaps and career path',
      data: {
        totalRecommendations: recommendations.length,
        technicalSkills: {
          count: technicalSkills.length,
          recommendations: technicalSkills,
        },
        softSkills: {
          count: softSkills.length,
          recommendations: softSkills,
        },
        allRecommendations: recommendations,
        generatedAt: new Date(),
      },
    });
  } catch (error) {
    console.error('Error getting certification recommendations:', error);
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/**
 * Save certification feedback
 */
export const saveCertificationFeedback = async (req, res) => {
  try {
    const { userId } = req.user;
    const { courseId, helpful, rating, comments } = req.body;

    if (!courseId) {
      return res.status(400).json({
        success: false,
        error: 'Course ID is required',
      });
    }

    const feedback = {
      helpful: helpful !== undefined ? helpful : true,
      rating: rating || 5,
      comments: comments || '',
    };

    const result = await RecommendationEngine.saveCertificationFeedback(
      userId,
      courseId,
      feedback
    );

    return res.status(200).json({
      success: true,
      message: 'Certification feedback saved successfully',
      data: result,
    });
  } catch (error) {
    console.error('Error saving certification feedback:', error);
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
