import React, { useState } from 'react';
import { useAudioRecorder } from '../../hooks/useAudioRecorder';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { formatDuration } from '../../utils/audioHelpers';
import Button from '../Shared/Button';
import ErrorMessage from '../Shared/ErrorMessage';
import '../ParentMode/AudioRecorder.css';

/**
 * Demo Audio Recorder Component
 * Simplified audio recorder for admin demo configuration
 *
 * @param {Object} props
 * @param {Function} props.onSave - Callback when save is clicked with audioBlob
 * @param {Function} props.onCancel - Callback when cancel is clicked
 * @param {boolean} props.disabled - Disable all controls
 */
const DemoAudioRecorder = ({ onSave, onCancel, disabled }) => {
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

  /**
   * Handle play preview
   */
  const handlePlayPreview = () => {
    if (audioBlob) {
      if (isPlaying) {
        stop();
      } else {
        play(audioBlob);
      }
    }
  };

  /**
   * Handle save - pass audioBlob to parent
   */
  const handleSave = () => {
    if (audioBlob) {
      onSave(audioBlob);
    }
  };

  /**
   * Handle cancel - clear recording and notify parent
   */
  const handleCancel = () => {
    cancelRecording();
    onCancel();
  };

  /**
   * Handle record again
   */
  const handleRecordAgain = () => {
    cancelRecording();
  };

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
          {!isRecording && !audioBlob && (
            <Button
              onClick={startRecording}
              variant="primary"
              size="large"
              disabled={disabled}
            >
              🎤 Start Recording
            </Button>
          )}

          {isRecording && (
            <>
              <Button
                onClick={isPaused ? resumeRecording : pauseRecording}
                variant="primary"
                size="large"
                disabled={disabled}
              >
                {isPaused ? '▶️ Resume' : '⏸️ Pause'}
              </Button>
              <Button
                onClick={stopRecording}
                variant="success"
                size="large"
                disabled={disabled}
              >
                ⏹️ Stop
              </Button>
              <Button
                onClick={handleCancel}
                variant="danger"
                size="large"
                disabled={disabled}
              >
                ❌ Cancel
              </Button>
            </>
          )}

          {!isRecording && audioBlob && (
            <>
              <Button
                onClick={handlePlayPreview}
                variant="primary"
                size="large"
                disabled={disabled}
              >
                {isPlaying ? '⏸️ Stop' : '▶️ Play Preview'}
              </Button>
              <Button
                onClick={handleRecordAgain}
                variant="secondary"
                size="large"
                disabled={disabled}
              >
                🔄 Record Again
              </Button>
              <Button
                onClick={handleSave}
                variant="success"
                size="large"
                disabled={disabled}
              >
                💾 Save Recording
              </Button>
            </>
          )}
        </div>

        {/* Audio Preview Info */}
        {audioBlob && !isRecording && (
          <div className="audio-info">
            <span className="audio-info-text">
              ✓ Audio recorded ({formatDuration(duration)})
            </span>
          </div>
        )}
      </div>

      {/* Cancel Button (always visible) */}
      {!isRecording && (
        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <Button
            onClick={handleCancel}
            variant="secondary"
            disabled={disabled}
          >
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
};

export default DemoAudioRecorder;
