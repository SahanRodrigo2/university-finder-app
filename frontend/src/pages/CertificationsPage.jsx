import React, { useState, useEffect } from 'react';
import { Loader, AlertCircle, TrendingUp, Zap } from 'lucide-react';
import CertificationCard from '../components/CertificationCard';
import apiClient from '../utils/apiClient';

// ─────────────────────────────────────────────────────────────────────────────
// HELPER: Map the flat RuleCertification shape returned by our rule-based
// endpoint into the nested shape that CertificationCard already expects.
// This means we can keep the existing card UI exactly as-is.
// ─────────────────────────────────────────────────────────────────────────────
function mapToCardShape(cert) {
  const {
    _id,
    courseTitle,
    platform,
    provider,
    skillType,
    level,
    duration,
    isFree,
    price,
    url,
    description,
    relatedCareers = [],
    matchScore = 0,
    gapSkillsCovered = [],
  } = cert;

  // Build human-readable "why this matches" sentences from gap skills covered
  const reasonsForMatch = [];
  if (gapSkillsCovered.length > 0) {
    reasonsForMatch.push(
      `Covers ${gapSkillsCovered.length} skill${gapSkillsCovered.length > 1 ? 's' : ''} you need to develop: ${gapSkillsCovered.join(', ')}.`
    );
  }
  if (relatedCareers.length > 0) {
    reasonsForMatch.push(`Directly relevant to: ${relatedCareers.slice(0, 3).join(', ')}.`);
  }

  return {
    itemId:   _id,
    itemName: courseTitle,
    // matchScore is 0–100; CertificationCard also shows a "confidence" (0–1)
    matchScore,
    confidence: matchScore / 100,
    reasonsForMatch,
    skillGapsCovered: gapSkillsCovered,
    careerRelevance: relatedCareers.length ? relatedCareers.join(' · ') : '',
    details: {
      platform,
      provider,
      certificateIncluded: true,           // all our courses include a certificate
      skillType,
      level,
      // CertificationCard expects { value, unit }; our duration is a plain string
      duration: duration ? { value: duration, unit: '' } : null,
      price: {
        isFree:    isFree || price === 0,
        value:     price || 0,
        currency:  'USD',
      },
      rating:           null,              // not stored in rule-based model
      learningOutcomes: [],                // not stored in rule-based model
      url,
      description,
    },
  };
}

