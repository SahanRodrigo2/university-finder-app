import React, { useState } from 'react';
import { Star, TrendingUp, BookOpen, DollarSign, Award, ChevronDown, ChevronUp } from 'lucide-react';

export const RecommendationCard = ({ recommendation, type = 'university', onFeedback }) => {
  const [expanded, setExpanded] = useState(false);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackComments, setFeedbackComments] = useState('');

  const handleSubmitFeedback = () => {
    if (onFeedback) {
      onFeedback({
        helpful: true,
        rating: feedbackRating,
        comments: feedbackComments
      });
    }
    setFeedbackSubmitted(true);
    setTimeout(() => {
      setFeedbackSubmitted(false);
      setFeedbackComments('');
    }, 3000);
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.8) return 'bg-green-100 text-green-800';
    if (confidence >= 0.6) return 'bg-blue-100 text-blue-800';
    return 'bg-yellow-100 text-yellow-800';
  };

  const getConfidenceLabel = (confidence) => {
    if (confidence >= 0.8) return 'Highly Recommended';
    if (confidence >= 0.6) return 'Good Match';
    return 'Possible Match';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4 hover:shadow-lg transition-shadow">
      {/* Header with Title and Score */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-1">
            {recommendation.itemName}
          </h3>
          <p className="text-sm text-gray-600">
            {type === 'university' ? 'University' : 'Career Path'}
          </p>
        </div>
        <div className="text-right ml-4">
          <div className="text-3xl font-bold text-blue-600">
            {Math.round(recommendation.matchScore)}
          </div>
          <span className="text-xs text-gray-500">Match Score</span>
        </div>
      </div>

      {/* Confidence Badge */}
      <div className="mb-4">
        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getConfidenceColor(recommendation.confidence)}`}>
          {getConfidenceLabel(recommendation.confidence)}
        </span>
      </div>

      {/* Reasons for Match */}
      <div className="mb-4">
        <h4 className="font-semibold text-gray-700 mb-2 flex items-center">
          <TrendingUp className="w-4 h-4 mr-2" />
          Why This Match?
        </h4>
        <ul className="list-disc list-inside space-y-1">
          {recommendation.reasonsForMatch && recommendation.reasonsForMatch.slice(0, 3).map((reason, idx) => (
            <li key={idx} className="text-sm text-gray-600">
              {reason}
            </li>
          ))}
        </ul>
      </div>

      {/* Details Section (expandable) */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center text-blue-600 hover:text-blue-800 font-semibold mb-3"
      >
        {expanded ? <ChevronUp className="w-4 h-4 mr-2" /> : <ChevronDown className="w-4 h-4 mr-2" />}
        {expanded ? 'Hide Details' : 'Show More Details'}
      </button>

      {expanded && (
        <div className="border-t pt-4 mb-4">
          {type === 'university' && recommendation.details && (
            <>
              {recommendation.details.cutoffZScore && (
                <div className="flex items-center mb-3">
                  <Award className="w-4 h-4 text-gray-600 mr-2" />
                  <span className="text-sm">Z-Score Cutoff: <strong>{recommendation.details.cutoffZScore}</strong></span>
                </div>
              )}
              {recommendation.details.averageSalary && (
                <div className="flex items-center mb-3">
                  <DollarSign className="w-4 h-4 text-gray-600 mr-2" />
                  <span className="text-sm">Average Salary: <strong>Rs {recommendation.details.averageSalary.toLocaleString()}</strong></span>
                </div>
              )}
              {recommendation.details.placementRate && (
                <div className="flex items-center mb-3">
                  <TrendingUp className="w-4 h-4 text-gray-600 mr-2" />
                  <span className="text-sm">Placement Rate: <strong>{recommendation.details.placementRate}%</strong></span>
                </div>
              )}
            </>
          )}

          {type === 'career' && recommendation.details && (
            <>
              {recommendation.details.salaryRange && (
                <div className="mb-3">
                  <h5 className="text-sm font-semibold text-gray-700 mb-1">Salary Range</h5>
                  <div className="text-sm text-gray-600">
                    {recommendation.details.salaryRange.junior && (
                      <p>Junior: Rs {recommendation.details.salaryRange.junior.toLocaleString()}</p>
                    )}
                    {recommendation.details.salaryRange.mid && (
                      <p>Mid-Level: Rs {recommendation.details.salaryRange.mid.toLocaleString()}</p>
                    )}
                    {recommendation.details.salaryRange.senior && (
                      <p>Senior: Rs {recommendation.details.salaryRange.senior.toLocaleString()}</p>
                    )}
                  </div>
                </div>
              )}
              {recommendation.details.requiredSkills && (
                <div className="mb-3">
                  <h5 className="text-sm font-semibold text-gray-700 mb-1">Required Skills</h5>
                  <div className="flex flex-wrap gap-2">
                    {recommendation.details.requiredSkills.map((skill, idx) => (
                      <span key={idx} className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                        {typeof skill === 'string' ? skill : skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Feedback Section */}
      <div className="border-t pt-4 mt-4">
        <h4 className="font-semibold text-gray-700 mb-3">Was this helpful?</h4>
        
        {!feedbackSubmitted ? (
          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-600 block mb-2">Rating</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setFeedbackRating(star)}
                    className={`p-1 transition-colors ${
                      star <= feedbackRating ? 'text-yellow-400' : 'text-gray-300'
                    }`}
                  >
                    <Star className="w-5 h-5 fill-current" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-600 block mb-2">Comments (optional)</label>
              <textarea
                value={feedbackComments}
                onChange={(e) => setFeedbackComments(e.target.value)}
                placeholder="Tell us why this recommendation is helpful or not..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="2"
              />
            </div>

            <button
              onClick={handleSubmitFeedback}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-semibold transition-colors"
            >
              Submit Feedback
            </button>
          </div>
        ) : (
          <div className="bg-green-100 text-green-800 p-3 rounded-md text-sm">
            ✓ Thank you for your feedback! This helps us improve recommendations.
          </div>
        )}
      </div>
    </div>
  );
};

export default RecommendationCard;
