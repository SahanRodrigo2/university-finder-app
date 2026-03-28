import mongoose from 'mongoose';

const careerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
    },
    category: String,
    description: String,
    averageSalary: {
      junior: Number,
      mid: Number,
      senior: Number,
      currency: {
        type: String,
        default: 'LKR',
      },
    },
    demandLevel: {
      type: String,
      enum: ['High', 'Medium', 'Low'],
    },
    growthRate: Number,
    requiredSkills: [String],
    preferredSkills: [String],
    requiredDegrees: [String],
    experienceRequired: Number,
    certifications: [String],
    jobOpenings: Number,
    workEnvironment: [String],
    jobListings: [
      {
        company: String,
        position: String,
        location: String,
        type: {
          type: String,
          enum: ['Full-time', 'Part-time', 'Contract', 'Internship'],
        },
        salary: String,
        posted: Date,
        applyUrl: String,
        _id: false,
      },
    ],
    careerPath: [
      {
        level: {
          type: String,
          enum: ['Entry', 'Mid', 'Senior'],
        },
        title: String,
        yearsToReach: Number,
        salary: Number,
        _id: false,
      },
    ],
    relatedCareers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Career',
      },
    ],
    industryTrends: String,
    futureOutlook: String,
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

careerSchema.index({ title: 1 });
careerSchema.index({ category: 1 });
careerSchema.index({ demandLevel: 1 });

export const Career = mongoose.model('Career', careerSchema);
