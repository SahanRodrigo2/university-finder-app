import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  User,
  Building2,
  Briefcase,
  Target,
  Award,
  FileText,
  Users,
  MessageSquare,
  Mic,
  Trophy,
  GraduationCap,
  CalendarDays,
  Bot,
  Sparkles,
  Globe,
  ArrowRight,
  ChevronRight,
  Zap,
} from 'lucide-react';

const menuItems = [
  { title: 'My Profile', description: 'View and edit your student profile', icon: User, path: '/student-profile', tag: null },
  { title: 'Find Universities', description: 'Discover universities matching your profile', icon: Building2, path: '/universities', tag: null },
  { title: 'Explore Careers', description: 'Browse career pathways and requirements', icon: Briefcase, path: '/careers', tag: null },
  { title: 'My Recommendations', description: 'Universities and careers matched to you', icon: Target, path: '/recommendations', tag: 'New' },
  { title: 'Certifications', description: 'Discover certification courses for your career', icon: Award, path: '/certifications', tag: null },
  { title: 'CV Generator', description: 'Create professional CVs instantly', icon: FileText, path: '/cv-generator', tag: 'New' },
  { title: 'Find Mentors', description: 'Connect with career mentors and book sessions', icon: Users, path: '/mentors', tag: null },
  { title: 'Career Chatbot', description: 'Get AI-powered career guidance', icon: MessageSquare, path: '/chat/career', tag: 'AI' },
  { title: 'Interview Prep', description: 'Practice with AI interview coach', icon: Mic, path: '/chat/interview', tag: 'AI' },
  { title: 'Job Interview AI', description: 'Prepare for specific job interviews', icon: Trophy, path: '/chat/job-interview', tag: 'AI' },
  { title: 'University Helper', description: 'Get help with university applications', icon: GraduationCap, path: '/chat/university', tag: null },
  { title: 'My Sessions', description: 'View your mentorship session history', icon: CalendarDays, path: '/sessions', tag: null },
];

const stats = [
  { icon: GraduationCap, number: '500+', label: 'Universities Available' },
  { icon: Briefcase, number: '200+', label: 'Career Paths' },
  { icon: Users, number: '12+', label: 'Expert Mentors' },
  { icon: Trophy, number: '100%', label: 'Free Service' },
];

