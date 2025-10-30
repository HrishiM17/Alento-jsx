import React, { useState } from 'react';
import { RefreshCw, Edit } from 'lucide-react';
import Button from '../Common/Button';

const SuggestedPosts = () => {
  const [activeTab, setActiveTab] = useState('suggested');
  
  const posts = [
    {
      id: 1,
      date: 'Suggested on 06 Oct 2025, 5:45 PM',
      tags: ['Technology', 'Professional'],
      title: 'THE FUTURE OF AI IN SOFTWARE DEVELOPMENT',
      content: `From code completion that speeds up development, to automated testing that ensures quality, AI-powered tools are becoming an indispensable part of every developer's workflow.

What once took hours can now be done in minutes. More importantly, AI allows engineers to focus less on repetitive tasks and more on creativity, problem-solving, and innovation.

What's one AI tool you've found most useful in your development workflow?`
    },
    {
      id: 2,
      date: 'Suggested on 06 Oct 2025, 5:45 PM',
      tags: ['Technology', 'Professional'],
      title: 'THE FUTURE OF AI IN SOFTWARE DEVELOPMENT',
      content: `From code completion that speeds up development, to automated testing that ensures quality, AI-powered tools are becoming an indispensable part of every developer's workflow.

What once took hours can now be done in minutes. More importantly, AI allows engineers to focus less on repetitive tasks and more on creativity, problem-solving, and innovation.

What's one AI tool you've found most useful in your development workflow?`
    },
    {
      id: 3,
      date: 'Suggested on 06 Oct 2025, 5:45 PM',
      tags: ['Technology', 'Professional'],
      title: 'THE FUTURE OF AI IN SOFTWARE DEVELOPMENT',
      content: `From code completion that speeds up development, to automated testing that ensures quality, AI-powered tools are becoming an indispensable part of every developer's workflow.

What once took hours can now be done in minutes. More importantly, AI allows engineers to focus less on repetitive tasks and more on creativity, problem-solving, and innovation.

What's one AI tool you've found most useful in your development workflow?`
    }
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            {activeTab === 'suggested' ? 'Suggested Posts' : 'Trending Posts'}
          </h2>
          <p className="text-gray-600">
            {activeTab === 'suggested' 
              ? "Not sure what to post? Here are some ideas to get you started."
              : "Discover what's trending in your industry right now."}
          </p>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <span className="text-sm">Last Updated : few mins ago</span>
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {posts.map(post => (
          <div key={post.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all">
            <p className="text-xs text-gray-500 mb-4">{post.date}</p>
            
            <div className="flex gap-2 mb-4">
              {post.tags.map((tag, idx) => (
                <span key={idx} className="px-3 py-1 border border-gray-300 rounded-full text-sm text-gray-700">
                  {tag}
                </span>
              ))}
            </div>

            <h3 className="font-bold text-gray-900 mb-4">
              {post.title}
            </h3>

            <p className="text-sm text-gray-700 leading-relaxed mb-6">
              {post.content}
            </p>

            <Button className="w-full" variant="primary">
              Edit & Create Post <Edit className="w-4 h-4 ml-2" />
            </Button>
          </div>
        ))}
      </div>

      {/* Trending Posts Section (shown when scrolled or tab changed) */}
      <div className="mt-12 pt-12 border-t border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Trending Posts</h2>
            <p className="text-gray-600">Discover what's trending in your industry right now.</p>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <span className="text-sm">Last Updated : few mins ago</span>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map(post => (
            <div key={`trending-${post.id}`} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all">
              <p className="text-xs text-gray-500 mb-4">{post.date}</p>
              
              <div className="flex gap-2 mb-4">
                {post.tags.map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 border border-gray-300 rounded-full text-sm text-gray-700">
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="font-bold text-gray-900 mb-4">
                {post.title}
              </h3>

              <p className="text-sm text-gray-700 leading-relaxed mb-6">
                {post.content}
              </p>

              <Button className="w-full" variant="primary">
                Edit & Create Post <Edit className="w-4 h-4 ml-2" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SuggestedPosts;