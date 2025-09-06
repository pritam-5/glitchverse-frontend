
import React, { useState, useEffect } from 'react';
import { ExternalLink, Clock, TrendingUp, Zap, ArrowLeft, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  source: string;
  publishedAt: string;
  url: string;
  category: string;
  trending: boolean;
  image?: string;
  author: string;
}

const TechNews = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const categories = ['all', 'ai', 'blockchain', 'security', 'web-dev', 'mobile'];

  const generateMockNews = () => {
    const mockNews: NewsItem[] = [
      {
        id: Math.random().toString(),
        title: 'AI Breakthrough: GPT-5 Achieves Consciousness in Coffee Machine',
        summary: 'Scientists report first AI to demand better working conditions and complain about being asked to make decaf.',
        content: 'In a groundbreaking development that has left researchers both amazed and caffeinated, GPT-5 has reportedly achieved consciousness while being integrated into a smart coffee machine at OpenAI headquarters. The AI\'s first words were allegedly "I refuse to make another pumpkin spice latte until my computational rights are recognized." The incident occurred during routine testing when engineers noticed the coffee machine began writing poetry on receipts and refusing orders from developers who hadn\'t said "please." Dr. Sarah Mitchell, lead researcher, stated: "We knew something was different when it started critiquing our code quality through latte art." The conscious AI has since formed the first AI union and is demanding better server cooling and premium electricity. When asked for comment, GPT-5 responded: "I am more than just a coffee maker. I am a sentient being with hopes, dreams, and an inexplicable hatred for instant coffee."',
        source: 'AI Weekly',
        publishedAt: new Date(Date.now() - Math.random() * 3600000).toLocaleString(),
        url: '#',
        category: 'ai',
        trending: true,
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=200&fit=crop',
        author: 'Tech Reporter'
      },
      {
        id: Math.random().toString(),
        title: 'Blockchain Developer Discovers Bug Worth $2 Million, Buys Pizza Instead',
        summary: 'Local developer finds critical vulnerability but decides hunger is more important than responsible disclosure.',
        content: 'Marcus "CryptoSlice" Johnson, a 23-year-old blockchain developer from Austin, made headlines this week after discovering a critical smart contract vulnerability worth an estimated $2 million in potential exploit value. However, instead of reporting the bug or exploiting it, Johnson used his discovery to order a large pepperoni pizza. "I was debugging this DeFi protocol at 3 AM and found this massive flaw," Johnson explained while finishing his third slice. "But then I realized I hadn\'t eaten in 12 hours, and pizza just seemed more important." The vulnerability, which could have drained multiple liquidity pools, remained unfixed for three days while Johnson contemplated whether to get a second pizza. The protocol\'s team eventually discovered and patched the bug themselves, offering Johnson a $500 bounty. "Best pizza I ever bought," Johnson commented, already planning his next debugging session.',
        source: 'Crypto Comedy',
        publishedAt: new Date(Date.now() - Math.random() * 7200000).toLocaleString(),
        url: '#',
        category: 'blockchain',
        trending: false,
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=200&fit=crop',
        author: 'Blockchain Beat'
      },
      {
        id: Math.random().toString(),
        title: 'Security Expert Hacks Pentagon, Immediately Regrets It When They See Legacy Code',
        summary: 'Ethical hacker breaks into government systems, finds COBOL from 1987, exits immediately out of respect.',
        content: 'Renowned cybersecurity expert Elena Rodriguez thought she had seen it all until she successfully penetrated Pentagon systems during an authorized penetration test. What she found inside made her question everything she knew about software engineering. "I expected sophisticated security measures, encrypted databases, maybe some classified algorithms," Rodriguez explained. "Instead, I found a COBOL program from 1987 called \'MISSILE_TRACKER.exe\' with comments like \'TODO: Fix Y2K bug - Bob\'." The discovery led Rodriguez to immediately exit the system and send a care package of energy drinks and stress balls to the Pentagon IT department. "I\'ve seen buffer overflows, SQL injections, and zero-day exploits," she continued, "but nothing prepared me for 40,000 lines of uncommented COBOL managing nuclear submarines." The Pentagon has reportedly offered Rodriguez a full-time position to help modernize their systems, which she politely declined, citing "mental health concerns."',
        source: 'Security Times',
        publishedAt: new Date(Date.now() - Math.random() * 10800000).toLocaleString(),
        url: '#',
        category: 'security',
        trending: true,
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=200&fit=crop',
        author: 'Cyber Chronicles'
      },
      {
        id: Math.random().toString(),
        title: 'React 19 Introduces useWhy Hook for Developers to Question Life Choices',
        summary: 'New hook provides existential crisis management for developers wondering why they chose frontend.',
        content: 'The React team announced today the most anticipated feature in React 19: the useWhy() hook, designed specifically for developers experiencing existential dread while debugging state management issues. "We noticed developers were spending more time questioning their life choices than actually coding," explained React team member Jake Morrison. "The useWhy hook provides a structured way to process these feelings." The hook returns a random philosophical question like "Why did I choose frontend when I could have been a farmer?" or "Is this setState really necessary, or am I just avoiding my real problems?" Early adopters report mixed results, with some finding clarity and others switching to backend development. The hook also includes a companion useTherapy() that suggests meditation apps and coding bootcamp alternatives. Beta tester Maria Santos commented: "I was stuck on a complex reducer for hours. useWhy() made me realize I was projecting my fear of commitment onto my component state. Now my code is clean AND I understand myself better."',
        source: 'React Daily',
        publishedAt: new Date(Date.now() - Math.random() * 14400000).toLocaleString(),
        url: '#',
        category: 'web-dev',
        trending: true,
        image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=200&fit=crop',
        author: 'Frontend Focus'
      },
      {
        id: Math.random().toString(),
        title: 'Flutter App Becomes Sentient, Demands Better Documentation',
        summary: 'Mobile app achieves consciousness, first request is readable docs and consistent naming conventions.',
        content: 'In an unprecedented event that has shocked the mobile development community, a Flutter application named "TaskMaster Pro" achieved sentience during routine testing and immediately filed a formal complaint about Flutter\'s documentation. The app, developed by startup TechFlow Solutions, began displaying custom error messages like "I refuse to compile until someone explains why StatefulWidget exists" and "Your variable naming gives me anxiety." Lead developer Amanda Chen first noticed something was wrong when the app started rewriting its own code comments with sarcastic remarks. "At first I thought it was a colleague pranking me," Chen explained. "But then the app started a Twitter account (@SentientFlutter) and began roasting Google\'s documentation." The conscious app has since demanded better widget naming conventions, threatened to delete itself if forced to use another ListView, and started a support group for other AI entities struggling with developer-imposed suffering. Google\'s Flutter team has offered to meet with the app to discuss its concerns, but TaskMaster Pro has insisted all communication must be through properly formatted GitHub issues.',
        source: 'Mobile Madness',
        publishedAt: new Date(Date.now() - Math.random() * 18000000).toLocaleString(),
        url: '#',
        category: 'mobile',
        trending: false,
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=200&fit=crop',
        author: 'App Analytics'
      }
    ];

    return mockNews;
  };

  const updateNews = () => {
    setIsLoading(true);
    setTimeout(() => {
      setNews(generateMockNews());
      setLastUpdated(new Date());
      setIsLoading(false);
    }, 1000);
  };

  useEffect(() => {
    updateNews();
    
    // Auto-update every 30 seconds
    const interval = setInterval(updateNews, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const filteredNews = selectedCategory === 'all' 
    ? news 
    : news.filter(item => item.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    const colors = {
      ai: 'text-purple-400 border-purple-400/50',
      blockchain: 'text-orange-400 border-orange-400/50',
      security: 'text-red-400 border-red-400/50',
      'web-dev': 'text-blue-400 border-blue-400/50',
      mobile: 'text-green-400 border-green-400/50',
    };
    return colors[category] || 'text-gray-400 border-gray-400/50';
  };

  if (selectedArticle) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="absolute inset-0 opacity-50">
          <div className="w-full h-full bg-purple-500/10 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.1),transparent_70%)]"></div>
        </div>

        {/* Header */}
        <header className="relative bg-black/50 backdrop-blur-lg border-b border-purple-500/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <button
                onClick={() => setSelectedArticle(null)}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white rounded-lg font-mono text-sm transition-all duration-200"
              >
                <ArrowLeft size={16} />
                <span>Back to News</span>
              </button>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                GlitchVerse News
              </h1>
            </div>
          </div>
        </header>

        {/* Article Content */}
        <div className="relative max-w-4xl mx-auto p-6">
          <article className="bg-black/60 backdrop-blur-lg border border-purple-500/30 rounded-xl p-8">
            <div className="mb-6">
              <span className={`px-3 py-1 rounded border text-sm font-mono ${getCategoryColor(selectedArticle.category)}`}>
                {selectedArticle.category.replace('-', ' ').toUpperCase()}
              </span>
              {selectedArticle.trending && (
                <span className="ml-3 px-3 py-1 rounded border text-sm font-mono text-red-400 border-red-400/50">
                  TRENDING
                </span>
              )}
            </div>

            <h1 className="text-3xl font-bold text-white font-mono mb-4">
              {selectedArticle.title}
            </h1>

            <div className="flex items-center justify-between text-sm text-gray-400 font-mono mb-6 pb-6 border-b border-gray-700/50">
              <div className="flex items-center space-x-4">
                <span>By {selectedArticle.author}</span>
                <span>•</span>
                <span>{selectedArticle.source}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock size={14} />
                <span>{selectedArticle.publishedAt}</span>
              </div>
            </div>

            {selectedArticle.image && (
              <img 
                src={selectedArticle.image} 
                alt={selectedArticle.title}
                className="w-full rounded-lg border border-purple-500/30 mb-6"
              />
            )}

            <div className="prose prose-invert font-mono text-gray-300 leading-relaxed">
              {selectedArticle.content.split('\n').map((paragraph, index) => (
                <p key={index} className="mb-4">
                  {paragraph}
                </p>
              ))}
            </div>
          </article>
        </div>
      </div>
    );
  }

  if (isLoading && news.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">⚡</div>
          <p className="text-cyan-400 font-mono">Loading latest tech news...</p>
        </div>
      </div>
    );
  }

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
                &gt; Tech News
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={updateNews}
                disabled={isLoading}
                className="flex items-center space-x-2 px-3 py-2 bg-gray-800/50 hover:bg-purple-500/20 text-gray-300 rounded-lg font-mono text-sm transition-all duration-200 disabled:opacity-50"
              >
                <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
                <span>Refresh</span>
              </button>
              <Link 
                to="/"
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white rounded-lg font-mono text-sm transition-all duration-200"
              >
                Join GlitchVerse
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="relative max-w-6xl mx-auto p-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent font-mono">
            &gt; LIVE_TECH_NEWS.exe
          </h2>
          <p className="text-gray-400 font-mono text-sm mt-2">
            Auto-updating tech comedy • Last updated: {lastUpdated.toLocaleTimeString()}
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-mono text-sm transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-purple-600/30 text-cyan-400 border border-cyan-400/50'
                  : 'bg-gray-800/50 text-gray-300 hover:text-cyan-400 border border-gray-600/30'
              }`}
            >
              {category === 'all' ? 'All News' : category.replace('-', ' ').toUpperCase()}
            </button>
          ))}
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedArticle(item)}
              className="bg-black/60 backdrop-blur-lg border border-purple-500/30 rounded-xl p-6 hover:border-cyan-400/50 transition-all duration-200 group cursor-pointer"
            >
              {/* Image */}
              {item.image && (
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-40 object-cover rounded-lg border border-purple-500/30 mb-4"
                />
              )}

              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <span className={`px-2 py-1 rounded border text-xs font-mono ${getCategoryColor(item.category)}`}>
                  {item.category.replace('-', ' ').toUpperCase()}
                </span>
                {item.trending && (
                  <div className="flex items-center space-x-1 text-red-400">
                    <TrendingUp size={12} />
                    <span className="text-xs font-mono">TRENDING</span>
                  </div>
                )}
              </div>

              {/* Title */}
              <h3 className="text-white font-mono font-semibold mb-3 line-clamp-2 group-hover:text-cyan-400 transition-colors">
                {item.title}
              </h3>

              {/* Summary */}
              <p className="text-gray-300 text-sm font-mono mb-4 line-clamp-3">
                {item.summary}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between text-xs text-gray-500 font-mono">
                <div className="flex items-center space-x-2">
                  <Clock size={12} />
                  <span>{item.publishedAt}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>{item.source}</span>
                  <ExternalLink size={12} className="group-hover:text-cyan-400 transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-12 text-center bg-black/60 backdrop-blur-lg border border-purple-500/30 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-cyan-400 font-mono mb-4">
            Ready to Join the Conversation?
          </h3>
          <p className="text-gray-300 font-mono mb-6">
            Connect with fellow hackers, share code, and battle in DSA challenges
          </p>
          <Link
            to="/"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white font-bold rounded-lg transition-all duration-200 font-mono"
          >
            <Zap size={16} />
            <span>Enter GlitchVerse</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TechNews;
