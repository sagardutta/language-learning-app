import React, { useState, useEffect } from 'react';
import { fileToDataUrl, generateId } from '../../utils/fileHelpers';
import ImageUploader from './ImageUploader';
import AudioRecorder from './AudioRecorder';
import Button from '../Shared/Button';
import ErrorMessage from '../Shared/ErrorMessage';
import './UploadForm.css';

/**
 * Form component for uploading picture-audio pairs
 * Coordinates image upload, audio recording, and form submission
 *
 * @param {Object} props
 * @param {Function} props.onSubmit - Callback when form is submitted
 * @param {Function} props.onCancel - Callback when form is cancelled
 * @param {Object} props.editingPair - Existing pair being edited (if any)
 */
const UploadForm = ({ onSubmit, onCancel, editingPair = null }) => {
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(editingPair?.imageUrl || null);
  const [audioBlob, setAudioBlob] = useState(null);
  const [name, setName] = useState(editingPair?.name || '');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Handle image selection
   */
  const handleImageSelect = async (file) => {
    try {
      setImageFile(file);
      const dataUrl = await fileToDataUrl(file);
      setImagePreview(dataUrl);
      setError(null);
    } catch (err) {
      setError('Failed to load image preview');
      console.error(err);
    }
  };

  /**
   * Handle audio recording
   */
  const handleAudioRecorded = (blob) => {
    setAudioBlob(blob);
    setError(null);
  };

  /**
   * Validate form
   */
  const validateForm = () => {
    if (!imagePreview) {
      setError('Please upload an image');
      return false;
    }

    if (!audioBlob && !editingPair?.audioUrl) {
      setError('Please record audio');
      return false;
    }

    if (!name.trim()) {
      setError('Please enter a name for the picture');
      return false;
    }

    return true;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      let audioUrl = editingPair?.audioUrl || null;

      // Convert audio blob to data URL if new recording exists
      if (audioBlob) {
        audioUrl = await fileToDataUrl(audioBlob);
      }

      const pair = {
        id: editingPair?.id || generateId(),
        imageUrl: imagePreview,
        audioUrl,
        name: name.trim(),
        createdAt: editingPair?.createdAt || Date.now(),
      };

      onSubmit(pair);

      // Reset form if not editing
      if (!editingPair) {
        setImageFile(null);
        setImagePreview(null);
        setAudioBlob(null);
        setName('');
      }
    } catch (err) {
      setError('Failed to save picture-audio pair');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Handle cancel
   */
  const handleCancel = () => {
    setImageFile(null);
    setImagePreview(null);
    setAudioBlob(null);
    setName('');
    setError(null);
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <form className="upload-form" onSubmit={handleSubmit}>
      <h2>{editingPair ? 'Edit Picture-Audio Pair' : 'Add New Picture-Audio Pair'}</h2>

      <ErrorMessage message={error} onDismiss={() => setError(null)} />

      {/* Image Upload */}
      <ImageUploader
        onImageSelect={handleImageSelect}
        imagePreview={imagePreview}
      />

      {/* Name Input */}
      <div className="form-group">
        <label htmlFor="picture-name">Picture Name *</label>
        <input
          id="picture-name"
          type="text"
          className="form-input"
          placeholder="e.g., Apple, Dog, Car"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      {/* Audio Recording */}
      <AudioRecorder
        onAudioRecorded={handleAudioRecorded}
        audioBlob={audioBlob}
      />

      {/* Form Actions */}
      <div className="form-actions">
        <Button
          type="submit"
          variant="primary"
          size="large"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Saving...' : editingPair ? 'Update' : 'Save'}
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="large"
          onClick={handleCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default UploadForm;
