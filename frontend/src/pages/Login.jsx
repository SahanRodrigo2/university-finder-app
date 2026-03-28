import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import apiClient from '../utils/apiClient';
import { loginSuccess, loginFailure } from '../store/authSlice';
import {
  GraduationCap,
  Bot,
  Target,
  FileText,
  Star,
  Loader2,
  AlertCircle,
} from 'lucide-react';

const features = [
  { icon: GraduationCap, title: 'University Discovery', desc: '50+ universities matched to your Z-score' },
  { icon: Bot, title: 'AI Career Guidance', desc: 'Personalized recommendations for your profile' },
  { icon: Target, title: 'Expert Mentors', desc: 'Connect with industry professionals 1-on-1' },
  { icon: FileText, title: 'CV Generator', desc: 'Professional CVs built in under 5 minutes' },
];

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await apiClient.post('/auth/login', { email, password });
      const { data } = response.data;

      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      localStorage.setItem('user', JSON.stringify(data.user));

      dispatch(loginSuccess({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        user: data.user,
      }));

      setTimeout(() => navigate('/dashboard'), 100);
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed';
      setError(message);
      dispatch(loginFailure(message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* LEFT PANEL — Hero */}
      <div className="hidden lg:flex lg:flex-1 lg:max-w-[50%] lg:min-w-[520px] flex-col justify-between p-14 relative overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1400&q=85')" }}>
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-gray-800/70 to-gray-900/95" />
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/15 rounded-full blur-3xl" />

        {/* Top: Brand */}
        <div className="relative z-10">
          <div className="flex items-center gap-2.5 mb-2.5">
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-secondary" />
            </div>
            <span className="text-xl font-extrabold text-white tracking-tight">
              Uni<span className="text-primary">Finder</span>
            </span>
          </div>
          <p className="text-white/50 text-sm tracking-wide">Sri Lanka's #1 University &amp; Career Platform</p>
        </div>

        {/* Middle: Headline + Features */}
        <div className="relative z-10 flex-1 flex flex-col justify-center py-12">
          <h2 className="text-3xl xl:text-4xl font-extrabold text-white leading-tight mb-2.5">
            Your perfect future<br />starts <span className="text-primary">right here.</span>
          </h2>
          <p className="text-white/60 text-base mb-9 leading-relaxed">
            Explore universities, discover careers, and connect with mentors — all in one place.
          </p>

          <div className="flex flex-col gap-4">
            {features.map((f, i) => (
              <div key={i} className="flex gap-3 items-start">
                <div className="w-9 h-9 bg-primary/20 border border-primary/35 rounded-lg flex items-center justify-center flex-shrink-0">
                  <f.icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="text-white font-bold text-sm">{f.title}</div>
                  <div className="text-white/50 text-xs mt-0.5">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="mt-9 bg-white/5 border border-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-white/75 text-sm italic leading-relaxed">
              "UniFinder helped me discover the perfect engineering programme — I'm now at University of Moratuwa!"
            </p>
            <div className="flex items-center gap-2 mt-2.5">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-xs font-bold text-white">A</div>
              <div>
                <div className="text-white text-xs font-semibold">Amal Perera</div>
                <div className="flex gap-0.5 text-primary">
                  {[1,2,3,4,5].map(n => <Star key={n} className="w-3 h-3 fill-primary" />)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: Stats */}
        <div className="relative z-10 border-t border-white/10 pt-5 flex gap-9">
          {[
            { value: '5K+', label: 'Students' },
            { value: '50+', label: 'Universities' },
            { value: '200+', label: 'Careers listed' },
          ].map((s, i) => (
            <div key={i}>
              <div className="text-xl font-extrabold text-primary">{s.value}</div>
              <div className="text-xs text-white/45 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT PANEL — Form */}
      <div className="flex-1 flex flex-col justify-center items-center px-6 sm:px-10 py-12 bg-gradient-to-br from-gray-100 to-white overflow-y-auto">
        <div className="max-w-md w-full">
          {/* Mobile brand */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
              <GraduationCap className="w-4 h-4 text-primary" />
            </div>
            <span className="text-lg font-extrabold text-secondary">Uni<span className="text-primary">Finder</span></span>
          </div>

          <h2 className="text-2xl font-extrabold text-gray-900 mb-1.5">Welcome back</h2>
          <p className="text-gray-500 text-base mb-7">Sign in to continue your journey</p>

          <form onSubmit={handleSubmit}>
            {error && (
              <div className="flex items-center gap-2 p-3 mb-5 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg" role="alert">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}

            <div className="mb-4">
              <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-1.5">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-base text-gray-900 bg-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="password" className="block text-sm font-semibold text-gray-900 mb-1.5">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-base text-gray-900 bg-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 mt-2 bg-primary text-secondary font-bold text-base rounded-lg hover:bg-primary-dark hover:shadow-primary disabled:opacity-60 disabled:cursor-not-allowed transition-all"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : 'Sign In'}
            </button>

            <p className="text-center mt-6 text-sm text-gray-500">
              Don't have an account?{' '}
              <Link to="/register" className="text-primary font-bold hover:text-primary-dark transition-colors">
                Create one free
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
