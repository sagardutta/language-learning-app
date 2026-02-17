import React, { useState } from 'react';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import './PictureCard.css';

/**
 * Large, child-friendly picture card component
 * Plays audio when clicked, with visual feedback
 *
 * @param {Object} props
 * @param {Object} props.pair - Picture-audio pair data
 */
const PictureCard = ({ pair }) => {
  const { isPlaying, play } = useAudioPlayer();
  const [isAnimating, setIsAnimating] = useState(false);

  /**
   * Handle card click - play audio with animation
   */
  const handleClick = async () => {
    if (!isPlaying) {
      setIsAnimating(true);
      await play(pair.audioUrl);
      setIsAnimating(false);
    }
  };

  return (
    <div
      className={`picture-card ${isAnimating ? 'picture-card-animating' : ''}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleClick();
        }
      }}
      aria-label={`Click to hear ${pair.name}`}
    >
      <div className="picture-card-inner">
        <img src={pair.imageUrl} alt={pair.name} className="picture-card-image" />

        {isAnimating && (
          <div className="picture-card-overlay">
            <div className="sound-waves">
              <div className="wave"></div>
              <div className="wave"></div>
              <div className="wave"></div>
            </div>
          </div>
        )}

        <div className="picture-card-label">
          <h2>{pair.name}</h2>
          <div className="tap-hint">👆 Tap to hear</div>
        </div>
      </div>
    </div>
  );
};

export default PictureCard;
