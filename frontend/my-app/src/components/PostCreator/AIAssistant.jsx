import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';

const AIAssistant = ({ onGenerate, loading, onClose }) => {
  const [prompt, setPrompt] = useState('');

  const suggestions = [
    "Write a post about the importance of work-life balance in tech startups",
    "Share insights on how AI is transforming the consulting industry",
    "Discuss the future of remote work and hybrid teams",
    "Tips for building a strong personal brand on LinkedIn"
  ];

  const handleGenerate = () => {
    if (prompt.trim()) {
      onGenerate(prompt);
    }
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg border border-purple-200 p-6 relative">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
      >
        <X className="w-5 h-5" />
      </button>

      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-purple-600" />
        AI Content Generator
      </h3>

      <div className="mb-4">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Tell AI what you want to write about..."
          className="w-full p-3 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
          rows="3"
        />
        <button
          onClick={handleGenerate}
          disabled={loading || !prompt.trim()}
          className="w-full mt-3 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all disabled:opacity-50"
        >
          {loading ? 'Generating...' : 'Generate Content'}
        </button>
      </div>

      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Quick Suggestions:</p>
        <div className="space-y-2">
          {suggestions.map((suggestion, idx) => (
            <button
              key={idx}
              onClick={() => setPrompt(suggestion)}
              className="w-full text-left p-3 bg-white rounded-lg border border-purple-200 hover:border-purple-400 text-sm text-gray-700 transition-all"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;