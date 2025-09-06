
import React, { useState, useEffect } from 'react';
import { Trophy, Code, Zap, Calendar, Target } from 'lucide-react';

interface ProfileProps {
  username: string;
}

interface UserStats {
  postsCreated: number;
  reactionsGiven: number;
  battlesAttempted: number;
  battlesSolved: number;
  badges: string[];
  joinedDate: string;
  currentStreak: number;
}

const Profile = ({ username }: ProfileProps) => {
  const [stats, setStats] = useState<UserStats | null>(null);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);

  useEffect(() => {
    // Mock user stats
    const mockStats: UserStats = {
      postsCreated: 12,
      reactionsGiven: 89,
      battlesAttempted: 15,
      battlesSolved: 8,
      badges: ['Array Ace', 'Hash Master', 'Tree Explorer'],
      joinedDate: '2 weeks ago',
      currentStreak: 5
    };

    const mockActivity = [
      { type: 'battle', action: 'Solved "Two Sum"', time: '2 hours ago', points: 50 },
      { type: 'post', action: 'Posted code snippet', time: '4 hours ago', points: 10 },
      { type: 'reaction', action: 'Reacted to 3 posts', time: '6 hours ago', points: 3 },
      { type: 'battle', action: 'Attempted "Binary Tree Traversal"', time: '1 day ago', points: 5 },
      { type: 'badge', action: 'Earned "Array Ace" badge', time: '2 days ago', points: 100 }
    ];

    setTimeout(() => {
      setStats(mockStats);
      setRecentActivity(mockActivity);
    }, 500);
  }, [username]);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'battle': return <Zap className="text-yellow-400" size={16} />;
      case 'post': return <Code className="text-blue-400" size={16} />;
      case 'reaction': return <span className="text-red-400">🔥</span>;
      case 'badge': return <Trophy className="text-yellow-400" size={16} />;
      default: return <Target className="text-gray-400" size={16} />;
    }
  };

  if (!stats) {
    return (
      <div className="max-w-4xl mx-auto p-6 flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">⚡</div>
          <p className="text-cyan-400 font-mono">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent font-mono">
          &gt; PROFILE.{username}_
        </h2>
        <p className="text-gray-400 font-mono text-sm mt-2">Your hacker journey stats</p>
      </div>

      {/* Profile Header */}
      <div className="bg-black/60 backdrop-blur-lg border border-purple-500/30 rounded-xl p-6">
        <div className="flex items-center space-x-6 mb-6">
          <div className="w-20 h-20 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full flex items-center justify-center">
            <span className="text-black font-mono text-2xl font-bold">
              {username.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-cyan-400 font-mono">{username}</h1>
            <p className="text-gray-400 font-mono text-sm">Joined {stats.joinedDate}</p>
            <div className="flex items-center space-x-2 mt-2">
              <span className="text-orange-400 font-mono text-sm">🔥 {stats.currentStreak} day streak</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700/50 text-center">
            <div className="text-2xl font-bold text-cyan-400 font-mono">{stats.postsCreated}</div>
            <div className="text-gray-400 font-mono text-sm">Posts</div>
          </div>
          <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700/50 text-center">
            <div className="text-2xl font-bold text-purple-400 font-mono">{stats.reactionsGiven}</div>
            <div className="text-gray-400 font-mono text-sm">Reactions</div>
          </div>
          <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700/50 text-center">
            <div className="text-2xl font-bold text-yellow-400 font-mono">{stats.battlesSolved}</div>
            <div className="text-gray-400 font-mono text-sm">Battles Won</div>
          </div>
          <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700/50 text-center">
            <div className="text-2xl font-bold text-green-400 font-mono">{stats.badges.length}</div>
            <div className="text-gray-400 font-mono text-sm">Badges</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Badges */}
        <div className="bg-black/60 backdrop-blur-lg border border-purple-500/30 rounded-xl p-6">
          <h3 className="text-xl font-bold text-cyan-400 font-mono mb-4 flex items-center">
            <Trophy className="mr-2" size={20} />
            Earned Badges
          </h3>
          <div className="space-y-3">
            {stats.badges.map((badge, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 p-3 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-400/30 rounded-lg"
              >
                <Trophy className="text-yellow-400" size={20} />
                <div>
                  <div className="text-yellow-400 font-mono font-semibold">{badge}</div>
                  <div className="text-gray-400 font-mono text-xs">Earned by solving challenges</div>
                </div>
              </div>
            ))}
            {stats.badges.length === 0 && (
              <p className="text-gray-500 font-mono text-sm text-center py-4">
                No badges yet. Start solving battles to earn your first badge!
              </p>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-black/60 backdrop-blur-lg border border-purple-500/30 rounded-xl p-6">
          <h3 className="text-xl font-bold text-cyan-400 font-mono mb-4 flex items-center">
            <Calendar className="mr-2" size={20} />
            Recent Activity
          </h3>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 p-3 bg-gray-900/30 border border-gray-700/30 rounded-lg"
              >
                {getActivityIcon(activity.type)}
                <div className="flex-1">
                  <div className="text-gray-300 font-mono text-sm">{activity.action}</div>
                  <div className="text-gray-500 font-mono text-xs">{activity.time}</div>
                </div>
                <div className="text-cyan-400 font-mono text-sm">+{activity.points}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Battle Performance */}
      <div className="bg-black/60 backdrop-blur-lg border border-purple-500/30 rounded-xl p-6">
        <h3 className="text-xl font-bold text-cyan-400 font-mono mb-4">Battle Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400 font-mono">{stats.battlesAttempted}</div>
            <div className="text-gray-400 font-mono text-sm">Battles Attempted</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400 font-mono">{stats.battlesSolved}</div>
            <div className="text-gray-400 font-mono text-sm">Battles Solved</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400 font-mono">
              {Math.round((stats.battlesSolved / stats.battlesAttempted) * 100)}%
            </div>
            <div className="text-gray-400 font-mono text-sm">Success Rate</div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 font-mono text-sm">Progress to next badge</span>
            <span className="text-cyan-400 font-mono text-sm">8/10 battles</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-gradient-to-r from-purple-600 to-cyan-600 h-2 rounded-full" style={{ width: '80%' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
