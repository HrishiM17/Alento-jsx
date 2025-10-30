import api from './api';

export const aiService = {
  generateContent: async (prompt, preferences) => {
    const response = await api.post('/ai/generate', { prompt, preferences });
    return response.data;
  },

  improveContent: async (content) => {
    const response = await api.post('/ai/improve', { content });
    return response.data;
  },

  generateHashtags: async (content) => {
    const response = await api.post('/ai/hashtags', { content });
    return response.data;
  }
};