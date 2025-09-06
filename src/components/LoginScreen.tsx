
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from "@/hooks/use-toast";

interface LoginScreenProps {
  onLogin: (username: string) => void;
}

const LoginScreen = ({ onLogin }: LoginScreenProps) => {
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      toast({
        title: "Invalid Username",
        description: "Please enter a valid username",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call for now
      await new Promise(resolve => setTimeout(resolve, 1000));
      onLogin(username.trim());
      toast({
        title: "Welcome to GlitchVerse",
        description: `Welcome ${username}! Ready to hack the matrix?`,
      });
    } catch (error) {
      toast({
        title: "Connection Failed",
        description: "Unable to connect to the mainframe. Try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 opacity-50">
        <div className="w-full h-full bg-purple-500/10 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.1),transparent_70%)]"></div>
      </div>
      
      <div className="relative max-w-md w-full">
        <div className="bg-black/80 backdrop-blur-lg border border-purple-500/30 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              GlitchVerse
            </h1>
            <p className="text-gray-300 font-mono text-sm">
              Enter the Hacker's Arena
            </p>
            <div className="mt-4 text-xs text-cyan-400 font-mono">
              &gt; Anonymous • Ephemeral • Elite
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-cyan-400 text-sm font-mono mb-2">
                Choose Your Handle:
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="CodeNinja42"
                className="w-full px-4 py-3 bg-gray-900/70 border border-purple-500/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 font-mono transition-all duration-200"
                maxLength={20}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 font-mono disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <span className="animate-spin mr-2">⚡</span>
                  Hacking In...
                </span>
              ) : (
                'Enter The Matrix'
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-gray-400 font-mono">
            <p>No email • No passwords • Pure code</p>
            <p className="mt-1 text-cyan-400">Posts expire in 36 hours</p>
          </div>

          <div className="mt-6 pt-4 border-t border-purple-500/30">
            <Link 
              to="/tech-news"
              className="block w-full text-center py-2 px-4 bg-gray-800/50 hover:bg-gray-700/50 border border-gray-600/50 rounded-lg text-gray-300 hover:text-cyan-400 font-mono text-sm transition-all duration-200"
            >
              📡 Browse Tech News (No Login Required)
            </Link>
          </div>
        </div>

        <div className="mt-4 text-center text-xs text-gray-500 font-mono">
          v1.0.0 | Built for Hackers by Hackers
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
