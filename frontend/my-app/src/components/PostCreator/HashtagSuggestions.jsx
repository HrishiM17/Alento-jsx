import React, { useEffect, useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { useAI } from '../../hooks/useAI';

const HashtagSuggestions = ({ content, onSelect }) => {
  const [hashtags, setHashtags] = useState([]);
  const { generateHashtags, loading } = useAI();

  const trendingHashtags = [
    '#Innovation', '#Leadership', '#AI', '#Technology', '#ProductDevelopment',
    '#StartupLife', '#BusinessGrowth', '#TeamWork', '#CareerAdvice', '#Productivity'
  ];

  useEffect(() => {
    if (content.length > 50) {
      fetchHashtags();
    }
  }, []);

  const fetchHashtags = async () => {
    try {
      const generated = await generateHashtags(content);
      setHashtags(generated.hashtags || []);
    } catch (error) {
      console.error('Failed to generate hashtags:', error);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-green-600" />
        Trending Hashtags
      </h3>

      {loading ? (
        <p className="text-sm text-gray-500">Generating hashtags...</p>
      ) : (
        <>
          {hashtags.length > 0 && (
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">AI Suggested:</p>
              <div className="flex flex-wrap gap-2">
                {hashtags.map((tag, idx) => (
                  <button
                    key={idx}
                    onClick={() => onSelect(tag)}
                    className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm hover:bg-purple-100 transition-all"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Popular:</p>
            <div className="flex flex-wrap gap-2">
              {trendingHashtags.map((tag, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelect(tag)}
                  className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm hover:bg-blue-100 transition-all"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default HashtagSuggestions;