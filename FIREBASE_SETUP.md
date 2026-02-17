# Firebase Setup Instructions

This guide will help you set up Firebase Authentication for the Language Learning app.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or "Create a project"
3. Enter a project name (e.g., "language-learning-app")
4. Click "Continue"
5. (Optional) Enable Google Analytics if you want usage tracking
6. Click "Create project"
7. Wait for the project to be created, then click "Continue"

## Step 2: Register Your Web App

1. In the Firebase Console, click on the web icon (`</>`) to add a web app
2. Enter an app nickname (e.g., "Language Learning Web App")
3. Check "Also set up Firebase Hosting" (optional, for deployment later)
4. Click "Register app"
5. **IMPORTANT**: Copy the `firebaseConfig` object that appears
6. Click "Continue to console"

## Step 3: Enable Google Authentication

1. In the Firebase Console, go to **Build** > **Authentication**
2. Click "Get started"
3. Go to the **Sign-in method** tab
4. Find "Google" in the list of sign-in providers
5. Click on "Google"
6. Toggle the "Enable" switch to **ON**
7. Set the project support email (your email)
8. Click "Save"

## Step 4: Enable Firestore Database

1. In the Firebase Console, go to **Build** > **Firestore Database**
2. Click "Create database"
3. Select **Start in test mode** (for development)
   - Note: You'll need to configure security rules for production
4. Choose a Firestore location (closest to your users)
5. Click "Enable"

## Step 5: Enable Cloud Storage

1. In the Firebase Console, go to **Build** > **Storage**
2. Click "Get started"
3. Select **Start in test mode** (for development)
   - Note: You'll need to configure security rules for production
4. Click "Next"
5. Choose a storage location (same as Firestore recommended)
6. Click "Done"

## Step 6: Configure Your App

1. Open the file `src/config/firebase.js` in your project
2. Replace the placeholder values with your actual Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

3. Save the file

## Step 7: Add Authorized Domains

1. In the Firebase Console, go to **Build** > **Authentication** > **Settings** tab
2. Scroll down to "Authorized domains"
3. Add your domains:
   - `localhost` (should already be there)
   - Your production domain (e.g., `yourapp.com`)
   - Your HTTPS localhost: `https://localhost:3000`

## Step 8: Test Authentication

1. Start your development server: `npm run dev`
2. Open `https://localhost:3000` in your browser
3. You should see the login screen
4. Click "Sign in with Google"
5. Choose your Google account
6. Grant permissions
7. You should be redirected to the app!

## Security Rules (Important for Production!)

Security rules files have been created in your project:
- `firestore.rules` - Firestore database security rules
- `storage.rules` - Cloud Storage security rules

These rules ensure that:
- Users can only access their own data
- File uploads are validated for type and size
- Unauthenticated users have no access

### Deploy Security Rules:

**Option 1: Via Firebase Console (Easiest)**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. For Firestore Rules:
   - Go to **Build** > **Firestore Database** > **Rules** tab
   - Copy the contents of `firestore.rules` and paste it
   - Click "Publish"
4. For Storage Rules:
   - Go to **Build** > **Storage** > **Rules** tab
   - Copy the contents of `storage.rules` and paste it
   - Click "Publish"

**Option 2: Via Firebase CLI**

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Initialize Firebase in your project:
   ```bash
   firebase init
   ```
   - Select Firestore and Storage
   - Use existing rules files

4. Deploy rules:
   ```bash
   firebase deploy --only firestore:rules,storage:rules
   ```

## Troubleshooting

### Error: "Firebase is not configured"
- Make sure you've replaced all placeholder values in `src/config/firebase.js`
- Check that your Firebase config object is correct

### Error: "auth/invalid-api-key"
- Verify your API key is correct
- Check that your domain is authorized in Firebase Console

### Google Sign-In popup doesn't appear
- Check browser console for errors
- Make sure you're using HTTPS (even on localhost)
- Check that Google sign-in is enabled in Firebase Console

### "Permission denied" errors
- Make sure you're signed in
- Check Firestore/Storage security rules

## Next Steps

- Implement Firestore to store picture-audio pairs per user
- Add Cloud Storage for images and audio files
- Set up proper security rules for production
- Consider adding email/password authentication as a backup

## Support

For more help, visit:
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Authentication Guide](https://firebase.google.com/docs/auth/web/start)
- [Firebase Firestore Guide](https://firebase.google.com/docs/firestore)
