import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

/**
 * Firebase configuration
 *
 * SETUP INSTRUCTIONS:
 * 1. Go to https://console.firebase.google.com/
 * 2. Create a new project (or select existing)
 * 3. Go to Project Settings > General > Your apps
 * 4. Click "Add app" > Web app
 * 5. Copy the firebaseConfig object and replace the values below
 * 6. Enable Authentication:
 *    - Go to Build > Authentication > Get Started
 *    - Click on "Sign-in method" tab
 *    - Enable "Google" provider
 * 7. Enable Firestore Database:
 *    - Go to Build > Firestore Database > Create database
 *    - Start in "test mode" for development
 * 8. Enable Storage:
 *    - Go to Build > Storage > Get Started
 *    - Start in "test mode" for development
 */


// Import the functions you need from the SDKs you need

import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBNzOSOIltnV0Zv-7NXSiBTaA6-6P8u4xk",
  authDomain: "kothi-fd01c.firebaseapp.com",
  projectId: "kothi-fd01c",
  storageBucket: "kothi-fd01c.firebasestorage.app",
  messagingSenderId: "403931442707",
  appId: "1:403931442707:web:a176d25f2e4455e12819e6",
  measurementId: "G-JGL3V76TP7"
};

// Initialize Firebase




// Initialize Firebase
let app;
let auth;
let db;
let storage;
let googleProvider;

try {
  app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);

  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
  googleProvider = new GoogleAuthProvider();

  console.log('Firebase initialized successfully');
} catch (error) {
  console.error('Firebase initialization error:', error);
  console.error('Please configure Firebase credentials in src/config/firebase.js');
}

export { auth, db, storage, googleProvider };
export default app;
