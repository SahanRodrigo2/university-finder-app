import { University } from '../models/University.js';

export const getUniversities = async (req, res) => {
  try {
    const { type, district, sortBy } = req.query;

    // Build filter object
    const filter = {};
    if (type) filter.type = type;
    if (district) filter.district = district;

    // Get universities with filters
    const universities = await University.find(filter).sort({ averageRating: -1 });

    return res.status(200).json({
      success: true,
      count: universities.length,
      data: universities,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const getUniversityById = async (req, res) => {
  try {
    const { id } = req.params;

    const university = await University.findById(id);

    if (!university) {
      return res.status(404).json({
        success: false,
        error: 'University not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: university,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const createUniversity = async (req, res) => {
  try {
    const { name, type, location, district, cutoffZScore, scholarshipsAvailable } = req.body;

    // Validate required fields
    if (!name || !type || !location || !district || cutoffZScore === undefined) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: name, type, location, district, cutoffZScore',
      });
    }

    // Check if university already exists
    const existingUniversity = await University.findOne({ name });
    if (existingUniversity) {
      return res.status(409).json({
        success: false,
        error: 'University with this name already exists',
      });
    }

    // Create new university
    const newUniversity = new University({
      name,
      type,
      location,
      district,
      cutoffZScore,
      scholarshipsAvailable,
    });

    const savedUniversity = await newUniversity.save();

    return res.status(201).json({
      success: true,
      message: 'University created successfully',
      data: savedUniversity,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const updateUniversity = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedUniversity = await University.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedUniversity) {
      return res.status(404).json({
        success: false,
        error: 'University not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'University updated successfully',
      data: updatedUniversity,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const deleteUniversity = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedUniversity = await University.findByIdAndDelete(id);

    if (!deletedUniversity) {
      return res.status(404).json({
        success: false,
        error: 'University not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'University deleted successfully',
      data: deletedUniversity,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const searchUniversities = async (req, res) => {
  try {
    const { query, maxCutoff } = req.query;

    const filter = {};

    if (query) {
      filter.$or = [
        { name: { $regex: query, $options: 'i' } },
        { location: { $regex: query, $options: 'i' } },
        { district: { $regex: query, $options: 'i' } },
      ];
    }

    if (maxCutoff) {
      filter.cutoffZScore = { $lte: parseFloat(maxCutoff) };
    }

    const universities = await University.find(filter).sort({ averageRating: -1 });

    return res.status(200).json({
      success: true,
      count: universities.length,
      data: universities,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
