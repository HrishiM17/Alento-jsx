import api from './api';

export const draftService = {
  getDrafts: async () => {
    const response = await api.get('/drafts');
    return response.data;
  },

  saveDraft: async (draftData) => {
    const response = await api.post('/drafts', draftData);
    return response.data;
  },

  updateDraft: async (id, draftData) => {
    const response = await api.put(`/drafts/${id}`, draftData);
    return response.data;
  },

  deleteDraft: async (id) => {
    await api.delete(`/drafts/${id}`);
  }
};