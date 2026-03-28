import Stripe from 'stripe';
import Payment from '../models/Payment.js';
import MentorshipSession from '../models/MentorshipSession.js';
import Mentor from '../models/Mentor.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const PLATFORM_FEE_PERCENTAGE = 0.1; // 10% platform fee

class PaymentService {
  // Create payment intent for session booking
  async createPaymentIntent(studentId, sessionId, amount, mentorId) {
    try {
      const session = await MentorshipSession.findById(sessionId);
      if (!session) {
        throw new Error('Session not found');
      }

      // Calculate amounts
      const amountInCents = amount;
      const platformFee = Math.round(amountInCents * PLATFORM_FEE_PERCENTAGE);
      const mentorPayout = amountInCents - platformFee;

      // Create Stripe payment intent
      const paymentIntent = await stripe.paymentIntents.create({
        amount: amountInCents,
        currency: 'usd',
        metadata: {
          studentId,
          sessionId,
          mentorId
        }
      });

      // Create payment record
      const payment = new Payment({
        studentId,
        mentorId,
        sessionId,
        amount: amountInCents,
        platformFee,
        mentorPayout,
        stripePaymentIntentId: paymentIntent.id,
        status: 'pending',
        paymentMethod: {
          type: 'card'
        }
      });

      await payment.save();

      return {
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id,
        amount: amountInCents,
        platformFee,
        mentorPayout
      };
    } catch (error) {
      throw new Error(`Failed to create payment intent: ${error.message}`);
    }
  }

  // Confirm payment and create session
  async confirmPayment(paymentIntentId, paymentMethodDetails) {
    try {
      // Retrieve payment intent from Stripe
      const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

      if (paymentIntent.status !== 'succeeded') {
        throw new Error('Payment intent not successful');
      }

      // Find payment record
      const payment = await Payment.findOne({ stripePaymentIntentId: paymentIntentId });
      if (!payment) {
        throw new Error('Payment record not found');
      }

      // Update payment record
      payment.status = 'succeeded';
      payment.paidAt = new Date();
      payment.stripeChargeId = paymentIntent.charges.data[0]?.id;
      payment.paymentMethod = {
        type: paymentMethodDetails.type || 'card',
        last4: paymentMethodDetails.last4,
        brand: paymentMethodDetails.brand
      };

      await payment.save();

      // Update session payment status
      const session = await MentorshipSession.findById(payment.sessionId);
      session.payment.status = 'completed';
      session.payment.paidAt = new Date();
      session.payment.stripePaymentIntentId = paymentIntentId;

      await session.save();

      // Schedule payout to mentor (after session completion)
      // This would typically be handled by a webhook or scheduled job

      return {
        success: true,
        paymentId: payment._id,
        sessionId: payment.sessionId,
        amount: payment.amount
      };
    } catch (error) {
      throw new Error(`Failed to confirm payment: ${error.message}`);
    }
  }

  // Refund payment
  async refundPayment(paymentIntentId, reason) {
    try {
      const payment = await Payment.findOne({ stripePaymentIntentId: paymentIntentId });
      if (!payment) {
        throw new Error('Payment not found');
      }

      if (payment.refund.refunded) {
        throw new Error('Payment already refunded');
      }

      // Create refund in Stripe
      const refund = await stripe.refunds.create({
        payment_intent: paymentIntentId,
        reason: reason || 'requested_by_customer'
      });

      // Update payment record
      payment.refund.refunded = true;
      payment.refund.refundAmount = refund.amount;
      payment.refund.refundReason = reason;
      payment.refund.refundDate = new Date();
      payment.refund.stripeRefundId = refund.id;
      payment.status = 'refunded';

      await payment.save();

      // Update session payment status
      const session = await MentorshipSession.findById(payment.sessionId);
      session.payment.status = 'refunded';

      await session.save();

      return {
        success: true,
        refundId: refund.id,
        refundAmount: refund.amount
      };
    } catch (error) {
      throw new Error(`Failed to refund payment: ${error.message}`);
    }
  }

  // Get payment history
  async getPaymentHistory(filters = {}) {
    try {
      const query = {};

      if (filters.studentId) {
        query.studentId = filters.studentId;
      }

      if (filters.mentorId) {
        query.mentorId = filters.mentorId;
      }

      if (filters.status) {
        query.status = filters.status;
      }

      if (filters.fromDate && filters.toDate) {
        query.createdAt = {
          $gte: new Date(filters.fromDate),
          $lte: new Date(filters.toDate)
        };
      }

      const page = filters.page || 1;
      const limit = filters.limit || 10;
      const skip = (page - 1) * limit;

      const payments = await Payment.find(query)
        .populate('studentId', 'email name')
        .populate('mentorId', 'personalInfo')
        .populate('sessionId', 'booking')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

      const total = await Payment.countDocuments(query);

      return {
        payments,
        pagination: {
          total,
          page,
          pages: Math.ceil(total / limit),
          limit
        }
      };
    } catch (error) {
      throw new Error(`Failed to get payment history: ${error.message}`);
    }
  }

