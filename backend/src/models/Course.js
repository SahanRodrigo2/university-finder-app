import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    universityId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'University',
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    code: String,
    stream: {
      type: String,
      enum: ['Science', 'Commerce', 'Arts', 'Engineering'],
      required: true,
    },
    duration: {
      type: Number,
      required: true,
    },
    credits: Number,
    tuitionFee: {
      amount: Number,
      currency: {
        type: String,
        enum: ['LKR', 'USD'],
        default: 'LKR',
      },
      perYear: Boolean,
    },
    hostelFee: {
      amount: Number,
      currency: {
        type: String,
        enum: ['LKR', 'USD'],
        default: 'LKR',
      },
    },
    minimumZScore: Number,
    minimumSubjects: [String],
    description: String,
    careerOutcomes: [String],
    employmentRate: {
      type: Number,
      min: 0,
      max: 1,
    },
    averageSalary: {
      amount: Number,
      currency: String,
      yearsAfterGraduation: Number,
    },
    intakes: [
      {
        batch: Number,
        seatsAvailable: Number,
        applicationDeadline: Date,
        maleQuota: Number,
        femaleQuota: Number,
        _id: false,
      },
    ],
    syllabus: String,
    assignmentModules: [
      {
        semester: Number,
        name: String,
        credits: Number,
        _id: false,
      },
    ],
    placementRate: {
      type: Number,
      min: 0,
      max: 1,
    },
    industryPartners: [String],
    internshipOpportunities: Boolean,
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

courseSchema.index({ universityId: 1 });
courseSchema.index({ stream: 1 });
courseSchema.index({ minimumZScore: 1 });
courseSchema.index({ employmentRate: -1 });

export const Course = mongoose.model('Course', courseSchema);
