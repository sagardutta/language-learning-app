/**
 * Audio utilities for recording and playback
 * Handles Web Audio API interactions
 */

/**
 * Formats duration in seconds to MM:SS format
 * @param {number} seconds - Duration in seconds
 * @returns {string} Formatted time string
 */
export const formatDuration = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Creates an audio context for visualization or processing
 * @returns {AudioContext | null} Audio context or null if not supported
 */
export const createAudioContext = () => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    return new AudioContext();
  } catch (error) {
    console.error('Audio context not supported:', error);
    return null;
  }
};

/**
 * Checks if audio recording is supported in the browser
 * @returns {boolean} Whether audio recording is supported
 */
export const isAudioRecordingSupported = () => {
  return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
};

/**
 * Gets user media stream for audio recording
 * @returns {Promise<MediaStream>} Media stream
 */
export const getAudioStream = async () => {
  // Check if getUserMedia is supported
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    throw new Error('Your browser does not support audio recording. Please use a modern browser like Chrome, Firefox, or Safari.');
  }

  console.log('Requesting microphone access...');
  console.log('Navigator.mediaDevices available:', !!navigator.mediaDevices);

  // Try multiple constraint configurations in order of preference
  const constraintOptions = [
    // Option 1: Basic constraints (most compatible)
    { audio: true },
    // Option 2: With audio processing features
    {
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      }
    },
  ];

  let lastError = null;

  for (let i = 0; i < constraintOptions.length; i++) {
    try {
      console.log(`Trying constraint option ${i + 1}:`, constraintOptions[i]);
      const stream = await navigator.mediaDevices.getUserMedia(constraintOptions[i]);
      console.log('Microphone access granted!', stream);
      console.log('Audio tracks:', stream.getAudioTracks());
      return stream;
    } catch (error) {
      console.error(`Constraint option ${i + 1} failed:`, error);
      console.error('Error name:', error.name);
      console.error('Error message:', error.message);
      lastError = error;

      // If permission denied or not found, don't try other constraints
      if (error.name === 'NotAllowedError' ||
          error.name === 'PermissionDeniedError' ||
          error.name === 'NotFoundError' ||
          error.name === 'NotReadableError') {
        break;
      }
    }
  }

  // All attempts failed, provide specific error message
  if (lastError) {
    if (lastError.name === 'NotAllowedError' || lastError.name === 'PermissionDeniedError') {
      throw new Error('Microphone permission denied. Please click the lock icon in your browser address bar and allow microphone access, then refresh the page.');
    } else if (lastError.name === 'NotFoundError') {
      throw new Error('No microphone found. Please connect a microphone and try again.');
    } else if (lastError.name === 'NotReadableError') {
      throw new Error('Microphone is already in use by another application. Please close other apps using the microphone.');
    } else if (lastError.name === 'OverconstrainedError' || lastError.name === 'ConstraintNotSatisfiedError') {
      throw new Error('Your microphone does not support the required settings. Please try a different microphone.');
    } else {
      throw new Error(`Unable to access microphone: ${lastError.message}. Please check your browser settings and try again.`);
    }
  }

  throw new Error('Unable to access microphone. Please check your browser settings and ensure a microphone is connected.');
};

/**
 * Plays an audio blob or URL
 * @param {Blob | string} audioSource - Audio blob or URL
 * @returns {Promise<void>} Resolves when audio finishes playing
 */
export const playAudio = (audioSource) => {
  return new Promise((resolve, reject) => {
    try {
      const audio = new Audio();

      if (audioSource instanceof Blob) {
        audio.src = URL.createObjectURL(audioSource);
      } else {
        audio.src = audioSource;
      }

      audio.onended = () => {
        if (audioSource instanceof Blob) {
          URL.revokeObjectURL(audio.src);
        }
        resolve();
      };

      audio.onerror = (error) => {
        if (audioSource instanceof Blob) {
          URL.revokeObjectURL(audio.src);
        }
        reject(error);
      };

      audio.play();
    } catch (error) {
      reject(error);
    }
  });
};
