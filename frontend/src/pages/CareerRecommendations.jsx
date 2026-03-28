/**
 * CareerRecommendations.jsx
 *
 * Displays rule-based career path recommendations for the logged-in student.
 *
 * How it works:
 *  1. Calls GET /api/v1/rule-recommendations/careers
 *  2. The backend matches CareerPaths by the student's A/L stream and then
 *     scores each career by how many required skills the student already has.
 *  3. Results are displayed as cards sorted by match score (highest first).
 */

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../utils/apiClient';

// -- Helper: progress bar showing skill match percentage -----------------------
function MatchBar({ score }) {
  // Clamp between 0 and 100 just in case
  const pct = Math.min(100, Math.max(0, Math.round(score)));

  // Choose bar colour: green >= 70, yellow >= 40, red < 40
  let barColour = 'bg-red-400';
  if (pct >= 70) barColour = 'bg-green-500';
  else if (pct >= 40) barColour = 'bg-yellow-400';

  return (
    <div className="mt-3">
      <div className="flex justify-between mb-1">
        <span className="text-xs text-gray-500 font-medium">Skill Match</span>
        <span className="text-xs font-bold text-gray-700">{pct}%</span>
      </div>
      {/* Track */}
      <div className="w-full bg-gray-100 rounded-full h-2">
        {/* Fill */}
        <div
          className={`${barColour} h-2 rounded-full transition-all duration-500`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

// -- Helper: individual career card --------------------------------------------
function CareerCard({ career, rank }) {
  const { careerName, description, matchScore, requiredSkills, matchedSkills, relatedDegrees } = career;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
      {/* Header row */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-amber-100 text-amber-700 text-sm font-bold">
            {rank}
          </span>
          <h3 className="text-base font-semibold text-gray-800">{careerName}</h3>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-500 leading-relaxed mb-3">{description}</p>

      {/* Match score bar */}
      <MatchBar score={matchScore} />

      {/* Skills section */}
      {requiredSkills && requiredSkills.length > 0 && (
        <div className="mt-4">
          <p className="text-xs text-gray-500 font-medium mb-1.5">Required Skills:</p>
          <div className="flex flex-wrap gap-1">
            {requiredSkills.map((skill) => {
              // Highlight skills the student already has in green
              const has = matchedSkills?.includes(skill.toLowerCase());
              return (
                <span
                  key={skill}
                  className={`text-xs px-2 py-0.5 rounded-full border ${
                    has
                      ? 'bg-green-50 text-green-700 border-green-200'   // matched
                      : 'bg-gray-50 text-gray-500 border-gray-200'      // not matched yet
                  }`}
                >
                  {has && '? '}{skill}
                </span>
              );
            })}
          </div>
          {matchedSkills?.length > 0 && (
            <p className="text-xs text-green-600 mt-1.5">
              ? You already have {matchedSkills.length} of {requiredSkills.length} required skills.
            </p>
          )}
        </div>
      )}

      {/* Related degrees */}
      {relatedDegrees && relatedDegrees.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-50">
          <p className="text-xs text-gray-400 font-medium mb-1">Suggested degrees:</p>
          <div className="flex flex-wrap gap-1">
            {relatedDegrees.map((deg) => (
              <span
                key={deg}
                className="text-xs bg-amber-50 text-amber-600 border border-blue-100 px-2 py-0.5 rounded-full"
              >
                ?? {deg}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// -- Main page component -------------------------------------------------------
export default function CareerRecommendations() {
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Search term for quick filtering
  const [search, setSearch] = useState('');

  // -- Fetch careers on mount -------------------------------------------------
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await apiClient.get('/rule-recommendations/careers');
        setCareers(response.data.data || []);
      } catch (err) {
        if (err.response?.status === 400) {
          setError('no-profile');
        } else {
          setError(err.response?.data?.message || 'Failed to load career recommendations.');
        }
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // -- Filter by search term --------------------------------------------------
  const displayed = search.trim()
    ? careers.filter(
        (c) =>
          c.careerName.toLowerCase().includes(search.toLowerCase()) ||
          c.description?.toLowerCase().includes(search.toLowerCase())
      )
    : careers;

  // -- Loading state ----------------------------------------------------------
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500 mx-auto mb-4" />
          <p className="text-gray-500">Matching career paths to your skills�</p>
        </div>
      </div>
    );
  }

  // -- No profile error -------------------------------------------------------
  if (error === 'no-profile') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center max-w-md">
          <div className="text-5xl mb-4">??</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Complete Your Profile First</h2>
          <p className="text-gray-500 mb-6 text-sm leading-relaxed">
            To generate career recommendations we need your A/L stream, skills, and
            interests. Please fill in your student profile and come back here.
          </p>
          <Link
            to="/student-profile"
            className="inline-block bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors"
          >
            Go to My Profile
          </Link>
        </div>
      </div>
    );
  }

  // -- Generic error ----------------------------------------------------------
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white rounded-xl shadow-sm border border-red-100 p-8 text-center max-w-md">
          <div className="text-5xl mb-4">??</div>
          <h2 className="text-xl font-bold text-red-700 mb-2">Something went wrong</h2>
          <p className="text-gray-500 text-sm">{error}</p>
          <button onClick={() => window.location.reload()} className="mt-4 text-amber-600 text-sm underline">
            Try again
          </button>
        </div>
      </div>
    );
  }

  // -- No matches -------------------------------------------------------------
  if (careers.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center max-w-md">
          <div className="text-5xl mb-4">??</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">No Career Matches Found</h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-4">
            We could not match any career paths to your current profile.
            Try adding more skills and interests in your student profile.
          </p>
          <Link to="/student-profile" className="inline-block bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors">
            Update My Profile
          </Link>
        </div>
      </div>
    );
  }

  // -- Results ----------------------------------------------------------------
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Page header */}
        <div className="mb-6 mt-4">
          <Link to="/recommendations" className="text-amber-600 text-sm hover:underline mb-2 inline-block">
            ← Back to Recommendations
          </Link>
          <h1 className="text-2xl font-bold text-gray-800">Career Recommendations</h1>
          <p className="text-gray-500 text-sm mt-1">
            Sorted by how well your existing skills match each career path.
            Green chips = skills you already have.
          </p>
        </div>

        {/* Search bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search careers�"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-72 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
          />
          {search && (
            <span className="ml-3 text-xs text-gray-400">
              {displayed.length} result{displayed.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>

        {/* Results grid */}
        {displayed.length === 0 ? (
          <p className="text-center text-gray-400 py-12">
            No careers match &ldquo;{search}&rdquo;.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {displayed.map((career, index) => (
              <CareerCard key={career.careerName} career={career} rank={index + 1} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
