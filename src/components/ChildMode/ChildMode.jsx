import React, { useState, useEffect } from 'react';
import { usePictureAudioPairs } from '../../hooks/usePictureAudioPairs';
import PictureCard from './PictureCard';
import LoadingSpinner from '../Shared/LoadingSpinner';
import './ChildMode.css';

/**
 * Child training mode container component
 * Displays pictures in a large, child-friendly format
 * Simplified navigation optimized for young children
 */
const ChildMode = () => {
  const { pairs, isLoading } = usePictureAudioPairs();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Reset to first picture when pairs change
  useEffect(() => {
    if (pairs.length > 0 && currentIndex >= pairs.length) {
      setCurrentIndex(0);
    }
  }, [pairs, currentIndex]);

  /**
   * Navigate to next picture
   */
  const handleNext = () => {
    if (currentIndex < pairs.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(0); // Loop back to start
    }
  };

  /**
   * Navigate to previous picture
   */
  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else {
      setCurrentIndex(pairs.length - 1); // Loop to end
    }
  };

  /**
   * Handle keyboard navigation
   */
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrevious();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentIndex, pairs.length]);

  if (isLoading) {
    return (
      <div className="child-mode">
        <LoadingSpinner size="large" message="Loading pictures..." />
      </div>
    );
  }

  if (pairs.length === 0) {
    return (
      <div className="child-mode">
        <div className="child-mode-empty">
          <div className="empty-icon">🎨</div>
          <h2>No Pictures Yet!</h2>
          <p>Ask a parent to add some pictures to start learning</p>
        </div>
      </div>
    );
  }

  const currentPair = pairs[currentIndex];

  return (
    <div className="child-mode">
      {/* Picture Display */}
      <div className="child-mode-content">
        <PictureCard pair={currentPair} />
      </div>

      {/* Navigation Controls */}
      {pairs.length > 1 && (
        <div className="child-mode-navigation">
          <button
            className="nav-button nav-button-prev"
            onClick={handlePrevious}
            aria-label="Previous picture"
          >
            <span className="nav-arrow">←</span>
          </button>

          <div className="nav-indicator">
            <div className="nav-dots">
              {pairs.map((_, index) => (
                <button
                  key={index}
                  className={`nav-dot ${index === currentIndex ? 'nav-dot-active' : ''}`}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to picture ${index + 1}`}
                />
              ))}
            </div>
            <div className="nav-counter">
              {currentIndex + 1} / {pairs.length}
            </div>
          </div>

          <button
            className="nav-button nav-button-next"
            onClick={handleNext}
            aria-label="Next picture"
          >
            <span className="nav-arrow">→</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default ChildMode;
