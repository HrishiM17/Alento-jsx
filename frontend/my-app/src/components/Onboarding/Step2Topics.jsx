import React from 'react';

const topics = {
  'BUSINESS & LEADERSHIP': [
    'Leadership', 'Career Growth', 'Productivity', 'Team Culture', 'Thought Leadership'
  ],
  'STARTUPS & ENTREPRENEURSHIP': [
    'Startups', 'Entrepreneurship', 'Bootstrapping', 'Fundraising', 'Sales & Growth', 'Innovation'
  ],
  'WORK & CAREERS': [
    'Remote Work', 'Freelancing', 'Hiring & Recruiting', 'Networking', 'Creator Economy'
  ],
  'TECHNOLOGY & PRODUCT': [
    'AI & Machine Learning', 'Product Management', 'UX/UI Design', 'Coding & Development',
    'Tech Trends', 'Digital Transformation', 'Data Analytics', 'Customer Experience'
  ],
  'MARKETING & SOCIAL IMPACT': [
    'Marketing Strategy', 'Personal Branding', 'Mental Health', 'Sustainability'
  ]
};

const Step2Topics = ({ selected, onChange, onNext, onBack }) => {
  const maxSelection = 6;

  const handleToggle = (topic) => {
    if (selected.includes(topic)) {
      onChange(selected.filter(t => t !== topic));
    } else if (selected.length < maxSelection) {
      onChange([...selected, topic]);
    }
  };

  return (
    <div className="max-w-4xl">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome to Alento, Steve!</h2>
      <p className="text-gray-600 mb-8">
        To Personalize your content, let's understand your style & interests.
      </p>

      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          What topics do you often post about? <span className="text-red-500">*</span>
        </h3>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {selected.map(item => (
            <span key={item} className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center gap-2">
              {item}
              <button onClick={() => handleToggle(item)}>×</button>
            </span>
          ))}
        </div>

        <p className="text-sm text-gray-500 mb-6">
          You can select upto {maxSelection} topics from below
        </p>

        <div className="space-y-6">
          {Object.entries(topics).map(([category, items], idx) => (
            <div key={idx}>
              <p className="text-sm font-semibold text-gray-700 mb-3">
                {idx + 1}. {category}
              </p>
              <div className="flex flex-wrap gap-2">
                {items.map(item => (
                  <button
                    key={item}
                    onClick={() => handleToggle(item)}
                    className={`px-4 py-2 rounded-full border transition-all ${
                      selected.includes(item)
                        ? 'bg-gray-800 text-white border-gray-800'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center mt-8">
          <button onClick={onBack} className="text-gray-600 hover:text-gray-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <button
            onClick={onNext}
            disabled={selected.length === 0}
            className="px-8 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50"
          >
            Proceed →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step2Topics;