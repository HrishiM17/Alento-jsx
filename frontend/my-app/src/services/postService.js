import api from './api';

export const postService = {
  getPosts: async () => {
    const response = await api.get('/posts');
    return response.data;
  },

  getPost: async (id) => {
    const response = await api.get(`/posts/${id}`);
    return response.data;
  },

  createPost: async (postData) => {
    const response = await api.post('/posts', postData);
    return response.data;
  },

  updatePost: async (id, postData) => {
    const response = await api.put(`/posts/${id}`, postData);
    return response.data;
  },

  deletePost: async (id) => {
    await api.delete(`/posts/${id}`);
  },

  publishPost: async (id) => {
    const response = await api.post(`/posts/${id}/publish`);
    return response.data;
  },

  schedulePost: async (id, scheduledAt) => {
    const response = await api.post(`/posts/${id}/schedule`, { scheduledAt });
    return response.data;
  }
};
