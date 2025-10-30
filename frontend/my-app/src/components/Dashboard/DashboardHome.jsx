import React from 'react';
import { FileText, Save, Calendar, Edit } from 'lucide-react';
import Button from '../Common/Button';

const DashboardHome = () => {
  const stats = [
    { label: 'Post Created', value: '07', icon: FileText },
    { label: 'My Drafts', value: '07', icon: Save },
    { label: 'My Weekly Journal Entries', value: '07', icon: Calendar }
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome to Alento, Steve!</h2>
        <p className="text-gray-600">AI - crafted LinkedIn posts in your tone. Built just for you.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-gray-50 rounded-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <p className="text-gray-700">{stat.label}</p>
              <stat.icon className="w-6 h-6 text-gray-600" />
            </div>
            <p className="text-4xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Weekly Journal Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">MY WEEKLY JOURNAL</h3>
        
        <textarea
          placeholder="Type Here..."
          className="w-full h-64 p-4 border-none focus:ring-0 resize-none text-gray-600"
        />

        <div className="flex justify-between items-center pt-6 border-t border-gray-200">
          <button className="text-gray-600 hover:text-gray-800">
            Discard
          </button>
          <div className="flex gap-3">
            <Button variant="outline">
              Edit & Create Post <Edit className="w-4 h-4 ml-2" />
            </Button>
            <Button>
              Save Journal →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;