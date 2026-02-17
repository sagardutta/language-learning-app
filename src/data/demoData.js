/**
 * Demo data for guest users
 * Pre-seeded picture-audio pairs for demonstration
 */

import { loadDemoAudioUrls } from '../services/demoService';

export const demoPairs = [
  {
    id: 'demo-1',
    name: 'Cat',
    imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&h=800&fit=crop',
    audioUrl: null, // Will be loaded dynamically from Cloud Storage
    createdAt: Date.now() - 5 * 24 * 60 * 60 * 1000, // 5 days ago
    updatedAt: Date.now() - 5 * 24 * 60 * 60 * 1000,
    isDemo: true,
  },
  {
    id: 'demo-2',
    name: 'Dog',
    imageUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&h=800&fit=crop',
    audioUrl: null,
    createdAt: Date.now() - 4 * 24 * 60 * 60 * 1000,
    updatedAt: Date.now() - 4 * 24 * 60 * 60 * 1000,
    isDemo: true,
  },
  {
    id: 'demo-3',
    name: 'Elephant',
    imageUrl: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&h=800&fit=crop',
    audioUrl: null,
    createdAt: Date.now() - 3 * 24 * 60 * 60 * 1000,
    updatedAt: Date.now() - 3 * 24 * 60 * 60 * 1000,
    isDemo: true,
  },
  {
    id: 'demo-4',
    name: 'Lion',
    imageUrl: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800&h=800&fit=crop',
    audioUrl: null,
    createdAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
    updatedAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
    isDemo: true,
  },
  {
    id: 'demo-5',
    name: 'Bird',
    imageUrl: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=800&h=800&fit=crop',
    audioUrl: null,
    createdAt: Date.now() - 1 * 24 * 60 * 60 * 1000,
    updatedAt: Date.now() - 1 * 24 * 60 * 60 * 1000,
    isDemo: true,
  },
  {
    id: 'demo-6',
    name: 'Rabbit',
    imageUrl: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=800&h=800&fit=crop',
    audioUrl: null,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    isDemo: true,
  },
];

/**
 * Get demo pairs for guest users with audio URLs loaded from Cloud Storage
 * @returns {Promise<Array>} Array of demo picture-audio pairs with audio URLs
 */
export const getDemoPairs = async () => {
  try {
    // Load audio URLs from Cloud Storage
    const audioUrls = await loadDemoAudioUrls();

    // Merge audio URLs with demo pairs
    const pairsWithAudio = demoPairs.map(pair => ({
      ...pair,
      audioUrl: audioUrls[pair.id] || null,
    }));

    return pairsWithAudio;
  } catch (error) {
    console.warn('Could not load demo audio URLs, using pairs without audio:', error);
    return [...demoPairs];
  }
};

/**
 * Get demo pairs synchronously (without audio URLs)
 * Use this for initial rendering, then update with getDemoPairs()
 * @returns {Array} Array of demo picture-audio pairs without audio
 */
export const getDemoPairsSync = () => {
  return [...demoPairs];
};

/**
 * Check if user is in guest mode
 * @param {Object} user - User object
 * @returns {boolean} True if guest user
 */
export const isGuestUser = (user) => {
  return user && user.isGuest === true;
};
