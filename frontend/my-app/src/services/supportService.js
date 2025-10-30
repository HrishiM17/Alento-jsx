import api from './api';

export const supportService = {
  createRequest: async (requestData) => {
    const response = await api.post('/support', requestData);
    return response.data;
  },

  getUserRequests: async () => {
    const response = await api.get('/support');
    return response.data;
  },

  getRequest: async (id) => {
    const response = await api.get(`/support/${id}`);
    return response.data;
  }
};