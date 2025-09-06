
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Code, Zap, User, LogOut, Newspaper } from 'lucide-react';

interface MainLayoutProps {
  children: React.ReactNode;
  username: string;
  onLogout: () => void;
}

const MainLayout = ({ children, username, onLogout }: MainLayoutProps) => {
  const location = useLocation();

  const navItems = [
    { path: '/feed', icon: Code, label: 'Feed' },
    { path: '/battles', icon: Zap, label: 'Battles' },
    { path: '/tech-news', icon: Newspaper, label: 'Tech News' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="absolute inset-0 opacity-50">
        <div className="w-full h-full bg-purple-500/10 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.1),transparent_70%)]"></div>
      </div>
      
      {/* Header */}
      <header className="relative bg-black/50 backdrop-blur-lg border-b border-purple-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                GlitchVerse
              </h1>
              <span className="text-cyan-400 font-mono text-sm">
                &gt; {username}
              </span>
            </div>

            <nav className="flex items-center space-x-6">
              {navItems.map(({ path, icon: Icon, label }) => (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-mono text-sm transition-all duration-200 ${
                    location.pathname === path
                      ? 'bg-purple-600/30 text-cyan-400 border border-cyan-400/50'
                      : 'text-gray-300 hover:text-cyan-400 hover:bg-purple-500/20'
                  }`}
                >
                  <Icon size={16} />
                  <span>{label}</span>
                </Link>
              ))}
              
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg font-mono text-sm text-red-400 hover:text-red-300 hover:bg-red-500/20 transition-all duration-200"
              >
                <LogOut size={16} />
                <span>Exit</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
