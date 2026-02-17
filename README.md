# Kothi - Language Learning for Kids

A modern, interactive React web application designed to help children learn their native language through picture-audio associations. Parents can upload pictures and record audio, while children learn by interacting with a simple, colorful interface.

## Features

### Parent Upload Mode
- **Image Upload**: Drag-and-drop or browse to upload pictures
- **Audio Recording**: Record audio directly in the browser with preview functionality
- **Picture Management**: Edit and delete picture-audio pairs
- **Gallery View**: Visual library of all uploaded content
- **Form Validation**: Comprehensive validation and error handling

### Child Training Mode
- **Large Touch-Friendly Interface**: Optimized for young children
- **Interactive Learning**: Click pictures to hear associated audio
- **Simple Navigation**: Easy-to-use arrow buttons and dot indicators
- **Visual Feedback**: Animated responses to interactions
- **Keyboard Support**: Arrow keys for navigation

## Technology Stack

- **React 18**: Modern functional components with hooks
- **Vite**: Fast development and build tool
- **Vanilla CSS**: No external CSS framework dependencies
- **Web APIs**: MediaRecorder API, FileReader API, LocalStorage API

## Architecture Highlights

### Component Structure
```
src/
├── components/
│   ├── ParentMode/           # Parent upload interface
│   │   ├── ParentMode.jsx    # Container component
│   │   ├── UploadForm.jsx    # Form coordinator
│   │   ├── ImageUploader.jsx # Image upload with drag-drop
│   │   ├── AudioRecorder.jsx # Audio recording interface
│   │   ├── PairsGallery.jsx  # Gallery view
│   │   └── PairCard.jsx      # Individual pair display
│   ├── ChildMode/            # Child training interface
│   │   ├── ChildMode.jsx     # Container component
│   │   └── PictureCard.jsx   # Large interactive card
│   └── Shared/               # Reusable components
│       ├── Button.jsx
│       ├── ErrorMessage.jsx
│       └── LoadingSpinner.jsx
├── hooks/                    # Custom React hooks
│   ├── useAudioRecorder.js
│   ├── useAudioPlayer.js
│   └── usePictureAudioPairs.js
├── utils/                    # Pure utility functions
│   ├── storage.js
│   ├── fileHelpers.js
│   └── audioHelpers.js
└── types/                    # Type definitions (JSDoc)
```

### Design Principles

1. **Single Responsibility**: Each component has one clear purpose
2. **Separation of Concerns**: Logic separated from presentation
3. **Loose Coupling**: Components communicate through props and callbacks
4. **Reusability**: Shared components used across modes
5. **Testability**: Pure functions and isolated logic
6. **Accessibility**: ARIA labels, keyboard navigation, focus management

### State Management

- **Local Storage**: Persistent data storage for picture-audio pairs
- **Custom Hooks**: Encapsulated state logic for recording, playback, and data management
- **Component State**: Local UI state managed with useState
- **No External Library**: Simplified state management without Redux/MobX

### Key Features

#### Audio Recording
- Browser-based recording using MediaRecorder API
- Record, pause, resume, and cancel functionality
- Duration tracking
- Audio preview before saving
- Error handling for unsupported browsers

#### Image Handling
- Drag-and-drop support
- File type validation (JPEG, PNG, GIF, WebP)
- File size validation (10MB max)
- Preview before upload
- Data URL storage

#### Data Persistence
- LocalStorage for client-side persistence
- Base64 encoding for images and audio
- CRUD operations abstracted in storage utilities
- Error recovery

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Browser Compatibility

- **Audio Recording**: Requires MediaRecorder API support
  - Chrome 49+
  - Firefox 25+
  - Safari 14.1+
  - Edge 79+

- **Drag and Drop**: All modern browsers
- **LocalStorage**: All modern browsers

## Usage Guide

### For Parents

1. **Switch to Parent Mode** (default on first load)
2. **Click "Add New Picture-Audio Pair"**
3. **Upload an image**:
   - Drag and drop an image file
   - Or click to browse
4. **Enter a name** for the picture
5. **Record audio**:
   - Click "Start Recording"
   - Speak the word or phrase
   - Click "Stop" when done
   - Preview the audio
   - Re-record if needed
6. **Save** the pair
7. **Manage pairs**:
   - View all pairs in the gallery
   - Edit existing pairs
   - Delete pairs you no longer need

### For Children

1. **Switch to Child Mode**
2. **Click on any picture** to hear its name
3. **Navigate** using:
   - Arrow buttons on screen
   - Dot indicators
   - Keyboard arrow keys (left/right)
4. **Learn** by repeating the words you hear

## File Structure Details

### Utility Functions (`/utils`)

All utility functions are pure and side-effect free:
- **storage.js**: LocalStorage CRUD operations
- **fileHelpers.js**: File validation and conversion
- **audioHelpers.js**: Audio formatting and playback helpers

### Custom Hooks (`/hooks`)

Encapsulated logic for complex features:
- **useAudioRecorder**: Complete recording state and controls
- **useAudioPlayer**: Audio playback management
- **usePictureAudioPairs**: Data persistence operations

### Styling Strategy

- **Component-scoped CSS**: Each component has its own CSS file
- **BEM-like naming**: Descriptive class names
- **No CSS-in-JS**: Vanilla CSS for simplicity
- **Responsive design**: Mobile-first approach
- **Accessibility**: Focus styles, high contrast

## Performance Considerations

- **Lazy loading**: Components loaded on demand
- **Event delegation**: Efficient event handling
- **Debouncing**: Where appropriate for user input
- **Memory management**: Cleanup of audio streams and object URLs

## Accessibility Features

- **ARIA labels**: Descriptive labels for screen readers
- **Keyboard navigation**: Full keyboard support
- **Focus management**: Clear focus indicators
- **Color contrast**: WCAG AA compliant
- **Touch targets**: Large, easy-to-tap buttons for children

## Future Enhancements

Potential improvements for future versions:
- Cloud storage integration
- Multiple language support
- Quiz mode for testing
- Progress tracking
- Parent analytics
- Image editing tools
- Audio enhancement
- Social sharing
- Offline PWA support

## License

This project is created for educational purposes.

## Contributing

This is a demonstration project showcasing modern React development practices.

---

Built with modern React best practices, emphasizing modularity, maintainability, and user experience.
