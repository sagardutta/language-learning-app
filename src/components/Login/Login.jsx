import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../Shared/Button';
import ErrorMessage from '../Shared/ErrorMessage';
import './Login.css';

/**
 * Login component with Google Sign-In
 */
const Login = () => {
  const { signInWithGoogle, signInAsGuest, error: authError } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Handle Google Sign-In
   */
  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true);
      setError(null);
      await signInWithGoogle();
    } catch (err) {
      console.error('Login failed:', err);

      // Check if Firebase is properly configured
      if (err.message?.includes('auth/invalid-api-key') ||
          err.code === 'auth/invalid-api-key') {
        setError('Firebase is not configured yet. Please set up your Firebase project and update the credentials in src/config/firebase.js');
      } else {
        setError(err.message || 'Failed to sign in with Google. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handle Guest Sign-In
   */
  const handleGuestSignIn = () => {
    try {
      setError(null);
      signInAsGuest();
    } catch (err) {
      console.error('Guest login failed:', err);
      setError('Failed to sign in as guest. Please try again.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1 className="login-title">Language Learning for Kids</h1>
          <p className="login-subtitle">
            Learn your native language through fun pictures and sounds!
          </p>
        </div>

        <div className="login-content">
          <div className="login-illustration">
            <span className="illustration-emoji">🎓</span>
          </div>

          <ErrorMessage message={error || authError} onDismiss={() => setError(null)} />

          <Button
            onClick={handleGoogleSignIn}
            variant="primary"
            size="large"
            disabled={isLoading}
            className="google-signin-button"
          >
            {isLoading ? (
              'Signing in...'
            ) : (
              <>
                <svg className="google-icon" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Sign in with Google
              </>
            )}
          </Button>

          <div className="login-divider">
            <span className="divider-text">or</span>
          </div>

          <Button
            onClick={handleGuestSignIn}
            variant="secondary"
            size="large"
            className="guest-signin-button"
          >
            Continue as Guest
          </Button>

          <p className="guest-note">
            Try the app with pre-loaded demo content. No sign-up required!
          </p>

          <div className="login-features">
            <div className="feature">
              <span className="feature-icon">👨‍👩‍👧‍👦</span>
              <span className="feature-text">Upload custom pictures and sounds</span>
            </div>
            <div className="feature">
              <span className="feature-icon">👶</span>
              <span className="feature-text">Interactive training mode for kids</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🎯</span>
              <span className="feature-text">Fun quiz mode to test learning</span>
            </div>
          </div>
        </div>

        <div className="login-footer">
          <p className="footer-text">
            Secure authentication powered by Google
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
