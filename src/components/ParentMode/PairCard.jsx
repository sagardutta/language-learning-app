import React from 'react';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import Button from '../Shared/Button';
import './PairCard.css';

/**
 * Card component displaying a picture-audio pair
 * Shows preview and provides edit/delete actions
 *
 * @param {Object} props
 * @param {Object} props.pair - The picture-audio pair data
 * @param {Function} props.onEdit - Callback for edit action
 * @param {Function} props.onDelete - Callback for delete action
 */
const PairCard = ({ pair, onEdit, onDelete }) => {
  const { isPlaying, play, stop } = useAudioPlayer();

  /**
   * Handle play audio
   */
  const handlePlayAudio = (e) => {
    e.stopPropagation();
    if (isPlaying) {
      stop();
    } else {
      play(pair.audioUrl);
    }
  };

  /**
   * Handle delete with confirmation
   */
  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to delete "${pair.name}"?`)) {
      onDelete(pair.id);
    }
  };

  return (
    <div className="pair-card">
      <div className="pair-card-image">
        <img src={pair.imageUrl} alt={pair.name} />
      </div>

      <div className="pair-card-content">
        <h3 className="pair-card-title">{pair.name}</h3>

        <div className="pair-card-actions">
          <Button
            variant="primary"
            size="small"
            onClick={handlePlayAudio}
          >
            {isPlaying ? '⏸️ Stop' : '▶️ Play'}
          </Button>
          <Button
            variant="secondary"
            size="small"
            onClick={() => onEdit(pair)}
          >
            ✏️ Edit
          </Button>
          <Button
            variant="danger"
            size="small"
            onClick={handleDelete}
          >
            🗑️ Delete
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PairCard;
