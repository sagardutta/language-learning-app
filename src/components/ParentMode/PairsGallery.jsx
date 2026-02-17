import React from 'react';
import PairCard from './PairCard';
import './PairsGallery.css';

/**
 * Gallery view component for picture-audio pairs
 * Displays all pairs in a grid layout
 *
 * @param {Object} props
 * @param {Array} props.pairs - Array of picture-audio pairs
 * @param {Function} props.onEdit - Callback for edit action
 * @param {Function} props.onDelete - Callback for delete action
 */
const PairsGallery = ({ pairs, onEdit, onDelete }) => {
  if (pairs.length === 0) {
    return (
      <div className="pairs-gallery-empty">
        <div className="empty-icon">📚</div>
        <h3>No Picture-Audio Pairs Yet</h3>
        <p>Add your first picture-audio pair to get started!</p>
      </div>
    );
  }

  return (
    <div className="pairs-gallery">
      <h2 className="gallery-title">Your Picture-Audio Library</h2>
      <div className="pairs-grid">
        {pairs.map((pair) => (
          <PairCard
            key={pair.id}
            pair={pair}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default PairsGallery;