const CertificationsPage = () => {
  const [technicalSkills, setTechnicalSkills] = useState([]);
  const [softSkills, setSoftSkills] = useState([]);
  const [skillGaps, setSkillGaps] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'technical', 'soft'

  useEffect(() => {
    fetchCertifications();
    // Re-fetch whenever the user returns to this tab/page after editing their profile
    window.addEventListener('focus', fetchCertifications);
    return () => window.removeEventListener('focus', fetchCertifications);
  }, []);

  const fetchCertifications = async () => {
    setLoading(true);
    setError('');
    try {
      // ── Call the rule-based endpoint ──────────────────────────────────────
      const response = await apiClient.get('/rule-recommendations/certifications');
      const data = response.data;

      if (data.success) {
        // Map each flat cert object into the shape CertificationCard expects
        const techSkills  = (data.technicalRecommendations  || []).map(mapToCardShape);
        const softSkillsArr = (data.softSkillsRecommendations || []).map(mapToCardShape);

        setTechnicalSkills(techSkills);
        setSoftSkills(softSkillsArr);

        // Map skillGapSummary into the shape the existing UI panel expects
        const gap = data.skillGapSummary || {};
        setSkillGaps({
          currentSkills:   gap.currentSkills  || [],
          missingSkills:   gap.missingSkills  || [],
          // Build a priority list from the missing skills (all listed as High priority
          // since they were found by matching against required career skills)
          skillsToDevelop: (gap.missingSkills || []).slice(0, 8).map((s) => ({
            skillName: s,
            priority: 'High',
          })),
        });
      } else {
        setError(data.error || 'Failed to fetch certification recommendations');
      }
    } catch (err) {
      // 400 = no profile yet; show a friendly message instead of a red error
      if (err.response?.status === 400) {
        setError('Complete your student profile first to get personalised certification recommendations.');
      } else {
        setError(err.response?.data?.error || err.message || 'Failed to fetch certifications');
      }
    } finally {
      setLoading(false);
    }
  };

  const allCertifications = [...technicalSkills, ...softSkills];
  const topMatchScore = allCertifications.length > 0
    ? Math.max(...allCertifications.map(c => c.matchScore || 0))
    : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader className="w-12 h-12 text-amber-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-700 font-medium">Loading certification recommendations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => window.location.href = '/dashboard'}
          className="mb-4 flex items-center gap-2 text-amber-600 hover:text-amber-800 font-semibold transition-colors"
        >
          ← Back to Dashboard
        </button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Certification Recommendations</h1>
          <p className="text-gray-600">Personalized courses to fill your skill gaps and advance your career</p>
        </div>

        {/* Error / No-Profile state */}
        {error && (
          // Check if this is a "no profile" error (our 400 response text)
          error.toLowerCase().includes('profile') ? (
            // Show a friendly action card instead of a raw red alert
            <div className="bg-white rounded-lg border border-gray-200 p-10 text-center">
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Complete Your Profile First</h3>
              <p className="text-gray-600 mb-6">
                We need your A/L stream, skills, and interests to recommend the right certification
                courses for you.
              </p>
              <a
                href="/student-profile"
                className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
              >
                Go to My Profile
              </a>
            </div>
          ) : (
            // Generic error
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
              <div>
                <h3 className="font-semibold text-red-900">Error</h3>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          )
        )}

        {/* Skill Gaps Analysis — only show when data loaded successfully */}
        {!error && skillGaps && Object.keys(skillGaps).length > 0 && (
          <div className="mb-8 bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Zap className="text-amber-500" size={24} />
              Your Skill Gaps
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Current Skills */}
              {skillGaps.currentSkills && skillGaps.currentSkills.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Current Skills ✓</h3>
                  <div className="flex flex-wrap gap-2">
                    {skillGaps.currentSkills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Missing Skills */}
              {skillGaps.missingSkills && skillGaps.missingSkills.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Skills to Develop !</h3>
                  <div className="flex flex-wrap gap-2">
                    {skillGaps.missingSkills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-red-100 text-red-800 px-3 py-1 rounded-full font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Skills to Develop with priority */}
            {skillGaps.skillsToDevelop && skillGaps.skillsToDevelop.length > 0 && (
              <div className="mt-6 pt-6 border-t">
                <h3 className="font-semibold text-gray-900 mb-3">Priority Skills to Develop</h3>
                <div className="space-y-2">
                  {skillGaps.skillsToDevelop.map((skill, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <span className="font-medium text-gray-900">{skill.skillName}</span>
                      <span className={`text-xs px-2 py-1 rounded font-semibold ${
                        skill.priority === 'High' ? 'bg-red-100 text-red-800' :
                        skill.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-amber-100 text-amber-800'
                      }`}>
                        {skill.priority} Priority
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* No Certifications — only shown when there is no error and the API returned an empty list */}
        {!error && allCertifications.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <div className="text-6xl mb-4">🎓</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Recommendations Yet</h3>
            <p className="text-gray-600">
              Try adding more skills and interests to your student profile to get
              personalised certification recommendations.
            </p>
          </div>
        ) : !error ? (
          <>
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <p className="text-sm text-gray-600">Total Recommendations</p>
                <p className="text-3xl font-bold text-amber-600">{allCertifications.length}</p>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <p className="text-sm text-gray-600">Highest Match</p>
                <p className="text-3xl font-bold text-amber-600">{Math.round(topMatchScore)}%</p>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <p className="text-sm text-gray-600">Categories</p>
                <p className="text-3xl font-bold text-amber-600">2</p>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="mb-6 flex gap-2 border-b border-gray-200">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-6 py-3 font-medium transition-colors border-b-2 ${
                  activeTab === 'all'
                    ? 'border-amber-500 text-amber-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                All Categories ({allCertifications.length})
              </button>
              <button
                onClick={() => setActiveTab('technical')}
                className={`px-6 py-3 font-medium transition-colors border-b-2 ${
                  activeTab === 'technical'
                    ? 'border-amber-500 text-amber-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                📚 Technical Skills ({technicalSkills.length})
              </button>
              <button
                onClick={() => setActiveTab('soft')}
                className={`px-6 py-3 font-medium transition-colors border-b-2 ${
                  activeTab === 'soft'
                    ? 'border-amber-500 text-amber-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                🤝 Soft Skills ({softSkills.length})
              </button>
            </div>

            {/* Technical Skills Section */}
            {(activeTab === 'all' || activeTab === 'technical') && technicalSkills.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">📚 Technical Skills Certifications</h2>
                <p className="text-gray-600 mb-6">
                  Build technical expertise aligned with your career goals in cloud computing, programming, data science, cybersecurity, and more.
                </p>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {technicalSkills.map((cert, idx) => (
                    <CertificationCard
                      key={cert.itemId || idx}
                      certification={cert}
                      rank={idx + 1}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Soft Skills Section */}
            {(activeTab === 'all' || activeTab === 'soft') && softSkills.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">🤝 Soft Skills Certifications</h2>
                <p className="text-gray-600 mb-6">
                  Develop essential interpersonal and professional skills including leadership, communication, emotional intelligence, and teamwork.
                </p>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {softSkills.map((cert, idx) => (
                    <CertificationCard
                      key={cert.itemId || idx}
                      certification={cert}
                      rank={idx + 1}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        ) : null}
      </div>
    </div>
  );
};

export default CertificationsPage;
