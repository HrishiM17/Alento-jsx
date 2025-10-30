import api from './api';

export const journalService = {
  getEntries: async () => {
    const response = await api.get('/journal');
    return response.data;
  },

  createEntry: async (entryData) => {
    const response = await api.post('/journal', entryData);
    return response.data;
  },

  updateEntry: async (id, entryData) => {
    const response = await api.put(`/journal/${id}`, entryData);
    return response.data;
  },

  deleteEntry: async (id) => {
    await api.delete(`/journal/${id}`);
  }
};