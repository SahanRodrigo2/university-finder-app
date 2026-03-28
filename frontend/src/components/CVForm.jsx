import React, { useState, useEffect } from 'react';
import { FileText, Download, Plus, Trash2, Edit2, Check, X } from 'lucide-react';
import cvAPI from '../utils/cvAPI';

// ── Template-aware CV preview ───────────────────────────────────────────────
const THEMES = {
  modern: {
    accent: '#4F46E5',
    accentClass: 'text-indigo-600',
    headerBg: '',
    headerText: 'text-indigo-700',
    nameSize: 'text-3xl',
    sectionLabel: 'text-indigo-600 uppercase tracking-wider text-xs font-bold border-b-2 border-indigo-200 pb-1 mb-3',
    contactText: 'text-gray-500 text-sm',
    fontFamily: 'font-sans',
    bullet: '•',
  },
  classic: {
    accent: '#1a1a1a',
    accentClass: 'text-gray-900',
    headerBg: '',
    headerText: 'text-gray-900 text-center',
    nameSize: 'text-3xl text-center',
    sectionLabel: 'text-gray-900 uppercase tracking-widest text-xs font-bold border-t border-b border-gray-900 py-1 mb-3',
    contactText: 'text-gray-600 text-sm text-center',
    fontFamily: 'font-serif',
    bullet: '–',
  },
  minimal: {
    accent: '#374151',
    accentClass: 'text-gray-700',
    headerBg: '',
    headerText: 'text-gray-900',
    nameSize: 'text-4xl font-light',
    sectionLabel: 'text-gray-400 uppercase tracking-[0.2em] text-xs font-semibold mb-3 mt-1',
    contactText: 'text-gray-400 text-sm',
    fontFamily: 'font-sans',
    bullet: '·',
  },
  creative: {
    accent: '#0891B2',
    accentClass: 'text-cyan-600',
    headerBg: 'bg-cyan-600',
    headerText: 'text-white',
    nameSize: 'text-3xl',
    sectionLabel: 'flex items-center gap-2 text-cyan-600 uppercase tracking-wider text-xs font-bold mb-3',
    contactText: 'text-cyan-100 text-sm',
    fontFamily: 'font-sans',
    bullet: '›',
  },
};

const CVSection = ({ label, children, theme }) => (
  <div className="mb-6">
    {theme.sectionStyle === 'bar'
      ? <div className={theme.sectionLabel}><span className="w-1 h-4 rounded" style={{ background: theme.accent, display: 'inline-block' }} />{label}</div>
      : <div className={theme.sectionLabel}>{label}</div>
    }
    {children}
  </div>
);

