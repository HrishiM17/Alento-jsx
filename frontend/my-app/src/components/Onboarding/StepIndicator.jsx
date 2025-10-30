import React from 'react';

const StepIndicator = ({ steps, currentStep }) => {
  return (
    <aside className="w-80 bg-white border-r border-gray-200 p-8">
      <div className="space-y-6">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-start gap-4">
            <div className="flex flex-col items-center">
              <div
                className={`w-4 h-4 rounded-full ${
                  currentStep === step.number
                    ? 'bg-blue-600'
                    : currentStep > step.number
                    ? 'bg-blue-600'
                    : 'bg-gray-300'
                }`}
              />
              {index < steps.length - 1 && (
                <div className="w-0.5 h-12 bg-gray-300 mt-2" />
              )}
            </div>
            <div>
              <p
                className={`font-semibold ${
                  currentStep === step.number ? 'text-gray-900' : 'text-gray-400'
                }`}
              >
                {step.title}
              </p>
              <p className="text-sm text-gray-500">{step.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="mt-12 flex items-center gap-2 text-gray-600 hover:text-gray-800">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        Sign Out
      </button>
    </aside>
  );
};

export default StepIndicator;