  // Get payment by ID
  async getPayment(paymentId) {
    try {
      const payment = await Payment.findById(paymentId)
        .populate('studentId', 'email name')
        .populate('mentorId', 'personalInfo')
        .populate('sessionId', 'booking');

      if (!payment) {
        throw new Error('Payment not found');
      }

      return payment;
    } catch (error) {
      throw new Error(`Failed to get payment: ${error.message}`);
    }
  }

  // Generate invoice
  async generateInvoice(paymentId) {
    try {
      const payment = await Payment.findById(paymentId)
        .populate('studentId')
        .populate('mentorId')
        .populate('sessionId');

      if (!payment) {
        throw new Error('Payment not found');
      }

      // In production, you'd generate an actual PDF invoice here
      // For now, return invoice data structure
      const invoiceData = {
        invoiceNumber: `INV-${payment._id.toString().slice(-8).toUpperCase()}`,
        date: payment.paidAt,
        dueDate: new Date(payment.paidAt.getTime() + 30 * 24 * 60 * 60 * 1000),
        student: {
          name: payment.studentId.name,
          email: payment.studentId.email
        },
        mentor: {
          name: payment.mentorId.personalInfo.fullName,
          company: payment.mentorId.expertise.company
        },
        session: {
          title: payment.sessionId.booking.sessionTitle,
          date: payment.sessionId.booking.startTime,
          duration: payment.sessionId.booking.duration
        },
        amount: payment.amount,
        platformFee: payment.platformFee,
        total: payment.amount
      };

      return invoiceData;
    } catch (error) {
      throw new Error(`Failed to generate invoice: ${error.message}`);
    }
  }

  // Process mentor payout
  async processMentorPayout(mentorId, fromDate, toDate) {
    try {
      const mentor = await Mentor.findById(mentorId);
      if (!mentor || !mentor.stripeInfo.payoutEnabled) {
        throw new Error('Mentor not eligible for payout');
      }

      // Get all completed sessions with successful payments
      const sessions = await MentorshipSession.find({
        mentorId,
        'sessionStatus.status': 'completed',
        'sessionStatus.completedAt': {
          $gte: new Date(fromDate),
          $lte: new Date(toDate)
        }
      });

      const payments = await Payment.find({
        mentorId,
        status: 'succeeded',
        createdAt: {
          $gte: new Date(fromDate),
          $lte: new Date(toDate)
        }
      });

      const totalPayout = payments.reduce((sum, p) => sum + p.mentorPayout, 0);

      if (totalPayout === 0) {
        throw new Error('No payout amount to process');
      }

      // Create payout in Stripe (to mentor's connected account)
      const payout = await stripe.payouts.create({
        amount: totalPayout,
        currency: 'usd',
        stripe_account: mentor.stripeInfo.stripeAccountId
      });

      // Update payments with payout info
      await Payment.updateMany(
        { _id: { $in: payments.map((p) => p._id) } },
        {
          'payout.payoutStatus': 'processing',
          'payout.stripePayoutId': payout.id,
          'payout.payoutDate': new Date()
        }
      );

      // Update mentor earnings
      mentor.statistics.totalEarnings += totalPayout;
      await mentor.save();

      return {
        success: true,
        payoutId: payout.id,
        amount: totalPayout,
        sessionsIncluded: sessions.length,
        paymentsIncluded: payments.length
      };
    } catch (error) {
      throw new Error(`Failed to process payout: ${error.message}`);
    }
  }

  // Handle Stripe webhook events
  async handleStripeWebhook(event) {
    try {
      switch (event.type) {
        case 'payment_intent.succeeded':
          await this._handlePaymentSuccess(event.data.object);
          break;

        case 'payment_intent.payment_failed':
          await this._handlePaymentFailed(event.data.object);
          break;

        case 'charge.refunded':
          await this._handleRefund(event.data.object);
          break;

        case 'payout.paid':
          await this._handlePayoutPaid(event.data.object);
          break;

        default:
          console.log(`Unhandled event type: ${event.type}`);
      }

      return { received: true };
    } catch (error) {
      throw new Error(`Failed to handle webhook: ${error.message}`);
    }
  }

  // Private methods for webhook handling
  async _handlePaymentSuccess(paymentIntent) {
    const payment = await Payment.findOne({ stripePaymentIntentId: paymentIntent.id });
    if (payment) {
      payment.status = 'succeeded';
      payment.paidAt = new Date();
      await payment.save();
    }
  }

  async _handlePaymentFailed(paymentIntent) {
    const payment = await Payment.findOne({ stripePaymentIntentId: paymentIntent.id });
    if (payment) {
      payment.status = 'failed';
      payment.failureReason = paymentIntent.last_payment_error?.message;
      await payment.save();
    }
  }

  async _handleRefund(charge) {
    const payment = await Payment.findOne({ stripeChargeId: charge.id });
    if (payment) {
      payment.refund.refunded = true;
      payment.refund.refundAmount = charge.amount_refunded;
      payment.status = 'refunded';
      await payment.save();
    }
  }

  async _handlePayoutPaid(payout) {
    // Update payments with payout completion status
    await Payment.updateMany(
      { 'payout.stripePayoutId': payout.id },
      { 'payout.payoutStatus': 'completed' }
    );
  }
}

export default new PaymentService();