const CVPreview = ({ cv }) => {
  const style = cv.templateStyle || 'modern';
  const t = THEMES[style] || THEMES.modern;
  const isCreative = style === 'creative';
  const isClassic = style === 'classic';

  const contactParts = [
    cv.personalInfo?.email,
    cv.personalInfo?.phone,
    cv.personalInfo?.location,
  ].filter(Boolean);

  return (
    <div className={`border rounded-lg overflow-hidden ${t.fontFamily} text-gray-800`}>
      {/* Header */}
      <div className={`p-8 ${isCreative ? 'bg-cyan-600' : isClassic ? 'border-b-2 border-gray-900' : 'border-b'}`}>
        <h1 className={`font-bold ${t.nameSize} ${isCreative ? 'text-white' : t.accentClass}`}>
          {cv.personalInfo?.fullName || 'Your Name'}
        </h1>
        <p className={`mt-1 ${t.contactText}`}>{contactParts.join('  |  ')}</p>
        {cv.personalInfo?.linkedinUrl && (
          <p className={t.contactText}>LinkedIn: {cv.personalInfo.linkedinUrl}</p>
        )}
      </div>

      <div className={`p-8 ${isCreative ? 'bg-white' : ''}`}>
        {/* Professional Summary */}
        {cv.professionalSummary?.content && (
          <CVSection label="Professional Summary" theme={{ ...t, sectionStyle: isCreative ? 'bar' : '' }}>
            <p className="text-sm leading-relaxed text-gray-700">{cv.professionalSummary.content}</p>
          </CVSection>
        )}

        {/* Experience */}
        {cv.experience?.length > 0 && (
          <CVSection label="Work Experience" theme={{ ...t, sectionStyle: isCreative ? 'bar' : '' }}>
            {cv.experience.map((exp, i) => (
              <div key={i} className="mb-4">
                <div className="flex justify-between items-start">
                  <p className="font-semibold text-sm">{exp.position}</p>
                  <p className="text-xs text-gray-400">
                    {exp.duration?.startDate} – {exp.duration?.endDate || 'Present'}
                  </p>
                </div>
                <p className="text-xs font-medium" style={{ color: t.accent }}>{exp.company}</p>
                {exp.description && <p className="text-xs mt-1 text-gray-600">{exp.description}</p>}
                {exp.achievements?.map((a, j) => (
                  <p key={j} className="text-xs text-gray-600">{t.bullet} {a}</p>
                ))}
              </div>
            ))}
          </CVSection>
        )}

        {/* Education */}
        {cv.education?.length > 0 && (
          <CVSection label="Education" theme={{ ...t, sectionStyle: isCreative ? 'bar' : '' }}>
            {cv.education.map((edu, i) => (
              <div key={i} className="mb-3">
                <div className="flex justify-between items-start">
                  <p className="font-semibold text-sm">{[edu.degree, edu.field].filter(Boolean).join(' in ')}</p>
                  <p className="text-xs text-gray-400">
                    {edu.duration?.startDate} – {edu.duration?.endDate}
                  </p>
                </div>
                <p className="text-xs font-medium" style={{ color: t.accent }}>{edu.institution}</p>
                {edu.gpa && <p className="text-xs text-gray-500">GPA: {edu.gpa}</p>}
              </div>
            ))}
          </CVSection>
        )}

        {/* Skills */}
        {cv.skills?.length > 0 && (
          <CVSection label="Skills" theme={{ ...t, sectionStyle: isCreative ? 'bar' : '' }}>
            {cv.skills.map((sg, i) => (
              <p key={i} className="text-xs mb-1">
                <span className="font-semibold" style={{ color: t.accent }}>{sg.category}: </span>
                <span className="text-gray-700">{Array.isArray(sg.items) ? sg.items.join(', ') : sg.items}</span>
              </p>
            ))}
          </CVSection>
        )}

        {/* Certifications */}
        {cv.certifications?.length > 0 && (
          <CVSection label="Certifications" theme={{ ...t, sectionStyle: isCreative ? 'bar' : '' }}>
            {cv.certifications.map((cert, i) => (
              <div key={i} className="mb-2">
                <p className="text-sm font-semibold">{cert.name}</p>
                <p className="text-xs text-gray-500">{cert.issuer}{cert.date ? ` · ${cert.date}` : ''}</p>
              </div>
            ))}
          </CVSection>
        )}

        {/* Languages */}
        {cv.languages?.length > 0 && (
          <CVSection label="Languages" theme={{ ...t, sectionStyle: isCreative ? 'bar' : '' }}>
            <div className="flex flex-wrap gap-2">
              {cv.languages.map((lang, i) => {
                const l = typeof lang === 'string' ? { language: lang } : lang;
                return (
                  <span key={i} className="text-xs px-2 py-1 rounded-full border border-gray-200 text-gray-700">
                    {l.language}{l.proficiency ? ` (${l.proficiency})` : ''}
                  </span>
                );
              })}
            </div>
          </CVSection>
        )}
      </div>
    </div>
  );
};

