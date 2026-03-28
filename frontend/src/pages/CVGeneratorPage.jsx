import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, AlertCircle, Loader, Edit } from 'lucide-react';
import CVForm from '../components/CVForm';
import CVInputForm from '../components/CVInputForm';
import cvAPI from '../utils/cvAPI';

const CVGeneratorPage = () => {
  const navigate = useNavigate();
  const [studentProfile, setStudentProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [templateStyle, setTemplateStyle] = useState('modern');

  useEffect(() => {
    // Check authentication
    const user = localStorage.getItem('user');
    if (!user) {
      navigate('/login');
      return;
    }

    // Load student profile
    const profile = localStorage.getItem('studentProfile');
    if (profile) {
      try {
        setStudentProfile(JSON.parse(profile));
      } catch (err) {
        setError('Failed to load student profile');
      }
    } else {
      setError('Please complete your student profile first to generate a CV.');
    }

    setLoading(false);
  }, [navigate]);

  const handleFormSubmit = async (cvData) => {
    setGenerating(true);
    setError('');
    try {
      const response = await cvAPI.generateCVFromData({
        ...cvData,
        studentProfileId: studentProfile._id,
        templateStyle,
      });

      if (response.success) {
        alert('CV generated successfully!');
        setShowForm(false);
        // Reload the page to show the new CV
        window.location.reload();
      } else {
        setError(response.error || 'Failed to generate CV');
      }
    } catch (err) {
      setError(err.message || 'Failed to generate CV');
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader className="w-12 h-12 text-amber-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-700 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-amber-100 rounded-lg">
              <FileText className="text-amber-600" size={32} />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">AI-Assisted CV Generator</h1>
              <p className="text-gray-600 mt-1">
                Create professional CVs with AI-powered suggestions and rule-based enhancements
              </p>
            </div>
          </div>
        </div>

        {/* Features Highlight */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-2">✨ AI Text Generation</h3>
            <p className="text-sm text-gray-600">
              Intelligent suggestions for summaries, descriptions, and achievements
            </p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-2">📋 Multiple Templates</h3>
            <p className="text-sm text-gray-600">
              Choose from Modern, Classic, Minimal, or Creative CV styles
            </p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-2">📥 PDF Download</h3>
            <p className="text-sm text-gray-600">
              Export your CV as a professional PDF ready to share
            </p>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <h3 className="font-semibold text-red-900">Notice</h3>
              <p className="text-sm text-red-700">{error}</p>
              {error.includes('profile') && (
                <button
                  onClick={() => navigate('/student-profile')}
                  className="mt-3 inline-block bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors"
                >
                  Complete Student Profile
                </button>
              )}
            </div>
          </div>
        )}

        {/* Main Content */}
        {!error && studentProfile ? (
          showForm ? (
            <div>
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Fill Your CV Details</h2>
                  <p className="text-gray-600 mt-1">Complete the form below with your information</p>
                </div>
                <div className="flex items-center gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Template Style</label>
                    <select
                      value={templateStyle}
                      onChange={(e) => setTemplateStyle(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <option value="modern">Modern</option>
                      <option value="classic">Classic</option>
                      <option value="minimal">Minimal</option>
                      <option value="creative">Creative</option>
                    </select>
                  </div>
                  <button
                    onClick={() => setShowForm(false)}
                    className="text-gray-600 hover:text-gray-900 underline"
                  >
                    Back to Auto-Generate
                  </button>
                </div>
              </div>
              <CVInputForm 
                studentProfile={studentProfile} 
                onSubmit={handleFormSubmit}
              />
            </div>
          ) : (
            <div>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                <Edit className="text-amber-600 flex-shrink-0 mt-0.5" size={20} />
                <div className="flex-1">
                  <h3 className="font-semibold text-blue-900 mb-1">Want to customize your CV?</h3>
                  <p className="text-sm text-amber-800 mb-3">
                    By default, CVs are auto-generated from your student profile. 
                    Click below to manually fill in all CV details with a comprehensive form.
                  </p>
                  <button
                    onClick={() => setShowForm(true)}
                    className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors inline-flex items-center gap-2"
                  >
                    <Edit size={16} />
                    Fill CV Form Manually
                  </button>
                </div>
              </div>
              <CVForm studentProfile={studentProfile} />
            </div>
          )
        ) : (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Complete Your Profile First
            </h3>
            <p className="text-gray-600 mb-6">
              To generate a professional CV, please complete your student profile with your educational background, skills, and career aspirations.
            </p>
            <button
              onClick={() => navigate('/student-profile')}
              className="inline-block bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Go to Student Profile
            </button>
          </div>
        )}

        {/* Info Section */}
        <div className="mt-12 bg-amber-50 border border-amber-200 rounded-lg p-6">
          <h3 className="font-bold text-blue-900 mb-3">How It Works</h3>
          <ul className="space-y-2 text-sm text-amber-800">
            <li>
              ✓ <strong>Auto-Generation:</strong> Your profile data is automatically structured into a professional CV format
            </li>
            <li>
              ✓ <strong>AI Enhancement:</strong> Professional summaries, skill descriptions, and achievements are AI-enhanced
            </li>
            <li>
              ✓ <strong>Customizable:</strong> Edit any section to personalize and refine your CV
            </li>
            <li>
              ✓ <strong>Multiple Versions:</strong> Create and save multiple CV versions for different opportunities
            </li>
            <li>
              ✓ <strong>PDF Export:</strong> Download your final CV as a professional PDF document
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CVGeneratorPage;
