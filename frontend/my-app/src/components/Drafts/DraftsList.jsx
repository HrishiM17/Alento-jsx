import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Trash2, Edit } from 'lucide-react';
import { draftService } from '../../services/draftService';

const DraftsList = () => {
  const [drafts, setDrafts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDrafts();
  }, []);

  const fetchDrafts = async () => {
    try {
      const data = await draftService.getDrafts();
      setDrafts(data);
    } catch (error) {
      console.error('Failed to fetch drafts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this draft?')) {
      try {
        await draftService.deleteDraft(id);
        setDrafts(drafts.filter(d => d._id !== id));
      } catch (error) {
        console.error('Failed to delete draft:', error);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-900">Drafts</h2>
        <button
          onClick={() => navigate('/dashboard/create')}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Create New
        </button>
      </div>

      {loading ? (
        <p className="text-gray-600">Loading drafts...</p>
      ) : drafts.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No drafts yet</h3>
          <p className="text-gray-600 mb-6">Start creating content and save drafts for later</p>
          <button
            onClick={() => navigate('/dashboard/create')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Create Your First Draft
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {drafts.map(draft => (
            <div
              key={draft._id}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-gray-800 line-clamp-1">
                  {draft.title || 'Untitled Draft'}
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/dashboard/create?draft=${draft._id}`)}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <Edit className="w-4 h-4 text-gray-600" />
                  </button>
                  <button
                    onClick={() => handleDelete(draft._id)}
                    className="p-2 hover:bg-red-100 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-gray-600 line-clamp-3 mb-3">
                {draft.content}
              </p>
              <p className="text-xs text-gray-500">
                Last edited: {new Date(draft.updatedAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DraftsList;