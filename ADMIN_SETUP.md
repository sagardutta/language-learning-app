# Admin Demo Audio Configuration

This guide explains how to configure audio recordings for guest users' demo data.

## Overview

Guest users see 6 pre-seeded animal pairs when they click "Continue as Guest" on the login page. You can now record custom audio pronunciations for each animal that will be used by all guest users.

## Setup Instructions

### 1. Configure Admin Access

Update the admin email in **two files** to match your Google account email:

**File: `src/components/AdminConfig/AdminConfig.jsx`**
```javascript
// Line 17: Replace with your actual email
const ADMIN_EMAILS = ['your-email@gmail.com'];
```

**File: `src/components/ModeSwitch.jsx`**
```javascript
// Line 17: Replace with your actual email
const ADMIN_EMAILS = ['your-email@gmail.com'];
```

### 2. Deploy Storage Security Rules

Deploy the updated Storage rules to Firebase Console:

```bash
# If using Firebase CLI:
firebase deploy --only storage

# Or manually copy the rules from storage.rules to Firebase Console:
# 1. Go to Firebase Console > Storage > Rules
# 2. Copy content from storage.rules file
# 3. Publish the rules
```

The rules now allow:
- **Public read access** for demo audio files (so guest users can access them)
- **Authenticated write access** for uploading demo audio files

### 3. Access the Admin Page

1. Sign in with your Google account (must match the email in ADMIN_EMAILS)
2. You'll see a new "Admin" button (⚙️) in the mode switcher
3. Click "Admin" to access the demo configuration page

### 4. Record Audio for Each Animal

For each of the 6 animals (Cat, Dog, Elephant, Lion, Bird, Rabbit):

1. Click the "Record Audio" button
2. Allow microphone access if prompted
3. Click the red microphone button to start recording
4. Say the animal name in your native language
5. Click the red button again to stop recording
6. Preview the audio by clicking the play button
7. Click "Save Recording" to upload to Cloud Storage

The audio file will be:
- Stored at `demo/audio/{demo-id}.webm` in Cloud Storage
- Accessible to all guest users immediately
- Reused across all guest user sessions

### 5. Verify Guest Access

1. Sign out from your account
2. Click "Continue as Guest" on the login page
3. Go to Training Mode or Quiz Mode
4. Click on an animal picture - you should hear your recorded pronunciation

## How It Works

### Storage Structure

```
Cloud Storage
├── demo/
│   └── audio/
│       ├── demo-1.webm    (Cat)
│       ├── demo-2.webm    (Dog)
│       ├── demo-3.webm    (Elephant)
│       ├── demo-4.webm    (Lion)
│       ├── demo-5.webm    (Bird)
│       └── demo-6.webm    (Rabbit)
└── users/
    └── {userId}/
        ├── images/
        └── audio/
```

### Data Flow

1. **Admin records audio** → Uploads to `demo/audio/{pair-id}.webm`
2. **Guest user signs in** → `getDemoPairs()` loads image URLs + audio URLs from Storage
3. **Guest user plays sound** → Browser fetches audio from public Storage URL

### Security

- Demo audio files are **publicly readable** (anyone can access)
- Only **authenticated users** can upload demo audio
- In production, you should restrict write access to admin users only

To enhance security, update `storage.rules` line 37:

```javascript
// Current (any authenticated user can write):
allow write: if isAuthenticated() && validFileSize() && validAudioType();

// Recommended for production (only admins can write):
allow write: if isAuthenticated() &&
             request.auth.token.email in ['your-email@gmail.com'] &&
             validFileSize() &&
             validAudioType();
```

## Troubleshooting

### Admin Button Not Visible

- Verify your email matches exactly in both files
- Sign out and sign back in with Google
- Check browser console for any errors

### Audio Not Saving

- Ensure Storage rules are deployed
- Check browser console for permission errors
- Verify you're signed in (not as guest)

### Guest Users Can't Hear Audio

- Check that audio files exist in Storage at `demo/audio/`
- Verify Storage rules allow public read for `demo/**`
- Check browser console for CORS or permission errors

### Audio Not Loading After Upload

- The audio is cached by Firebase Storage
- Try refreshing the page
- Check the browser Network tab to see if audio is being fetched

## File References

- Admin UI: `src/components/AdminConfig/AdminConfig.jsx`
- Demo service: `src/services/demoService.js`
- Demo data: `src/data/demoData.js`
- Storage rules: `storage.rules`
- Mode switcher: `src/components/ModeSwitch.jsx`
