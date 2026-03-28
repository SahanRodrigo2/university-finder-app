import React, { useState } from 'react';
import { Star, Clock, DollarSign, Award, ExternalLink, ThumbsUp } from 'lucide-react';
import certificationsAPI from '../utils/certificationsAPI';

const CertificationCard = ({ certification, rank }) => {
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!certification) return null;

  const details = certification.details || {};
  const matchScore = Math.round(certification.matchScore || 0);
  const confidence = Math.round((certification.confidence || 0) * 100);

  const handleFeedback = async (helpful) => {
    setLoading(true);
    try {
      const response = await certificationsAPI.saveFeedback(certification.itemId, {
        helpful,
        rating: helpful ? 5 : 1,
      });
      if (response.success) {
        setSubmitted(true);
        setTimeout(() => {
          setFeedback(null);
          setSubmitted(false);
        }, 2000);
      }
    } catch (err) {
      console.error('Error submitting feedback:', err);
    } finally {
      setLoading(false);
    }
  };

  const getPlatformColor = (platform) => {
    const colors = {
      Coursera: 'bg-blue-100 text-blue-700',
      Udemy: 'bg-purple-100 text-purple-700',
      edX: 'bg-red-100 text-red-700',
      'LinkedIn Learning': 'bg-blue-100 text-blue-700',
      Codecademy: 'bg-orange-100 text-orange-700',
      Free: 'bg-green-100 text-green-700',
    };
    return colors[platform] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="bg-white rounded-lg border-2 border-gray-200 overflow-hidden hover:shadow-xl hover:border-indigo-300 transition-all">
      {/* Header with Match Score */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 text-white">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {rank && (
                <span className="bg-white text-indigo-600 text-xs font-bold px-2 py-1 rounded">
                  #{rank}
                </span>
              )}
              <span className={`text-xs font-semibold px-2 py-1 rounded ${getPlatformColor(details.platform)}`}>
                {details.platform}
              </span>
              {details.certificateIncluded && (
                <span className="text-xs font-semibold px-2 py-1 rounded bg-amber-400 text-amber-900 flex items-center gap-1">
                  <Award size={14} />
                  Certificate
                </span>
              )}
            </div>
            <h3 className="text-xl font-bold mb-1">{certification.itemName}</h3>
            <p className="text-indigo-100 text-sm">{details.provider}</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{matchScore}%</div>
            <p className="text-xs text-indigo-100">Match</p>
            <p className="text-xs text-indigo-200 mt-1">{confidence}% confidence</p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 space-y-4">
        {/* Certificate Type Badge */}
        <div className="flex items-center gap-2">
          <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
            details.skillType === 'Technical' 
              ? 'bg-blue-100 text-blue-700' 
              : 'bg-purple-100 text-purple-700'
          }`}>
            {details.skillType === 'Technical' ? '📚 Technical Skills' : '🤝 Soft Skills'}
          </span>
          <span className="text-sm px-3 py-1 rounded-full bg-gray-100 text-gray-700">
            {details.level}
          </span>
        </div>

        {/* Why Recommended */}
        {certification.reasonsForMatch && certification.reasonsForMatch.length > 0 && (
          <div className="bg-green-50 border-l-4 border-green-500 rounded p-3">
            <h4 className="text-sm font-bold text-green-900 mb-2">✓ Why This Matches Your Profile:</h4>
            <ul className="text-sm text-green-800 space-y-1">
              {certification.reasonsForMatch.map((reason, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">•</span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Skills Covered */}
        {certification.skillGapsCovered && certification.skillGapsCovered.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-2">🎯 Addresses Your Skill Gaps:</h4>
            <div className="flex flex-wrap gap-2">
              {certification.skillGapsCovered.map((skill, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-amber-100 text-amber-800 px-3 py-1 rounded-full font-medium border border-amber-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Course Details */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
          {/* Duration */}
          {details.duration && (
            <div className="flex items-center gap-2">
              <Clock size={18} className="text-indigo-600" />
              <div>
                <p className="text-xs text-gray-600">Duration</p>
                <p className="font-semibold text-gray-900">
                  {typeof details.duration === 'string'
                    ? details.duration
                    : `${details.duration.value} ${details.duration.unit}`}
                </p>
              </div>
            </div>
          )}

          {/* Price */}
          {details.price && (
            <div className="flex items-center gap-2">
              <DollarSign size={18} className={details.price.isFree ? 'text-green-600' : 'text-gray-600'} />
              <div>
                <p className="text-xs text-gray-600">Price</p>
                <p className="font-semibold text-gray-900">
                  {details.price.isFree ? '🎁 FREE' : `${details.price.currency} $${details.price.value}`}
                </p>
              </div>
            </div>
          )}

          {/* Rating */}
          {details.rating && details.rating.average > 0 && (
            <div className="flex items-center gap-2">
              <Star size={18} className="text-yellow-500 fill-yellow-500" />
              <div>
                <p className="text-xs text-gray-600">Rating</p>
                <p className="font-semibold text-gray-900">
                  {details.rating.average.toFixed(1)} / 5.0
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Learning Outcomes */}
        {details.learningOutcomes && details.learningOutcomes.length > 0 && (
          <div className="bg-gray-50 rounded-lg p-3">
            <h4 className="text-sm font-semibold text-gray-900 mb-2">📝 What You'll Learn:</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              {details.learningOutcomes.slice(0, 3).map((outcome, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-1">✓</span>
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Career Relevance */}
        {certification.careerRelevance && (
          <div className="bg-indigo-50 rounded-lg p-3 border border-indigo-200">
            <p className="text-xs font-semibold text-indigo-900 mb-1">🎯 Career Relevance:</p>
            <p className="text-sm text-indigo-800">{certification.careerRelevance}</p>
          </div>
        )}
      </div>

      {/* Footer with Call-to-Action */}
      <div className="border-t border-gray-200 p-4 bg-gray-50">
        <div className="flex items-center justify-between gap-3">
          {/* Direct Link Button */}
          {details.url && (
            <a
              href={details.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <ExternalLink size={18} />
              Enroll Now
            </a>
          )}

          {/* Feedback Buttons */}
          {!submitted ? (
            <div className="flex gap-2">
              <button
                onClick={() => handleFeedback(true)}
                disabled={loading}
                className="px-4 py-3 rounded-lg bg-green-50 text-green-700 border-2 border-green-200 hover:bg-green-100 disabled:opacity-50 font-medium transition-colors"
              >
                👍 Yes
              </button>
              <button
                onClick={() => handleFeedback(false)}
                disabled={loading}
                className="px-4 py-3 rounded-lg bg-red-50 text-red-700 border-2 border-red-200 hover:bg-red-100 disabled:opacity-50 font-medium transition-colors"
              >
                👎 No
              </button>
            </div>
          ) : (
            <div className="text-sm text-green-600 font-semibold flex items-center gap-1">
              <ThumbsUp size={16} />
              Thanks for feedback!
            </div>
          )}
        </div>

        {/* Feedback Label */}
        {!submitted && (
          <p className="text-xs text-gray-500 text-center mt-2">Was this helpful?</p>
        )}
      </div>
    </div>
  );
};

export default CertificationCard;
