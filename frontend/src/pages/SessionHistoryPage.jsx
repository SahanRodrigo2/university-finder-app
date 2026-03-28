import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { sessionAPI } from '../utils/mentorshipAPI';
import './SessionHistoryPage.css';

const SessionHistoryPage = () => {
  const user = useSelector((state) => state.auth.user);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSession, setSelectedSession] = useState(null);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [feedback, setFeedback] = useState({
    rating: 5,
    review: '',
    helpfulRating: 5
  });
  const [filter, setFilter] = useState('all');
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0
  });

  useEffect(() => {
    fetchSessions();
  }, [filter, pagination.page]);

  const fetchSessions = async () => {
    try {
      setLoading(true);
      setError(null);

      const status = filter === 'all' ? undefined : filter;
      const result = await sessionAPI.getStudentSessions({
        status,
        page: pagination.page,
        limit: pagination.limit
      });

      if (result.success) {
        setSessions(result.sessions);
        setPagination(result.pagination);
      } else {
        setError(result.error || 'Failed to fetch sessions');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleSessionClick = (session) => {
    setSelectedSession(session);
  };

  const handleAddFeedback = async () => {
    try {
      const result = await sessionAPI.addFeedback(
        selectedSession._id,
        feedback.rating,
        feedback.review,
        feedback.helpfulRating
      );

      if (result.success) {
        setShowFeedbackForm(false);
        setFeedback({ rating: 5, review: '', helpfulRating: 5 });
        fetchSessions();
        setSelectedSession(null);
      } else {
        alert('Failed to add feedback');
      }
    } catch (err) {
      alert('Error adding feedback');
    }
  };

  const handleCancelSession = async (sessionId) => {
    if (window.confirm('Are you sure you want to cancel this session?')) {
      try {
        const result = await sessionAPI.cancelSession(sessionId, 'Student requested cancellation');

        if (result.success) {
          fetchSessions();
        } else {
          alert('Failed to cancel session');
        }
      } catch (err) {
        alert('Error cancelling session');
      }
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      scheduled: 'status-scheduled',
      'in-progress': 'status-in-progress',
      completed: 'status-completed',
      cancelled: 'status-cancelled',
      'no-show': 'status-no-show'
    };
    return colors[status] || 'status-unknown';
  };

  const getStatusIcon = (status) => {
    const icons = {
      scheduled: '📅',
      'in-progress': '🔄',
      completed: '✅',
      cancelled: '❌',
      'no-show': '⏭️'
    };
    return icons[status] || '❓';
  };

  return (
    <div className="session-history-page">
      <div className="history-header">
        <h1>📚 Session History</h1>
        <p>Manage and review your mentoring sessions</p>
      </div>

      <div className="history-container">
        {/* Sidebar */}
        <aside className="history-sidebar">
          <h3>Filter Sessions</h3>

          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => handleFilterChange('all')}
            >
              All Sessions
            </button>
            <button
              className={`filter-btn ${filter === 'scheduled' ? 'active' : ''}`}
              onClick={() => handleFilterChange('scheduled')}
            >
              Upcoming
            </button>
            <button
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => handleFilterChange('completed')}
            >
              Completed
            </button>
            <button
              className={`filter-btn ${filter === 'cancelled' ? 'active' : ''}`}
              onClick={() => handleFilterChange('cancelled')}
            >
              Cancelled
            </button>
          </div>

          {selectedSession && (
            <div className="sidebar-stats">
              <h3>Session Stats</h3>
              <p>
                <strong>Duration:</strong> {selectedSession.booking.duration} min
              </p>
              <p>
                <strong>Format:</strong> {selectedSession.booking.sessionFormat}
              </p>
              <p>
                <strong>Cost:</strong> ${(selectedSession.payment.amount / 100).toFixed(2)}
              </p>
            </div>
          )}
        </aside>

        {/* Main Content */}
        <main className="history-main">
          {loading && <div className="loading-state">Loading sessions...</div>}

          {error && <div className="error-state">❌ {error}</div>}

          {!loading && !error && sessions.length === 0 && (
            <div className="empty-state">
              <p>No sessions found. Start by booking your first session with a mentor!</p>
            </div>
          )}

          {!loading && !error && sessions.length > 0 && (
            <>
              <div className="sessions-list">
                {sessions.map((session) => (
                  <div
                    key={session._id}
                    className={`session-card ${selectedSession?._id === session._id ? 'selected' : ''}`}
                    onClick={() => handleSessionClick(session)}
                  >
                    {/* Status Badge */}
                    <div className={`status-badge ${getStatusColor(session.sessionStatus.status)}`}>
                      {getStatusIcon(session.sessionStatus.status)} {session.sessionStatus.status}
                    </div>

                    {/* Session Main Info */}
                    <div className="session-main-info">
                      <h3>{session.booking.sessionTitle}</h3>
                      <p className="mentor-name">Mentor: {session.mentorId.personalInfo.fullName}</p>

                      <div className="session-meta">
                        <span>📅 {new Date(session.booking.startTime).toLocaleDateString()}</span>
                        <span>⏰ {new Date(session.booking.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        <span>⏱️ {session.booking.duration} min</span>
                      </div>
                    </div>

                    {/* Payment Status */}
                    <div className="payment-status">
                      <span className={`payment-badge ${session.payment.status}`}>
                        {session.payment.status === 'completed' && '💳 Paid'}
                        {session.payment.status === 'pending' && '⏳ Pending'}
                        {session.payment.status === 'refunded' && '↩️ Refunded'}
                      </span>
                      <span className="amount">${(session.payment.amount / 100).toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="pagination">
                  <button
                    disabled={pagination.page === 1}
                    onClick={() => setPagination((p) => ({ ...p, page: p.page - 1 }))}
                  >
                    ← Previous
                  </button>
                  <span>
                    Page {pagination.page} of {pagination.pages}
                  </span>
                  <button
                    disabled={pagination.page === pagination.pages}
                    onClick={() => setPagination((p) => ({ ...p, page: p.page + 1 }))}
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </main>

        {/* Detail Panel */}
        {selectedSession && (
          <aside className="session-detail-panel">
            <div className="panel-header">
              <h2>Session Details</h2>
              <button className="close-btn" onClick={() => setSelectedSession(null)}>
                ✕
              </button>
            </div>

            <div className="detail-content">
              {/* Mentor Info */}
              <div className="detail-section">
                <h3>Mentor</h3>
                <div className="mentor-card">
                  <h4>{selectedSession.mentorId.personalInfo.fullName}</h4>
                  <p>{selectedSession.mentorId.expertise.currentRole}</p>
                  <div className="mentor-expertise">
                    {selectedSession.mentorId.expertise.specializations.map((spec) => (
                      <span key={spec} className="expertise-tag">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Session Info */}
              <div className="detail-section">
                <h3>Session Information</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="label">Date & Time</span>
                    <span className="value">
                      {new Date(selectedSession.booking.startTime).toLocaleString()}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="label">Duration</span>
                    <span className="value">{selectedSession.booking.duration} minutes</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Format</span>
                    <span className="value">{selectedSession.booking.sessionFormat}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Cost</span>
                    <span className="value">${(selectedSession.payment.amount / 100).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              {selectedSession.booking.description && (
                <div className="detail-section">
                  <h3>Description</h3>
                  <p>{selectedSession.booking.description}</p>
                </div>
              )}

              {/* Session Notes */}
              {selectedSession.sessionStatus.status === 'completed' && selectedSession.sessionNotes.mentorNotes && (
                <div className="detail-section">
                  <h3>Mentor's Notes</h3>
                  <p>{selectedSession.sessionNotes.mentorNotes}</p>

                  {selectedSession.sessionNotes.keyTakeaways.length > 0 && (
                    <div>
                      <h4>Key Takeaways</h4>
                      <ul>
                        {selectedSession.sessionNotes.keyTakeaways.map((takeaway, idx) => (
                          <li key={idx}>✓ {takeaway}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Feedback Section */}
              {selectedSession.sessionStatus.status === 'completed' && (
                <div className="detail-section">
                  {!selectedSession.feedback.studentRating ? (
                    <>
                      <h3>Leave Feedback</h3>
                      {!showFeedbackForm ? (
                        <button className="btn-primary" onClick={() => setShowFeedbackForm(true)}>
                          Add Review
                        </button>
                      ) : (
                        <div className="feedback-form">
                          <div className="form-group">
                            <label>Rating</label>
                            <div className="rating-input">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  key={star}
                                  className={`star ${feedback.rating >= star ? 'active' : ''}`}
                                  onClick={() => setFeedback((f) => ({ ...f, rating: star }))}
                                >
                                  ⭐
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="form-group">
                            <label>Your Review</label>
                            <textarea
                              placeholder="Share your experience with this mentor"
                              rows="4"
                              value={feedback.review}
                              onChange={(e) => setFeedback((f) => ({ ...f, review: e.target.value }))}
                            />
                          </div>

                          <div className="form-group">
                            <label>How helpful was this session?</label>
                            <div className="helpful-input">
                              {[1, 2, 3, 4, 5].map((rating) => (
                                <button
                                  key={rating}
                                  className={`rating-btn ${feedback.helpfulRating === rating ? 'active' : ''}`}
                                  onClick={() => setFeedback((f) => ({ ...f, helpfulRating: rating }))}
                                >
                                  {rating}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="form-actions">
                            <button className="btn-secondary" onClick={() => setShowFeedbackForm(false)}>
                              Cancel
                            </button>
                            <button className="btn-primary" onClick={handleAddFeedback}>
                              Submit Review
                            </button>
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="existing-feedback">
                      <h3>Your Review</h3>
                      <div className="feedback-display">
                        <div className="rating-display">
                          {Array(selectedSession.feedback.studentRating)
                            .fill(0)
                            .map((_, i) => (
                              <span key={i}>⭐</span>
                            ))}
                        </div>
                        <p>{selectedSession.feedback.studentReview}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              {selectedSession.sessionStatus.status === 'scheduled' && (
                <div className="detail-actions">
                  <button
                    className="btn-danger"
                    onClick={() => handleCancelSession(selectedSession._id)}
                  >
                    Cancel Session
                  </button>
                </div>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};

export default SessionHistoryPage;
