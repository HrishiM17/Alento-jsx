import api from './api';

export const onboardingService = {
  savePreferences: async (data) => {
    const response = await api.post('/onboarding/preferences', data);
    return response.data;
  },

  getOnboardingStatus: async () => {
    const response = await api.get('/onboarding/status');
    return response.data;
  }
};