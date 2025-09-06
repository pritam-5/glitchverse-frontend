import React, { useState, useEffect } from 'react';
import { Heart, MessageCircle, Share2, Clock, Image } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import CreatePost from './CreatePost';

interface Post {
  id: string;
  username: string;
  content: string;
  image?: string;
  type: 'code' | 'meme' | 'text';
  reactions: {
    fire: number;
    brain: number;
    glitch: number;
    skull: number;
  };
  userReaction?: 'fire' | 'brain' | 'glitch' | 'skull' | null;
  comments: Array<{
    id: string;
    username: string;
    text: string;
    timestamp: Date;
  }>;
  timestamp: Date;
  expiresAt: Date;
}

interface FeedProps {
  username: string;
}

const Feed = ({ username }: FeedProps) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [commentText, setCommentText] = useState<{ [key: string]: string }>({});
  const { toast } = useToast();

  const fakeUsers = [
    'CodeWizard99', 'DebugMaster', 'NullPointer', 'InfiniteLoop', 'StackOverflowHero',
    'GitCommitPusher', 'ReactNinja', 'JSGuru', 'PythonSnake', 'RustyCoder',
    'GoFastDev', 'SwiftCoder', 'JavaByte', 'CSSMagician', 'HTMLHacker'
  ];

  const generateFakeUsers = () =>
    fakeUsers[Math.floor(Math.random() * fakeUsers.length)];

  const techComedyPosts = [
    {
      content: "When you spend 6 hours debugging and the solution is removing a single semicolon",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      type: 'meme' as const
    },
    {
      content: "// TODO: Fix this later\n// Written 3 years ago\nconst hackyFunction = () => {\n  // I have no idea why this works but it does\n  return Math.random() > 0.5 ? 'yes' : 'no';\n};",
      type: 'code' as const
    },
    {
      content: "Me: 'This will be a quick 5-minute fix'\n*8 hours later*\nMe: 'I have rewritten the entire codebase and questioned my life choices'",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop",
      type: 'meme' as const
    },
    {
      content: "const productivity = coffee.length * energy.level;\nif (productivity < 1) {\n  console.log('Time for more coffee!');\n  coffee.refill();\n}",
      type: 'code' as const
    },
    {
      content: "When someone asks me to explain my code:\n'It's not a bug, it's a feature!'",
      image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop",
      type: 'meme' as const
    },
    {
      content: "Debugging is like being a detective in a crime movie where you are also the murderer.",
      type: 'text' as const
    },
    {
      content: "function procrastinate() {\n  setTimeout(() => {\n    console.log('I should really start that project...');\n    procrastinate();\n  }, 86400000); // 24 hours\n}",
      type: 'code' as const
    },
    {
      content: "My code at 2 AM vs My code at 2 PM",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
      type: 'meme' as const
    }
  ];

  const generateTechComedyPosts = () =>
    techComedyPosts.map((post, index) => ({
      id: `fake-${Date.now()}-${index}`,
      username: generateFakeUsers(),
      content: post.content,
      image: post.image,
      type: post.type,
      reactions: {
        fire: Math.floor(Math.random() * 50) + 5,
        brain: Math.floor(Math.random() * 30) + 2,
        glitch: Math.floor(Math.random() * 20) + 1,
        skull: Math.floor(Math.random() * 15) + 1
      },
      userReaction: null,
      comments: [],
      timestamp: new Date(),
      expiresAt: new Date(Date.now() + (36 - Math.random() * 6) * 60 * 60 * 1000)
    }));

  useEffect(() => {
    // Generate 30 posts first
    const initialFakePosts = generateTechComedyPosts();
    setPosts(initialFakePosts);

    let postQueue = [...generateTechComedyPosts()]; // next queue batch

    const interval = setInterval(() => {
      if (postQueue.length === 0) {
        postQueue = generateTechComedyPosts();
      }

      const newPost = postQueue.shift();
      if (newPost) {
        setPosts(prev => [newPost, ...prev].slice(0, 20));
      }
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const handleReaction = (postId: string, reactionType: 'fire' | 'brain' | 'glitch' | 'skull') => {
    setPosts(prev =>
      prev.map(post => {
        if (post.id === postId) {
          const newReactions = { ...post.reactions };
          if (post.userReaction) {
            newReactions[post.userReaction]--;
          }
          if (post.userReaction !== reactionType) {
            newReactions[reactionType]++;
            return { ...post, reactions: newReactions, userReaction: reactionType };
          } else {
            return { ...post, reactions: newReactions, userReaction: null };
          }
        }
        return post;
      })
    );
  };

  const handleComment = (postId: string) => {
    const text = commentText[postId]?.trim();
    if (!text) return;

    const newComment = {
      id: Date.now().toString(),
      username,
      text,
      timestamp: new Date()
    };

    setPosts(prev =>
      prev.map(post =>
        post.id === postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post
      )
    );

    setCommentText(prev => ({ ...prev, [postId]: '' }));

    toast({
      title: "Comment Added",
      description: "Your comment has been posted!",
    });
  };

  const getTimeRemaining = (expiresAt: Date) => {
    const now = new Date();
    const timeLeft = expiresAt.getTime() - now.getTime();
    const hoursLeft = Math.floor(timeLeft / (1000 * 60 * 60));
    return Math.max(0, hoursLeft);
  };

  const getReactionEmoji = (type: string) => {
    switch (type) {
      case 'fire': return '🔥';
      case 'brain': return '🧠';
      case 'glitch': return '👾';
      case 'skull': return '💀';
      default: return '🔥';
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent font-mono">
          &gt; GLITCH_FEED_
        </h2>
        <p className="text-gray-400 font-mono text-sm mt-2">Share code, memes, and hacker wisdom • Live updates every 15s</p>
      </div>

      <CreatePost username={username} onPostCreated={(newPost) => setPosts(prev => [newPost, ...prev])} />

      <div className="space-y-6 mt-8">
        {posts.map(post => (
          <div key={post.id} className="bg-black/60 backdrop-blur-lg border border-purple-500/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-mono text-xs font-bold">{post.username.slice(0, 2).toUpperCase()}</span>
                </div>
                <div>
                  <p className="text-cyan-400 font-mono font-semibold">{post.username}</p>
                  <p className="text-gray-500 text-xs font-mono">{post.timestamp.toLocaleTimeString()} • {getTimeRemaining(post.expiresAt)}h left</p>
                </div>
              </div>
            </div>

            <div className="mb-4">
              {post.type === 'code' ? (
                <pre className="bg-gray-900/50 p-4 rounded-lg text-green-400 font-mono text-sm overflow-x-auto">
                  <code>{post.content}</code>
                </pre>
              ) : (
                <p className="text-gray-300 font-mono whitespace-pre-wrap">{post.content}</p>
              )}

              {post.image && (
                <div className="mt-4">
                  <img src={post.image} alt="Post content" className="w-full max-w-md rounded-lg" />
                </div>
              )}
            </div>

            <div className="flex items-center space-x-4 mb-4">
              {Object.entries(post.reactions).map(([type, count]) => (
                <button
                  key={type}
                  onClick={() => handleReaction(post.id, type as any)}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm ${
                    post.userReaction === type
                      ? 'bg-purple-600/30'
                      : 'bg-gray-800/50'
                  }`}
                >
                  <span>{getReactionEmoji(type)}</span>
                  <span className="text-gray-300">{count}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feed;
