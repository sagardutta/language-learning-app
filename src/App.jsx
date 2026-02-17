import React, { useState } from 'react';
import ParentMode from './components/ParentMode/ParentMode';
import ChildMode from './components/ChildMode/ChildMode';
import QuizMode from './components/QuizMode/QuizMode';
import AdminConfig from './components/AdminConfig/AdminConfig';
import ModeSwitch from './components/ModeSwitch';
import Login from './components/Login/Login';
import UserProfile from './components/UserProfile/UserProfile';
import { useAuth } from './contexts/AuthContext';
import './App.css';

/**
 * Main application component
 * Manages mode switching between Parent, Child, and Quiz modes
 */
function App() {
  const { user } = useAuth();
  const [mode, setMode] = useState('parent');

  /**
   * Handle mode change
   * @param {string} newMode - The new mode to switch to
   */
  const handleModeChange = (newMode) => {
    setMode(newMode);
  };

  /**
   * Render the active mode component
   */
  const renderMode = () => {
    switch (mode) {
      case 'parent':
        return <ParentMode />;
      case 'child':
        return <ChildMode />;
      case 'quiz':
        return <QuizMode />;
      case 'admin':
        return <AdminConfig />;
      default:
        return <ParentMode />;
    }
  };

  // Show login page if user is not authenticated
  if (!user) {
    return <Login />;
  }

  return (
    <div className="app">
      {/* Mode Switch and User Profile */}
      <div className="app-header">
        <ModeSwitch currentMode={mode} onModeChange={handleModeChange} />
        <UserProfile />
      </div>

      {/* Render active mode */}
      {renderMode()}
    </div>
  );
}

export default App;
