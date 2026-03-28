import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Briefcase } from 'lucide-react';


const CARDS = [
  {
    icon: <BookOpen className="w-9 h-9 text-amber-600" />,
    title: 'University Recommendations',
    description:
      'Find universities and degree programs matched to your academic stream, Z-score, and district preference.',
    path: '/recommendations/universities',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    btn: 'bg-amber-500 hover:bg-amber-600',
  },
  {
    icon: <Briefcase className="w-9 h-9 text-indigo-600" />,
    title: 'Career Recommendations',
    description:
      'Discover career paths that match your stream, skills, and interests.',
    path: '/recommendations/careers',
    bg: 'bg-indigo-50',
    border: 'border-indigo-200',
    btn: 'bg-indigo-600 hover:bg-indigo-700',
  },
];

const Recommendations = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back */}
        <button
          onClick={() => navigate('/dashboard')}
          className="mb-6 flex items-center gap-2 text-amber-600 hover:text-amber-800 font-semibold transition-colors"
        >
          &#8592; Back to Dashboard
        </button>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Recommendations</h1>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 max-w-2xl">
          {CARDS.map((card) => (
            <div
              key={card.path}
              className={`rounded-2xl border ${card.border} ${card.bg} p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow`}
            >
              <div>
                <div className="mb-4">{card.icon}</div>
                <h2 className="text-lg font-bold text-gray-800 mb-2">{card.title}</h2>
                <p className="text-sm text-gray-600 mb-6">{card.description}</p>
              </div>
              <button
                onClick={() => navigate(card.path)}
                className={`w-full ${card.btn} text-white py-2.5 rounded-xl font-semibold transition-colors`}
              >
                View Recommendations
              </button>
            </div>
          ))}
        </div>


      </div>
    </div>
  );
};

export default Recommendations;
