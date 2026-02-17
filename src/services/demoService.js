/**
 * Demo Data Service
 * Handles uploading and managing demo audio files in Cloud Storage
 */

import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../config/firebase';

/**
 * Upload demo audio file to Cloud Storage
 * Stores under public/demo/{pairId}.webm for reuse across all guest users
 *
 * @param {string} pairId - ID of the demo pair
 * @param {Blob} audioBlob - Audio blob to upload
 * @returns {Promise<string>} Download URL of uploaded audio
 */
export const uploadDemoAudio = async (pairId, audioBlob) => {
  try {
    // Create reference to demo audio file
    const filename = `${pairId}.webm`;
    const storageRef = ref(storage, `demo/audio/${filename}`);

    console.log('Uploading demo audio:', filename);

    // Upload file
    const snapshot = await uploadBytes(storageRef, audioBlob, {
      contentType: 'audio/webm',
      customMetadata: {
        uploadedAt: new Date().toISOString(),
        type: 'demo-audio',
      },
    });

    console.log('Demo audio uploaded successfully');

    // Get and return download URL
    const downloadUrl = await getDownloadURL(snapshot.ref);
    console.log('Demo audio URL:', downloadUrl);

    return downloadUrl;
  } catch (error) {
    console.error('Error uploading demo audio:', error);
    throw new Error('Failed to upload demo audio: ' + error.message);
  }
};

/**
 * Get demo audio URL from Cloud Storage
 * @param {string} pairId - ID of the demo pair
 * @returns {Promise<string>} Download URL of the audio
 */
export const getDemoAudioUrl = async (pairId) => {
  try {
    const filename = `${pairId}.webm`;
    const storageRef = ref(storage, `demo/audio/${filename}`);
    const downloadUrl = await getDownloadURL(storageRef);
    return downloadUrl;
  } catch (error) {
    console.error('Error getting demo audio URL:', error);
    return null;
  }
};

/**
 * Load all demo audio URLs
 * Used to fetch current audio URLs for demo pairs
 * @returns {Promise<Object>} Object mapping pair IDs to audio URLs
 */
export const loadDemoAudioUrls = async () => {
  const demoIds = ['demo-1', 'demo-2', 'demo-3', 'demo-4', 'demo-5', 'demo-6'];
  const audioUrls = {};

  for (const id of demoIds) {
    try {
      const url = await getDemoAudioUrl(id);
      if (url) {
        audioUrls[id] = url;
      }
    } catch (error) {
      console.warn(`Could not load audio for ${id}:`, error);
    }
  }

  return audioUrls;
};
