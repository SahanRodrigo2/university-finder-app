import mongoose from 'mongoose';

const careerSkillMappingSchema = new mongoose.Schema(
  {
    careerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Career',
      required: true,
    },
    careerTitle: {
      type: String,
      required: true,
    },
    requiredSkills: [
      {
        skill: String,
        proficiencyLevel: {
          type: String,
          enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
        },
        importance: {
          type: Number,
          min: 0,
          max: 10, // Higher = more important
        },
      },
    ],
    preferredSkills: [
      {
        skill: String,
        proficiencyLevel: String,
      },
    ],
    relatedCourses: [
      {
        courseId: mongoose.Schema.Types.ObjectId,
        skillsCovered: [String],
      },
    ],
    requiredEducation: [String], // e.g., "Bachelor in CS", "Diploma"
    experienceRequired: {
      type: String,
      enum: ['Entry-level', '1-3 years', '3-5 years', '5+ years'],
      default: 'Entry-level',
    },
    salaryRange: {
      junior: Number,
      mid: Number,
      senior: Number,
      currency: {
        type: String,
        default: 'USD',
      },
    },
    growthOpportunities: [String],
    industryDemand: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Very High'],
      default: 'Medium',
    },
    learningPath: [
      {
        step: Number,
        title: String,
        duration: String,
        resources: [String],
      },
    ],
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

careerSkillMappingSchema.index({ careerId: 1 });
careerSkillMappingSchema.index({ careerTitle: 1 });

export const CareerSkillMapping = mongoose.model(
  'CareerSkillMapping',
  careerSkillMappingSchema
);
