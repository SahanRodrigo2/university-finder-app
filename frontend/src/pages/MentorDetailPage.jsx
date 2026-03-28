import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { mentorAPI, sessionAPI, paymentAPI } from '../utils/mentorshipAPI';
import './MentorDetailPage.css';

const MentorDetailPage = () => {
  const { mentorId } = useParams();
  const user = useSelector((state) => state.auth.user);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const [mentor, setMentor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingData, setBookingData] = useState({
    sessionTitle: '',
    description: '',
    startTime: '',
    duration: 60,
    sessionFormat: 'video-call',
    location: ''
  });
  const [bookingError, setBookingError] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    fetchMentor();
  }, [mentorId]);

  const fetchMentor = async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await mentorAPI.getMentorById(mentorId);

      if (result.success) {
        setMentor(result.mentor);
      } else {
        setError(result.error || 'Failed to fetch mentor');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBookingInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBookSession = async (e) => {
    e.preventDefault();
    setBookingError(null);
    setBookingSuccess(false);

    try {
      if (!isAuthenticated) {
        setBookingError('Please log in to book a session');
        return;
      }

      // Book session
      const sessionResult = await sessionAPI.bookSession({
        mentorId,
        ...bookingData,
        startTime: new Date(bookingData.startTime),
        duration: parseInt(bookingData.duration)
      });

      if (!sessionResult.success) {
        setBookingError(sessionResult.error);
        return;
      }

      const sessionId = sessionResult.session._id;

      // Create payment intent
      const paymentResult = await paymentAPI.createPaymentIntent(
        sessionId,
        mentorId,
        sessionResult.session.payment.amount
      );

      if (!paymentResult.success) {
        setBookingError(paymentResult.error);
        return;
      }

      // Redirect to payment page
      window.location.href = `/checkout/${sessionId}?clientSecret=${paymentResult.paymentData.clientSecret}`;
    } catch (err) {
      setBookingError(err.message);
    }
  };

  if (loading) return <div className="loading">Loading mentor profile...</div>;
  if (error) return <div className="error">❌ {error}</div>;
  if (!mentor) return <div className="error">Mentor not found</div>;

  return (
    <div className="mentor-detail-page">
      {/* Header with mentor info */}
      <div className="mentor-detail-header">
        <div className="mentor-detail-image">
          {mentor.personalInfo.profileImage ? (
            <img src={mentor.personalInfo.profileImage} alt={mentor.personalInfo.fullName} />
          ) : (
            <div className="placeholder-image">👤</div>
          )}
          {mentor.verification.verified && <div className="verified-badge-large">✓ Verified</div>}
        </div>

        <div className="mentor-detail-info">
          <h1>{mentor.personalInfo.fullName}</h1>
          <p className="detail-role">{mentor.expertise.currentRole}</p>
          <p className="detail-company">{mentor.expertise.company}</p>

          {/* Quick Stats */}
          <div className="quick-stats">
            <div className="stat-item">
              <span className="stat-icon">⭐</span>
              <span>{mentor.rating.averageRating.toFixed(1)} Rating ({mentor.rating.totalReviews} reviews)</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">👨‍🏫</span>
              <span>{mentor.statistics.totalSessions} Sessions Completed</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">💼</span>
              <span>{mentor.expertise.yearsOfExperience}+ Years Experience</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">💵</span>
              <span>${mentor.pricing.hourlyRate / 100}/hour</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            <button className="btn-primary" onClick={() => setShowBookingForm(!showBookingForm)}>
              {showBookingForm ? 'Cancel Booking' : 'Book a Session'}
            </button>
            {mentor.personalInfo.linkedinUrl && (
              <a href={mentor.personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                LinkedIn Profile
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mentor-detail-content">
        {/* Tabs */}
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button
            className={`tab ${activeTab === 'expertise' ? 'active' : ''}`}
            onClick={() => setActiveTab('expertise')}
          >
            Expertise
          </button>
          <button
            className={`tab ${activeTab === 'reviews' ? 'active' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            Reviews
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === 'overview' && (
            <section className="overview-tab">
              <div className="content-section">
                <h3>About</h3>
                <p>{mentor.expertise.bio}</p>
              </div>

              <div className="content-section">
                <h3>Specializations</h3>
                <div className="specializations-large">
                  {mentor.expertise.specializations.map((spec) => (
                    <span key={spec} className="spec-tag">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <div className="content-section">
                <h3>Achievements</h3>
                <ul className="achievements-list">
                  {mentor.expertise.achievements.map((achievement, idx) => (
                    <li key={idx}>✓ {achievement}</li>
                  ))}
                </ul>
              </div>

              <div className="content-section">
                <h3>Languages</h3>
                <div className="languages">
                  {mentor.expertise.languages.map((lang) => (
                    <span key={lang} className="language-tag">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="content-section">
                <h3>Session Details</h3>
                <ul className="session-details">
                  <li>
                    <strong>Duration:</strong> {mentor.availability.sessionDuration} minutes
                  </li>
                  <li>
                    <strong>Formats:</strong> {mentor.preferences.sessionFormat.join(', ')}
                  </li>
                  <li>
                    <strong>Timezone:</strong> {mentor.personalInfo.timezone}
                  </li>
                  <li>
                    <strong>New Students:</strong> {mentor.preferences.acceptNewStudents ? 'Yes' : 'No'}
                  </li>
                </ul>
              </div>
            </section>
          )}

          {activeTab === 'expertise' && (
            <section className="expertise-tab">
              <div className="content-section">
                <h3>Professional Experience</h3>
                <div className="experience-card">
                  <h4>{mentor.expertise.currentRole}</h4>
                  <p>{mentor.expertise.company}</p>
                  <p className="experience-years">{mentor.expertise.yearsOfExperience}+ years in the industry</p>
                </div>
              </div>

              <div className="content-section">
                <h3>Core Skills</h3>
                <div className="skills-grid">
                  {mentor.expertise.specializations.map((skill) => (
                    <div key={skill} className="skill-item">
                      🎯 {skill}
                    </div>
                  ))}
                </div>
              </div>

              <div className="content-section">
                <h3>Available Time Slots</h3>
                <div className="available-slots">
                  {mentor.availableSlots && mentor.availableSlots.length > 0 ? (
                    <div className="slots-list">
                      {mentor.availableSlots.slice(0, 5).map((slot, idx) => (
                        <div key={idx} className="slot-item">
                          <strong>{slot.date}</strong>: {slot.startTime} - {slot.endTime}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p>No available slots currently</p>
                  )}
                </div>
              </div>
            </section>
          )}

          {activeTab === 'reviews' && (
            <section className="reviews-tab">
              <div className="reviews-summary">
                <h3>Student Reviews</h3>
                <div className="rating-summary">
                  <div className="average-rating">
                    <span className="big-rating">{mentor.rating.averageRating.toFixed(1)}</span>
                    <span className="out-of">out of 5</span>
                  </div>
                  <span className="total-reviews">Based on {mentor.rating.totalReviews} reviews</span>
                </div>
              </div>

              <div className="reviews-list">
                {mentor.rating.reviewDetails && mentor.rating.reviewDetails.length > 0 ? (
                  mentor.rating.reviewDetails.map((review, idx) => (
                    <div key={idx} className="review-item">
                      <div className="review-header">
                        <div className="review-rating">
                          {Array(review.rating)
                            .fill(0)
                            .map((_, i) => (
                              <span key={i}>⭐</span>
                            ))}
                        </div>
                        <span className="review-date">{new Date(review.createdAt).toLocaleDateString()}</span>
                      </div>
                      <p className="review-comment">{review.comment}</p>
                    </div>
                  ))
                ) : (
                  <p>No reviews yet. Be the first to review this mentor!</p>
                )}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Booking Form Modal */}
      {showBookingForm && (
        <div className="booking-modal">
          <div className="modal-content">
            <h2>Book a Session with {mentor.personalInfo.fullName}</h2>

            {bookingError && <div className="error-message">❌ {bookingError}</div>}
            {bookingSuccess && <div className="success-message">✅ Session booked! Redirecting to payment...</div>}

            <form onSubmit={handleBookSession}>
              <div className="form-group">
                <label>Session Title *</label>
                <input
                  type="text"
                  name="sessionTitle"
                  placeholder="e.g., Career Planning Discussion"
                  value={bookingData.sessionTitle}
                  onChange={handleBookingInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  placeholder="What would you like to discuss?"
                  rows="4"
                  value={bookingData.description}
                  onChange={handleBookingInputChange}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Date & Time *</label>
                  <input
                    type="datetime-local"
                    name="startTime"
                    value={bookingData.startTime}
                    onChange={handleBookingInputChange}
                    required
                  />
                  {mentor?.availability?.weeklySchedule && (
                    <small className="availability-hint">
                      📅 Available:{' '}
                      {Object.entries(mentor.availability.weeklySchedule)
                        .filter(([, slots]) => slots && slots.length > 0)
                        .map(([day, slots]) =>
                          `${day.charAt(0).toUpperCase() + day.slice(1)} ${slots.map(s => s.start + '–' + s.end).join(', ')}`
                        )
                        .join(' · ')}
                    </small>
                  )}
                </div>

                <div className="form-group">
                  <label>Duration *</label>
                  <select name="duration" value={bookingData.duration} onChange={handleBookingInputChange}>
                    <option value="30">30 minutes</option>
                    <option value="45">45 minutes</option>
                    <option value="60">60 minutes</option>
                    <option value="90">90 minutes</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Session Format *</label>
                <select name="sessionFormat" value={bookingData.sessionFormat} onChange={handleBookingInputChange}>
                  <option value="video-call">Video Call</option>
                  <option value="voice-call">Voice Call</option>
                  <option value="chat">Chat</option>
                  <option value="in-person">In Person</option>
                </select>
              </div>

              {bookingData.sessionFormat === 'in-person' && (
                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    name="location"
                    placeholder="Meeting location"
                    value={bookingData.location}
                    onChange={handleBookingInputChange}
                  />
                </div>
              )}

              <div className="pricing-summary">
                <p>
                  <strong>Duration:</strong> {bookingData.duration} minutes
                </p>
                <p>
                  <strong>Hourly Rate:</strong> ${mentor.pricing.hourlyRate / 100}
                </p>
                <p className="total">
                  <strong>Total Cost:</strong> ${(mentor.pricing.hourlyRate / 100 * (bookingData.duration / 60)).toFixed(2)}
                </p>
              </div>

              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowBookingForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Proceed to Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MentorDetailPage;
