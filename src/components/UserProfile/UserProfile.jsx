import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../Shared/Button';
import './UserProfile.css';

/**
 * User Profile Header Component
 * Shows user info and sign out option
 */
const UserProfile = () => {
  const { user, signOut } = useAuth();
  const [showMenu, setShowMenu] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  /**
   * Handle sign out
   */
  const handleSignOut = async () => {
    try {
      setIsSigningOut(true);
      await signOut();
    } catch (error) {
      console.error('Sign out failed:', error);
    } finally {
      setIsSigningOut(false);
      setShowMenu(false);
    }
  };

  if (!user) return null;

  return (
    <div className="user-profile">
      <button
        className="profile-button"
        onClick={() => setShowMenu(!showMenu)}
        aria-label="User menu"
      >
        {user.photoURL ? (
          <img
            src={user.photoURL}
            alt={user.displayName || 'User'}
            className="profile-avatar"
          />
        ) : (
          <div className="profile-avatar-placeholder">
            {user.displayName?.[0] || user.email?.[0] || '?'}
          </div>
        )}
        <span className="profile-name">{user.displayName || user.email}</span>
      </button>

      {showMenu && (
        <>
          <div
            className="profile-menu-overlay"
            onClick={() => setShowMenu(false)}
          />
          <div className="profile-menu">
            <div className="profile-menu-header">
              <p className="profile-menu-name">{user.displayName}</p>
              <p className="profile-menu-email">{user.email}</p>
            </div>
            <div className="profile-menu-actions">
              <Button
                onClick={handleSignOut}
                variant="secondary"
                size="medium"
                disabled={isSigningOut}
                className="signout-button"
              >
                {isSigningOut ? 'Signing out...' : 'Sign Out'}
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default UserProfile;
