import mongoose from 'mongoose';

const PaymentSchema = new mongoose.Schema(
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
    sessionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MentorshipSession',
      required: true
    },
    amount: {
      type: Number, // In cents
      required: true
    },
    currency: {
      type: String,
      default: 'USD'
    },
    platformFee: {
      type: Number, // Platform commission (e.g., 10%)
      default: 0
    },
    mentorPayout: {
      type: Number, // Amount mentor receives
      default: null
    },
    paymentMethod: {
      type: {
        type: String,
        enum: ['card', 'wallet', 'bank_transfer'],
        required: true
      },
      last4: String, // Last 4 digits of card
      brand: String // visa, mastercard, etc.
    },
    stripePaymentIntentId: {
      type: String,
      unique: true,
      sparse: true
    },
    stripeChargeId: {
      type: String,
      default: null
    },
    status: {
      type: String,
      enum: ['pending', 'processing', 'succeeded', 'failed', 'refunded'],
      default: 'pending'
    },
    paidAt: Date,
    failureReason: String,
    failureCode: String,
    
    // Refund info
    refund: {
      refunded: {
        type: Boolean,
        default: false
      },
      refundAmount: Number, // Might be partial refund
      refundReason: String,
      refundDate: Date,
      stripeRefundId: String
    },
    
    // Payout info for mentor
    payout: {
      payoutStatus: {
        type: String,
        enum: ['pending', 'processing', 'completed'],
        default: 'pending'
      },
      stripePayoutId: String,
      payoutDate: Date
    },
    
    // Invoice
    invoiceUrl: {
      type: String,
      default: null
    },
    receiptUrl: {
      type: String,
      default: null
    },

    metadata: {
      description: String,
      referenceId: String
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
PaymentSchema.index({ studentId: 1, createdAt: -1 });
PaymentSchema.index({ mentorId: 1, createdAt: -1 });
PaymentSchema.index({ sessionId: 1 });
PaymentSchema.index({ stripePaymentIntentId: 1 });
PaymentSchema.index({ status: 1 });
PaymentSchema.index({ createdAt: -1 });

export default mongoose.model('Payment', PaymentSchema);
