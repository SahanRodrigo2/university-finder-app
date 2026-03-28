import mongoose from 'mongoose';

const MentorSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    personalInfo: {
      fullName: {
        type: String,
        required: true
      },
      email: {
        type: String,
        required: true
      },
      phone: {
        type: String,
        required: true
      },
      profileImage: {
        type: String, // URL to profile image
        default: null
      },
      location: {
        type: String,
        required: true
      },
      timezone: {
        type: String,
        default: 'UTC'
      },
      linkedinUrl: {
        type: String,
        default: null
      }
    },
    expertise: {
      specializations: [
        {
          type: String, // e.g., "Software Engineering", "Data Science", "Product Management"
          required: true
        }
      ],
      yearsOfExperience: {
        type: Number,
        required: true,
        min: 0
      },
      currentRole: {
        type: String,
        required: true
      },
      company: {
        type: String,
        default: null
      },
      bio: {
        type: String, // Professional bio/description
        required: true,
        maxlength: 1000
      },
      achievements: [String], // List of achievements/credentials
      languages: [String]
    },
    pricing: {
      hourlyRate: {
        type: Number, // Amount in USD/cents (e.g., 5000 = $50)
        required: true,
        min: 1000 // Minimum $10/hour
      },
      currency: {
        type: String,
        default: 'USD'
      },
      discountedPackages: [
        {
          sessions: Number, // Number of sessions
          totalPrice: Number, // Discounted total price
          discountPercentage: Number
        }
      ]
    },
    availability: {
      weeklySchedule: {
        // Days 0-6 (Sunday-Saturday)
        monday: [{ start: String, end: String }], // "09:00", "17:00"
        tuesday: [{ start: String, end: String }],
        wednesday: [{ start: String, end: String }],
        thursday: [{ start: String, end: String }],
        friday: [{ start: String, end: String }],
        saturday: [{ start: String, end: String }],
        sunday: [{ start: String, end: String }]
      },
      sessionDuration: {
        type: Number,
        default: 60, // Minutes
        enum: [30, 45, 60, 90]
      },
      unavailableDates: [Date] // Dates when mentor is not available
    },
    rating: {
      averageRating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
      },
      totalReviews: {
        type: Number,
        default: 0
      },
      reviewDetails: [
        {
          studentId: mongoose.Schema.Types.ObjectId,
          rating: Number,
          comment: String,
          createdAt: {
            type: Date,
            default: Date.now
          }
        }
      ]
    },
    verification: {
      verified: {
        type: Boolean,
        default: false
      },
      verificationDate: Date,
      documents: [
        {
          type: String, // URL to verification documents
          documentType: String // "degree", "certificate", etc.
        }
      ]
    },
    statistics: {
      totalSessions: {
        type: Number,
        default: 0
      },
      totalStudents: {
        type: Number,
        default: 0
      },
      responseTime: {
        type: Number,
        default: null // In hours
      },
      totalEarnings: {
        type: Number,
        default: 0 // In cents
      }
    },
    stripeInfo: {
      stripeAccountId: {
        type: String,
        default: null
      },
      bankAccount: {
        accountHolderName: String,
        lastFour: String
      },
      payoutEnabled: {
        type: Boolean,
        default: false
      }
    },
    status: {
      active: {
        type: Boolean,
        default: true
      },
      onboarded: {
        type: Boolean,
        default: false
      },
      suspensionReason: String,
      suspendedUntil: Date
    },
    preferences: {
      acceptNewStudents: {
        type: Boolean,
        default: true
      },
      communicationPreference: {
        type: String,
        enum: ['email', 'sms', 'both'],
        default: 'email'
      },
      sessionFormat: [
        {
          type: String,
          enum: ['video-call', 'voice-call', 'chat', 'in-person']
        }
      ]
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Indexes
MentorSchema.index({ userId: 1 });
MentorSchema.index({ 'expertise.specializations': 1 });
MentorSchema.index({ 'verification.verified': 1 });
MentorSchema.index({ 'status.active': 1 });
MentorSchema.index({ 'rating.averageRating': -1 });
MentorSchema.index({ createdAt: -1 });

export default mongoose.model('Mentor', MentorSchema);
