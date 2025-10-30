import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StepIndicator from './StepIndicator';
import Step1Industry from './Step1Industry';
import Step2Topics from './Step2Topics';
import Step3ContentPreference from './Step3ContentPreference';
import Step4ToneCustomization from './Step4ToneCustomization';
import { useOnboarding } from '../../hooks/useOnboarding';

const OnboardingLayout = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();
  const { saveOnboardingData, loading } = useOnboarding();

  const [formData, setFormData] = useState({
    industries: [],
    topics: [],
    contentPreferences: [],
    tone: ''
  });

  const steps = [
    { number: 1, title: 'Step 1', subtitle: 'Your Industry' },
    { number: 2, title: 'Step 2', subtitle: 'What do you post?' },
    { number: 3, title: 'Step 3', subtitle: 'Content Preference' },
    { number: 4, title: 'Step 4', subtitle: 'Customize your tone' }
  ];

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      await saveOnboardingData(formData);
      navigate('/dashboard');
    } catch (error) {
      console.error('Onboarding failed:', error);
    }
  };

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1Industry
            selected={formData.industries}
            onChange={(industries) => updateFormData('industries', industries)}
            onNext={handleNext}
          />
        );
      case 2:
        return (
          <Step2Topics
            selected={formData.topics}
            onChange={(topics) => updateFormData('topics', topics)}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case 3:
        return (
          <Step3ContentPreference
            selected={formData.contentPreferences}
            onChange={(prefs) => updateFormData('contentPreferences', prefs)}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case 4:
        return (
          <Step4ToneCustomization
            selected={formData.tone}
            onChange={(tone) => updateFormData('tone', tone)}
            onSubmit={handleSubmit}
            onBack={handleBack}
            loading={loading}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-widest text-gray-800">ALENTO</h1>
        <div className="flex items-center gap-3">
          <img
            src="https://via.placeholder.com/40"
            alt="User"
            className="w-10 h-10 rounded-full"
          />
          <span className="font-medium text-gray-800">Steve Rogers</span>
        </div>
      </header>

      <div className="flex">
        <StepIndicator steps={steps} currentStep={currentStep} />
        
        <main className="flex-1 p-8">
          {renderStep()}
        </main>
      </div>
    </div>
  );
};

export default OnboardingLayout;