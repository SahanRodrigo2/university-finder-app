import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


export default function CareersExplorer() {
  const navigate = useNavigate();
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDegree, setSelectedDegree] = useState('');
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchCareers();
  }, []);

  const fetchCareers = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/v1/careers');
      const data = await response.json();
      if (data.success) {
        setCareers(data.data);
      }
    } catch (error) {
      console.error('Error fetching careers:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [...new Set(careers.map((c) => c.category))];
  const allDegrees = [...new Set(careers.flatMap((c) => c.requiredDegrees || []))].sort();
  
  // Filter careers based on category OR degree (or both)
  const filteredCareers = careers.filter((career) => {
    const categoryMatch = !selectedCategory || career.category === selectedCategory;
    const degreeMatch = !selectedDegree || (career.requiredDegrees || []).includes(selectedDegree);
    return categoryMatch && degreeMatch;
  });

  // Get trending careers (High demand + high growth)
  const trendingCareers = careers
    .filter((c) => c.demandLevel === 'High' && (c.growthRate || 0) >= 15)
    .slice(0, 6);

  const handleLearnMore = (career) => {
    setSelectedCareer(career);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedCareer(null);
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
            &#8592; Back to Dashboard
          </button>
          <h1 style={{ fontSize: 'clamp(1.6rem,3vw,2.4rem)', fontWeight: 800, marginBottom: '8px' }}>&#128188; Explore Careers</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem' }}>Discover exciting career opportunities and pathways</p>
        </div>
      </div>

      {/* Trending Jobs Section */}
      {trendingCareers.length > 0 && (
        <div className="bg-gradient-to-r from-gray-800 to-gray-700 text-white py-6">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              &#128293; Trending Jobs in 2026
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {trendingCareers.map((career) => (
                <div
                  key={career._id}
                  className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-4 hover:bg-opacity-30 transition cursor-pointer"
                  onClick={() => {
                    setSelectedCategory(career.category);
                    document.getElementById('careers-section').scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <h3 className="font-bold text-sm mb-1">{career.title}</h3>
                  <p className="text-xs opacity-90">{career.category}</p>
                  <p className="text-xs mt-2 font-semibold">
                    &#128200; +{career.growthRate}% growth
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 py-8" id="careers-section">
        {/* Category Filter */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Filter by Preference:</h3>
          <div className="flex gap-2 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedCategory('')}
              className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition ${
                selectedCategory === '' ? 'bg-amber-500 text-white'
                  : 'bg-white text-gray-800 border-2 border-gray-200 hover:border-amber-300'
              }`}
            >
              All Careers
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition ${
                  selectedCategory === category ? 'bg-amber-500 text-white'
                    : 'bg-white text-gray-800 border-2 border-gray-200 hover:border-amber-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Degree Filter */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Filter by Your Degree:</h3>
          <div className="flex gap-2 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedDegree('')}
              className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition ${
                selectedDegree === ''
                  ? 'bg-amber-500 text-white'
                  : 'bg-white text-gray-800 border-2 border-gray-200 hover:border-amber-300'
              }`}
            >
              All Degrees
            </button>
            {allDegrees.map((degree) => (
              <button
                key={degree}
                onClick={() => setSelectedDegree(degree)}
                className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition ${
                  selectedDegree === degree
                    ? 'bg-amber-500 text-white'
                    : 'bg-white text-gray-800 border-2 border-gray-200 hover:border-amber-300'
                }`}
              >
                {degree}
              </button>
            ))}
          </div>
        </div>

        {/* Active Filters Display */}
        {(selectedCategory || selectedDegree) && (
          <div className="mb-6 flex flex-wrap gap-2 items-center">
            <span className="text-sm font-semibold text-gray-600">Active filters:</span>
            {selectedCategory && (
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                {selectedCategory}
                <button
                  onClick={() => setSelectedCategory('')}
                  className="hover:text-green-900"
                >
                  &#10005;
                </button>
              </span>
            )}
            {selectedDegree && (
              <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                {selectedDegree}
                <button
                  onClick={() => setSelectedDegree('')}
                  className="hover:text-blue-900"
                >
                  &#10005;
                </button>
              </span>
            )}
            <button
              onClick={() => {
                setSelectedCategory('');
                setSelectedDegree('');
              }}
              className="text-sm text-red-600 hover:text-red-700 font-semibold ml-2"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-gray-600">
            Showing <span className="font-bold text-gray-800">{filteredCareers.length}</span>{' '}
            {filteredCareers.length === 1 ? 'career' : 'careers'}
          </p>
        </div>
      </div>

      {/* Careers Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading careers...</p>
          </div>
        ) : filteredCareers.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-600 text-lg">No careers found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCareers.map((career) => (
              <div
                key={career._id}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition"
              >
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{career.title}</h3>
                <p className="text-gray-600 mb-4">{career.category}</p>

                {/* Demand Level */}
                <div className="mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      career.demandLevel === 'High'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {career.demandLevel} Demand
                  </span>
                </div>

                {/* Salary Info */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-700 mb-2">&#128176; Average Salary</h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>
                      <span className="font-semibold">Junior:</span> LKR{' '}
                      {career.averageSalary?.junior?.toLocaleString() || 'N/A'}
                    </p>
                    <p>
                      <span className="font-semibold">Mid:</span> LKR{' '}
                      {career.averageSalary?.mid?.toLocaleString() || 'N/A'}
                    </p>
                    <p>
                      <span className="font-semibold">Senior:</span> LKR{' '}
                      {career.averageSalary?.senior?.toLocaleString() || 'N/A'}
                    </p>
                  </div>
                </div>

                {/* Required Skills */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-700 mb-2">&#128218; Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {career.requiredSkills?.slice(0, 3).map((skill, idx) => (
                      <span
                        key={idx}
                        className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                    {career.requiredSkills?.length > 3 && (
                      <span className="text-gray-600 text-sm">
                        +{career.requiredSkills.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                <button 
                  onClick={() => handleLearnMore(career)}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-lg font-semibold transition"
                >
                  Learn More &#8594;
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Job Vacancies Modal */}
      {showModal && selectedCareer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-gray-800 text-white p-6 flex justify-between items-start">
              <div>
                <h2 className="text-3xl font-bold mb-2">{selectedCareer.title}</h2>
                <p className="text-green-100">{selectedCareer.category}</p>
              </div>
              <button
                onClick={closeModal}
                className="text-white hover:text-gray-200 text-3xl font-bold"
              >
                &#215;
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Career Description */}
              {selectedCareer.description && (
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">About this Career</h3>
                  <p className="text-gray-600">{selectedCareer.description}</p>
                </div>
              )}

              {/* Job Vacancies Section */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  &#128188; Available Job Vacancies
                  <span className="text-sm font-normal text-gray-600">
                    ({selectedCareer.jobListings?.length || 0} openings)
                  </span>
                </h3>

                {selectedCareer.jobListings && selectedCareer.jobListings.length > 0 ? (
                  <div className="space-y-4">
                    {selectedCareer.jobListings.map((job, index) => (
                      <div
                        key={index}
                        className="border-2 border-gray-200 rounded-lg p-4 hover:border-green-500 transition"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="text-lg font-bold text-gray-800">{job.position}</h4>
                            <p className="text-green-600 font-semibold">{job.company}</p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              job.type === 'Full-time'
                                ? 'bg-green-100 text-green-700'
                                : job.type === 'Contract'
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-purple-100 text-purple-700'
                            }`}
                          >
                            {job.type}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                          <div className="flex items-center gap-2">
                            <span>&#128205;</span>
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span>&#128176;</span>
                            <span>{job.salary}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span>&#128197;</span>
                            <span>
                              Posted {Math.floor((Date.now() - new Date(job.posted)) / (1000 * 60 * 60 * 24))} days ago
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => job.applyUrl && job.applyUrl !== '#' ? window.open(job.applyUrl, '_blank') : alert('Application coming soon!')}
                          className="w-full bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-lg font-semibold transition text-sm"
                        >
                          Apply Now &#8594;
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 bg-gray-50 rounded-lg">
                    <p className="text-gray-600 mb-4">
                      No job listings available at the moment.
                    </p>
                    <p className="text-sm text-gray-500">
                      Check back later or contact companies directly for opportunities.
                    </p>
                  </div>
                )}
              </div>

              {/* Career Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {selectedCareer.jobOpenings || 0}
                  </div>
                  <div className="text-xs text-gray-600">Total Openings</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-amber-600">
                    {selectedCareer.growthRate || 0}%
                  </div>
                  <div className="text-xs text-gray-600">Growth Rate</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {selectedCareer.experienceRequired || 0}
                  </div>
                  <div className="text-xs text-gray-600">Years Exp</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <div className={`text-2xl font-bold ${
                    selectedCareer.demandLevel === 'High' ? 'text-red-600' : 'text-yellow-600'
                  }`}>
                    {selectedCareer.demandLevel}
                  </div>
                  <div className="text-xs text-gray-600">Demand</div>
                </div>
              </div>

              {/* Required Skills */}
              {selectedCareer.requiredSkills && selectedCareer.requiredSkills.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-3">Required Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCareer.requiredSkills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Required Degrees */}
              {selectedCareer.requiredDegrees && selectedCareer.requiredDegrees.length > 0 && (
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-3">Required Degrees</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCareer.requiredDegrees.map((degree, idx) => (
                      <span
                        key={idx}
                        className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-semibold"
                      >
                        &#127891; {degree}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

