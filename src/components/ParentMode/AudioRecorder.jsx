import React, { useEffect } from 'react';
import { useAudioRecorder } from '../../hooks/useAudioRecorder';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { formatDuration } from '../../utils/audioHelpers';
import Button from '../Shared/Button';
import ErrorMessage from '../Shared/ErrorMessage';
import './AudioRecorder.css';

/**
 * Audio recording component with playback preview
 * Encapsulates recording UI and controls
 *
 * @param {Object} props
 * @param {Function} props.onAudioRecorded - Callback when audio is recorded
 * @param {Blob} props.audioBlob - Current audio blob
 */
const AudioRecorder = ({ onAudioRecorded, audioBlob: externalAudioBlob }) => {
  const {
    isRecording,
    isPaused,
    duration,
    audioBlob,
    error: recordError,
    startRecording,
    stopRecording,
    pauseRecording,
    resumeRecording,
    cancelRecording,
  } = useAudioRecorder();

  const { isPlaying, error: playError, play, stop } = useAudioPlayer();

  // Notify parent when recording is complete
  useEffect(() => {
    if (audioBlob && !isRecording) {
      onAudioRecorded(audioBlob);
    }
  }, [audioBlob, isRecording, onAudioRecorded]);

  /**
   * Handle play preview
   */
  const handlePlayPreview = () => {
    const blobToPlay = audioBlob || externalAudioBlob;
    if (blobToPlay) {
      if (isPlaying) {
        stop();
      } else {
        play(blobToPlay);
      }
    }
  };

  /**
   * Handle record button click
   */
  const handleRecordClick = () => {
    if (isRecording) {
      if (isPaused) {
        resumeRecording();
      } else {
        pauseRecording();
      }
    } else {
      startRecording();
    }
  };

  const currentAudioBlob = audioBlob || externalAudioBlob;
  const error = recordError || playError;

  return (
    <div className="audio-recorder">
      <h3>Record Audio</h3>

      <ErrorMessage message={error} />

      <div className="recorder-controls">
        {/* Recording Status */}
        <div className="recording-status">
          {isRecording && (
            <div className="recording-indicator">
              <span className={`recording-dot ${isPaused ? 'paused' : ''}`}></span>
              <span className="recording-text">
                {isPaused ? 'Paused' : 'Recording'}
              </span>
            </div>
          )}
          <div className="duration">{formatDuration(duration)}</div>
        </div>

        {/* Control Buttons */}
        <div className="recorder-buttons">
          {!isRecording && !currentAudioBlob && (
            <Button onClick={startRecording} variant="primary" size="large">
              🎤 Start Recording
            </Button>
          )}

          {isRecording && (
            <>
              <Button onClick={handleRecordClick} variant="primary" size="large">
                {isPaused ? '▶️ Resume' : '⏸️ Pause'}
              </Button>
              <Button onClick={stopRecording} variant="success" size="large">
                ⏹️ Stop
              </Button>
              <Button onClick={cancelRecording} variant="danger" size="large">
                ❌ Cancel
              </Button>
            </>
          )}

          {!isRecording && currentAudioBlob && (
            <>
              <Button
                onClick={handlePlayPreview}
                variant="primary"
                size="large"
              >
                {isPlaying ? '⏸️ Stop' : '▶️ Play Preview'}
              </Button>
              <Button onClick={cancelRecording} variant="secondary" size="large">
                🔄 Record Again
              </Button>
            </>
          )}
        </div>

        {/* Audio Preview Info */}
        {currentAudioBlob && !isRecording && (
          <div className="audio-info">
            <span className="audio-info-text">
              ✓ Audio recorded ({formatDuration(duration)})
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AudioRecorder;
