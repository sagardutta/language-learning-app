/**
 * Type definitions for the language learning application
 * These JSDoc comments provide type safety in JavaScript
 */

/**
 * @typedef {Object} PictureAudioPair
 * @property {string} id - Unique identifier for the pair
 * @property {string} imageUrl - Data URL or URL of the image
 * @property {string} audioUrl - Data URL or URL of the audio
 * @property {string} name - Name/label for the picture
 * @property {number} createdAt - Timestamp of creation
 */

/**
 * @typedef {'parent' | 'child'} AppMode
 */

/**
 * @typedef {Object} AudioRecordingState
 * @property {boolean} isRecording - Whether currently recording
 * @property {boolean} isPaused - Whether recording is paused
 * @property {number} duration - Current recording duration in seconds
 * @property {Blob | null} audioBlob - The recorded audio blob
 */

/**
 * @typedef {Object} UploadState
 * @property {File | null} imageFile - The uploaded image file
 * @property {string | null} imagePreview - Preview URL for the image
 * @property {Blob | null} audioBlob - The recorded audio blob
 * @property {string | null} audioUrl - URL for the recorded audio
 * @property {string} name - Name/label for the picture
 */

export {};
