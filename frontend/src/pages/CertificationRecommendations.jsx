/**
 * CertificationRecommendations.jsx
 *
 * Displays rule-based certification course recommendations for the logged-in student.
 *
 * How it works:
 *  1. Calls GET /api/v1/rule-recommendations/certifications
 *  2. The backend:
 *       - Identifies skill gaps (career-required skills the student does not yet have)
 *       - Scores certifications by how many gap skills they cover
 *  3. Results are shown in two tabs: Technical Skills | Soft Skills
 *  4. A skill gap panel shows current skills vs skills to develop
 */

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../utils/apiClient';

// -----------------------------------------------------------------------------
// HELPER: Platform badge colour map
// -----------------------------------------------------------------------------
const PLATFORM_COLOURS = {
  Coursera:           'bg-amber-100 text-amber-700',
  Udemy:              'bg-purple-100 text-purple-700',
  edX:               'bg-red-100 text-red-700',
  'LinkedIn Learning':'bg-sky-100 text-sky-700',
  Google:             'bg-green-100 text-green-700',
  Microsoft:          'bg-amber-100 text-amber-800',
  Cisco:              'bg-teal-100 text-teal-700',
  CompTIA:            'bg-orange-100 text-orange-700',
  Other:              'bg-gray-100 text-gray-600',
};

// -----------------------------------------------------------------------------
// HELPER: Level badge colour
// -----------------------------------------------------------------------------
const LEVEL_COLOURS = {
  Beginner:     'bg-green-50 text-green-700 border-green-200',
  Intermediate: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  Advanced:     'bg-red-50 text-red-700 border-red-200',
};

