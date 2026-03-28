import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import apiClient from '../utils/apiClient';

// Predefined interest tags students can toggle
const INTEREST_OPTIONS = [
  'Technology', 'Programming', 'Coding', 'Mathematics', 'Science', 'Physics',
  'Chemistry', 'Biology', 'Medicine', 'Engineering', 'Business', 'Finance',
  'Accounting', 'Marketing', 'Design', 'Art', 'Writing', 'Journalism',
  'Law', 'Teaching', 'Social Work', 'Music', 'Sports', 'Environment',
  'Entrepreneurship', 'Research', 'Data Analysis', 'Networking', 'Cybersecurity',
];

// Subjects available per A/L stream
const STREAM_SUBJECTS = {
  'Physical Science': ['Combined Maths', 'Physics', 'Chemistry', 'ICT'],
  'Biological Science': ['Biology', 'Chemistry', 'Physics', 'Agricultural Science'],
  Commerce: ['Accounting', 'Business Studies', 'Economics', 'Business Mathematics', 'Business Statistics'],
  Arts: ['Sinhala', 'Tamil', 'English', 'History', 'Geography', 'Political Science', 'Sociology', 'Logic', 'Media Studies'],
  ICT: ['ICT', 'Combined Maths', 'Physics', 'Science for Technology'],
};

// Career interest areas matching our database streams
const CAREER_INTERESTS = [
  'Technology', 'Software Development', 'Data Science', 'Cybersecurity',
  'Medicine', 'Pharmacy', 'Biomedical Research', 'Agriculture',
  'Engineering', 'Electronics', 'Civil Engineering',
  'Business Management', 'Accounting & Finance', 'Marketing', 'Economics',
  'Law', 'Education', 'Journalism', 'Psychology', 'Social Work',
  'Graphic Design', 'UI/UX Design', 'Networking',
];

