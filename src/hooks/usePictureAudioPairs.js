import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import * as firestoreService from '../services/firestoreService';
import { getDemoPairs, isGuestUser } from '../data/demoData';
import * as localStorage from '../utils/storage';

/**
 * Custom hook for managing picture-audio pairs
 * Handles both authenticated users (Firestore) and guest users (demo data)
 *
 * @returns {Object} Pairs data and management functions
 */
export const usePictureAudioPairs = () => {
  const { user } = useAuth();
  const [pairs, setPairs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Load pairs based on user type (guest vs authenticated)
   */
  useEffect(() => {
    if (!user) {
      setPairs([]);
      setIsLoading(false);
      return;
    }

    // Guest users get demo data
    if (isGuestUser(user)) {
      console.log('Loading demo data for guest user');
      setIsLoading(true);
      getDemoPairs().then(demoPairs => {
        setPairs(demoPairs);
        setIsLoading(false);
      }).catch(err => {
        console.error('Failed to load demo pairs:', err);
        setError('Failed to load demo data');
        setIsLoading(false);
      });
      return;
    }

    // Authenticated users use Firestore
    setIsLoading(true);

    // Subscribe to real-time updates
    const unsubscribe = firestoreService.subscribeToPairs(
      user.uid,
      (updatedPairs, err) => {
        if (err) {
          setError('Failed to load picture-audio pairs');
          console.error(err);
        } else {
          setPairs(updatedPairs);
          setError(null);
        }
        setIsLoading(false);
      }
    );

    // Cleanup subscription on unmount or user change
    return () => unsubscribe();
  }, [user]);

  /**
   * Adds a new picture-audio pair
   * @param {Object} newPair - The pair to add
   */
  const handleAddPair = useCallback(async (newPair) => {
    if (!user) {
      setError('You must be logged in to add pairs');
      return;
    }

    // Guest users cannot add pairs
    if (isGuestUser(user)) {
      setError('Please sign in with Google to add your own picture-audio pairs');
      throw new Error('Guest users cannot add pairs');
    }

    try {
      setError(null);
      await firestoreService.addPair(user.uid, newPair);
      // Real-time listener will update the pairs automatically
      console.log('Pair added successfully');
    } catch (err) {
      setError('Failed to add picture-audio pair');
      console.error(err);
      throw err;
    }
  }, [user]);

  /**
   * Updates an existing pair
   * @param {string} id - ID of the pair to update
   * @param {Object} updates - Fields to update
   */
  const handleUpdatePair = useCallback(async (id, updates) => {
    if (!user) {
      setError('You must be logged in to update pairs');
      return;
    }

    // Guest users cannot update pairs
    if (isGuestUser(user)) {
      setError('Please sign in with Google to modify picture-audio pairs');
      throw new Error('Guest users cannot update pairs');
    }

    try {
      setError(null);
      await firestoreService.updatePair(user.uid, id, updates);
      // Real-time listener will update the pairs automatically
      console.log('Pair updated successfully');
    } catch (err) {
      setError('Failed to update picture-audio pair');
      console.error(err);
      throw err;
    }
  }, [user]);

  /**
   * Deletes a pair
   * @param {string} id - ID of the pair to delete
   */
  const handleDeletePair = useCallback(async (id) => {
    if (!user) {
      setError('You must be logged in to delete pairs');
      return;
    }

    // Guest users cannot delete pairs
    if (isGuestUser(user)) {
      setError('Please sign in with Google to delete picture-audio pairs');
      throw new Error('Guest users cannot delete pairs');
    }

    try {
      setError(null);
      await firestoreService.deletePair(user.uid, id);
      // Real-time listener will update the pairs automatically
      console.log('Pair deleted successfully');
    } catch (err) {
      setError('Failed to delete picture-audio pair');
      console.error(err);
      throw err;
    }
  }, [user]);

  /**
   * Refreshes pairs from Firestore (manual reload)
   */
  const refreshPairs = useCallback(async () => {
    if (!user) {
      setError('You must be logged in to refresh pairs');
      return;
    }

    try {
      setError(null);
      setIsLoading(true);
      const loadedPairs = await firestoreService.loadPairs(user.uid);
      setPairs(loadedPairs);
    } catch (err) {
      setError('Failed to refresh picture-audio pairs');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  return {
    pairs,
    isLoading,
    error,
    addPair: handleAddPair,
    updatePair: handleUpdatePair,
    deletePair: handleDeletePair,
    refreshPairs,
  };
};
