import { useState } from 'react';
import { onboardingService } from '../services/onboardingService';
import { useAuth } from './useAuth';

export const useOnboarding = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { setUser } = useAuth();

  const saveOnboardingData = async (data) => {
    setLoading(true);
    setError(null);
    try {
      const response = await onboardingService.savePreferences(data);
      setUser(prev => ({ ...prev, onboardingCompleted: true }));
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { saveOnboardingData, loading, error };
};