// -----------------------------------------------------------------------------
// COMPONENT: Match score bar
// -----------------------------------------------------------------------------
function MatchBar({ score }) {
  const pct = Math.min(100, Math.max(0, Math.round(score)));
  let colour = 'bg-red-400';
  if (pct >= 70) colour = 'bg-green-500';
  else if (pct >= 40) colour = 'bg-yellow-400';

  return (
    <div className="mt-3">
      <div className="flex justify-between mb-1">
        <span className="text-xs text-gray-500">Relevance match</span>
        <span className="text-xs font-bold text-gray-700">{pct}%</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-1.5">
        <div
          className={`${colour} h-1.5 rounded-full transition-all duration-500`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// COMPONENT: Individual certification card
// -----------------------------------------------------------------------------
function CertCard({ cert, rank }) {
  const {
    courseTitle, platform, provider, category, level, duration,
    isFree, price, url, description, skillsCovered,
    gapSkillsCovered, alreadyHasSkills, matchScore,
  } = cert;

  const platformColour = PLATFORM_COLOURS[platform] || 'bg-gray-100 text-gray-600';
  const levelColour    = LEVEL_COLOURS[level]        || 'bg-gray-50 text-gray-600 border-gray-200';

  // Skills this cert teaches that the student does NOT yet have (most valuable)
  const newSkills    = gapSkillsCovered || [];
  // Skills this cert teaches that the student already knows
  const knownSkills  = alreadyHasSkills || [];
  // Other skills in the curriculum (neither new nor known)
  const otherSkills  = (skillsCovered || []).filter(
    (s) => !newSkills.includes(s) && !knownSkills.includes(s)
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2 flex-wrap">
          {/* Rank circle */}
          <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-amber-100 text-amber-700 text-xs font-bold">
            {rank}
          </span>
          {/* Platform badge */}
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${platformColour}`}>
            {platform}
          </span>
          {/* Level badge */}
          <span className={`text-xs px-2 py-0.5 rounded-full border ${levelColour}`}>
            {level}
          </span>
          {/* Free badge */}
          {isFree && (
            <span className="text-xs bg-emerald-100 text-emerald-700 font-semibold px-2 py-0.5 rounded-full">
              FREE
            </span>
          )}
        </div>
      </div>

      {/* Title */}
      <h3 className="text-sm font-bold text-gray-800 leading-snug mb-0.5">{courseTitle}</h3>
      <p className="text-xs text-gray-400 mb-2">by {provider} � {category}</p>

      {/* Description */}
      <p className="text-xs text-gray-500 leading-relaxed mb-3 flex-1">{description}</p>

      {/* Duration + Price row */}
      <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
        {duration && <span>? {duration}</span>}
        <span>{isFree ? '?? Free' : `?? ~$${price} USD`}</span>
      </div>

      {/* Skills breakdown */}
      {(newSkills.length > 0 || knownSkills.length > 0 || otherSkills.length > 0) && (
        <div className="mb-3">
          <p className="text-xs text-gray-500 font-medium mb-1.5">Skills covered:</p>
          <div className="flex flex-wrap gap-1">
            {/* New skills (student doesn't have) � highlighted amber */}
            {newSkills.map((s) => (
              <span key={s} className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full">
                ? {s}
              </span>
            ))}
            {/* Already-known skills � green */}
            {knownSkills.map((s) => (
              <span key={s} className="text-xs bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full">
                ? {s}
              </span>
            ))}
            {/* Other skills in the curriculum */}
            {otherSkills.map((s) => (
              <span key={s} className="text-xs bg-gray-50 text-gray-500 border border-gray-200 px-2 py-0.5 rounded-full">
                {s}
              </span>
            ))}
          </div>
          {newSkills.length > 0 && (
            <p className="text-xs text-amber-600 mt-1.5 font-medium">
              ? {newSkills.length} new skill{newSkills.length !== 1 ? 's' : ''} you would gain
            </p>
          )}
        </div>
      )}

      {/* Match bar */}
      <MatchBar score={matchScore} />

      {/* Enrol link */}
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 block text-center text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-lg transition-colors"
        >
          View Course ?
        </a>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// COMPONENT: Skill gap panel
// -----------------------------------------------------------------------------
function SkillGapPanel({ summary }) {
  const { currentSkills = [], missingSkills = [], totalCareerSkillsNeeded = 0, totalGapSkills = 0 } = summary;
  const readyPct = totalCareerSkillsNeeded > 0
    ? Math.round(((totalCareerSkillsNeeded - totalGapSkills) / totalCareerSkillsNeeded) * 100)
    : 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-6">
      <h2 className="text-sm font-bold text-gray-800 mb-1">?? Your Skill Gap Analysis</h2>
      <p className="text-xs text-gray-500 mb-4">
        Based on careers that match your A/L stream.
        You currently have <strong>{totalCareerSkillsNeeded - totalGapSkills}</strong> of{' '}
        <strong>{totalCareerSkillsNeeded}</strong> required career skills ({readyPct}% ready).
      </p>

      {/* Overall readiness bar */}
      <div className="mb-4">
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div
            className="bg-amber-500 h-2 rounded-full transition-all duration-700"
            style={{ width: `${readyPct}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Current skills */}
        {currentSkills.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-gray-700 mb-1.5">? Skills you have</p>
            <div className="flex flex-wrap gap-1">
              {currentSkills.map((s) => (
                <span key={s} className="text-xs bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full">
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Gap skills */}
        {missingSkills.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-gray-700 mb-1.5">? Skills to develop</p>
            <div className="flex flex-wrap gap-1">
              {missingSkills.slice(0, 12).map((s) => (
                <span key={s} className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full">
                  {s}
                </span>
              ))}
              {missingSkills.length > 12 && (
                <span className="text-xs text-gray-400">+{missingSkills.length - 12} more</span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// MAIN PAGE COMPONENT
// -----------------------------------------------------------------------------
export default function CertificationRecommendations() {
  const [technicalCerts, setTechnicalCerts]   = useState([]);
  const [softSkillsCerts, setSoftSkillsCerts] = useState([]);
  const [skillGap, setSkillGap]               = useState(null);
  const [loading, setLoading]                 = useState(true);
  const [error, setError]                     = useState(null);
  // Which tab is currently active
  const [activeTab, setActiveTab]             = useState('technical');
  // Search/filter input
  const [search, setSearch]                   = useState('');

  // -- Fetch on mount ----------------------------------------------------------
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await apiClient.get('/rule-recommendations/certifications');
        const data = res.data;
        setTechnicalCerts(data.technicalRecommendations || []);
        setSoftSkillsCerts(data.softSkillsRecommendations || []);
        setSkillGap(data.skillGapSummary || null);
      } catch (err) {
        if (err.response?.status === 400) {
          setError('no-profile');
        } else {
          setError(err.response?.data?.error || 'Failed to load recommendations.');
        }
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // -- Filter active tab list by search term -----------------------------------
  const activeList = activeTab === 'technical' ? technicalCerts : softSkillsCerts;
  const displayed  = search.trim()
    ? activeList.filter(
        (c) =>
          c.courseTitle.toLowerCase().includes(search.toLowerCase()) ||
          c.provider.toLowerCase().includes(search.toLowerCase()) ||
          (c.skillsCovered || []).some((s) => s.toLowerCase().includes(search.toLowerCase()))
      )
    : activeList;

  // -- Loading -----------------------------------------------------------------
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500 mx-auto mb-4" />
          <p className="text-gray-500 text-sm">Finding the best courses for your career gaps�</p>
        </div>
      </div>
    );
  }

  // -- No profile --------------------------------------------------------------
  if (error === 'no-profile') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center max-w-md">
          <div className="text-5xl mb-4">??</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Complete Your Profile First</h2>
          <p className="text-gray-500 mb-6 text-sm leading-relaxed">
            We need your A/L stream, skills, and interests to recommend the right certification
            courses for you. Please complete your student profile first.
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

  // -- Generic error -----------------------------------------------------------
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

  const noResults = technicalCerts.length === 0 && softSkillsCerts.length === 0;

  // -- No matches --------------------------------------------------------------
  if (noResults) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center max-w-md">
          <div className="text-5xl mb-4">??</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">No Certifications Found</h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-4">
            We couldn't match any courses to your profile yet.
            Try adding more skills and interests to your student profile.
          </p>
          <Link to="/student-profile" className="inline-block bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors">
            Update My Profile
          </Link>
        </div>
      </div>
    );
  }

  // -- Main view ----------------------------------------------------------------
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Back link + page title */}
        <div className="mb-6 mt-4">
          <Link to="/recommendations" className="text-amber-600 text-sm hover:underline mb-2 inline-block">
            ← Back to Recommendations
          </Link>
          <h1 className="text-2xl font-bold text-gray-800">Certification Recommendations</h1>
          <p className="text-gray-500 text-sm mt-1">
            Courses chosen to fill your specific career skill gaps.
            <span className="ml-1 text-amber-600 font-medium">↑ amber chips</span> = new skills you'll gain.
          </p>
        </div>

        {/* Skill gap panel */}
        {skillGap && <SkillGapPanel summary={skillGap} />}

        {/* Tab bar + search */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
          {/* Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('technical')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                activeTab === 'technical'
                  ? 'bg-amber-500 text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-amber-300'
              }`}
            >
              ?? Technical
              <span className="ml-1 text-xs opacity-70">({technicalCerts.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('soft')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                activeTab === 'soft'
                  ? 'bg-amber-500 text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-amber-300'
              }`}
            >
              ?? Soft Skills
              <span className="ml-1 text-xs opacity-70">({softSkillsCerts.length})</span>
            </button>
          </div>

          {/* Search */}
          <input
            type="text"
            placeholder="Filter by skill or course name�"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-amber-300"
          />
        </div>

        {/* Results grid */}
        {displayed.length === 0 ? (
          <p className="text-center text-gray-400 py-12">
            No {activeTab === 'technical' ? 'technical' : 'soft skill'} courses match your search.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {displayed.map((cert, i) => (
              <CertCard key={cert._id || cert.courseTitle} cert={cert} rank={i + 1} />
            ))}
          </div>
        )}

        {/* Legend */}
        <div className="mt-8 flex flex-wrap gap-4 text-xs text-gray-400">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400 inline-block" /> New skill you'd gain</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400 inline-block" /> Skill you already have</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-gray-300 inline-block" /> Additional curriculum</span>
        </div>

      </div>
    </div>
  );
}
