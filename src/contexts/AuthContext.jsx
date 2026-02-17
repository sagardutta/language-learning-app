import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged
} from 'firebase/auth';
import { auth, googleProvider } from '../config/firebase';

/**
 * Authentication Context
 * Manages user authentication state and provides auth methods
 */
const AuthContext = createContext();

/**
 * Custom hook to use auth context
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

/**
 * Authentication Provider Component
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Sign in with Google
   */
  const signInWithGoogle = async () => {
    try {
      setError(null);
      const result = await signInWithPopup(auth, googleProvider);
      console.log('User signed in:', result.user.email);
      return result.user;
    } catch (error) {
      console.error('Sign in error:', error);
      setError(error.message);
      throw error;
    }
  };

  /**
   * Sign in as Guest
   */
  const signInAsGuest = () => {
    try {
      setError(null);
      const guestUser = {
        uid: 'guest-user',
        displayName: 'Guest User',
        email: 'guest@example.com',
        photoURL: null,
        isGuest: true,
      };
      setUser(guestUser);
      console.log('User signed in as guest');
      return guestUser;
    } catch (error) {
      console.error('Guest sign in error:', error);
      setError(error.message);
      throw error;
    }
  };

  /**
   * Sign out
   */
  const signOut = async () => {
    try {
      setError(null);

      // If guest user, just clear the user state
      if (user?.isGuest) {
        setUser(null);
        console.log('Guest user signed out');
        return;
      }

      // Otherwise, sign out from Firebase
      await firebaseSignOut(auth);
      console.log('User signed out');
    } catch (error) {
      console.error('Sign out error:', error);
      setError(error.message);
      throw error;
    }
  };

  /**
   * Listen for auth state changes
   */
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);

      if (currentUser) {
        console.log('Auth state changed - User logged in:', currentUser.email);
      } else {
        console.log('Auth state changed - User logged out');
      }
    });

    return () => unsubscribe();
  }, []);

  const value = {
    user,
    loading,
    error,
    signInWithGoogle,
    signInAsGuest,
    signOut,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
