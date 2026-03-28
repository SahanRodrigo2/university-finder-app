import mongoose from 'mongoose';

const universitySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ['Government', 'Private'],
      required: true,
    },
    location: String,
    district: String,
    country: {
      type: String,
      default: 'Sri Lanka',
    },
    website: String,
    description: {
      type: String,
      default: '',
    },
    images: {
      logo: String,
      campus: [String],
      facilities: [String],
    },
    contactEmail: String,
    phone: String,
    established: Number,
    ranking: {
      national: Number,
      international: Number,
    },
    facilities: [String],
    accreditations: [String],
    streams: {
      type: [String],
      enum: ['Science', 'Commerce', 'Arts', 'Technology', 'Engineering', 'Medicine', 'Law', 'Business', 'Agriculture', 'Aviation'],
    },
    cutoffZScore: {
      science: Number,
      commerce: Number,
      arts: Number,
    },
    tuitionFees: {
      local: {
        min: Number,
        max: Number,
        currency: {
          type: String,
          default: 'LKR',
        },
      },
      international: {
        min: Number,
        max: Number,
        currency: {
          type: String,
          default: 'USD',
        },
      },
    },
    scholarshipsAvailable: {
      type: Boolean,
      default: false,
    },
    maleRatio: {
      type: Number,
      min: 0,
      max: 1,
    },
    femaleRatio: {
      type: Number,
      min: 0,
      max: 1,
    },
    totalStudents: Number,
    faculty: {
      professors: Number,
      associateProfessors: Number,
      lecturers: Number,
    },
    averageRating: {
      type: Number,
      min: 1,
      max: 5,
      default: 0,
    },
    ratingCount: {
      type: Number,
      default: 0,
    },
    reviews: [
      {
        studentId: mongoose.Schema.Types.ObjectId,
        rating: Number,
        comment: String,
        createdAt: {
          type: Date,
          default: Date.now,
        },
        _id: false,
      },
    ],
    createdAt: {
      type: Date,
      default: Date.now,
    },    // ── Rule-based recommendation field ──────────────────────────────────────
    // Simple list of degree program names offered at this university.
    // Used by the rule-based recommendation engine to match students to universities.
    availablePrograms: {
      type: [String],
      default: [],
    },    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

universitySchema.index({ name: 1 });
universitySchema.index({ type: 1 });
universitySchema.index({ district: 1 });
universitySchema.index({ cutoffZScore: 1 });
universitySchema.index({ averageRating: -1 });

export const University = mongoose.model('University', universitySchema);