const features = [
  { icon: Bot, title: 'AI-Powered Matching', desc: 'Get personalized university and career recommendations tailored to your profile and goals.' },
  { icon: Target, title: 'Expert Mentorship', desc: 'Connect with industry professionals and academics who guide your educational journey.' },
  { icon: FileText, title: 'CV Generator', desc: 'Create professional, ATS-optimized CVs in minutes with our smart CV builder.' },
  { icon: Mic, title: 'Interview Practice', desc: 'Sharpen your interview skills with AI-powered mock interviews and instant feedback.' },
  { icon: Award, title: 'Certifications', desc: 'Discover the right certifications to advance your career and stand out to employers.' },
  { icon: Globe, title: 'Global Reach', desc: 'Explore universities and career opportunities across Sri Lanka and internationally.' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const firstName = user?.firstName || 'Student';

  return (
    <div className="font-sans">
      {/* ===== HERO ===== */}
      <section className="relative min-h-[88vh] flex flex-col items-start justify-center overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1920&q=80')" }}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 px-8 md:px-20 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/40 text-primary px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide mb-6">
            <Sparkles className="w-4 h-4" />
            AI-Powered Education Platform
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-5 uppercase tracking-tight">
            The Best Platform For<br />
            <span className="text-primary">University</span> &amp; Career
          </h1>
          <p className="text-white/75 text-base md:text-lg leading-relaxed mb-8 max-w-lg">
            Discover universities, connect with mentors, build your CV, and prepare
            for interviews — all free, all powered by AI.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate('/universities')}
              className="flex items-center gap-2 px-7 py-3.5 bg-primary text-secondary font-bold rounded-lg hover:bg-primary-dark hover:shadow-primary transition-all duration-200 text-base"
            >
              Find Universities
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('/mentors')}
              className="flex items-center gap-2 px-7 py-3.5 bg-transparent border-2 border-white/50 text-white font-bold rounded-lg hover:bg-white/10 transition-all duration-200 text-base"
            >
              Meet Mentors
            </button>
          </div>
        </div>

        {/* Bottom highlight cards */}
        <div className="absolute bottom-0 left-0 right-0 grid grid-cols-1 md:grid-cols-3 z-10">
          {[
            { icon: Target, title: 'Expert Mentors', sub: 'Book a session', path: '/mentors' },
            { icon: GraduationCap, title: 'Universities', sub: 'Explore matches', path: '/universities' },
            { icon: Zap, title: 'AI Tools', sub: 'CV, Interview & Chatbot', path: '/cv-generator' },
          ].map((c, i) => (
            <button
              key={i}
              onClick={() => navigate(c.path)}
              className="flex items-center gap-4 px-7 py-6 bg-black/80 backdrop-blur border-r border-white/10 last:border-r-0 cursor-pointer hover:bg-primary/90 group transition-all duration-200 border-none"
            >
              <c.icon className="w-8 h-8 text-primary group-hover:text-secondary flex-shrink-0 transition-colors" />
              <div className="text-left">
                <div className="text-white font-extrabold text-sm uppercase tracking-wide group-hover:text-secondary transition-colors">{c.title}</div>
                <div className="text-primary text-xs font-semibold group-hover:text-secondary/70 transition-colors flex items-center gap-1">
                  {c.sub} <ChevronRight className="w-3 h-3" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="bg-secondary py-14 px-6">
        <div className="max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={i} className="text-center py-6 border-r border-white/15 last:border-r-0">
              <s.icon className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-3xl md:text-4xl font-black text-white leading-none mb-1">{s.number}</div>
              <div className="text-sm text-white/60 font-medium tracking-wide">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="text-center text-3xl font-black text-gray-900 mb-3">Everything You Need to Succeed</h2>
          <p className="text-center text-gray-500 mb-12 text-base">Powerful tools and resources to guide your academic and professional journey</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="text-center p-8 bg-white border border-gray-200 rounded-2xl hover:border-primary hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer group">
                <div className="w-16 h-16 rounded-2xl bg-primary-light flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors">
                  <f.icon className="w-7 h-7 text-primary-dark group-hover:text-secondary transition-colors" />
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TOOLS GRID ===== */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="text-center text-3xl font-black text-gray-900 mb-3">Your Learning Tools</h2>
          <p className="text-center text-gray-500 mb-10 text-base">Jump straight into what you need</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {menuItems.map((item, i) => (
              <button
                key={i}
                onClick={() => navigate(item.path)}
                className="relative bg-white border border-gray-200 rounded-xl p-6 text-left cursor-pointer hover:border-primary hover:shadow-md hover:-translate-y-1 transition-all duration-200 group"
              >
                {item.tag && (
                  <span className={`absolute top-3 right-3 text-xs font-bold px-2.5 py-0.5 rounded-full
                    ${item.tag === 'AI' ? 'bg-blue-50 text-blue-700' : 'bg-green-50 text-green-700'}`}>
                    {item.tag}
                  </span>
                )}
                <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center mb-3 group-hover:bg-primary transition-colors">
                  <item.icon className="w-5 h-5 text-primary-dark group-hover:text-secondary transition-colors" />
                </div>
                <div className="font-bold text-sm text-gray-900 mb-1">{item.title}</div>
                <div className="text-xs text-gray-500 leading-relaxed">{item.description}</div>
                <div className="mt-3 text-sm font-semibold text-primary-dark flex items-center gap-1 group-hover:gap-2 transition-all">
                  Open <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
