import { useState } from 'react';
import { aiService } from '../services/aiService';

export const useAI = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateContent = async (prompt, preferences) => {
    setLoading(true);
    setError(null);
    try {
      const content = await aiService.generateContent(prompt, preferences);
      return content;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const improveContent = async (content) => {
    setLoading(true);
    setError(null);
    try {
      const improved = await aiService.improveContent(content);
      return improved;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const generateHashtags = async (content) => {
    setLoading(true);
    setError(null);
    try {
      const hashtags = await aiService.generateHashtags(content);
      return hashtags;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    generateContent,
    improveContent,
    generateHashtags,
    loading,
    error
  };
};  