import mongoose from 'mongoose';

/**
 * CareerPath collection
 * Each document represents a career that students can be recommended.
 * The rule-based engine scores careers based on how many required skills
 * the student already has.
 */
const careerPathSchema = new mongoose.Schema(
  {
    // Name of the career (e.g. "Software Engineer")
    careerName: {
      type: String,
      required: true,
      trim: true,
    },
    // Which A/L streams lead to this career
    relatedStreams: {
      type: [String],
      default: [],
    },
    // Skills needed for this career - used for skill-match scoring
    requiredSkills: {
      type: [String],
      default: [],
    },
    // Short description shown on the recommendation card
    description: {
      type: String,
      default: '',
    },
    // Degree programs that best prepare for this career
    relatedDegrees: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

careerPathSchema.index({ careerName: 1 });
careerPathSchema.index({ relatedStreams: 1 });

export const CareerPath = mongoose.model('CareerPath', careerPathSchema);
