import React, { useState } from 'react';

const industries = {
  'BUSINESS & PROFESSIONAL SERVICES': [
    'Consulting', 'Legal', 'Human Resources', 'Finance', 'Insurance'
  ],
  'TECHNOLOGY & DIGITAL': [
    'Technology', 'Cybersecurity', 'Telecommunications', 'Gaming', 
    'Art & Design', 'Marketing & Advertising', 'Media & Publishing'
  ],
  'SCIENCE, HEALTH & EDUCATION': [
    'Healthcare', 'Biotechnology', 'Education'
  ],
  'LIFESTYLE, TRAVEL & ENTERTAINMENT': [
    'Hospitality', 'Travel & Tourism', 'Entertainment', 'Sports & Fitness'
  ],
  'INDUSTRY & INFRASTRUCTURE': [
    'Manufacturing', 'Construction', 'Automotive', 'Real Estate',
    'Logistics & Supply Chain', 'Aerospace & Defense', 'Energy / Oil & Gas', 'Agriculture'
  ]
};

const Step1Industry = ({ selected, onChange, onNext }) => {
  const maxSelection = 6;

  const handleToggle = (industry) => {
    if (selected.includes(industry)) {
      onChange(selected.filter(i => i !== industry));
    } else if (selected.length < maxSelection) {
      onChange([...selected, industry]);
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
          What Industry do you belong to? <span className="text-red-500">*</span>
        </h3>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {selected.map(item => (
            <span key={item} className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center gap-2">
              {item}
              <button onClick={() => handleToggle(item)} className="hover:text-blue-900">×</button>
            </span>
          ))}
        </div>

        <p className="text-sm text-gray-500 mb-6">
          You can select upto {maxSelection} industries from below
        </p>

        <div className="space-y-6">
          {Object.entries(industries).map(([category, items], idx) => (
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
          <button className="text-gray-600 hover:text-gray-800">Reset</button>
          <button
            onClick={onNext}
            disabled={selected.length === 0}
            className="px-8 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            Proceed
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step1Industry;