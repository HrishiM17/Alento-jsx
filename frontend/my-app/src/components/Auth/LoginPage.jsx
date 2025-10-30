import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import NetworkBackground from '../Common/NetworkBackground';

const LoginPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { loginWithLinkedIn, isAuthenticated, user } = useAuth();
  const [error, setError] = useState(null);

  // Check for errors in URL
  useEffect(() => {
    const errorParam = searchParams.get('error');
    if (errorParam) {
      setError(getErrorMessage(errorParam));
    }
  }, [searchParams]);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.onboardingCompleted) {
        navigate('/dashboard');
      } else {
        navigate('/onboarding');
      }
    }
  }, [isAuthenticated, user, navigate]);

  const handleContinueWithLinkedIn = async () => {
    try {
      setError(null);
      await loginWithLinkedIn();
    } catch (error) {
      console.error('Login error:', error);
      setError('Failed to initiate LinkedIn login. Please try again.');
    }
  };

  const getErrorMessage = (errorCode) => {
    const errorMessages = {
      'authentication_failed': 'Authentication failed. Please try again.',
      'no_token': 'No authentication token received.',
      'callback_failed': 'Login callback failed. Please try again.',
      'session_expired': 'Your session has expired. Please log in again.'
    };
    return errorMessages[errorCode] || 'An error occurred. Please try again.';
  };

  return (
    <div className="min-h-screen bg-gray-100 relative overflow-hidden">
      <NetworkBackground />
      
      <header className="relative z-10 px-8 py-6">
        <h1 className="text-2xl font-bold tracking-widest text-gray-800">ALENTO</h1>
      </header>

      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-100px)]">
        <div className="text-center px-4">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">Log In</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            AI - crafted LinkedIn posts in your tone. Built just for you.
          </p>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600">{error}</p>
            </div>
          )}

          <button
            onClick={handleContinueWithLinkedIn}
            className="inline-flex items-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-full transition-all shadow-lg hover:shadow-xl"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            Continue with LinkedIn
          </button>

          <p className="text-sm text-gray-500 mt-8">
            No posts will be shared without your permission.
            <br />
            100% Private
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;