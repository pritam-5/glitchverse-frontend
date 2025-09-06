
import React, { useState } from 'react';
import { Code, Image, Send, X } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

interface CreatePostProps {
  username: string;
  onPostCreated: (post: any) => void;
}

const CreatePost = ({ username, onPostCreated }: CreatePostProps) => {
  const [content, setContent] = useState('');
  const [postType, setPostType] = useState<'code' | 'meme' | 'text'>('text');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isPosting, setIsPosting] = useState(false);
  const { toast } = useToast();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast({
          title: "File too large",
          description: "Please select an image under 5MB",
          variant: "destructive",
        });
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        setImagePreview(event.target?.result as string);
        setPostType('meme');
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePost = async () => {
    if (!content.trim() && !imagePreview) {
      toast({
        title: "Empty Post",
        description: "Please add some content or an image",
        variant: "destructive",
      });
      return;
    }

    setIsPosting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newPost = {
        id: Date.now().toString(),
        username,
        content: content.trim(),
        image: imagePreview || undefined,
        type: postType,
        reactions: { fire: 0, brain: 0, glitch: 0, skull: 0 },
        userReaction: null,
        comments: [],
        timestamp: new Date(),
        expiresAt: new Date(Date.now() + 36 * 60 * 60 * 1000) // 36 hours
      };

      onPostCreated(newPost);
      
      // Reset form
      setContent('');
      setImagePreview(null);
      setPostType('text');
      
      toast({
        title: "Posted to GlitchVerse!",
        description: "Your post will expire in 36 hours",
      });
    } catch (error) {
      toast({
        title: "Post Failed",
        description: "Unable to create post. Try again.",
        variant: "destructive",
      });
    } finally {
      setIsPosting(false);
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    if (postType === 'meme') {
      setPostType('text');
    }
  };

  return (
    <div className="bg-black/60 backdrop-blur-lg border border-purple-500/30 rounded-xl p-6 mb-6">
      <div className="flex items-center space-x-4 mb-4">
        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center">
          <span className="text-white font-mono text-sm font-bold">
            {username.slice(0, 2).toUpperCase()}
          </span>
        </div>
        <div>
          <p className="text-cyan-400 font-mono font-semibold">{username}</p>
          <p className="text-gray-500 text-xs font-mono">What's on your mind, hacker?</p>
        </div>
      </div>

      {/* Post Type Selector */}
      <div className="flex space-x-2 mb-4">
        <button
          onClick={() => setPostType('text')}
          className={`px-3 py-2 rounded-lg font-mono text-sm transition-all duration-200 ${
            postType === 'text'
              ? 'bg-purple-600/30 text-cyan-400 border border-cyan-400/50'
              : 'text-gray-400 hover:text-cyan-400 hover:bg-purple-500/20'
          }`}
        >
          💭 Text
        </button>
        <button
          onClick={() => setPostType('code')}
          className={`px-3 py-2 rounded-lg font-mono text-sm transition-all duration-200 ${
            postType === 'code'
              ? 'bg-purple-600/30 text-cyan-400 border border-cyan-400/50'
              : 'text-gray-400 hover:text-cyan-400 hover:bg-purple-500/20'
          }`}
        >
          <Code size={14} className="inline mr-1" />
          Code
        </button>
        <label className={`px-3 py-2 rounded-lg font-mono text-sm transition-all duration-200 cursor-pointer ${
          postType === 'meme'
            ? 'bg-purple-600/30 text-cyan-400 border border-cyan-400/50'
            : 'text-gray-400 hover:text-cyan-400 hover:bg-purple-500/20'
        }`}>
          <Image size={14} className="inline mr-1" />
          Meme
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Content Input */}
      <div className="space-y-4">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={
            postType === 'code' 
              ? "// Share your code snippet here\nconst hack = () => {\n  // Your code\n};" 
              : postType === 'meme'
              ? "Add a caption to your meme..."
              : "Share your thoughts with the hacker community..."
          }
          className={`w-full px-4 py-3 bg-gray-900/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 resize-none transition-all duration-200 ${
            postType === 'code' ? 'font-mono text-sm' : 'font-mono'
          }`}
          rows={postType === 'code' ? 6 : 3}
        />

        {/* Image Preview */}
        {imagePreview && (
          <div className="relative">
            <img 
              src={imagePreview} 
              alt="Upload preview" 
              className="w-full max-w-md rounded-lg border border-purple-500/30"
            />
            <button
              onClick={removeImage}
              className="absolute top-2 right-2 w-8 h-8 bg-black/70 rounded-full flex items-center justify-center text-white hover:bg-black/90 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* Post Button */}
        <div className="flex justify-between items-center">
          <p className="text-gray-500 text-xs font-mono">
            Posts expire in 36 hours • Max 5MB images
          </p>
          <button
            onClick={handlePost}
            disabled={isPosting || (!content.trim() && !imagePreview)}
            className="px-6 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white font-bold rounded-lg transition-all duration-200 font-mono disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPosting ? (
              <span className="flex items-center space-x-2">
                <span className="animate-spin">⚡</span>
                <span>Posting...</span>
              </span>
            ) : (
              <span className="flex items-center space-x-2">
                <Send size={16} />
                <span>Post</span>
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
