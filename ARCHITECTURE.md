# Architecture Documentation

## Component Hierarchy

```
App (Main Container)
├── ModeSwitch (Mode Toggle)
│
├── ParentMode (Parent Upload Interface)
│   ├── UploadForm (Form Container)
│   │   ├── ImageUploader (Drag & Drop)
│   │   ├── AudioRecorder (Recording Controls)
│   │   │   └── useAudioRecorder (Hook)
│   │   └── Button, ErrorMessage (Shared)
│   │
│   └── PairsGallery (Gallery View)
│       └── PairCard[] (Individual Cards)
│           ├── useAudioPlayer (Hook)
│           └── Button (Shared)
│
└── ChildMode (Child Training Interface)
    ├── PictureCard (Large Interactive Card)
    │   └── useAudioPlayer (Hook)
    └── Navigation Controls
```

## Data Flow

### Parent Mode Flow
```
1. User uploads image → ImageUploader
   └── Validates file → fileHelpers.js
   └── Converts to DataURL → fileHelpers.js
   └── Updates UploadForm state

2. User records audio → AudioRecorder
   └── useAudioRecorder hook manages recording
   └── Returns audio blob
   └── Updates UploadForm state

3. User submits form → UploadForm
   └── Validates data
   └── Creates pair object with unique ID
   └── Calls ParentMode.handleFormSubmit()
   └── Updates usePictureAudioPairs hook
   └── Saves to LocalStorage via storage.js
   └── Updates UI state

4. User edits/deletes → PairCard
   └── Calls ParentMode handlers
   └── Updates through usePictureAudioPairs
   └── Persists to LocalStorage
```

### Child Mode Flow
```
1. Component mounts → ChildMode
   └── Loads pairs via usePictureAudioPairs
   └── Reads from LocalStorage
   └── Displays first picture

2. User clicks picture → PictureCard
   └── Triggers onClick handler
   └── useAudioPlayer.play(audioUrl)
   └── Shows animation
   └── Plays audio

3. User navigates → Navigation Controls
   └── Updates currentIndex state
   └── Displays new PictureCard
```

## State Management Strategy

### Component-Level State (useState)
- **App.jsx**: Current mode ('parent' | 'child')
- **ParentMode.jsx**: showForm, editingPair
- **UploadForm.jsx**: imageFile, audioBlob, name, validation errors
- **ImageUploader.jsx**: isDragging, error, preview
- **AudioRecorder.jsx**: Recording states (handled by hook)
- **ChildMode.jsx**: currentIndex

### Custom Hook State (Shared Logic)
- **useAudioRecorder**: isRecording, isPaused, duration, audioBlob, error
- **useAudioPlayer**: isPlaying, error
- **usePictureAudioPairs**: pairs[], isLoading, error

### Persistent State (LocalStorage)
- Picture-audio pairs array
- Stored as JSON with base64 encoded images and audio

## Separation of Concerns

### Presentational Components
Pure components that receive data via props and emit events:
- Button
- ErrorMessage
- LoadingSpinner
- PictureCard (mostly presentational with local audio state)
- PairCard

### Container Components
Manage state and orchestrate child components:
- App
- ParentMode
- ChildMode
- UploadForm

### Logic Components
Encapsulate complex logic:
- useAudioRecorder (recording logic)
- useAudioPlayer (playback logic)
- usePictureAudioPairs (data persistence)

### Utility Modules
Pure functions, no state or side effects:
- storage.js (LocalStorage operations)
- fileHelpers.js (File validation and conversion)
- audioHelpers.js (Audio utilities)

## Design Patterns

### 1. Custom Hook Pattern
Encapsulates stateful logic for reuse:
```javascript
// useAudioRecorder provides complete recording functionality
const {
  isRecording,
  audioBlob,
  startRecording,
  stopRecording
} = useAudioRecorder();
```

### 2. Controlled Component Pattern
Form inputs controlled by React state:
```javascript
<input
  value={name}
  onChange={(e) => setName(e.target.value)}
/>
```

### 3. Compound Component Pattern
Components designed to work together:
```javascript
<UploadForm>
  <ImageUploader />
  <AudioRecorder />
</UploadForm>
```

