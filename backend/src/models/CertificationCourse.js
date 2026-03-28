import mongoose from 'mongoose';

const certificationCourseSchema = new mongoose.Schema(
  {
    courseTitle: {
      type: String,
      required: true,
      unique: true,
    },
    platform: {
      type: String,
      enum: ['Coursera', 'Udemy', 'edX', 'LinkedIn Learning', 'Codecademy', 'Free', 'Other'],
      required: true,
    },
    provider: {
      type: String,
      required: true,
      // e.g., "Google", "IBM", "Meta", "Harvard", etc.
    },
    category: {
      type: String,
      enum: ['Technology', 'Data Science', 'Business', 'Design', 'Finance', 'Healthcare', 'Project Management', 'Language', 'Soft Skills', 'Other'],
      required: true,
    },
    skillType: {
      type: String,
      enum: ['Technical', 'Soft Skills'],
      required: true,
    },
    skillsCovered: [
      {
        skillName: String,
        proficiencyLevel: {
          type: String,
          enum: ['Beginner', 'Intermediate', 'Advanced'],
        },
      },
    ],
    duration: {
      value: Number, // in weeks/hours
      unit: {
        type: String,
        enum: ['weeks', 'hours', 'months'],
        default: 'weeks',
      },
    },
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
      default: 'Beginner',
    },
    price: {
      value: Number, // 0 for free, actual price for paid
      currency: {
        type: String,
        default: 'USD',
      },
      isFree: {
        type: Boolean,
        default: false,
      },
    },
    rating: {
      average: {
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
    studentsEnrolled: {
      type: Number,
      default: 0,
    },
    description: String,
    learningOutcomes: [String],
    prerequisites: [String],
    certificateIncluded: {
      type: Boolean,
      default: true,
    },
    url: String,
    careerPathMatches: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Career',
      },
    ],
    relevantSkills: [String],
    // For ML matching
    similarTo: [
      {
        courseId: mongoose.Schema.Types.ObjectId,
        similarityScore: Number, // 0-100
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

certificationCourseSchema.index({ courseTitle: 1 });
certificationCourseSchema.index({ platform: 1 });
certificationCourseSchema.index({ category: 1 });
certificationCourseSchema.index({ 'skillsCovered.skillName': 1 });
certificationCourseSchema.index({ price: 1 });

export const CertificationCourse = mongoose.model('CertificationCourse', certificationCourseSchema);
