import { StudentProfile } from '../models/StudentProfile.js';

export const getStudentProfile = async (req, res) => {
  try {
    const { userId } = req.user;
    const profile = await StudentProfile.findOne({ userId });

    if (!profile) {
      return res.status(404).json({
        success: false,
        error: 'Profile not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const createOrUpdateStudentProfile = async (req, res) => {
  try {
    const { userId } = req.user;
    const profileData = req.body;

    // Check if profile exists
    let profile = await StudentProfile.findOne({ userId });

    if (profile) {
      // Update existing profile
      Object.assign(profile, profileData);
      profile = await profile.save();

      return res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        data: profile,
      });
    } else {
      // Create new profile
      const newProfile = new StudentProfile({
        userId,
        ...profileData,
      });

      profile = await newProfile.save();

      return res.status(201).json({
        success: true,
        message: 'Profile created successfully',
        data: profile,
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const updateStudentProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const profile = await StudentProfile.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!profile) {
      return res.status(404).json({
        success: false,
        error: 'Profile not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: profile,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const deleteStudentProfile = async (req, res) => {
  try {
    const { userId } = req.user;

    const profile = await StudentProfile.findOneAndDelete({ userId });

    if (!profile) {
      return res.status(404).json({
        success: false,
        error: 'Profile not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Profile deleted successfully',
      data: profile,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
