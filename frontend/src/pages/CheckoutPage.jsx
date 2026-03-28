import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { sessionAPI, paymentAPI } from '../utils/mentorshipAPI';
import './CheckoutPage.css';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

// Inner form component that uses Stripe hooks
const PaymentForm = ({ session, clientSecret, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setErrorMsg(null);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required',
    });

    if (error) {
      setErrorMsg(error.message);
      setProcessing(false);
      return;
    }

    if (paymentIntent && paymentIntent.status === 'succeeded') {
      onSuccess(paymentIntent);
    } else {
      setErrorMsg('Payment could not be completed. Please try again.');
      setProcessing(false);
    }
  };

  const mentor = session?.mentorId;
  const booking = session?.booking;
  const payment = session?.payment;

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleString('en-US', {
      weekday: 'short', year: 'numeric', month: 'short',
      day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      {/* Session Summary */}
      <div className="checkout-summary">
        <h2>Session Summary</h2>
        <div className="summary-row">
          <span>Session</span>
          <span>{booking?.sessionTitle || 'Mentorship Session'}</span>
        </div>
        {booking?.startTime && (
          <div className="summary-row">
            <span>Date & Time</span>
            <span>{formatDate(booking.startTime)}</span>
          </div>
        )}
        <div className="summary-row">
          <span>Duration</span>
          <span>{booking?.duration || 60} minutes</span>
        </div>
        <div className="summary-row">
          <span>Format</span>
          <span style={{ textTransform: 'capitalize' }}>
            {(booking?.sessionFormat || 'video-call').replace('-', ' ')}
          </span>
        </div>
        <div className="summary-row total-row">
          <span>Total</span>
          <span>${((payment?.amount || 0) / 100).toFixed(2)}</span>
        </div>
      </div>

      {/* Payment Element */}
      <div className="payment-section">
        <h2>Payment Details</h2>
        <div className="stripe-element-wrapper">
          <PaymentElement />
        </div>
      </div>

      {errorMsg && <div className="checkout-error">❌ {errorMsg}</div>}

      <div className="checkout-actions">
        <button
          type="button"
          className="btn-back"
          onClick={() => navigate(-1)}
          disabled={processing}
        >
          Back
        </button>
        <button type="submit" className="btn-pay" disabled={!stripe || processing}>
          {processing ? 'Processing...' : `Pay $${((payment?.amount || 0) / 100).toFixed(2)}`}
        </button>
      </div>
    </form>
  );
};

// Success screen
const PaymentSuccess = ({ navigate }) => (
  <div className="checkout-success">
    <div className="success-icon">✅</div>
    <h2>Payment Successful!</h2>
    <p>Your session has been booked. You'll receive a confirmation shortly.</p>
    <button className="btn-pay" onClick={() => navigate('/dashboard')}>
      Go to Dashboard
    </button>
  </div>
);

const CheckoutPage = () => {
  const { sessionId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const clientSecret = searchParams.get('clientSecret');

  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [paid, setPaid] = useState(false);

  useEffect(() => {
    if (!sessionId) return;
    sessionAPI.getSession(sessionId).then((result) => {
      if (result.success) {
        setSession(result.session);
      } else {
        setError(result.error || 'Could not load session details');
      }
      setLoading(false);
    });
  }, [sessionId]);

  if (!clientSecret) {
    return (
      <div className="checkout-page">
        <div className="checkout-card">
          <div className="checkout-error">❌ Invalid checkout link. Please try booking again.</div>
          <button className="btn-pay" style={{ marginTop: '1rem' }} onClick={() => navigate(-1)}>
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const options = { clientSecret };

  return (
    <div className="checkout-page">
      <div className="checkout-card">
        <div className="checkout-header">
          <h1>Complete Your Booking</h1>
        </div>

        {loading && <div className="checkout-loading">Loading session details...</div>}
        {error && <div className="checkout-error">❌ {error}</div>}
        {paid && <PaymentSuccess navigate={navigate} />}

        {!loading && !paid && clientSecret && (
          <Elements stripe={stripePromise} options={options}>
            <PaymentForm
              session={session}
              clientSecret={clientSecret}
              onSuccess={() => setPaid(true)}
            />
          </Elements>
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;
