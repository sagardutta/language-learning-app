import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { db, storage } from '../config/firebase';

/**
 * Firestore service for managing picture-audio pairs
 * Provides CRUD operations with user-specific data isolation
 */

/**
 * Get the user's picture-audio pairs collection reference
 * @param {string} userId - The user's ID
 * @returns {Collection} Firestore collection reference
 */
const getUserPairsCollection = (userId) => {
  return collection(db, 'users', userId, 'pairs');
};

/**
 * Upload file to Cloud Storage
 * @param {string} userId - The user's ID
 * @param {Blob|File} file - The file to upload
 * @param {string} folder - Folder name (images or audio)
 * @param {string} filename - The filename
 * @returns {Promise<string>} Download URL
 */
export const uploadFile = async (userId, file, folder, filename) => {
  try {
    const storageRef = ref(storage, `users/${userId}/${folder}/${filename}`);
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);
    console.log(`File uploaded successfully: ${downloadURL}`);
    return downloadURL;
  } catch (error) {
    console.error('Error uploading file:', error);
    throw new Error(`Failed to upload ${folder}: ${error.message}`);
  }
};

/**
 * Delete file from Cloud Storage
 * @param {string} fileUrl - The file URL to delete
 */
export const deleteFile = async (fileUrl) => {
  try {
    if (!fileUrl || !fileUrl.includes('firebase')) return;

    const fileRef = ref(storage, fileUrl);
    await deleteObject(fileRef);
    console.log('File deleted successfully');
  } catch (error) {
    console.error('Error deleting file:', error);
    // Don't throw error - file might already be deleted
  }
};

/**
 * Convert data URL to Blob
 * @param {string} dataUrl - Data URL
 * @returns {Blob} Blob object
 */
