import { GraduationCap, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary text-gray-400 border-t border-gray-700">
      <div className="max-w-container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-secondary" />
              </div>
              <span className="text-lg font-extrabold text-white tracking-tight">
                Uni<span className="text-primary">Finder</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              Sri Lanka's AI-powered university and career guidance platform. Discover universities, connect with mentors, and build your future.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/universities" className="hover:text-primary transition-colors">Universities</a></li>
              <li><a href="/careers" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="/mentors" className="hover:text-primary transition-colors">Mentors</a></li>
              <li><a href="/cv-generator" className="hover:text-primary transition-colors">CV Generator</a></li>
            </ul>
          </div>

          {/* AI Tools */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">AI Tools</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/chat/career" className="hover:text-primary transition-colors">Career Chatbot</a></li>
              <li><a href="/chat/interview" className="hover:text-primary transition-colors">Interview Prep</a></li>
              <li><a href="/chat/university" className="hover:text-primary transition-colors">University Helper</a></li>
              <li><a href="/recommendations" className="hover:text-primary transition-colors">Recommendations</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs">
            © {new Date().getFullYear()} UniFinder. All rights reserved.
          </p>
          <p className="text-xs flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> for Sri Lankan students
          </p>
        </div>
      </div>
    </footer>
  );
}
