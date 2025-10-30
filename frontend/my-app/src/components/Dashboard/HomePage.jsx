import React from 'react';
import { useNavigate } from 'react-router-dom';
import { usePosts } from '../../hooks/usePosts';
import { PlusCircle, TrendingUp, FileText, Send } from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();
  const { posts, loading } = usePosts();

  const stats = [
    { label: 'Total Posts', value: posts.filter(p => p.status === 'published').length, icon: Send, color: 'blue' },
    { label: 'Drafts', value: posts.filter(p => p.status === 'draft').length, icon: FileText, color: 'gray' },
    { label: 'Scheduled', value: posts.filter(p => p.status === 'scheduled').length, icon: TrendingUp, color: 'green' }
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back! 👋</h2>
        <p className="text-gray-600">Let's create some amazing content today</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`p-3 bg-${stat.color}-100 rounded-lg`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Action */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-8 mb-8 text-white">
        <h3 className="text-2xl font-bold mb-2">Ready to create?</h3>
        <p className="mb-6 opacity-90">Start crafting your next LinkedIn post with AI assistance</p>
        <button
          onClick={() => navigate('/dashboard/create')}
          className="flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-all font-semibold"
        >
          <PlusCircle className="w-5 h-5" />
          Create New Post
        </button>
      </div>

      {/* Recent Posts */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Posts</h3>
        {loading ? (
          <p className="text-gray-600">Loading...</p>
        ) : posts.length === 0 ? (
          <p className="text-gray-600">No posts yet. Create your first one!</p>
        ) : (
          <div className="space-y-4">
            {posts.slice(0, 5).map(post => (
              <div key={post._id} className="border-b border-gray-200 pb-4 last:border-0">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="text-gray-800 line-clamp-2">{post.content}</p>
                    <p className="text-sm text-gray-500 mt-2">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    post.status === 'published' ? 'bg-green-100 text-green-700' :
                    post.status === 'scheduled' ? 'bg-blue-100 text-blue-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {post.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;