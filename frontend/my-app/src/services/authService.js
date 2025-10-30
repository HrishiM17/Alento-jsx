import api from './api';

export const authService = {
  // LinkedIn OAuth - Redirect to backend OAuth endpoint
  loginWithLinkedIn: async () => {
    // Redirect to backend OAuth endpoint
    const backendUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
    window.location.href = `${backendUrl}/auth/linkedin`;
  },

  // Login with email/password (for testing)
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  // Get current user
  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  // Logout
  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout API error:', error);
    }
    localStorage.removeItem('token');
  },

  // Verify token
  verifyToken: async (token) => {
    try {
      const response = await api.post('/auth/verify', { token });
      return response.data;
    } catch (error) {
      return null;
    }
  }
};