import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { demoPairs } from '../../data/demoData';
import * as demoService from '../../services/demoService';
import DemoAudioRecorder from './DemoAudioRecorder';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import Button from '../Shared/Button';
import ErrorMessage from '../Shared/ErrorMessage';
import './AdminConfig.css';

/**
 * Admin Configuration Component
 * Allows admin users to configure demo data audio recordings
 */
const AdminConfig = () => {
  const { user } = useAuth();
  const { isPlaying, play } = useAudioPlayer();
  const [pairs, setPairs] = useState(demoPairs);
  const [editingId, setEditingId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Admin user emails (you can add more)
  const ADMIN_EMAILS = ['ptotaxpro@gmail.com']; // Replace with your actual email

  const isAdmin = user && ADMIN_EMAILS.includes(user.email);

  /**
   * Handle audio recording save
   */
  const handleAudioSave = async (audioBlob, pairId) => {
    try {
      setIsLoading(true);
      setError(null);
      setSuccessMessage(null);

      console.log('Uploading demo audio for pair:', pairId);

      // Upload audio to Cloud Storage under public/demo path
      const audioUrl = await demoService.uploadDemoAudio(pairId, audioBlob);

      // Update local state
      setPairs(prevPairs =>
        prevPairs.map(pair =>
          pair.id === pairId ? { ...pair, audioUrl } : pair
        )
      );

      setEditingId(null);
      setSuccessMessage(`Audio saved for ${pairs.find(p => p.id === pairId)?.name}!`);

      // Auto-dismiss success message after 3 seconds
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      console.error('Failed to save demo audio:', err);
      setError('Failed to save audio. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handle audio recording cancel
   */
  const handleAudioCancel = () => {
    setEditingId(null);
  };

  if (!isAdmin) {
    return (
      <div className="admin-config-container">
        <div className="admin-config-card">
          <h2>Access Denied</h2>
          <p>This page is only accessible to admin users.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-config-container">
      <div className="admin-config-card">
        <h1 className="admin-config-title">Demo Data Configuration</h1>
        <p className="admin-config-subtitle">
          Configure audio recordings for guest user demo data
        </p>

        {successMessage && (
          <div className="success-message">{successMessage}</div>
        )}

        <ErrorMessage message={error} onDismiss={() => setError(null)} />

        <div className="demo-pairs-list">
          {pairs.map((pair) => (
            <div key={pair.id} className="demo-pair-item">
              <div className="demo-pair-header">
                <img
                  src={pair.imageUrl}
                  alt={pair.name}
                  className="demo-pair-image"
                />
                <div className="demo-pair-info">
                  <h3>{pair.name}</h3>
                  <p className="demo-pair-id">ID: {pair.id}</p>
                </div>
              </div>

              <div className="demo-pair-audio">
                {pair.audioUrl ? (
                  <div className="audio-status">
                    <span className="audio-status-indicator">✓</span>
                    <span>Audio configured</span>
                    <button
                      className="play-audio-button"
                      onClick={() => play(pair.audioUrl)}
                      disabled={isPlaying}
                    >
                      {isPlaying ? '⏸ Playing...' : '▶ Play Audio'}
                    </button>
                  </div>
                ) : (
                  <div className="audio-status no-audio">
                    <span className="audio-status-indicator">⚠</span>
                    <span>No audio configured</span>
                  </div>
                )}
              </div>

              <div className="demo-pair-actions">
                {editingId === pair.id ? (
                  <div className="recording-section">
                    <DemoAudioRecorder
                      onSave={(audioBlob) => handleAudioSave(audioBlob, pair.id)}
                      onCancel={handleAudioCancel}
                      disabled={isLoading}
                    />
                  </div>
                ) : (
                  <Button
                    onClick={() => setEditingId(pair.id)}
                    variant="primary"
                    disabled={isLoading}
                  >
                    {pair.audioUrl ? 'Re-record Audio' : 'Record Audio'}
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="admin-config-info">
          <h3>Instructions:</h3>
          <ol>
            <li>Click "Record Audio" on any demo pair to add/update pronunciation</li>
            <li>Record the word in your native language</li>
            <li>Audio files will be stored in Cloud Storage and reused for all guest users</li>
            <li>Guest users will hear these recordings in Training Mode and Quiz Mode</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default AdminConfig;
