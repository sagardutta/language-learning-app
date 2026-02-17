# Quick Start Guide

## Getting Started in 3 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The app will open at `http://localhost:3000`

### 3. Try It Out!

#### As a Parent:
1. You'll start in **Parent Mode** (default)
2. Click **"Add New Picture-Audio Pair"**
3. Upload an image (drag & drop or click to browse)
4. Enter a name (e.g., "Apple")
5. Click **"Start Recording"** and say the word
6. Click **"Stop"** then **"Play Preview"** to hear it
7. Click **"Save"**

#### As a Child:
1. Click the **Child Mode** button (top right)
2. See your picture in a large, colorful display
3. **Click the picture** to hear the word
4. Use **arrow buttons** or **keyboard arrows** to see more pictures

## Project Structure

```
kothi/
├── src/
│   ├── components/          # All React components
│   │   ├── ParentMode/      # Parent upload interface
│   │   ├── ChildMode/       # Child learning interface
│   │   └── Shared/          # Reusable components
│   ├── hooks/               # Custom React hooks
│   ├── utils/               # Utility functions
│   ├── styles/              # Global styles
│   ├── App.jsx              # Main app component
│   └── main.jsx             # Entry point
├── index.html               # HTML template
├── package.json             # Dependencies
└── vite.config.js           # Vite configuration
```

## Key Files to Explore

### Components
- **`src/App.jsx`** - Main application with mode switching
- **`src/components/ParentMode/ParentMode.jsx`** - Parent interface container
- **`src/components/ChildMode/ChildMode.jsx`** - Child interface container

### Custom Hooks
- **`src/hooks/useAudioRecorder.js`** - Audio recording logic
- **`src/hooks/useAudioPlayer.js`** - Audio playback logic
- **`src/hooks/usePictureAudioPairs.js`** - Data management

### Utilities
- **`src/utils/storage.js`** - LocalStorage operations
- **`src/utils/fileHelpers.js`** - File validation and conversion
- **`src/utils/audioHelpers.js`** - Audio utilities

## Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Browser Requirements

- **Chrome 49+** (recommended)
- **Firefox 25+**
- **Safari 14.1+**
- **Edge 79+**

Requires MediaRecorder API support for audio recording.

## Data Storage

- All data is stored in browser's **LocalStorage**
- Images and audio are stored as **base64 data URLs**
- No backend required
- Data persists across page refreshes
- Data is isolated per domain

## Common Issues

### Audio Recording Not Working
- Ensure you're using HTTPS or localhost
- Grant microphone permission when prompted
- Check browser compatibility

### Images Not Uploading
- Check file size (max 10MB)
- Ensure file type is supported (JPEG, PNG, GIF, WebP)

### Data Not Saving
- Check browser's LocalStorage isn't full
- Clear some space if needed (browser console → Application → LocalStorage)

## Customization Ideas

### Easy Customizations
1. **Change Colors**: Edit gradient in CSS files
2. **Add More Languages**: Modify button labels
3. **Change Storage**: Replace `storage.js` with API calls
4. **Add Sounds**: Enhance with sound effects

### Medium Customizations
1. **Add Quiz Mode**: Test children's learning
2. **Progress Tracking**: Track learning statistics
3. **Multiple Categories**: Organize by themes
4. **Export/Import**: Share content between users

### Advanced Customizations
1. **Cloud Storage**: Integrate with Firebase/Supabase
2. **Multi-user Support**: Add authentication
3. **PWA**: Make it work offline
4. **Speech Recognition**: Add speech-to-text

## Development Tips

### Hot Module Replacement
Changes auto-refresh thanks to Vite's HMR:
- Edit any component → see changes instantly
- Edit CSS → styles update without refresh

### Component Development
Each component is self-contained with:
- Component file (.jsx)
- Styles file (.css)
- Clear prop interfaces
- Single responsibility

### State Management
- Use `useState` for local state
- Use custom hooks for shared logic
- Use LocalStorage for persistence
- No external state library needed

### Debugging
```javascript
// Check stored data
console.log(localStorage.getItem('kothi_picture_audio_pairs'));

// Clear all data
localStorage.clear();
```

## Next Steps

1. **Read** `README.md` for full feature list
2. **Explore** `ARCHITECTURE.md` for design details
3. **Modify** components to fit your needs
4. **Deploy** to Vercel, Netlify, or GitHub Pages

## Deployment

### Build for Production
```bash
npm run build
```

This creates a `dist/` folder with optimized files.

### Deploy to Netlify (Example)
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

### Deploy to Vercel (Example)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

## Need Help?

- Check the browser console for errors
- Review component props in React DevTools
- Examine LocalStorage in browser DevTools
- Read the inline code comments

---

Happy coding! This is a fully functional, production-ready React application built with modern best practices.
