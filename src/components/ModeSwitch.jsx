import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import './ModeSwitch.css';

/**
 * Mode switch component
 * Allows switching between Parent, Child, Quiz, and Admin modes
 *
 * @param {Object} props
 * @param {'parent' | 'child' | 'quiz' | 'admin'} props.currentMode - Current active mode
 * @param {Function} props.onModeChange - Callback when mode changes
 */
const ModeSwitch = ({ currentMode, onModeChange }) => {
  const { user } = useAuth();

  // Admin user emails (should match AdminConfig component)
  const ADMIN_EMAILS = ['ptotaxpro@gmail.com']; // Replace with your actual email
  const isAdmin = user && ADMIN_EMAILS.includes(user.email);

  return (
    <div className="mode-switch-container">
      <div className="mode-switch">
        <button
          className={`mode-button ${currentMode === 'parent' ? 'mode-button-active' : ''}`}
          onClick={() => onModeChange('parent')}
          aria-pressed={currentMode === 'parent'}
        >
          <span className="mode-icon">👨‍👩‍👧‍👦</span>
          <span className="mode-label">Parent</span>
        </button>

        <button
          className={`mode-button ${currentMode === 'child' ? 'mode-button-active' : ''}`}
          onClick={() => onModeChange('child')}
          aria-pressed={currentMode === 'child'}
        >
          <span className="mode-icon">👶</span>
          <span className="mode-label">Training</span>
        </button>

        <button
          className={`mode-button ${currentMode === 'quiz' ? 'mode-button-active' : ''}`}
          onClick={() => onModeChange('quiz')}
          aria-pressed={currentMode === 'quiz'}
        >
          <span className="mode-icon">🎯</span>
          <span className="mode-label">Quiz</span>
        </button>

        {isAdmin && (
          <button
            className={`mode-button ${currentMode === 'admin' ? 'mode-button-active' : ''}`}
            onClick={() => onModeChange('admin')}
            aria-pressed={currentMode === 'admin'}
          >
            <span className="mode-icon">⚙️</span>
            <span className="mode-label">Admin</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default ModeSwitch;
