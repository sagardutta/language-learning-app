# Fixing CORS Error with Firestore

If you're getting CORS errors when accessing Firestore from localhost, follow these steps:

## Step 1: Verify Firestore is Created

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **kothi-fd01c**
3. Go to **Build** > **Firestore Database**
4. If you see "Get started" or "Create database" button, **Firestore hasn't been created yet**

### Create Firestore Database:

1. Click **"Create database"**
2. Select **"Start in test mode"** (Important for development!)
3. Choose a location (us-central1 recommended)
4. Click **"Enable"**
5. Wait for database to be created (takes ~30 seconds)

## Step 2: Verify Storage is Created

1. In Firebase Console, go to **Build** > **Storage**
2. If you see "Get started", **Storage hasn't been created yet**

### Create Storage:

1. Click **"Get started"**
2. Select **"Start in test mode"**
3. Choose the same location as Firestore
4. Click **"Done"**

## Step 3: Add Authorized Domains

1. In Firebase Console, go to **Build** > **Authentication**
2. Click on the **"Settings"** tab
3. Scroll down to **"Authorized domains"**
4. Make sure these domains are listed:
   - `localhost`
   - `127.0.0.1`
   - `kothi-fd01c.firebaseapp.com` (should be there by default)

### To Add a Domain:

1. Click **"Add domain"**
2. Enter the domain (e.g., `localhost`)
3. Click **"Add"**

## Step 4: Check Test Mode Rules

### Firestore Rules (Test Mode):

Go to **Firestore Database** > **Rules** tab. For testing, use these rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.time < timestamp.date(2025, 3, 15);
    }
  }
}
```

**Important**: These rules allow anyone to read/write for 30 days. Replace with proper rules from `firestore.rules` before going to production!

### Storage Rules (Test Mode):

Go to **Storage** > **Rules** tab. For testing, use these rules:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if request.time < timestamp.date(2025, 3, 15);
    }
  }
}
```

**Important**: These rules allow anyone to read/write for 30 days. Replace with proper rules from `storage.rules` before going to production!

## Step 5: Clear Browser Cache

1. Open Chrome DevTools (F12)
2. Right-click the refresh button
3. Select **"Empty Cache and Hard Reload"**

Or:

1. Press `Ctrl+Shift+Delete` (Windows) or `Cmd+Shift+Delete` (Mac)
2. Select "Cached images and files"
3. Click "Clear data"

## Step 6: Restart Dev Server

```bash
# Stop the current server (Ctrl+C)
npm run dev
```

## Step 7: Check Browser Console

1. Open your app: `https://localhost:3000/`
2. Open DevTools (F12) > Console tab
3. Look for errors

### Common Error Messages:

**Error: "Missing or insufficient permissions"**
- Solution: Set Firestore rules to test mode (see Step 4)

**Error: "@firebase/firestore: Firestore (X.X.X): Could not reach Cloud Firestore backend"**
- Solution: Firestore database not created (see Step 1)

**Error: "No 'Access-Control-Allow-Origin' header"**
- Solution: Add localhost to authorized domains (see Step 3)

**Error: "Failed to get document because the client is offline"**
- Solution: Check internet connection and Firestore status

## Step 8: Test Connection

Add this test to your browser console:

```javascript
// Test Firestore connection
import { collection, addDoc } from 'firebase/firestore';
import { db } from './config/firebase';

async function testFirestore() {
  try {
    const testRef = collection(db, 'test');
    const docRef = await addDoc(testRef, {
      message: 'Hello Firestore!',
      timestamp: new Date()
    });
    console.log('✅ Firestore working! Document ID:', docRef.id);
  } catch (error) {
    console.error('❌ Firestore error:', error);
  }
}

testFirestore();
```

## Still Having Issues?

### Check Firebase Console > Usage

1. Go to **Build** > **Firestore Database** > **Usage** tab
2. If you see activity (reads/writes), Firestore is working
3. If no activity, there's a connection issue

### Check Network Tab

1. Open DevTools > Network tab
2. Try to add a picture-audio pair
3. Look for requests to `firestore.googleapis.com`
4. Check the status code:
   - **200**: Success
   - **403**: Permission denied (check rules)
   - **404**: Resource not found (check if Firestore is created)
   - **Failed**: CORS issue (check authorized domains)

### Enable Debug Logging

Add this to your `firebase.js`:

```javascript
import { setLogLevel } from 'firebase/firestore';
setLogLevel('debug');
```

This will show detailed Firestore logs in the console.

## Quick Checklist

- [ ] Firestore Database created in test mode
- [ ] Cloud Storage created in test mode
- [ ] `localhost` added to authorized domains
- [ ] Test mode rules deployed (valid for 30 days)
- [ ] Browser cache cleared
- [ ] Dev server restarted
- [ ] No errors in browser console
- [ ] Internet connection working

## Alternative: Use Firestore Emulator (Advanced)

For local development without CORS issues:

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize emulators
firebase init emulators

# Start emulators
firebase emulators:start
```

Then update your Firebase config to use emulators in development.

## Need More Help?

1. Check Firebase Console > Project Overview > Project settings
2. Verify your project ID matches: `kothi-fd01c`
3. Check [Firebase Status](https://status.firebase.google.com/) for outages
4. Review [Firebase Web Setup Guide](https://firebase.google.com/docs/web/setup)