export default function StudentProfile() {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const token = useSelector((state) => state.auth.accessToken);

  const [profile, setProfile] = useState({
    academicStream: '',
    subjects: [],
    zScore: '',
    careerAmbitions: '',
    careerInterest: '',
    budgetRange: '',
    preferredDistrict: '',
    languages: [],
    skills: [],
    interests: [],
    strengths: [],
    workExperience: 0,
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchProfile();
  }, [token]);

  const fetchProfile = async () => {
    if (!token) { setFetching(false); return; }
    try {
      const response = await apiClient.get('/student/profile');
      if (response.data.success && response.data.data) {
        const data = response.data.data;
        setProfile({
          academicStream: data.academicStream || '',
          subjects: data.subjects || [],
          zScore: data.zScore || '',
          careerAmbitions: data.careerAmbitions || '',
          careerInterest: data.careerInterest || '',
          budgetRange: data.budgetRange || '',
          preferredDistrict: data.preferredDistrict || '',
          languages: data.languages || [],
          skills: data.skills || [],
          interests: data.interests || [],
          strengths: data.strengths || [],
          workExperience: data.workExperience || 0,
        });
        localStorage.setItem('studentProfile', JSON.stringify(data));
      }
    } catch {
      // No profile yet — that's fine
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleArrayText = (field, value) => {
    setProfile((prev) => ({
      ...prev,
      [field]: value.split(',').map((v) => v.trim()).filter(Boolean),
    }));
  };

  const toggleInterest = (interest) => {
    setProfile((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleSubjectToggle = (subject) => {
    setProfile((prev) => ({
      ...prev,
      subjects: prev.subjects.includes(subject)
        ? prev.subjects.filter((s) => s !== subject)
        : [...prev.subjects, subject],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!profile.academicStream) {
      setMessage({ type: 'error', text: 'Please select your academic stream.' });
      return;
    }
    if (!profile.zScore || Number(profile.zScore) <= 0) {
      setMessage({ type: 'error', text: 'Please enter a valid Z-Score (0.01 – 2.00).' });
      return;
    }
    setLoading(true);
    setMessage({ type: '', text: '' });
    try {
      const response = await apiClient.post('/student/profile', profile);
      if (response.data.success) {
        setMessage({ type: 'success', text: '✅ Profile saved! Updating your recommendations…' });
        localStorage.setItem('studentProfile', JSON.stringify(response.data.data));
        setTimeout(() => navigate('/certifications'), 1400);
      } else {
        setMessage({ type: 'error', text: '❌ ' + (response.data.error || 'Save failed') });
      }
    } catch (error) {
      setMessage({ type: 'error', text: '❌ ' + (error.response?.data?.error || error.message) });
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen bg-amber-50 flex items-center justify-center">
        <div className="text-amber-600 text-lg font-semibold animate-pulse">Loading your profile…</div>
      </div>
    );
  }

  const streamSubjects = STREAM_SUBJECTS[profile.academicStream] || [];

  return (
    <div className="min-h-screen bg-amber-50">
      {/* ── Header ── */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white px-6 py-10">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={() => navigate('/dashboard')}
            className="mb-5 text-amber-200 hover:text-white text-sm font-semibold flex items-center gap-1"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold mb-1">👤 My Academic Profile</h1>
          <p className="text-amber-100 text-sm">
            Fill in your academic background and interests — we'll match them against our career database to find the best-fit careers for you.
          </p>

          {/* Step indicator */}
          <div className="mt-6 flex items-center gap-3 text-sm">
            <span className="bg-white text-amber-700 font-bold rounded-full w-7 h-7 flex items-center justify-center">1</span>
            <span className="font-semibold">Fill Profile</span>
            <span className="flex-1 h-px bg-amber-500 opacity-40" />
            <span className="bg-amber-500 text-white font-bold rounded-full w-7 h-7 flex items-center justify-center">2</span>
            <span className="text-amber-200">View Career Matches</span>
          </div>
        </div>
      </div>

      {/* ── Form ── */}
      <div className="max-w-3xl mx-auto px-4 py-10">
        {message.text && (
          <div className={`mb-6 p-4 rounded-lg text-sm font-medium border ${
            message.type === 'success'
              ? 'bg-green-50 border-green-300 text-green-800'
              : 'bg-red-50 border-red-300 text-red-800'
          }`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* ─ Section 1: Academic Background ─ */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
              📚 Academic Background
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Academic Stream */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  A/L Academic Stream *
                </label>
                <select
                  name="academicStream"
                  value={profile.academicStream}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                >
                  <option value="">Select your stream</option>
                  <option value="Physical Science">Physical Science</option>
                  <option value="Biological Science">Biological Science</option>
                  <option value="Commerce">Commerce</option>
                  <option value="Arts">Arts</option>
                  <option value="ICT">ICT</option>
                </select>
              </div>

              {/* Z-Score */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Z-Score (0.00 – 2.00) *
                </label>
                <input
                  type="number"
                  name="zScore"
                  step="0.01"
                  min="0"
                  max="2.0"
                  value={profile.zScore}
                  onChange={handleChange}
                  placeholder="e.g., 1.45"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                />
              </div>
            </div>

            {/* Subjects (checkbox tiles based on stream) */}
            {profile.academicStream && (
              <div className="mt-5">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Subjects Studied
                </label>
                <div className="flex flex-wrap gap-2">
                  {streamSubjects.map((subj) => (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => handleSubjectToggle(subj)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                        profile.subjects.includes(subj)
                          ? 'bg-amber-500 text-white border-amber-500'
                          : 'bg-white text-gray-600 border-gray-300 hover:border-amber-400'
                      }`}
                    >
                      {subj}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  Also add any other subjects below (comma-separated)
                </p>
                <input
                  type="text"
                  placeholder="e.g., Further Mathematics, Art"
                  defaultValue={profile.subjects.filter(s => !streamSubjects.includes(s)).join(', ')}
                  onBlur={(e) => {
                    const extra = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
                    setProfile(prev => ({
                      ...prev,
                      subjects: [...new Set([...streamSubjects.filter(s => prev.subjects.includes(s)), ...extra])],
                    }));
                  }}
                  className="mt-2 w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                />
              </div>
            )}

            {/* Average Score */}
            <div className="mt-5">
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Average Score / GPA (optional)
              </label>
              <input
                type="number"
                name="averageScore"
                min="0"
                max="100"
                value={profile.averageScore || ''}
                onChange={handleChange}
                placeholder="e.g., 78 (out of 100)"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
              />
            </div>
          </div>

          {/* ─ Section 2: Career Goals ─ */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
              🎯 Career Goals
            </h2>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Career Ambitions
              </label>
              <textarea
                name="careerAmbitions"
                value={profile.careerAmbitions}
                onChange={handleChange}
                placeholder="Describe what career you want. e.g., 'I want to become a software engineer and build mobile apps'"
                rows="3"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
              />
              <p className="text-xs text-gray-400 mt-1">
                Be specific � keywords like "software", "doctor", "marketing" improve your matches.
              </p>
            </div>

            {/* Career Interest dropdown */}
            <div className="mt-5">
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Primary Career Interest
              </label>
              <select
                name="careerInterest"
                value={profile.careerInterest}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
              >
                <option value="">Select your career interest area</option>
                {CAREER_INTERESTS.map((ci) => (
                  <option key={ci} value={ci}>{ci}</option>
                ))}
              </select>
            </div>

            {/* Interests toggle chips */}
            <div className="mt-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Areas of Interest
              </label>
              <div className="flex flex-wrap gap-2">
                {INTEREST_OPTIONS.map((interest) => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                      profile.interests.includes(interest)
                        ? 'bg-purple-600 text-white border-purple-600'
                        : 'bg-white text-gray-600 border-gray-300 hover:border-purple-400'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ─ Section 3: Skills & Strengths ─ */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
              💡 Skills & Strengths
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Skills (comma-separated)
                </label>
                <textarea
                  value={profile.skills.join(', ')}
                  onChange={(e) => handleArrayText('skills', e.target.value)}
                  placeholder="e.g., Problem Solving, Communication, Python, Mathematics"
                  rows="2"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Strengths (comma-separated)
                </label>
                <input
                  type="text"
                  value={profile.strengths.join(', ')}
                  onChange={(e) => handleArrayText('strengths', e.target.value)}
                  placeholder="e.g., Leadership, Teamwork, Attention to Detail, Creativity"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Languages Spoken
                  </label>
                  <input
                    type="text"
                    value={profile.languages.join(', ')}
                    onChange={(e) => handleArrayText('languages', e.target.value)}
                    placeholder="e.g., Sinhala, English, Tamil"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Work / Volunteer Experience (years)
                  </label>
                  <input
                    type="number"
                    name="workExperience"
                    min="0"
                    max="30"
                    value={profile.workExperience}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ─ Section 4: Preferences ─ */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
              ⚙️ Preferences
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Annual Budget for Education
                </label>
                <select
                  name="budgetRange"
                  value={profile.budgetRange}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                >
                  <option value="">Select budget</option>
                  <option value="Below 500K">Below 500K LKR</option>
                  <option value="500K - 1M">500K – 1M LKR</option>
                  <option value="1M - 2M">1M – 2M LKR</option>
                  <option value="Above 2M">Above 2M LKR</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Preferred District
                </label>
                <input
                  type="text"
                  name="preferredDistrict"
                  value={profile.preferredDistrict}
                  onChange={handleChange}
                  placeholder="e.g., Colombo, Kandy, Galle"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                />
              </div>
            </div>
          </div>

          {/* ─ Submit ─ */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700 text-white py-4 rounded-2xl font-bold text-lg transition disabled:opacity-50 shadow-md"
          >
            {loading ? 'Saving…' : '🚀 Save Profile & View Career Matches'}
          </button>
        </form>
      </div>
    </div>
  );
}
