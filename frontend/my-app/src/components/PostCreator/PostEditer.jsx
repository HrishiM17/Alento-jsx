import React, { useState } from 'react';
import { Sparkles, ImagePlus, Hash, Save, Send, Calendar } from 'lucide-react';
import { useAI } from '../../hooks/useAI';
import { usePosts } from '../../hooks/usePosts';
import AIAssistant from './AIAssistant';
import PostPreview from './PostPreview';
import HashtagSuggestions from './HashtagSuggestions';

const PostEditor = () => {
  const [content, setContent] = useState('');
  const [showAI, setShowAI] = useState(false);
  const [showHashtags, setShowHashtags] = useState(false);
  const { createPost, loading } = usePosts();
  const { generateContent, loading: aiLoading } = useAI();

  const maxChars = 3000;
  const charCount = content.length;

  const handleAIGenerate = async (prompt) => {
    try {
      const generated = await generateContent(prompt);
      setContent(generated.content);
      setShowAI(false);
    } catch (error) {
      console.error('AI generation failed:', error);
    }
  };

  const handlePublish = async () => {
    if (!content.trim()) return;
    
    try {
      const post = await createPost({ content, status: 'published' });
      alert('Post published successfully!');
      setContent('');
    } catch (error) {
      console.error('Publish failed:', error);
    }
  };

  const handleSaveDraft = async () => {
    if (!content.trim()) return;
    
    try {
      await createPost({ content, status: 'draft' });
      alert('Draft saved successfully!');
    } catch (error) {
      console.error('Save draft failed:', error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Create Post</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Editor */}
        <div className="lg:col-span-2 space-y-4">
          {/* Toolbar */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setShowAI(!showAI)}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg hover:from-purple-600 hover:to-indigo-600 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                AI Generate
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                <ImagePlus className="w-4 h-4" />
                Add Image
              </button>
              <button
                onClick={() => setShowHashtags(!showHashtags)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
              >
                <Hash className="w-4 h-4" />
                Hashtags
              </button>
              <button
                onClick={handleSaveDraft}
                disabled={loading || !content.trim()}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                Save Draft
              </button>
            </div>
          </div>

          {/* AI Assistant Panel */}
          {showAI && (
            <AIAssistant
              onGenerate={handleAIGenerate}
              loading={aiLoading}
              onClose={() => setShowAI(false)}
            />
          )}

          {/* Post Editor */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's on your mind? Share your insights with your network..."
              className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-800"
            />
            <div className="flex justify-between items-center mt-4">
              <span className={`text-sm ${charCount > maxChars ? 'text-red-600' : 'text-gray-500'}`}>
                {charCount} / {maxChars} characters
              </span>
              <div className="flex gap-3">
                <button
                  onClick={handlePublish}
                  disabled={loading || !content.trim()}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  {loading ? 'Publishing...' : 'Publish Now'}
                </button>
              </div>
            </div>
          </div>

          {/* Preview */}
          <PostPreview content={content} />
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Schedule */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              Schedule Post
            </h3>
            <input
              type="datetime-local"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button className="w-full mt-3 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-all">
              Schedule
            </button>
          </div>

          {/* Hashtag Suggestions */}
          {showHashtags && (
            <HashtagSuggestions
              content={content}
              onSelect={(hashtag) => setContent(content + ' ' + hashtag)}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default PostEditor;