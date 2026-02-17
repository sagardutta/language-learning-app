import React, { useState } from 'react';
import { usePictureAudioPairs } from '../../hooks/usePictureAudioPairs';
import UploadForm from './UploadForm';
import PairsGallery from './PairsGallery';
import LoadingSpinner from '../Shared/LoadingSpinner';
import ErrorMessage from '../Shared/ErrorMessage';
import Button from '../Shared/Button';
import './ParentMode.css';

/**
 * Parent mode container component
 * Orchestrates upload form and gallery view
 */
const ParentMode = () => {
  const { pairs, isLoading, error, addPair, updatePair, deletePair } = usePictureAudioPairs();
  const [showForm, setShowForm] = useState(false);
  const [editingPair, setEditingPair] = useState(null);

  /**
   * Handle form submission
   */
  const handleFormSubmit = (pair) => {
    if (editingPair) {
      updatePair(pair.id, pair);
    } else {
      addPair(pair);
    }
    setShowForm(false);
    setEditingPair(null);
  };

  /**
   * Handle form cancel
   */
  const handleFormCancel = () => {
    setShowForm(false);
    setEditingPair(null);
  };

  /**
   * Handle edit pair
   */
  const handleEdit = (pair) => {
    setEditingPair(pair);
    setShowForm(true);
  };

  /**
   * Handle delete pair
   */
  const handleDelete = (id) => {
    deletePair(id);
  };

  /**
   * Show add new form
   */
  const handleAddNew = () => {
    setEditingPair(null);
    setShowForm(true);
  };

  if (isLoading) {
    return (
      <div className="parent-mode">
        <LoadingSpinner message="Loading your picture-audio pairs..." />
      </div>
    );
  }

  return (
    <div className="parent-mode">
      <div className="parent-mode-header">
        <h1>Parent Upload Mode</h1>
        <p className="parent-mode-description">
          Upload pictures and record audio to create learning materials for your child
        </p>
      </div>

      <ErrorMessage message={error} />

      {!showForm && (
        <div className="add-new-section">
          <Button
            variant="primary"
            size="large"
            onClick={handleAddNew}
          >
            ➕ Add New Picture-Audio Pair
          </Button>
        </div>
      )}

      {showForm && (
        <UploadForm
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          editingPair={editingPair}
        />
      )}

      {!showForm && (
        <PairsGallery
          pairs={pairs}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default ParentMode;
