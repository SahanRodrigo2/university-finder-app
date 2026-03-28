import mongoose from 'mongoose';

const studentProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    academicStream: {
      type: String,
      // Supports both legacy values (Science/Technology) and the new A/L stream names
      enum: [
        'Physical Science',
        'Biological Science',
        'Commerce',
        'Arts',
        'ICT',
        // Legacy values kept for backward compatibility
        'Science',
        'Technology',
      ],
      required: true,
    },
    // Primary career interest area (e.g. "Technology", "Medicine", "Business")
    careerInterest: {
      type: String,
      default: '',
    },
    subjects: [String],
    zScore: {
      type: Number,
      min: 0,
      max: 2.0,
      required: true,
    },
    careerAmbitions: String,
    budgetRange: String,
    preferredDistrict: String,
    workExperience: {
      type: Number,
      default: 0,
    },
    languages: [String],
    interests: [String],
    skills: [String],
    averageScore: Number,
    strengths: [String],
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

studentProfileSchema.index({ userId: 1 });
studentProfileSchema.index({ academicStream: 1 });
studentProfileSchema.index({ zScore: 1 });
studentProfileSchema.index({ careerAmbitions: 1 });

export const StudentProfile = mongoose.model('StudentProfile', studentProfileSchema);