const CVForm = ({ studentProfile, onCVGenerated }) => {
  const [cvs, setCVs] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [selectedCV, setSelectedCV] = useState(null);
  const [templateStyle, setTemplateStyle] = useState('modern');

  useEffect(() => {
    fetchUserCVs();
  }, []);

  const fetchUserCVs = async () => {
    setLoading(true);
    try {
      const response = await cvAPI.getUserCVs();
      if (response.success) {
        setCVs(response.data || []);
      } else {
        setError(response.error || 'Failed to fetch CVs');
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching CVs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateCV = async () => {
    if (!studentProfile?._id) {
      setError('Student profile not found');
      return;
    }

    setGenerating(true);
    setError('');
    try {
      const response = await cvAPI.generateCV({
        studentProfileId: studentProfile._id,
        templateStyle,
      });

      if (response.success) {
        setCVs([response.data, ...cvs]);
        setSelectedCV(response.data);
        setSuccess('CV generated successfully!');
        setTimeout(() => setSuccess(''), 3000);
        onCVGenerated?.(response.data);
      } else {
        setError(response.error || 'Failed to generate CV');
      }
    } catch (err) {
      setError(err.message);
      console.error('Error generating CV:', err);
    } finally {
      setGenerating(false);
    }
  };

  const handleDeleteCV = async (cvId) => {
    if (!window.confirm('Are you sure you want to delete this CV?')) {
      return;
    }

    try {
      const response = await cvAPI.deleteCV(cvId);
      if (response.success) {
        setCVs(cvs.filter(cv => cv._id !== cvId));
        if (selectedCV?._id === cvId) {
          setSelectedCV(null);
        }
        setSuccess('CV deleted successfully');
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(response.error || 'Failed to delete CV');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDownloadPDF = async (cvId) => {
    try {
      const response = await cvAPI.downloadCVPDF(cvId);
      // Handle PDF download
      const url = window.URL.createObjectURL(new Blob([response]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `CV_${cvId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError('Failed to download PDF');
      console.error('Error downloading PDF:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <FileText className="w-12 h-12 text-indigo-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-700">Loading CVs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Success/Error Messages */}
      {success && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
          <Check className="text-green-600" size={20} />
          <p className="text-green-700">{success}</p>
        </div>
      )}

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
          <X className="text-red-600" size={20} />
          <p className="text-red-700">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Generate New CV Section */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Generate New CV</h2>

            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Template Style
              </label>
              <select
                value={templateStyle}
                onChange={(e) => setTemplateStyle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                <option value="modern">Modern</option>
                <option value="classic">Classic</option>
                <option value="minimal">Minimal</option>
                <option value="creative">Creative</option>
              </select>
            </div>

            <button
              onClick={handleGenerateCV}
              disabled={generating || !studentProfile}
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold flex items-center justify-center gap-2 transition"
            >
              <Plus size={18} />
              {generating ? 'Generating...' : 'Generate CV'}
            </button>

            <p className="text-xs text-gray-600 mt-4">
              CVs are generated from your student profile information and enhanced with AI-powered suggestions.
            </p>
          </div>
        </div>

        {/* CVs List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Your CVs ({cvs.length})
            </h2>

            {cvs.length === 0 ? (
              <div className="py-12 text-center">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">No CVs yet. Generate your first CV to get started!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cvs.map((cv) => (
                  <div
                    key={cv._id}
                    onClick={() => setSelectedCV(cv)}
                    className={`p-4 border rounded-lg cursor-pointer transition ${
                      selectedCV?._id === cv._id
                        ? 'border-indigo-600 bg-indigo-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">
                          {cv.personalInfo?.fullName || 'Untitled CV'}
                        </h3>
                        <p className="text-xs text-gray-600 mt-1">
                          Template: {cv.templateStyle} • Status: {cv.status}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-indigo-600"
                              style={{ width: `${cv.completionPercentage}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-gray-700">
                            {cv.completionPercentage}%
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                          Created: {new Date(cv.createdAt).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDownloadPDF(cv._id);
                          }}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition"
                          title="Download as PDF"
                        >
                          <Download size={18} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCV(cv);
                          }}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                          title="Edit CV"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteCV(cv._id);
                          }}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                          title="Delete CV"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CV Preview/Editor (if selected) */}
      {selectedCV && (
        <div className="mt-8 bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedCV.personalInfo?.fullName || 'CV Preview'}
              </h2>
              <span className="text-xs uppercase tracking-widest text-gray-400">
                Template: {selectedCV.templateStyle}
              </span>
            </div>
            <button onClick={() => setSelectedCV(null)} className="text-gray-600 hover:text-gray-900">
              <X size={24} />
            </button>
          </div>

          {/* Template-aware CV preview */}
          <CVPreview cv={selectedCV} />

          <div className="mt-6 pt-6 border-t flex gap-3">
            <button
              onClick={() => handleDownloadPDF(selectedCV._id)}
              className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 font-semibold flex items-center justify-center gap-2"
            >
              <Download size={18} />
              Download PDF
            </button>
            <button
              onClick={() => setSelectedCV(null)}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-semibold"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CVForm;