const dataURLtoBlob = (dataUrl) => {
  const arr = dataUrl.split(',');
  const mime = arr[0].match(/:(.*?);/)[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new Blob([u8arr], { type: mime });
};

/**
 * Load all picture-audio pairs for a user
 * @param {string} userId - The user's ID
 * @returns {Promise<Array>} Array of picture-audio pairs
 */
export const loadPairs = async (userId) => {
  try {
    if (!userId) {
      console.warn('No userId provided to loadPairs');
      return [];
    }

    const pairsCollection = getUserPairsCollection(userId);
    const q = query(pairsCollection, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);

    const pairs = [];
    querySnapshot.forEach((doc) => {
      pairs.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    console.log(`Loaded ${pairs.length} pairs for user ${userId}`);
    return pairs;
  } catch (error) {
    console.error('Error loading pairs:', error);
    throw new Error('Failed to load picture-audio pairs');
  }
};

/**
 * Subscribe to real-time updates for picture-audio pairs
 * @param {string} userId - The user's ID
 * @param {Function} callback - Callback function to receive updates
 * @returns {Function} Unsubscribe function
 */
export const subscribeToPairs = (userId, callback) => {
  try {
    if (!userId) {
      console.warn('No userId provided to subscribeToPairs');
      return () => {};
    }

    const pairsCollection = getUserPairsCollection(userId);
    const q = query(pairsCollection, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const pairs = [];
      snapshot.forEach((doc) => {
        pairs.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      console.log(`Real-time update: ${pairs.length} pairs`);
      callback(pairs);
    }, (error) => {
      console.error('Error in real-time subscription:', error);
      callback([], error);
    });

    return unsubscribe;
  } catch (error) {
    console.error('Error setting up subscription:', error);
    return () => {};
  }
};

/**
 * Add a new picture-audio pair
 * @param {string} userId - The user's ID
 * @param {Object} pairData - The pair data (with imageUrl and audioUrl as data URLs)
 * @returns {Promise<Object>} The created pair with Firestore ID
 */
export const addPair = async (userId, pairData) => {
  try {
    if (!userId) throw new Error('User ID is required');

    const timestamp = Date.now();
    let imageUrl = pairData.imageUrl;
    let audioUrl = pairData.audioUrl;

    // Upload image if it's a data URL
    if (imageUrl && imageUrl.startsWith('data:')) {
      const imageBlob = dataURLtoBlob(imageUrl);
      const imageFilename = `${pairData.id || timestamp}_image.jpg`;
      imageUrl = await uploadFile(userId, imageBlob, 'images', imageFilename);
    }

    // Upload audio if it's a data URL or Blob
    if (audioUrl) {
      let audioBlob;
      if (typeof audioUrl === 'string' && audioUrl.startsWith('data:')) {
        audioBlob = dataURLtoBlob(audioUrl);
      } else if (audioUrl instanceof Blob) {
        audioBlob = audioUrl;
      }

      if (audioBlob) {
        const audioFilename = `${pairData.id || timestamp}_audio.webm`;
        audioUrl = await uploadFile(userId, audioBlob, 'audio', audioFilename);
      }
    }

    const pairsCollection = getUserPairsCollection(userId);
    const docData = {
      name: pairData.name,
      imageUrl,
      audioUrl,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    const docRef = await addDoc(pairsCollection, docData);
    console.log('Pair added successfully with ID:', docRef.id);

    return {
      id: docRef.id,
      ...docData,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
  } catch (error) {
    console.error('Error adding pair:', error);
    throw new Error(`Failed to add picture-audio pair: ${error.message}`);
  }
};

/**
 * Update an existing picture-audio pair
 * @param {string} userId - The user's ID
 * @param {string} pairId - The pair's ID
 * @param {Object} updates - Fields to update
 * @returns {Promise<void>}
 */
export const updatePair = async (userId, pairId, updates) => {
  try {
    if (!userId || !pairId) throw new Error('User ID and Pair ID are required');

    const pairRef = doc(db, 'users', userId, 'pairs', pairId);

    const updateData = {
      ...updates,
      updatedAt: serverTimestamp(),
    };

    // Handle image upload if needed
    if (updates.imageUrl && updates.imageUrl.startsWith('data:')) {
      const imageBlob = dataURLtoBlob(updates.imageUrl);
      const imageFilename = `${pairId}_image.jpg`;
      updateData.imageUrl = await uploadFile(userId, imageBlob, 'images', imageFilename);
    }

    // Handle audio upload if needed
    if (updates.audioUrl) {
      let audioBlob;
      if (typeof updates.audioUrl === 'string' && updates.audioUrl.startsWith('data:')) {
        audioBlob = dataURLtoBlob(updates.audioUrl);
      } else if (updates.audioUrl instanceof Blob) {
        audioBlob = updates.audioUrl;
      }

      if (audioBlob) {
        const audioFilename = `${pairId}_audio.webm`;
        updateData.audioUrl = await uploadFile(userId, audioBlob, 'audio', audioFilename);
      }
    }

    await updateDoc(pairRef, updateData);
    console.log('Pair updated successfully:', pairId);
  } catch (error) {
    console.error('Error updating pair:', error);
    throw new Error(`Failed to update picture-audio pair: ${error.message}`);
  }
};

/**
 * Delete a picture-audio pair
 * @param {string} userId - The user's ID
 * @param {string} pairId - The pair's ID
 * @returns {Promise<void>}
 */
export const deletePair = async (userId, pairId) => {
  try {
    if (!userId || !pairId) throw new Error('User ID and Pair ID are required');

    // Get the pair data to delete associated files
    const pairRef = doc(db, 'users', userId, 'pairs', pairId);
    const pairDoc = await getDoc(pairRef);

    if (pairDoc.exists()) {
      const pairData = pairDoc.data();

      // Delete associated files from storage
      if (pairData.imageUrl) {
        await deleteFile(pairData.imageUrl);
      }
      if (pairData.audioUrl) {
        await deleteFile(pairData.audioUrl);
      }
    }

    // Delete the Firestore document
    await deleteDoc(pairRef);
    console.log('Pair deleted successfully:', pairId);
  } catch (error) {
    console.error('Error deleting pair:', error);
    throw new Error(`Failed to delete picture-audio pair: ${error.message}`);
  }
};

/**
 * Clear all pairs for a user (use with caution)
 * @param {string} userId - The user's ID
 * @returns {Promise<void>}
 */
export const clearAllPairs = async (userId) => {
  try {
    if (!userId) throw new Error('User ID is required');

    const pairsCollection = getUserPairsCollection(userId);
    const querySnapshot = await getDocs(pairsCollection);

    const deletePromises = [];
    querySnapshot.forEach((doc) => {
      deletePromises.push(deletePair(userId, doc.id));
    });

    await Promise.all(deletePromises);
    console.log('All pairs cleared successfully');
  } catch (error) {
    console.error('Error clearing all pairs:', error);
    throw new Error('Failed to clear all picture-audio pairs');
  }
};
