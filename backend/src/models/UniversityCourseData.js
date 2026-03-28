import mongoose from 'mongoose';

const universityCourseDataSchema = new mongoose.Schema(
  {
    universityId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'University',
      required: true,
    },
    courseName: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ['Engineering', 'Medical', 'Business', 'Arts', 'Technology', 'Science'],
      required: true,
    },
    duration: {
      type: Number,
      required: true, // in years
    },
    tuitionFee: {
      type: Number,
      required: true,
    },
    cutoffZScore: {
      type: Number,
      min: 0,
      max: 2.0,
      required: true,
    },
    requiredSubjects: [String],
    skillsProvided: [String],
    placementRate: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    averageSalary: {
      type: Number,
      default: 0,
    },
    description: String,
    courseType: {
      type: String,
      enum: ['Government', 'Private'],
      required: true,
    },
    careerPathMatches: [
      {
        careerId: mongoose.Schema.Types.ObjectId,
        matchScore: Number, // 0-100
      },
    ],
    reviews: {
      averageRating: {
        type: Number,
        min: 0,
        max: 5,
        default: 0,
      },
      count: {
        type: Number,
        default: 0,
      },
    },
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

universityCourseDataSchema.index({ universityId: 1 });
universityCourseDataSchema.index({ category: 1 });
universityCourseDataSchema.index({ cutoffZScore: 1 });
universityCourseDataSchema.index({ courseType: 1 });

export const UniversityCourseData = mongoose.model(
  'UniversityCourseData',
  universityCourseDataSchema
);
