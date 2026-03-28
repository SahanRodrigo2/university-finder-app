import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../utils/apiClient';

export default function UniversitiesFinder() {
  const navigate = useNavigate();
  const [universities, setUniversities] = useState([]);
  const [filteredUniversities, setFilteredUniversities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('Government'); // Government or Private
  const [filters, setFilters] = useState({
    district: '',
    stream: '',
    maxZScore: 2.0,
    minBudget: 0,
    maxBudget: 5000000,
  });

  useEffect(() => {
    fetchUniversities();
  }, []);

  const fetchUniversities = async () => {
    try {
      setLoading(true);
      const timestamp = new Date().getTime();
      const response = await fetch(`http://localhost:5000/api/v1/universities?_t=${timestamp}`);
      const data = await response.json();
      if (data.success) {
        setUniversities(data.data);
      }
    } catch (error) {
      console.error('Error fetching universities:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    let filtered = universities.filter((u) => u.type === activeTab);

    if (filters.district) {
      filtered = filtered.filter((u) => u.district === filters.district);
    }

    if (filters.stream) {
      filtered = filtered.filter((u) => u.streams?.includes(filters.stream));
    }

    // Z-Score filtering based on stream
    if (filters.stream && filters.maxZScore) {
      const streamKey = filters.stream.toLowerCase();
      filtered = filtered.filter((u) => {
        if (u.cutoffZScore && u.cutoffZScore[streamKey]) {
          return u.cutoffZScore[streamKey] <= parseFloat(filters.maxZScore);
        }
        return true;
      });
    }

    // Budget filtering (only for Private universities)
    if (activeTab === 'Private') {
      filtered = filtered.filter((u) => {
        if (u.tuitionFees?.local?.min !== undefined && u.tuitionFees?.local?.max !== undefined) {
          return (
            (u.tuitionFees.local.min >= filters.minBudget && u.tuitionFees.local.min <= filters.maxBudget) ||
            (u.tuitionFees.local.max >= filters.minBudget && u.tuitionFees.local.max <= filters.maxBudget) ||
            (u.tuitionFees.local.min <= filters.minBudget && u.tuitionFees.local.max >= filters.maxBudget)
          );
        }
        return true;
      });
    }

    setFilteredUniversities(filtered);
  }, [filters, universities, activeTab]);

  const districts = [...new Set(universities.map((u) => u.district))].sort();
  const streams = ['Science', 'Commerce', 'Arts', 'Technology', 'Engineering', 'Medicine', 'Law', 'Business'];

  const getZScoreDisplay = (uni, stream) => {
    if (!uni.cutoffZScore) return 'N/A';
    const streamKey = stream.toLowerCase();
    return uni.cutoffZScore[streamKey] || 'N/A';
  };

  const getTuitionDisplay = (uni) => {
    if (uni.type === 'Government') {
      return 'FREE';
    }
    if (uni.tuitionFees?.local) {
      const min = (uni.tuitionFees.local.min / 1000000).toFixed(1);
      const max = (uni.tuitionFees.local.max / 1000000).toFixed(1);
      return `${min}M - ${max}M LKR`;
    }
    return 'N/A';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div style={{ background: '#1f2937', color: 'white', padding: '40px 32px 36px' }}>
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => navigate('/dashboard')}
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.65)', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600, marginBottom: '16px', padding: 0 }}
          >
            ← Back to Dashboard
          </button>
          <h1 style={{ fontSize: 'clamp(1.6rem,3vw,2.4rem)', fontWeight: 800, marginBottom: '8px' }}>🎓 Find Universities in Sri Lanka</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem' }}>
            Discover government and private universities that match your academic profile
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 pt-8">
        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setActiveTab('Government')}
            className={`px-6 py-3 font-semibold rounded-lg transition ${
              activeTab === 'Government'
                ? 'bg-amber-500 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            🏛️ Government Universities (FREE)
          </button>
          <button
            onClick={() => setActiveTab('Private')}
            className={`px-6 py-3 font-semibold rounded-lg transition ${
              activeTab === 'Private'
                ? 'bg-amber-500 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            🏢 Private Universities
          </button>
        </div>
      </div>

      {/* Filters & Results */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="bg-white rounded-lg shadow p-6 h-fit">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Filters</h2>

            {/* District Filter */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                📍 District
              </label>
              <select
                name="district"
                value={filters.district}
                onChange={handleFilterChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <option value="">All Districts</option>
                {districts.map((district) => (
                  <option key={district} value={district}>
                    {district}
                  </option>
                ))}
              </select>
            </div>

            {/* Stream Filter */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                📚 Stream
              </label>
              <select
                name="stream"
                value={filters.stream}
                onChange={handleFilterChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <option value="">All Streams</option>
                {streams.map((stream) => (
                  <option key={stream} value={stream}>
                    {stream}
                  </option>
                ))}
              </select>
            </div>

            {/* Z-Score Filter */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                📊 Max Z-Score: {filters.maxZScore}
              </label>
              <input
                type="range"
                name="maxZScore"
                min="0"
                max="2.0"
                step="0.1"
                value={filters.maxZScore}
                onChange={handleFilterChange}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0.0</span>
                <span>2.0</span>
              </div>
            </div>

            {/* Budget Filter (Private Only) */}
            {activeTab === 'Private' && (
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  💰 Budget Range (LKR)
                </label>
                <div className="space-y-2">
                  <div>
                    <label className="text-xs text-gray-600">Min: {(filters.minBudget / 1000000).toFixed(1)}M</label>
                    <input
                      type="range"
                      name="minBudget"
                      min="0"
                      max="3000000"
                      step="100000"
                      value={filters.minBudget}
                      onChange={handleFilterChange}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-600">Max: {(filters.maxBudget / 1000000).toFixed(1)}M</label>
                    <input
                      type="range"
                      name="maxBudget"
                      min="1000000"
                      max="5000000"
                      step="100000"
                      value={filters.maxBudget}
                      onChange={handleFilterChange}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            )}

            <button
              onClick={() =>
                setFilters({
                  district: '',
                  stream: '',
                  maxZScore: 2.0,
                  minBudget: 0,
                  maxBudget: 5000000,
                })
              }
              className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold"
            >
              Clear Filters
            </button>
          </div>

          {/* Universities List */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="text-center py-12">
                <p className="text-gray-600">Loading universities...</p>
              </div>
            ) : filteredUniversities.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-600 text-lg">
                  No universities match your filters. Try adjusting them.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredUniversities.map((uni) => (
                  <div
                    key={uni._id}
                    className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-start gap-4">
                          {uni.images?.logo && (
                            <img
                              src={uni.images.logo}
                              alt={uni.name}
                              className="w-16 h-16 object-contain rounded"
                              onError={(e) => {
                                e.target.style.display = 'none';
                              }}
                            />
                          )}
                          <div>
                            <h3 className="text-2xl font-bold text-gray-800">{uni.name}</h3>
                            <p className="text-gray-600">
                              📍 {uni.location}, {uni.district}
                            </p>
                            {uni.established && (
                              <p className="text-sm text-gray-500">Est. {uni.established}</p>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 items-end">
                        <span
                          className={`px-4 py-2 rounded-lg font-semibold ${
                            uni.type === 'Government'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {uni.type}
                        </span>
                        {uni.type === 'Government' && (
                          <span className="text-green-600 font-bold text-sm">✅ FREE Education</span>
                        )}
                      </div>
                    </div>

                    {/* University Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-gray-600 text-sm">Tuition Fees</p>
                        <p className="text-lg font-bold text-amber-600">{getTuitionDisplay(uni)}</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-gray-600 text-sm">Rating</p>
                        <p className="text-lg font-bold text-yellow-500">
                          ⭐ {uni.averageRating?.toFixed(1) || 'N/A'}/5
                        </p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-gray-600 text-sm">Students</p>
                        <p className="text-lg font-bold text-gray-800">
                          {uni.totalStudents?.toLocaleString() || 'N/A'}
                        </p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-gray-600 text-sm">Scholarships</p>
                        <p className="text-lg font-bold text-green-600">
                          {uni.scholarshipsAvailable ? '✅ Yes' : '❌ No'}
                        </p>
                      </div>
                    </div>

                    {/* Streams */}
                    {uni.streams && uni.streams.length > 0 && (
                      <div className="mb-4">
                        <p className="text-sm font-semibold text-gray-700 mb-2">Available Streams:</p>
                        <div className="flex flex-wrap gap-2">
                          {uni.streams.map((stream) => (
                            <span
                              key={stream}
                              className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-sm"
                            >
                              {stream}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Z-Scores by Stream */}
                    {uni.cutoffZScore && (
                      <div className="mb-4">
                        <p className="text-sm font-semibold text-gray-700 mb-2">Z-Score Cutoffs:</p>
                        <div className="flex flex-wrap gap-3">
                          {['Science', 'Commerce', 'Arts'].map((stream) => (
                            uni.cutoffZScore[stream.toLowerCase()] && (
                              <div key={stream} className="bg-purple-50 px-3 py-2 rounded">
                                <span className="text-xs text-gray-600">{stream}:</span>
                                <span className="ml-2 font-bold text-purple-700">
                                  {uni.cutoffZScore[stream.toLowerCase()]}
                                </span>
                              </div>
                            )
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex gap-3">
                      <button
                        onClick={() => navigate(`/universities/${uni._id}`)}
                        className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-lg font-semibold transition flex-1"
                      >
                        View Details & Photos →
                      </button>
                      {uni.website && (
                        <a
                          href={uni.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg font-semibold transition"
                        >
                          🌐 Official Website
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Results Count */}
            {!loading && (
              <div className="mt-6 text-center text-gray-600">
                Showing {filteredUniversities.length} {activeTab} {filteredUniversities.length === 1 ? 'University' : 'Universities'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
