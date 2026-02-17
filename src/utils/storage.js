/**
 * Storage utility for managing picture-audio pairs in localStorage
 * Provides abstraction layer for data persistence
 */

const STORAGE_KEY = 'kothi_picture_audio_pairs';

/**
 * Retrieves all picture-audio pairs from localStorage
 * @returns {Array} Array of picture-audio pairs
 */
export const loadPairs = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading pairs from storage:', error);
    return [];
  }
};

/**
 * Saves picture-audio pairs to localStorage
 * @param {Array} pairs - Array of picture-audio pairs to save
 * @returns {boolean} Success status
 */
export const savePairs = (pairs) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pairs));
    return true;
  } catch (error) {
    console.error('Error saving pairs to storage:', error);
    return false;
  }
};

/**
 * Adds a new picture-audio pair
 * @param {Object} newPair - The new pair to add
 * @returns {Array} Updated array of pairs
 */
export const addPair = (newPair) => {
  const pairs = loadPairs();
  const updatedPairs = [...pairs, newPair];
  savePairs(updatedPairs);
  return updatedPairs;
};

/**
 * Updates an existing picture-audio pair
 * @param {string} id - ID of the pair to update
 * @param {Object} updates - Updated fields
 * @returns {Array} Updated array of pairs
 */
export const updatePair = (id, updates) => {
  const pairs = loadPairs();
  const updatedPairs = pairs.map(pair =>
    pair.id === id ? { ...pair, ...updates } : pair
  );
  savePairs(updatedPairs);
  return updatedPairs;
};

/**
 * Deletes a picture-audio pair
 * @param {string} id - ID of the pair to delete
 * @returns {Array} Updated array of pairs
 */
export const deletePair = (id) => {
  const pairs = loadPairs();
  const updatedPairs = pairs.filter(pair => pair.id !== id);
  savePairs(updatedPairs);
  return updatedPairs;
};

/**
 * Clears all picture-audio pairs
 * @returns {boolean} Success status
 */
export const clearAllPairs = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing storage:', error);
    return false;
  }
};
