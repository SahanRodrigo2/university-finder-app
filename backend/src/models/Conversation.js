import mongoose from 'mongoose';

const conversationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    chatType: {
      type: String,
      enum: ['career', 'interview_prep', 'job_interview', 'university_help', 'general'],
      required: true,
    },
    jobDescription: {
      type: String,
      default: null,
    },
    messages: [
      {
        role: {
          type: String,
          enum: ['user', 'bot'],
          required: true,
        },
        content: {
          type: String,
          required: true,
        },
        intent: {
          type: String,
          default: null,
        },
        confidence: {
          type: Number,
          default: null,
          min: 0,
          max: 1,
        },
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    totalMessages: {
      type: Number,
      default: 0,
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    lastMessageAt: {
      type: Date,
      default: Date.now,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    status: {
      type: String,
      enum: ['ongoing', 'completed', 'paused'],
      default: 'ongoing',
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: null,
    },
    feedback: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for efficient queries
conversationSchema.index({ userId: 1, createdAt: -1 });
conversationSchema.index({ userId: 1, chatType: 1 });
conversationSchema.index({ userId: 1, isActive: 1 });
conversationSchema.index({ chatType: 1 });
conversationSchema.index({ createdAt: -1 });

export default mongoose.model('Conversation', conversationSchema);
