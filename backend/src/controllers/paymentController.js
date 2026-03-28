import PaymentService from '../services/PaymentService.js';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createPaymentIntent = async (req, res) => {
  try {
    const studentId = req.user.userId;
    const { sessionId, mentorId, amount } = req.body;

    if (!sessionId || !mentorId || !amount) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields'
      });
    }

    const paymentData = await PaymentService.createPaymentIntent(studentId, sessionId, amount, mentorId);

    res.json({
      success: true,
      paymentData
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const confirmPayment = async (req, res) => {
  try {
    const { paymentIntentId, paymentMethodDetails } = req.body;

    if (!paymentIntentId) {
      return res.status(400).json({
        success: false,
        error: 'Missing payment intent ID'
      });
    }

    const result = await PaymentService.confirmPayment(paymentIntentId, paymentMethodDetails);

    res.json({
      success: true,
      payment: result
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const refundPayment = async (req, res) => {
  try {
    const { paymentIntentId, reason } = req.body;

    if (!paymentIntentId) {
      return res.status(400).json({
        success: false,
        error: 'Missing payment intent ID'
      });
    }

    const result = await PaymentService.refundPayment(paymentIntentId, reason);

    res.json({
      success: true,
      refund: result
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const getPaymentHistory = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { status, fromDate, toDate, page, limit } = req.query;

    const filters = {
      studentId: userId,
      status,
      fromDate,
      toDate,
      page: page ? parseInt(page) : 1,
      limit: limit ? parseInt(limit) : 10
    };

    const result = await PaymentService.getPaymentHistory(filters);

    res.json({
      success: true,
      payments: result.payments,
      pagination: result.pagination
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const getPaymentById = async (req, res) => {
  try {
    const { paymentId } = req.params;

    const payment = await PaymentService.getPayment(paymentId);

    // Verify user is part of this payment
    if (payment.studentId._id.toString() !== req.user.userId && payment.mentorId._id.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        error: 'Unauthorized'
      });
    }

    res.json({
      success: true,
      payment
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      error: error.message
    });
  }
};

export const generateInvoice = async (req, res) => {
  try {
    const { paymentId } = req.params;

    const invoiceData = await PaymentService.generateInvoice(paymentId);

    res.json({
      success: true,
      invoice: invoiceData
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const processMentorPayout = async (req, res) => {
  try {
    const mentorId = req.params.mentorId;
    const { fromDate, toDate } = req.body;

    // Verify mentor belongs to user
    if (mentorId !== req.user.userId) {
      return res.status(403).json({
        success: false,
        error: 'Unauthorized'
      });
    }

    if (!fromDate || !toDate) {
      return res.status(400).json({
        success: false,
        error: 'Missing required date fields'
      });
    }

    const payoutData = await PaymentService.processMentorPayout(
      mentorId,
      new Date(fromDate),
      new Date(toDate)
    );

    res.json({
      success: true,
      payout: payoutData
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const handleStripeWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];

  try {
    const event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);

    await PaymentService.handleStripeWebhook(event);

    res.json({ received: true });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: `Webhook Error: ${error.message}`
    });
  }
};
