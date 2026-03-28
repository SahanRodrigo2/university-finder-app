import mongoose from 'mongoose';

const studentRecommendationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    recommendationType: {
      type: String,
      enum: ['university', 'career', 'course', 'certification', 'degree'],
      required: true,
    },
    recommendations: [
      {
        itemId: mongoose.Schema.Types.ObjectId,
        itemName: String,
        itemType: String, // 'University', 'Career', 'Course'
        matchScore: {
          type: Number,
          min: 0,
          max: 100,
          required: true,
        },
        reasonsForMatch: [String],
        predictedOutcome: String,
        confidence: {
          type: Number,
          min: 0,
          max: 1,
        },
        details: mongoose.Schema.Types.Mixed, // Flexible object for additional data
      },
    ],
    studentProfile: {
      academicStream: String,
      zScore: Number,
      budgetRange: String,
      preferredDistrict: String,
      careerAmbitions: String,
      skills: [String],
    },
    mlModel: {
      modelName: String, // e.g., 'Rule-Based-Scoring', 'Rule-Based-SkillMatching'
      modelVersion: String,
      hyperparameters: mongoose.Schema.Types.Mixed,
    },
    userFeedback: {
      helpful: Boolean,
      rating: {
        type: Number,
        min: 1,
        max: 5,
      },
      comments: String,
      feedbackDate: Date,
    },
    generatedAt: {
      type: Date,
      default: Date.now,
    },
    expiresAt: {
      type: Date,
      default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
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

studentRecommendationSchema.index({ userId: 1 });
studentRecommendationSchema.index({ recommendationType: 1 });
studentRecommendationSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // TTL index

export const StudentRecommendation = mongoose.model(
  'StudentRecommendation',
  studentRecommendationSchema
);
