import { Career } from '../models/Career.js';

export const getCareers = async (req, res) => {
  try {
    const { category, demandLevel } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (demandLevel) filter.demandLevel = demandLevel;

    const careers = await Career.find(filter).sort({ demandLevel: -1 });

    return res.status(200).json({
      success: true,
      count: careers.length,
      data: careers,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const getCareerById = async (req, res) => {
  try {
    const { id } = req.params;
    const career = await Career.findById(id);

    if (!career) {
      return res.status(404).json({
        success: false,
        error: 'Career not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: career,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const searchCareers = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({
        success: false,
        error: 'Search query required',
      });
    }

    const careers = await Career.find({
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { category: { $regex: query, $options: 'i' } },
        { requiredSkills: { $regex: query, $options: 'i' } },
      ],
    });

    return res.status(200).json({
      success: true,
      count: careers.length,
      data: careers,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
