import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';


export default function UniversityDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [university, setUniversity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    fetchUniversityDetails();
  }, [id]);

  const fetchUniversityDetails = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/api/v1/universities/${id}`);
      const data = await response.json();
      if (data.success) {
        setUniversity(data.data);
        if (data.data.images?.campus?.[0]) {
          setSelectedImage(data.data.images.campus[0]);
        } else if (data.data.images?.logo) {
          setSelectedImage(data.data.images.logo);
        }
      }
    } catch (error) {
      console.error('Error fetching university details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-xl text-gray-600">Loading university details...</p>
      </div>
    );
  }

  if (!university) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">University not found</p>
          <button
            onClick={() => navigate('/universities')}
            className="text-amber-600 hover:text-amber-800 font-semibold"
          >
            ← Back to Universities
          </button>
        </div>
      </div>
    );
  }

  const allImages = [
    ...(university.images?.campus || []),
    ...(university.images?.facilities || []),
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div style={{ background: '#1f2937', color: 'white', padding: '24px 32px 28px' }}>
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => navigate('/universities')}
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.65)', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600, marginBottom: '16px', padding: 0 }}
          >
            ← Back to Universities
          </button>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {university.images?.logo && (
                <img
                  src={university.images.logo}
                  alt={university.name}
                  className="w-20 h-20 bg-white rounded-lg p-2 object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              )}
              <div>
                <h1 className="text-3xl font-bold">{university.name}</h1>
                <p style={{ color: 'rgba(255,255,255,0.7)' }}>
                  📍 {university.location}, {university.district}
                </p>
              </div>
            </div>
            <span
              className={`px-6 py-3 rounded-lg font-bold text-lg ${
                university.type === 'Government'
                  ? 'bg-green-500 text-white'
                  : 'bg-amber-500 text-white'
              }`}
            >
              {university.type} University
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            {university.description && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">📖 About the University</h2>
                <p className="text-gray-700 leading-relaxed text-lg">{university.description}</p>
              </div>
            )}

            {/* Image Gallery */}
            {allImages.length > 0 ? (
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">📸 Campus Gallery</h2>
                  {/* Main Image */}
                  <div className="mb-4">
                    <img
                      src={selectedImage}
                      alt="Campus view"
                      className="w-full h-96 object-cover rounded-lg shadow-md"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/800x400?text=Image+Not+Available';
                      }}
                    />
                  </div>
                  {/* Thumbnail Strip */}
                  {allImages.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto pb-2">
                      {allImages.map((img, index) => (
                        <img
                          key={index}
                          src={img}
                          alt={`Campus ${index + 1}`}
                          className={`w-24 h-24 object-cover rounded cursor-pointer border-2 transition hover:scale-105 ${
                            selectedImage === img ? 'border-amber-500 scale-105' : 'border-gray-200'
                          }`}
                          onClick={() => setSelectedImage(img)}
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/100?text=No+Image';
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">📸 Campus Gallery</h2>
                <div className="bg-gray-100 rounded-lg p-12 text-center">
                  <p className="text-gray-500">Campus photos will be available soon</p>
                </div>
              </div>
            )}

            {/* About */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact Information</h2>
              <div className="space-y-3 text-gray-700">
                <p>
                  <strong>Established:</strong> {university.established || 'N/A'}
                </p>
                {university.contactEmail && (
                  <p>
                    <strong>Email:</strong>{' '}
                    <a href={`mailto:${university.contactEmail}`} className="text-amber-600 hover:underline">
                      {university.contactEmail}
                    </a>
                  </p>
                )}
                {university.phone && (
                  <p>
                    <strong>Phone:</strong>{' '}
                    <a href={`tel:${university.phone}`} className="text-amber-600 hover:underline">
                      {university.phone}
                    </a>
                  </p>
                )}
                {university.website && (
                  <p>
                    <strong>Website:</strong>{' '}
                    <a 
                      href={university.website}
                      target="_blank"
                      rel="noopener noreferrer" 
                      className="text-amber-600 hover:underline"
                    >
                      {university.website}
                    </a>
                  </p>
                )}
                {university.totalStudents && (
                  <p>
                    <strong>Total Students:</strong> {university.totalStudents.toLocaleString()}
                  </p>
                )}
              </div>
            </div>

            {/* Streams Offered */}
            {university.streams && university.streams.length > 0 && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">📚 Streams Offered</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {university.streams.map((stream) => (
                    <div
                      key={stream}
                      className="bg-amber-50 text-amber-700 p-3 rounded-lg text-center font-semibold"
                    >
                      {stream}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Z-Score Requirements */}
            {university.cutoffZScore && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">📊 Z-Score Cutoffs</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {university.cutoffZScore.science && (
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <p className="text-purple-600 font-semibold mb-2">Science Stream</p>
                      <p className="text-3xl font-bold text-purple-700">
                        {university.cutoffZScore.science}
                      </p>
                    </div>
                  )}
                  {university.cutoffZScore.commerce && (
                    <div className="bg-amber-50 p-4 rounded-lg">
                      <p className="text-amber-600 font-semibold mb-2">Commerce Stream</p>
                      <p className="text-3xl font-bold text-amber-700">
                        {university.cutoffZScore.commerce}
                      </p>
                    </div>
                  )}
                  {university.cutoffZScore.arts && (
                    <div className="bg-pink-50 p-4 rounded-lg">
                      <p className="text-pink-600 font-semibold mb-2">Arts Stream</p>
                      <p className="text-3xl font-bold text-pink-700">
                        {university.cutoffZScore.arts}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Facilities */}
            {university.facilities && university.facilities.length > 0 && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">🏛️ Facilities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {university.facilities.map((facility, index) => (
                    <div key={index} className="flex items-center gap-2 text-gray-700">
                      <span className="text-green-500">✓</span>
                      <span>{facility}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Accreditations */}
            {university.accreditations && university.accreditations.length > 0 && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">🏆 Accreditations</h2>
                <div className="flex flex-wrap gap-3">
                  {university.accreditations.map((accred, index) => (
                    <span
                      key={index}
                      className="bg-yellow-50 text-yellow-700 px-4 py-2 rounded-full font-semibold"
                    >
                      {accred}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Stats</h2>
              <div className="space-y-4">
                {/* Tuition */}
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-gray-600 text-sm mb-1">Tuition Fees</p>
                  {university.type === 'Government' ? (
                    <p className="text-2xl font-bold text-green-600">FREE</p>
                  ) : university.tuitionFees?.local ? (
                    <>
                      <p className="text-xl font-bold text-amber-600">
                        {(university.tuitionFees.local.min / 1000000).toFixed(1)}M -{' '}
                        {(university.tuitionFees.local.max / 1000000).toFixed(1)}M LKR
                      </p>
                      <p className="text-xs text-gray-500 mt-1">Local Students</p>
                    </>
                  ) : (
                    <p className="text-gray-500">Contact for details</p>
                  )}
                </div>

                {/* Rating */}
                <div className="p-4 bg-yellow-50 rounded-lg">
                  <p className="text-gray-600 text-sm mb-1">Rating</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    ⭐ {university.averageRating?.toFixed(1) || 'N/A'}/5
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    ({university.ratingCount || 0} reviews)
                  </p>
                </div>

                {/* Ranking */}
                {university.ranking && (
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <p className="text-gray-600 text-sm mb-1">Rankings</p>
                    {university.ranking.national && (
                      <p className="text-sm">
                        <span className="font-semibold">National:</span> #{university.ranking.national}
                      </p>
                    )}
                    {university.ranking.international && (
                      <p className="text-sm">
                        <span className="font-semibold">International:</span> #
                        {university.ranking.international}
                      </p>
                    )}
                  </div>
                )}

                {/* Scholarships */}
                <div className="p-4 bg-amber-50 rounded-lg">
                  <p className="text-gray-600 text-sm mb-1">Scholarships</p>
                  <p className="text-lg font-bold text-amber-600">
                    {university.scholarshipsAvailable ? '✅ Available' : '❌ Not Available'}
                  </p>
                </div>
              </div>
            </div>

            {/* Official Website CTA */}
            {university.website && (
              <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-lg shadow-lg p-6 text-white">
                <h3 className="text-xl font-bold mb-3">Visit Official Website</h3>
                <p className="text-amber-100 mb-4 text-sm">
                  Get more information, application details, and contact the admissions office.
                </p>
                <a
                  href={university.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-white text-amber-600 text-center py-3 rounded-lg font-bold hover:bg-amber-50 transition"
                >
                  🌐 Visit Website →
                </a>
              </div>
            )}

            {/* Action Buttons */}
            <div className="bg-white rounded-lg shadow-lg p-6 space-y-3">
              <button className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-lg font-semibold transition">
                💾 Save to Favorites
              </button>
              <button className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-lg font-semibold transition">
                📧 Contact Admissions
              </button>
              <button
                onClick={() => navigate('/universities')}
                className="w-full bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold transition"
              >
                🔍 View More Universities
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
