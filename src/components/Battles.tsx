
import React, { useState, useEffect } from 'react';
import { Trophy, Clock, Code, Send, ArrowLeft, Timer, Target } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

interface DSATopic {
  id: string;
  name: string;
  icon: string;
  description: string;
}

interface Battle {
  id: string;
  topicId: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  timeLimit: number; // in minutes
  testCases: Array<{
    input: string;
    expectedOutput: string;
  }>;
  submissions: number;
  solvedBy: string[];
}

interface BattlesProps {
  username: string;
}

type BattleState = 'topics' | 'difficulties' | 'battle' | 'result';

const Battles = ({ username }: BattlesProps) => {
  const [battleState, setBattleState] = useState<BattleState>('topics');
  const [selectedTopic, setSelectedTopic] = useState<DSATopic | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<'Easy' | 'Medium' | 'Hard' | null>(null);
  const [currentBattle, setCurrentBattle] = useState<Battle | null>(null);
  const [solution, setSolution] = useState('');
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userBadges, setUserBadges] = useState<string[]>(['Array Ace']);
  const { toast } = useToast();

  const dsaTopics: DSATopic[] = [
    { id: 'arrays', name: 'Arrays', icon: '📊', description: 'Master array manipulation and algorithms' },
    { id: 'strings', name: 'Strings', icon: '🔤', description: 'String processing and pattern matching' },
    { id: 'stacks', name: 'Stacks', icon: '📚', description: 'LIFO data structure operations' },
    { id: 'queues', name: 'Queues', icon: '🚶', description: 'FIFO data structure and variations' },
    { id: 'linkedlists', name: 'Linked Lists', icon: '🔗', description: 'Dynamic data structure mastery' },
    { id: 'trees', name: 'Trees', icon: '🌳', description: 'Hierarchical data structures' },
    { id: 'graphs', name: 'Graphs', icon: '🕸️', description: 'Network algorithms and traversals' },
    { id: 'hashing', name: 'Hashing', icon: '🗝️', description: 'Hash tables and map operations' },
    { id: 'heaps', name: 'Heaps', icon: '⛰️', description: 'Priority queue implementations' },
    { id: 'dp', name: 'Dynamic Programming', icon: '🧩', description: 'Optimization problem solving' },
    { id: 'greedy', name: 'Greedy', icon: '🎯', description: 'Greedy algorithm strategies' },
    { id: 'sorting', name: 'Sorting', icon: '🔄', description: 'Sorting algorithms and techniques' }
  ];

  const battlesByTopic: { [key: string]: { [key: string]: Battle[] } } = {
    arrays: {
      Easy: [
        {
          id: 'arr-easy-1',
          topicId: 'arrays',
          title: 'Reverse Array',
          difficulty: 'Easy',
          description: 'Write a function to reverse an array in-place without using built-in reverse methods.',
          timeLimit: 15,
          testCases: [
            { input: '[1, 2, 3, 4, 5]', expectedOutput: '[5, 4, 3, 2, 1]' },
            { input: '[10, 20]', expectedOutput: '[20, 10]' }
          ],
          submissions: 156,
          solvedBy: ['CodeMaster', 'HackQueen']
        }
      ],
      Medium: [
        {
          id: 'arr-med-1',
          topicId: 'arrays',
          title: 'Two Sum',
          difficulty: 'Medium',
          description: 'Given an array of integers and a target sum, return indices of two numbers that add up to target.',
          timeLimit: 25,
          testCases: [
            { input: 'nums=[2,7,11,15], target=9', expectedOutput: '[0,1]' },
            { input: 'nums=[3,2,4], target=6', expectedOutput: '[1,2]' }
          ],
          submissions: 234,
          solvedBy: ['HashMaster', 'CodeNinja']
        }
      ],
      Hard: [
        {
          id: 'arr-hard-1',
          topicId: 'arrays',
          title: 'Median of Two Sorted Arrays',
          difficulty: 'Hard',
          description: 'Find the median of two sorted arrays in O(log(m+n)) time complexity.',
          timeLimit: 45,
          testCases: [
            { input: 'nums1=[1,3], nums2=[2]', expectedOutput: '2.0' },
            { input: 'nums1=[1,2], nums2=[3,4]', expectedOutput: '2.5' }
          ],
          submissions: 89,
          solvedBy: ['AlgoGuru']
        }
      ]
    },
    trees: {
      Easy: [
        {
          id: 'tree-easy-1',
          topicId: 'trees',
          title: 'Maximum Depth of Binary Tree',
          difficulty: 'Easy',
          description: 'Find the maximum depth of a binary tree.',
          timeLimit: 20,
          testCases: [
            { input: 'TreeNode: [3,9,20,null,null,15,7]', expectedOutput: '3' },
            { input: 'TreeNode: [1,null,2]', expectedOutput: '2' }
          ],
          submissions: 178,
          solvedBy: ['TreeMaster', 'NodeNinja']
        }
      ],
      Medium: [
        {
          id: 'tree-med-1',
          topicId: 'trees',
          title: 'Binary Tree Inorder Traversal',
          difficulty: 'Medium',
          description: 'Implement inorder traversal of a binary tree and return the values as an array.',
          timeLimit: 30,
          testCases: [
            { input: 'TreeNode: [1,null,2,3]', expectedOutput: '[1,3,2]' },
            { input: 'TreeNode: [1,2,3,4,5]', expectedOutput: '[4,2,5,1,3]' }
          ],
          submissions: 142,
          solvedBy: ['TreeMaster', 'AlgoGuru']
        }
      ],
      Hard: [
        {
          id: 'tree-hard-1',
          topicId: 'trees',
          title: 'Serialize and Deserialize Binary Tree',
          difficulty: 'Hard',
          description: 'Design an algorithm to serialize and deserialize a binary tree.',
          timeLimit: 50,
          testCases: [
            { input: 'TreeNode: [1,2,3,null,null,4,5]', expectedOutput: 'Serialized and deserialized correctly' }
          ],
          submissions: 67,
          solvedBy: ['SerializeMaster']
        }
      ]
    }
  };

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      toast({
        title: "⏰ Time's Up!",
        description: "Battle time expired. Try again!",
        variant: "destructive",
      });
      setBattleState('result');
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, toast]);

  const selectTopic = (topic: DSATopic) => {
    setSelectedTopic(topic);
    setBattleState('difficulties');
  };

  const selectDifficulty = (difficulty: 'Easy' | 'Medium' | 'Hard') => {
    setSelectedDifficulty(difficulty);
    if (selectedTopic && battlesByTopic[selectedTopic.id]?.[difficulty]) {
      const battles = battlesByTopic[selectedTopic.id][difficulty];
      const randomBattle = battles[Math.floor(Math.random() * battles.length)];
      setCurrentBattle(randomBattle);
      setTimeLeft(randomBattle.timeLimit * 60); // Convert to seconds
      setBattleState('battle');
      setIsActive(true);
      setSolution('');
    }
  };

  const handleSubmitSolution = async () => {
    if (!currentBattle || !solution.trim()) return;

    setIsSubmitting(true);
    setIsActive(false);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const isCorrect = Math.random() > 0.3; // 70% chance of success
      
      if (isCorrect) {
        const badgeName = `${selectedTopic?.name} ${selectedDifficulty === 'Easy' ? 'Novice' : selectedDifficulty === 'Medium' ? 'Expert' : 'Master'}`;
        if (!userBadges.includes(badgeName)) {
          setUserBadges(prev => [...prev, badgeName]);
        }

        toast({
          title: "🎉 Battle Won!",
          description: `Congratulations! You earned the "${badgeName}" badge.`,
        });
      } else {
        toast({
          title: "❌ Battle Lost",
          description: "Your solution didn't pass all test cases. Try again!",
          variant: "destructive",
        });
      }
      
      setBattleState('result');
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Unable to submit solution. Try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetBattle = () => {
    setBattleState('topics');
    setSelectedTopic(null);
    setSelectedDifficulty(null);
    setCurrentBattle(null);
    setSolution('');
    setTimeLeft(0);
    setIsActive(false);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-400 border-green-400/50 bg-green-400/10';
      case 'Medium': return 'text-yellow-400 border-yellow-400/50 bg-yellow-400/10';
      case 'Hard': return 'text-red-400 border-red-400/50 bg-red-400/10';
      default: return 'text-gray-400 border-gray-400/50 bg-gray-400/10';
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent font-mono">
          &gt; DSA_BATTLES_
        </h2>
        <p className="text-gray-400 font-mono text-sm mt-2">Choose your battlefield and conquer algorithms</p>
      </div>

      {/* User Badges */}
      <div className="bg-black/60 backdrop-blur-lg border border-purple-500/30 rounded-xl p-4 mb-6">
        <h3 className="text-cyan-400 font-mono font-semibold mb-3 flex items-center">
          <Trophy className="mr-2" size={16} />
          Your Battle Badges
        </h3>
        <div className="flex flex-wrap gap-2">
          {userBadges.length > 0 ? (
            userBadges.map((badge, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-400/50 rounded-full text-yellow-400 font-mono text-xs"
              >
                🏆 {badge}
              </span>
            ))
          ) : (
            <span className="text-gray-500 font-mono text-sm">No badges yet. Start battling!</span>
          )}
        </div>
      </div>

      {/* Topics Selection */}
      {battleState === 'topics' && (
        <div>
          <h3 className="text-xl font-bold text-cyan-400 font-mono mb-6 text-center">Select Your Battle Arena</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {dsaTopics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => selectTopic(topic)}
                className="bg-black/60 backdrop-blur-lg border border-purple-500/30 rounded-xl p-6 hover:border-cyan-400/50 transition-all duration-200 text-left group"
              >
                <div className="text-4xl mb-3">{topic.icon}</div>
                <h4 className="text-white font-mono font-semibold mb-2 group-hover:text-cyan-400 transition-colors">
                  {topic.name}
                </h4>
                <p className="text-gray-400 text-sm font-mono">{topic.description}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Difficulty Selection */}
      {battleState === 'difficulties' && selectedTopic && (
        <div>
          <div className="flex items-center mb-6">
            <button 
              onClick={resetBattle}
              className="text-cyan-400 hover:text-cyan-300 mr-4"
            >
              <ArrowLeft size={20} />
            </button>
            <h3 className="text-xl font-bold text-cyan-400 font-mono">
              {selectedTopic.icon} {selectedTopic.name} - Choose Difficulty
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Easy', 'Medium', 'Hard'].map((difficulty) => (
              <button
                key={difficulty}
                onClick={() => selectDifficulty(difficulty as any)}
                className={`bg-black/60 backdrop-blur-lg border rounded-xl p-8 hover:scale-105 transition-all duration-200 ${getDifficultyColor(difficulty)}`}
              >
                <div className="text-center">
                  <Target size={48} className="mx-auto mb-4" />
                  <h4 className="text-2xl font-bold font-mono mb-2">{difficulty}</h4>
                  <p className="text-sm opacity-80 font-mono">
                    {difficulty === 'Easy' && 'Perfect for beginners'}
                    {difficulty === 'Medium' && 'Intermediate challenges'}
                    {difficulty === 'Hard' && 'Expert level battles'}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Battle Arena */}
      {battleState === 'battle' && currentBattle && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <button 
                onClick={resetBattle}
                className="text-cyan-400 hover:text-cyan-300 mr-4"
              >
                <ArrowLeft size={20} />
              </button>
              <h3 className="text-xl font-bold text-cyan-400 font-mono">{currentBattle.title}</h3>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg border font-mono ${getDifficultyColor(currentBattle.difficulty)}`}>
                <span>{currentBattle.difficulty}</span>
              </div>
              <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg border font-mono ${timeLeft <= 60 ? 'text-red-400 border-red-400/50 bg-red-400/10' : 'text-cyan-400 border-cyan-400/50 bg-cyan-400/10'}`}>
                <Timer size={16} />
                <span>{formatTime(timeLeft)}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Problem Description */}
            <div className="bg-black/60 backdrop-blur-lg border border-purple-500/30 rounded-xl p-6">
              <h4 className="text-cyan-400 font-mono font-semibold mb-4">Problem Statement</h4>
              <p className="text-gray-300 font-mono text-sm mb-6">{currentBattle.description}</p>
              
              <div className="mb-4">
                <h5 className="text-cyan-400 font-mono font-semibold mb-3">Test Cases:</h5>
                {currentBattle.testCases.map((testCase, index) => (
                  <div key={index} className="bg-gray-900/50 p-3 rounded-lg mb-3 border border-gray-700/50">
                    <div className="text-gray-400 font-mono text-xs mb-1">Input:</div>
                    <div className="text-white font-mono text-sm mb-2">{testCase.input}</div>
                    <div className="text-gray-400 font-mono text-xs mb-1">Expected Output:</div>
                    <div className="text-green-400 font-mono text-sm">{testCase.expectedOutput}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Code Editor */}
            <div className="bg-black/60 backdrop-blur-lg border border-purple-500/30 rounded-xl p-6">
              <h4 className="text-cyan-400 font-mono font-semibold mb-4">Your Solution</h4>
              <textarea
                value={solution}
                onChange={(e) => setSolution(e.target.value)}
                placeholder={`// Write your solution here
function solve() {
  // Your code here
}`}
                className="w-full h-80 px-4 py-3 bg-gray-900/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 font-mono text-sm resize-none"
              />
              
              <button
                onClick={handleSubmitSolution}
                disabled={isSubmitting || !solution.trim() || timeLeft === 0}
                className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white font-bold rounded-lg transition-all duration-200 font-mono disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center space-x-2">
                    <span className="animate-spin">⚡</span>
                    <span>Submitting...</span>
                  </span>
                ) : (
                  <span className="flex items-center justify-center space-x-2">
                    <Send size={16} />
                    <span>Submit Solution</span>
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Battle Result */}
      {battleState === 'result' && (
        <div className="text-center">
          <div className="bg-black/60 backdrop-blur-lg border border-purple-500/30 rounded-xl p-8 max-w-md mx-auto">
            <h3 className="text-2xl font-bold text-cyan-400 font-mono mb-4">Battle Complete!</h3>
            <p className="text-gray-300 font-mono mb-6">Ready for another challenge?</p>
            <button
              onClick={resetBattle}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white font-bold rounded-lg transition-all duration-200 font-mono"
            >
              Start New Battle
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Battles;
