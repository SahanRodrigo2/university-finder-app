import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { mentorAPI } from '../utils/mentorshipAPI';
import './MentorsListPage.css';

const MentorsListPage = () => {
  const user = useSelector((state) => state.auth.user);
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    specialization: '',
    minRating: 0,
    maxPrice: 300,
    sortBy: '-rating.averageRating'
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0
  });

  useEffect(() => {
    fetchMentors();
  }, [filters, pagination.page]);

  const fetchMentors = async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await mentorAPI.getAllMentors({
        ...filters,
        page: pagination.page,
        limit: pagination.limit
      });

      if (result.success) {
        setMentors(result.mentors);
        setPagination(result.pagination);
      } else {
        setError(result.error || 'Failed to fetch mentors');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value
    }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleMentorClick = (mentorId) => {
    window.location.href = `/mentor/${mentorId}`;
  };

  const specializationOptions = [
    'Software Engineering',
    'Data Science',
    'Product Management',
    'UX Design',
    'Cloud Architecture',
    'Mobile Development',
    'DevOps',
    'Machine Learning'
  ];

  return (
    <div className="mentors-page">
      <div className="mentors-header">
        <h1>👥 Find Your Career Mentor</h1>
        <p>Connect with industry experts to accelerate your career growth</p>
      </div>

      <div className="mentors-container">
        {/* Sidebar Filters */}
        <aside className="mentors-sidebar">
          <h3>Filters</h3>

          {/* Search */}
          <div className="filter-group">
            <label>Search</label>
            <input
              type="text"
              name="search"
              placeholder="Mentor name or bio"
              value={filters.search}
              onChange={handleFilterChange}
              className="filter-input"
            />
          </div>

          {/* Specialization */}
          <div className="filter-group">
            <label>Specialization</label>
            <select
              name="specialization"
              value={filters.specialization}
              onChange={handleFilterChange}
              className="filter-select"
            >
              <option value="">All Specializations</option>
              {specializationOptions.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </select>
          </div>

          {/* Rating */}
          <div className="filter-group">
            <label>Minimum Rating</label>
            <div className="rating-filter">
              <input
                type="range"
                name="minRating"
                min="0"
                max="5"
                step="0.5"
                value={filters.minRating}
                onChange={handleFilterChange}
                className="filter-slider"
              />
              <span className="rating-value">{filters.minRating}+ ⭐</span>
            </div>
          </div>

          {/* Price Range */}
          <div className="filter-group">
            <label>Max Hourly Rate</label>
            <div className="price-filter">
              <input
                type="range"
                name="maxPrice"
                min="0"
                max="500"
                step="10"
                value={filters.maxPrice}
                onChange={handleFilterChange}
                className="filter-slider"
              />
              <span className="price-value">${filters.maxPrice}/hr</span>
            </div>
          </div>

          {/* Sort */}
          <div className="filter-group">
            <label>Sort By</label>
            <select
              name="sortBy"
              value={filters.sortBy}
              onChange={handleFilterChange}
              className="filter-select"
            >
              <option value="-rating.averageRating">Highest Rated</option>
              <option value="pricing.hourlyRate">Price: Low to High</option>
              <option value="-pricing.hourlyRate">Price: High to Low</option>
              <option value="-statistics.totalSessions">Most Experienced</option>
            </select>
          </div>
        </aside>

        {/* Main Content */}
        <main className="mentors-main">
          {loading && <div className="loading-state">Loading mentors...</div>}

          {error && <div className="error-state">❌ {error}</div>}

          {!loading && !error && mentors.length === 0 && (
            <div className="empty-state">
              <p>No mentors found matching your criteria. Try adjusting your filters.</p>
            </div>
          )}

          {!loading && !error && mentors.length > 0 && (
            <>
              <div className="mentors-grid">
                {mentors.map((mentor) => (
                  <div
                    key={mentor._id}
                    className="mentor-card"
                    onClick={() => handleMentorClick(mentor._id)}
                  >
                    {/* Profile Image */}
                    <div className="mentor-image">
                      {mentor.personalInfo.profileImage ? (
                        <img src={mentor.personalInfo.profileImage} alt={mentor.personalInfo.fullName} />
                      ) : (
                        <div className="placeholder-image">👤</div>
                      )}
                      {mentor.verification.verified && <div className="verified-badge">✓ Verified</div>}
                    </div>

                    {/* Mentor Info */}
                    <div className="mentor-info">
                      <h3>{mentor.personalInfo.fullName}</h3>
                      <p className="mentor-role">{mentor.expertise.currentRole}</p>
                      <p className="mentor-company">{mentor.expertise.company}</p>

                      {/* Specializations */}
                      <div className="specializations">
                        {mentor.expertise.specializations.slice(0, 2).map((spec) => (
                          <span key={spec} className="spec-badge">
                            {spec}
                          </span>
                        ))}
                        {mentor.expertise.specializations.length > 2 && (
                          <span className="spec-badge">+{mentor.expertise.specializations.length - 2}</span>
                        )}
                      </div>

                      {/* Bio */}
                      <p className="mentor-bio">{mentor.expertise.bio.substring(0, 100)}...</p>

                      {/* Stats */}
                      <div className="mentor-stats">
                        <div className="stat">
                          <span className="stat-label">Rating</span>
                          <span className="stat-value">
                            {mentor.rating.averageRating.toFixed(1)} ⭐ ({mentor.rating.totalReviews})
                          </span>
                        </div>
                        <div className="stat">
                          <span className="stat-label">Sessions</span>
                          <span className="stat-value">{mentor.statistics.totalSessions}</span>
                        </div>
                        <div className="stat">
                          <span className="stat-label">Experience</span>
                          <span className="stat-value">{mentor.expertise.yearsOfExperience}+ yrs</span>
                        </div>
                      </div>

                      {/* Price and Button */}
                      <div className="mentor-footer">
                        <span className="price">${mentor.pricing.hourlyRate / 100}/hr</span>
                        <button className="view-btn">View Profile</button>
                      </div>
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
      </div>
    </div>
  );
};

export default MentorsListPage;
