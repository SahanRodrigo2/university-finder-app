import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, GraduationCap, Star, ChevronDown, ChevronUp, Clock, BookOpen, Briefcase, Cpu } from 'lucide-react';
import apiClient from '../utils/apiClient';

function TypeBadge({ type }) {
  return (
    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
      type === 'Government'
        ? 'bg-amber-100 text-amber-700'
        : 'bg-purple-100 text-purple-700'
    }`}>
      {type}
    </span>
  );
}

function ProgramCard({ program }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-lg border border-gray-100 bg-gray-50 mb-3 last:mb-0 overflow-hidden">
      {/* Program header — always visible */}
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-start justify-between gap-3 px-4 py-3 hover:bg-gray-100 transition-colors text-left"
      >
        <div className="flex items-start gap-2.5 min-w-0">
          <GraduationCap className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
          <div className="min-w-0">
            <p className="text-sm font-bold text-gray-900 leading-tight">{program.fullTitle || program.name}</p>
            <div className="flex items-center gap-3 mt-1 flex-wrap">
              <span className="flex items-center gap-1 text-xs text-gray-500">
                <Clock className="w-3 h-3" /> {program.duration} {program.duration === 1 ? 'year' : 'years'}
              </span>
              <span className="text-xs text-amber-600 font-medium">
                Min. Z-score: {program.minimumZScore}
              </span>
            </div>
          </div>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" /> : <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" />}
      </button>

      {/* Expanded details */}
      {open && (
        <div className="px-4 pb-4 border-t border-gray-100 bg-white">
          {/* Description */}
          {program.description && (
            <p className="text-xs text-gray-600 leading-relaxed mt-3 mb-3">{program.description}</p>
          )}

          {/* Skills you'll gain */}
          {program.skills && program.skills.length > 0 && (
            <div className="mb-3">
              <div className="flex items-center gap-1.5 mb-1.5">
                <Cpu className="w-3.5 h-3.5 text-indigo-500" />
                <span className="text-xs font-semibold text-gray-700">Skills you'll gain</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {program.skills.map(s => (
                  <span key={s} className="text-xs bg-indigo-50 text-indigo-700 border border-indigo-100 px-2 py-0.5 rounded-full">{s}</span>
                ))}
              </div>
            </div>
          )}

          {/* Career paths */}
          {program.relatedCareers && program.relatedCareers.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <Briefcase className="w-3.5 h-3.5 text-green-600" />
                <span className="text-xs font-semibold text-gray-700">Career paths</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {program.relatedCareers.map(c => (
                  <span key={c} className="text-xs bg-green-50 text-green-700 border border-green-100 px-2 py-0.5 rounded-full">{c}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function UniversityCard({ uni, rank }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      {/* Card header */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-amber-100 text-amber-700 text-sm font-bold flex-shrink-0">
              {rank}
            </span>
            <TypeBadge type={uni.type} />
            {uni.preferredDistrict && (
              <span className="flex items-center gap-0.5 text-xs text-yellow-600 font-medium">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" /> Preferred district
              </span>
            )}
          </div>
        </div>

        <h3 className="text-base font-bold text-gray-900 mb-1">{uni.universityName}</h3>

        <div className="flex items-center gap-1 text-xs text-gray-500">
          <MapPin className="w-3 h-3" />
          <span>{uni.district}</span>
        </div>
      </div>

      {/* Programs section */}
      <div className="border-t border-gray-100">
        <button
          onClick={() => setExpanded(e => !e)}
          className="w-full flex items-center justify-between px-5 py-2.5 bg-gray-50 hover:bg-gray-100 transition-colors text-left"
        >
          <div className="flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Matching Programmes ({uni.programs.length})
            </span>
          </div>
          {expanded ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
        </button>

        {expanded && (
          <div className="px-4 pb-4 pt-3">
            {uni.programs.map((prog) => (
              <ProgramCard key={prog.name} program={prog} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function UniversityRecommendations() {
  const [universities, setUniversities] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await apiClient.get('/rule-recommendations/universities');
        setUniversities(response.data.data || []);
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="flex items-center justify-center pt-32">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500 mx-auto mb-4" />
            <p className="text-gray-500">Finding your best-fit universities...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error === 'no-profile') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="flex items-center justify-center pt-20 px-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center max-w-md">
            <div className="text-5xl mb-4">📋</div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Complete Your Profile First</h2>
            <p className="text-gray-500 mb-6 text-sm">We need your A/L stream, Z-score, and subjects to generate recommendations.</p>
            <Link to="/student-profile" className="inline-block bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors">
              Go to My Profile
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="flex items-center justify-center pt-20 px-4">
          <div className="bg-white rounded-xl shadow-sm border border-red-100 p-8 text-center max-w-md">
            <div className="text-5xl mb-4">⚠️</div>
            <h2 className="text-xl font-bold text-red-700 mb-2">Something went wrong</h2>
            <p className="text-gray-500 text-sm">{error}</p>
            <button onClick={() => window.location.reload()} className="mt-4 text-amber-600 text-sm underline">Try again</button>
          </div>
        </div>
      </div>
    );
  }

  const displayed = filter === 'All' ? universities : universities.filter(u => u.type === filter);
  const govCount = universities.filter(u => u.type === 'Government').length;
  const privateCount = universities.filter(u => u.type === 'Private').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <Link to="/recommendations" className="text-amber-600 text-sm hover:underline mb-4 inline-block">
          ← Back to Recommendations
        </Link>

        <h1 className="text-2xl font-bold text-gray-900 mb-1">University Recommendations</h1>
        <p className="text-gray-500 text-sm mb-6">
          {universities.length} {universities.length === 1 ? 'university' : 'universities'} matched your profile — showing all matching degree programs inside each.
        </p>

        {/* Filter tabs */}
        {universities.length > 0 && (
          <div className="flex gap-2 mb-6 flex-wrap">
            {[
              { label: 'All', count: universities.length },
              { label: 'Government', count: govCount },
              { label: 'Private', count: privateCount },
            ].map(({ label, count }) => (
              <button
                key={label}
                onClick={() => setFilter(label)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  filter === label
                    ? 'bg-amber-500 text-white'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-amber-300'
                }`}
              >
                {label} <span className="opacity-70">({count})</span>
              </button>
            ))}
          </div>
        )}

        {universities.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-100 p-10 text-center">
            <div className="text-5xl mb-4">🔍</div>
            <h2 className="text-lg font-bold text-gray-800 mb-2">No Matches Found</h2>
            <p className="text-gray-500 text-sm mb-4">We could not find universities matching your current profile. Try updating your Z-score or subjects.</p>
            <Link to="/student-profile" className="inline-block bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors">
              Update My Profile
            </Link>
          </div>
        ) : displayed.length === 0 ? (
          <p className="text-center text-gray-400 py-12">No {filter.toLowerCase()} universities found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {displayed.map((uni, index) => (
              <UniversityCard key={uni.universityName} uni={uni} rank={index + 1} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
