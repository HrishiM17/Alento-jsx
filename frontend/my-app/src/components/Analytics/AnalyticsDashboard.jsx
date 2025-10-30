import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, Eye, Heart, MessageCircle, Share2 } from 'lucide-react';
import api from '../../services/api';

const AnalyticsDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await api.get('/analytics/overview');
      setAnalytics(response.data);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const mockData = [
    { name: 'Mon', views: 400, likes: 240, comments: 100 },
    { name: 'Tue', views: 300, likes: 139, comments: 80 },
    { name: 'Wed', views: 200, likes: 980, comments: 120 },
    { name: 'Thu', views: 278, likes: 390, comments: 90 },
    { name: 'Fri', views: 189, likes: 480, comments: 110 },
    { name: 'Sat', views: 239, likes: 380, comments: 85 },
    { name: 'Sun', views: 349, likes: 430, comments: 95 }
  ];

  const stats = [
    { label: 'Total Views', value: '12.5K', change: '+12%', icon: Eye, color: 'blue' },
    { label: 'Total Likes', value: '3.2K', change: '+8%', icon: Heart, color: 'red' },
    { label: 'Comments', value: '685', change: '+15%', icon: MessageCircle, color: 'green' },
    { label: 'Shares', value: '234', change: '+5%', icon: Share2, color: 'purple' }
  ];

  if (loading) {
    return <div className="text-center py-12">Loading analytics...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Analytics</h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <stat.icon className={`w-8 h-8 text-${stat.color}-600`} />
              <span className="text-sm font-medium text-green-600">{stat.change}</span>
            </div>
            <p className="text-sm text-gray-600">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Engagement Chart */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Weekly Engagement</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={mockData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="views" stroke="#3B82F6" strokeWidth={2} />
            <Line type="monotone" dataKey="likes" stroke="#EF4444" strokeWidth={2} />
            <Line type="monotone" dataKey="comments" stroke="#10B981" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Top Posts */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-green-600" />
          Top Performing Posts
        </h3>
        <div className="space-y-4">
          {[1, 2, 3].map((idx) => (
            <div key={idx} className="border-b border-gray-200 pb-4 last:border-0">
              <p className="text-gray-800 mb-2">
                Post content preview goes here... This is a sample post that performed well.
              </p>
              <div className="flex gap-6 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4" /> 2.3K views
                </span>
                <span className="flex items-center gap-1">
                  <Heart className="w-4 h-4" /> 450 likes
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle className="w-4 h-4" /> 89 comments
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;