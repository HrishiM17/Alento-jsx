import React, { useState } from 'react';
import { Paperclip, Sparkles } from 'lucide-react';
import Button from '../Common/Button';

const CreateContentPage = () => {
  const [postContent, setPostContent] = useState('');
  const [hashtags, setHashtags] = useState('');

  const suggestedPrompts = [
    'Create a post based on my Weekly Journal.',
    'Create a post from trending topics in my industry.',
    'Create a post using the images provided.'
  ];

  const handleEnhanceText = () => {
    // Call AI to enhance the text
    console.log('Enhancing text...');
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Write on LinkedIn Today</h2>
        <p className="text-gray-600">Choose how you'd like to create your next post.</p>
      </div>

      <div className="flex justify-end mb-4">
        <button className="text-blue-600 hover:text-blue-700 font-medium">
          Save Drafts
        </button>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">
          WHAT DO YOU WANT TO TALK ABOUT?
        </h3>

        {/* Post Content */}
        <textarea
          value={postContent}
          onChange={(e) => setPostContent(e.target.value)}
          placeholder="Great design isn't just about aesthetics—it's about making technology feel human.
As a UI/UX designer, I focus on turning complexity into clarity, and interactions into experiences people truly enjoy.
Every pixel has a purpose. Every flow tells a story. And every design is an opportunity to solve a real problem.
Excited to keep learning, experimenting, and crafting experiences that make a difference. 💡
#UIUX #ProductDesign #DesignThinking #UserExperience"
          className="w-full h-48 p-4 border-none focus:ring-0 resize-none text-gray-800"
        />

        {/* Hashtags */}
        <div className="mt-4 mb-4">
          <input
            type="text"
            value={hashtags}
            onChange={(e) => setHashtags(e.target.value)}
            placeholder="#UIDesign #UXDesign #ProductDesign #DesignThinking"
            className="w-full text-blue-600 border-none focus:ring-0 text-sm"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Paperclip className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={handleEnhanceText}
            className="flex items-center gap-2 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50"
          >
            <Sparkles className="w-4 h-4" />
            Enhance Text
          </button>
        </div>
      </div>

      {/* AI Suggestions */}
      <div className="space-y-3 mb-6">
        {suggestedPrompts.map((prompt, idx) => (
          <button
            key={idx}
            className="w-full text-left px-6 py-3 bg-white border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-sm transition-all"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Bottom Actions */}
      <div className="flex justify-between items-center">
        <button className="text-blue-600 hover:text-blue-700">
          Discard
        </button>
        <Button>
          Post →
        </Button>
      </div>

      <p className="text-center text-sm text-gray-500 mt-6">
        NOTE : Anyone on or off LinkedIn can view these posts.
      </p>
    </div>
  );
};

export default CreateContentPage;