import React, { createContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState(null);

  // Check if user is authenticated on mount
  useEffect(() => {
    checkAuth();
  }, []);

  // Check authentication status
  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        setLoading(false);
        return;
      }

      // Verify token and get user data
      const userData = await authService.getCurrentUser();
      
      if (userData) {
        setUser(userData);
        setIsAuthenticated(true);
      } else {
        // Invalid token
        localStorage.removeItem('token');
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      localStorage.removeItem('token');
      setIsAuthenticated(false);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Login with LinkedIn (OAuth flow)
  const loginWithLinkedIn = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Redirect to LinkedIn OAuth
      await authService.loginWithLinkedIn();
    } catch (error) {
      console.error('LinkedIn login failed:', error);
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Handle OAuth callback (called when LinkedIn redirects back)
  const handleOAuthCallback = useCallback(async (token) => {
    try {
      setLoading(true);
      
      // Store token
      localStorage.setItem('token', token);
      
      // Get user data
      const userData = await authService.getCurrentUser();
      
      setUser(userData);
      setIsAuthenticated(true);
      
      return userData;
    } catch (error) {
      console.error('OAuth callback failed:', error);
      localStorage.removeItem('token');
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Login with email/password (for testing or alternative auth)
  const login = useCallback(async (email, password) => {
    try {
      setLoading(true);
      setError(null);

      const response = await authService.login(email, password);
      
      // Store token
      localStorage.setItem('token', response.token);
      
      // Set user data
      setUser(response.user);
      setIsAuthenticated(true);
      
      return response;
    } catch (error) {
      console.error('Login failed:', error);
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Logout
  const logout = useCallback(async () => {
    try {
      setLoading(true);
      
      // Call logout API
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear local state regardless of API call result
      localStorage.removeItem('token');
      setUser(null);
      setIsAuthenticated(false);
      setError(null);
      setLoading(false);
    }
  }, []);

  // Update user data
  const updateUser = useCallback((userData) => {
    setUser(prevUser => ({
      ...prevUser,
      ...userData
    }));
  }, []);

  // Refresh user data from server
  const refreshUser = useCallback(async () => {
    try {
      const userData = await authService.getCurrentUser();
      setUser(userData);
      return userData;
    } catch (error) {
      console.error('Failed to refresh user:', error);
      throw error;
    }
  }, []);

  // Complete onboarding
  const completeOnboarding = useCallback(() => {
    setUser(prevUser => ({
      ...prevUser,
      onboardingCompleted: true
    }));
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = {
    user,
    loading,
    isAuthenticated,
    error,
    loginWithLinkedIn,
    handleOAuthCallback,
    login,
    logout,
    updateUser,
    refreshUser,
    completeOnboarding,
    clearError,
    setUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
