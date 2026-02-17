import React from 'react';
import './LoadingSpinner.css';

/**
 * Loading spinner component
 * Provides visual feedback during async operations
 *
 * @param {Object} props
 * @param {string} props.message - Optional loading message
 * @param {'small' | 'medium' | 'large'} props.size - Spinner size
 */
const LoadingSpinner = ({ message, size = 'medium' }) => {
  return (
    <div className="loading-container">
      <div className={`spinner spinner-${size}`} role="status" aria-label="Loading">
        <div className="spinner-circle"></div>
      </div>
      {message && <p className="loading-message">{message}</p>}
    </div>
  );
};

export default LoadingSpinner;
