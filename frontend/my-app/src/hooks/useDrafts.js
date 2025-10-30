import { useState, useEffect } from 'react';
import { draftService } from '../services/draftService';

export const useDrafts = () => {
  const [drafts, setDrafts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDrafts = async () => {
    setLoading(true);
    try {
      const data = await draftService.getDrafts();
      setDrafts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const saveDraft = async (draftData) => {
    setLoading(true);
    try {
      const newDraft = await draftService.saveDraft(draftData);
      setDrafts(prev => [newDraft, ...prev]);
      return newDraft;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateDraft = async (id, draftData) => {
    setLoading(true);
    try {
      const updatedDraft = await draftService.updateDraft(id, draftData);
      setDrafts(prev => prev.map(d => d._id === id ? updatedDraft : d));
      return updatedDraft;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteDraft = async (id) => {
    setLoading(true);
    try {
      await draftService.deleteDraft(id);
      setDrafts(prev => prev.filter(d => d._id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDrafts();
  }, []);

  return {
    drafts,
    loading,
    error,
    saveDraft,
    updateDraft,
    deleteDraft,
    refreshDrafts: fetchDrafts
  };
};