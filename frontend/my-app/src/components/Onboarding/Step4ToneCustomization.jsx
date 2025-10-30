import React from 'react';

const tones = [
  { value: 'casual', label: 'Casual', description: 'Friendly and conversational' },
  { value: 'professional', label: 'Professional', description: 'Formal and business-like' },
  { value: 'motivational', label: 'Motivational', description: 'Inspiring and uplifting' },
  { value: 'inspirational', label: 'Inspirational', description: 'Thought-provoking and deep' },
  { value: 'informative', label: 'Informative', description: 'Educational and factual' }
];

const Step4ToneCustomization = ({ selected, onChange, onSubmit, onBack, loading }) => {
  return (
    <div className="max-w-4xl">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome to Alento, Steve!</h2>
      <p className="text-gray-600 mb-8">
        To Personalize your content, let's understand your style & interests.
      </p>

      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">
          Pick your tone of writing <span className="text-red-500">*</span>
        </h3>

        <div className="space-y-3">
          {tones.map(tone => (
            <button
              key={tone.value}
              onClick={() => onChange(tone.value)}
              className={`w-full md:w-[48%] p-4 rounded-lg border-2 text-left transition-all ${
                selected === tone.value
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selected === tone.value ? 'border-blue-600' : 'border-gray-300'
                }`}>
                  {selected === tone.value && (
                    <div className="w-3 h-3 rounded-full bg-blue-600" />
                  )}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{tone.label}</p>
                  <p className="text-sm text-gray-600">{tone.description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="flex justify-between items-center mt-8">
          <button onClick={onBack} className="text-gray-600 hover:text-gray-800 flex items-center gap-2">
            ← Back
          </button>
          <button
            onClick={onSubmit}
            disabled={!selected || loading}
            className="px-8 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Submitting...' : 'Submit'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step4ToneCustomization;