import React, { useRef, useState } from 'react';
import { isValidImage, isValidFileSize, formatBytes } from '../../utils/fileHelpers';
import Button from '../Shared/Button';
import ErrorMessage from '../Shared/ErrorMessage';
import './ImageUploader.css';

/**
 * Image upload component with drag-and-drop support
 * Handles image file selection and validation
 *
 * @param {Object} props
 * @param {Function} props.onImageSelect - Callback when image is selected
 * @param {string} props.imagePreview - Current image preview URL
 */
const ImageUploader = ({ onImageSelect, imagePreview }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  /**
   * Validates and processes selected file
   */
  const handleFile = (file) => {
    setError(null);

    if (!file) return;

    if (!isValidImage(file)) {
      setError('Please select a valid image file (JPEG, PNG, GIF, or WebP)');
      return;
    }

    if (!isValidFileSize(file, 10)) {
      setError(`File size ${formatBytes(file.size)} exceeds maximum of 10MB`);
      return;
    }

    onImageSelect(file);
  };

  /**
   * Handle file input change
   */
  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    handleFile(file);
  };

  /**
   * Handle drag and drop events
   */
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  /**
   * Trigger file input click
   */
  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="image-uploader">
      <h3>Upload Picture</h3>

      <ErrorMessage message={error} onDismiss={() => setError(null)} />

      <div
        className={`drop-zone ${isDragging ? 'drop-zone-active' : ''} ${
          imagePreview ? 'has-preview' : ''
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleBrowseClick}
        role="button"
        tabIndex={0}
        onKeyPress={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            handleBrowseClick();
          }
        }}
      >
        {imagePreview ? (
          <div className="image-preview">
            <img src={imagePreview} alt="Preview" />
            <div className="preview-overlay">
              <span>Click or drag to change</span>
            </div>
          </div>
        ) : (
          <div className="drop-zone-content">
            <div className="upload-icon">📁</div>
            <p className="drop-zone-text">
              Drag and drop an image here, or click to browse
            </p>
            <p className="drop-zone-hint">
              Supported formats: JPEG, PNG, GIF, WebP (Max 10MB)
            </p>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileInputChange}
          className="file-input-hidden"
          aria-label="Upload image"
        />
      </div>
    </div>
  );
};

export default ImageUploader;
