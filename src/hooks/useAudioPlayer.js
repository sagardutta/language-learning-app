import { useState, useCallback, useRef } from 'react';

/**
 * Custom hook for audio playback
 * Manages audio element and playback state
 *
 * @returns {Object} Playback state and control functions
 */
export const useAudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState(null);
  const audioRef = useRef(null);

  /**
   * Plays audio from a source (blob or URL)
   * @param {Blob | string} audioSource - Audio blob or URL
   */
  const play = useCallback(async (audioSource) => {
    try {
      setError(null);

      // Stop any currently playing audio
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }

      const audio = new Audio();
      audioRef.current = audio;

      if (audioSource instanceof Blob) {
        audio.src = URL.createObjectURL(audioSource);
      } else {
        audio.src = audioSource;
      }

      audio.onended = () => {
        setIsPlaying(false);
        if (audioSource instanceof Blob) {
          URL.revokeObjectURL(audio.src);
        }
        audioRef.current = null;
      };

      audio.onerror = (err) => {
        setError('Failed to play audio');
        setIsPlaying(false);
        if (audioSource instanceof Blob) {
          URL.revokeObjectURL(audio.src);
        }
        audioRef.current = null;
        console.error('Audio playback error:', err);
      };

      setIsPlaying(true);
      await audio.play();
    } catch (err) {
      setError('Failed to play audio');
      setIsPlaying(false);
      console.error('Audio playback error:', err);
    }
  }, []);

  /**
   * Stops the currently playing audio
   */
  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;

      if (audioRef.current.src.startsWith('blob:')) {
        URL.revokeObjectURL(audioRef.current.src);
      }

      audioRef.current = null;
      setIsPlaying(false);
    }
  }, []);

  /**
   * Clears any error state
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    isPlaying,
    error,
    play,
    stop,
    clearError,
  };
};
