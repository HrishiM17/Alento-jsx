import React from 'react';

const PostPreview = ({ content }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Preview</h3>
      <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
            S
          </div>
          <div>
            <p className="font-semibold text-gray-800">Steve Rogers</p>
            <p className="text-sm text-gray-500">Your Title • Just now</p>
          </div>
        </div>
        <p className="text-gray-700 whitespace-pre-wrap">
          {content || "Your post preview will appear here..."}
        </p>
      </div>
    </div>
  );
};

export default PostPreview;