### 4. Render Props Pattern (Implicit)
State and behavior passed down via props:
```javascript
<PairCard
  pair={data}
  onEdit={handler}
  onDelete={handler}
/>
```

### 5. Container/Presenter Pattern
Separation of logic and presentation:
- ParentMode (Container) → PairsGallery (Presenter)
- UploadForm (Container) → ImageUploader (Presenter)

## Key Abstractions

### 1. Storage Abstraction
`storage.js` provides a clean API over LocalStorage:
- Hides implementation details
- Handles errors gracefully
- Easy to swap for different storage (e.g., IndexedDB, API)

### 2. Audio Abstraction
Audio operations encapsulated in hooks and utils:
- `useAudioRecorder`: Recording operations
- `useAudioPlayer`: Playback operations
- `audioHelpers.js`: Pure audio utilities

### 3. File Handling Abstraction
File operations in pure functions:
- Validation separated from UI
- Conversion logic reusable
- Easy to test

## Error Handling Strategy

### Levels of Error Handling

1. **Utility Level**: Try-catch in pure functions
   ```javascript
   try {
     return JSON.parse(data);
   } catch (error) {
     console.error('Parse error:', error);
     return defaultValue;
   }
   ```

2. **Hook Level**: Error state management
   ```javascript
   const [error, setError] = useState(null);
   // Set error on failure
   // Expose to components
   ```

3. **Component Level**: Display to user
   ```javascript
   <ErrorMessage message={error} />
   ```

### Error Recovery
- Graceful degradation
- User-friendly error messages
- Dismiss capability
- Don't crash the app

## Performance Optimizations

### Implemented
1. **Event Delegation**: Efficient event handling in galleries
2. **Conditional Rendering**: Only render active mode
3. **Data URL Storage**: Avoid repeated file reads
4. **CSS Transitions**: Hardware-accelerated animations

### Future Optimizations
1. **React.memo**: Prevent unnecessary re-renders
2. **useCallback**: Stabilize function references
3. **useMemo**: Memoize expensive calculations
4. **Code Splitting**: Dynamic imports for modes
5. **Image Compression**: Reduce storage size

## Accessibility Strategy

### Semantic HTML
- Proper heading hierarchy
- Button elements for actions
- Form labels and inputs

### ARIA Attributes
- role="button" for clickable divs
- aria-label for icon buttons
- aria-pressed for toggle states

### Keyboard Navigation
- Tab order
- Enter/Space activation
- Arrow key navigation in Child Mode

### Focus Management
- Visible focus indicators
- Focus trap in modals (if added)
- Logical tab order

## Testing Strategy (Future)

### Unit Tests
- Utility functions (pure, easy to test)
- Custom hooks (with React Testing Library)
- Validation logic

### Integration Tests
- Component interactions
- Form submissions
- Data persistence

### E2E Tests
- Complete user workflows
- Parent: Upload → Record → Save
- Child: View → Navigate → Play

## Scalability Considerations

### Current Limitations
- LocalStorage size limit (~5-10MB)
- No multi-user support
- No data sync across devices

### Scaling Solutions
1. **Backend Integration**
   - Replace storage.js with API calls
   - Keep same interface
   - Add authentication

2. **State Management**
   - Add Context API for global state
   - Or use Zustand/Redux if needed

3. **Media Handling**
   - Upload to cloud storage (S3, Cloudinary)
   - Store URLs instead of data URLs
   - Add image optimization

4. **Performance**
   - Pagination for large galleries
   - Virtual scrolling
   - Lazy loading images

## Code Quality Principles

### Followed Throughout
1. **DRY**: Reusable components and utilities
2. **KISS**: Simple, readable code
3. **YAGNI**: No premature features
4. **SOLID**: Especially Single Responsibility
5. **Consistency**: Naming, structure, patterns

### Code Review Checklist
- [ ] Component has single responsibility
- [ ] Props are well-defined and minimal
- [ ] Error handling is present
- [ ] Accessibility considered
- [ ] Responsive design tested
- [ ] No prop drilling (keep hierarchy flat)
- [ ] Consistent naming conventions
- [ ] Comments explain "why", not "what"

---

This architecture supports maintainability, testability, and future enhancements while keeping the codebase simple and accessible.
