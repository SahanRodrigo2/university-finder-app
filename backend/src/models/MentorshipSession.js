import mongoose from 'mongoose';

const MentorshipSessionSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    mentorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mentor',
      required: true
    },
    booking: {
      sessionTitle: {
        type: String,
        required: true // e.g., "Interview Preparation", "Career Planning"
      },
      description: {
        type: String, // What they want to discuss
        default: null
      },
      startTime: {
        type: Date,
        required: true
      },
      endTime: {
        type: Date,
        required: true
      },
      duration: {
        type: Number,
        required: true // In minutes
      },
      sessionFormat: {
        type: String,
        enum: ['video-call', 'voice-call', 'chat', 'in-person'],
        required: true
      },
      meetingLink: {
        type: String, // Zoom/Google Meet link
        default: null
      },
      location: {
        type: String, // For in-person sessions
        default: null
      }
    },
    payment: {
      amount: {
        type: Number, // In cents
        required: true
      },
      currency: {
        type: String,
        default: 'USD'
      },
      stripePaymentIntentId: {
        type: String,
        default: null
      },
      status: {
        type: String,
        enum: ['pending', 'completed', 'refunded', 'failed'],
        default: 'pending'
      },
      paidAt: Date,
      refundReason: String
    },
    sessionStatus: {
      status: {
        type: String,
        enum: ['scheduled', 'in-progress', 'completed', 'cancelled', 'no-show'],
        default: 'scheduled'
      },
      cancelledAt: Date,
      cancellationReason: String,
      cancelledBy: {
        type: String,
        enum: ['student', 'mentor', 'system']
      },
      completedAt: Date
    },
    sessionNotes: {
      mentorNotes: {
        type: String, // Notes added by mentor after session
        default: null
      },
      studentNotes: {
        type: String, // Notes added by student after session
        default: null
      },
      keyTakeaways: [String], // Action items from session
      recordingUrl: {
        type: String, // If session was recorded
        default: null
      }
    },
    feedback: {
      studentRating: {
        type: Number,
        min: 1,
        max: 5,
        default: null
      },
      studentReview: {
        type: String,
        default: null
      },
      studentReviewedAt: Date,
      mentorFeedback: {
        type: String, // Mentor's feedback to student
        default: null
      },
      helpfulRating: {
        type: Number,
        min: 1,
        max: 5,
        default: null
      }
    },
    reminders: {
      studentReminderSent: {
        type: Boolean,
        default: false
      },
      mentorReminderSent: {
        type: Boolean,
        default: false
      },
      reminderSentAt: Date
    },
    rescheduleInfo: {
      rescheduledFrom: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'MentorshipSession',
        default: null
      },
      rescheduledTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'MentorshipSession',
        default: null
      },
      rescheduledBy: {
        type: String,
        enum: ['student', 'mentor', null],
        default: null
      }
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
MentorshipSessionSchema.index({ studentId: 1, createdAt: -1 });
MentorshipSessionSchema.index({ mentorId: 1, createdAt: -1 });
MentorshipSessionSchema.index({ 'booking.startTime': 1 });
MentorshipSessionSchema.index({ 'sessionStatus.status': 1 });
MentorshipSessionSchema.index({ 'payment.status': 1 });
MentorshipSessionSchema.index({ createdAt: -1 });

export default mongoose.model('MentorshipSession', MentorshipSessionSchema);
