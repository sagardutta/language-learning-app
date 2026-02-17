# Installation Test Checklist

## Pre-Installation Verification

### System Requirements
- [ ] Node.js 16+ installed (`node --version`)
- [ ] npm 7+ installed (`npm --version`)
- [ ] Modern browser (Chrome, Firefox, Safari, Edge)

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

**Expected Output:**
- No error messages
- `node_modules/` directory created
- `package-lock.json` created

**Verify:**
```bash
ls node_modules | wc -l
# Should show 100+ packages
```

### 2. Start Development Server
```bash
npm run dev
```

**Expected Output:**
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
➜  press h + enter to show help
```

**Verify:**
- Server starts without errors
- Opens in browser automatically
- Console shows no errors

### 3. Manual Feature Testing

#### Parent Mode Tests

**Test 1: Image Upload**
- [ ] Drag and drop an image → Preview appears
- [ ] Click to browse → File picker opens
- [ ] Upload invalid file → Error message displays
- [ ] Upload large file (>10MB) → Error message displays

**Test 2: Audio Recording**
- [ ] Click "Start Recording" → Red dot appears, timer starts
- [ ] Click "Pause" → Timer stops, dot turns yellow
- [ ] Click "Resume" → Timer continues
- [ ] Click "Stop" → Audio recorded message appears
- [ ] Click "Play Preview" → Audio plays
- [ ] Click "Record Again" → Reset to initial state

**Test 3: Form Submission**
- [ ] Submit without image → Error message
- [ ] Submit without audio → Error message
- [ ] Submit without name → Error message
- [ ] Submit complete form → Pair appears in gallery
- [ ] Check LocalStorage → Data persisted

**Test 4: Gallery Management**
- [ ] Gallery displays uploaded pair
- [ ] Click "Play" → Audio plays
- [ ] Click "Edit" → Form opens with data
- [ ] Click "Delete" → Confirmation dialog
- [ ] Confirm delete → Pair removed

#### Child Mode Tests

**Test 5: Mode Switching**
- [ ] Click "Child Mode" → Interface changes
- [ ] Purple gradient background appears
- [ ] Large picture displays
- [ ] Navigation controls visible

**Test 6: Picture Interaction**
- [ ] Click picture → Audio plays
- [ ] Animation appears during playback
- [ ] Click during playback → No double play

**Test 7: Navigation**
- [ ] Click right arrow → Next picture
- [ ] Click left arrow → Previous picture
- [ ] Click dot indicator → Jump to picture
- [ ] Press right arrow key → Next picture
- [ ] Press left arrow key → Previous picture
- [ ] At last picture, next → Loop to first
- [ ] At first picture, previous → Loop to last

**Test 8: Empty State**
- [ ] Delete all pairs
- [ ] Child mode shows empty state message
- [ ] Message is clear and friendly

### 4. Responsive Design Tests

**Mobile (375px width)**
- [ ] Open DevTools → Toggle device toolbar
- [ ] Set to iPhone SE or similar
- [ ] Parent mode: Form is usable
- [ ] Child mode: Picture fills screen
- [ ] Buttons are tappable (44px+)
- [ ] No horizontal scroll

**Tablet (768px width)**
- [ ] Set to iPad or similar
- [ ] Gallery shows 2 columns
- [ ] Navigation controls accessible
- [ ] Text is readable

**Desktop (1200px+)**
- [ ] Gallery shows 3+ columns
- [ ] Forms are centered
- [ ] Mode switch visible
- [ ] Everything properly spaced

### 5. Browser Compatibility Tests

**Chrome/Edge**
- [ ] All features work
- [ ] Audio recording works
- [ ] No console errors

**Firefox**
- [ ] All features work
- [ ] Audio recording works
- [ ] No console errors

**Safari** (if available)
- [ ] All features work
- [ ] Audio recording works
- [ ] Check permissions dialog

### 6. Accessibility Tests

**Keyboard Navigation**
- [ ] Tab through all interactive elements
- [ ] Focus indicators visible
- [ ] Enter/Space activate buttons
- [ ] Arrow keys work in child mode

**Screen Reader** (if available)
- [ ] ARIA labels present
- [ ] Buttons have descriptive labels
- [ ] Images have alt text

**Color Contrast**
- [ ] Text is readable
- [ ] Buttons have sufficient contrast
- [ ] Error messages stand out

### 7. Performance Tests

**Load Time**
- [ ] Initial load < 3 seconds
- [ ] No lag in interactions
- [ ] Smooth animations

**Storage**
- [ ] Add 10+ pairs → No slowdown
- [ ] Check LocalStorage size
- [ ] Data loads quickly

### 8. Error Handling Tests

**Network**
- [ ] (Not applicable - no network calls)

**Storage Full**
- [ ] Fill LocalStorage → Graceful error
- [ ] Clear message to user

**Invalid Data**
- [ ] Corrupt LocalStorage → App doesn't crash
- [ ] Falls back to empty state

**Microphone Denied**
- [ ] Deny permission → Clear error message
- [ ] Explanation provided

### 9. Build & Deploy Tests

**Production Build**
```bash
npm run build
```

**Verify:**
- [ ] Build completes successfully
- [ ] `dist/` folder created
- [ ] Files are minified
- [ ] Size is reasonable (<500KB)

**Preview Build**
```bash
npm run preview
```

**Verify:**
- [ ] Build serves correctly
- [ ] All features work in production mode
- [ ] No console errors

### 10. Code Quality Tests

**ESLint** (if configured)
```bash
npm run lint
```

**Manual Review**
- [ ] No unused imports
- [ ] No console.log in production code
- [ ] Consistent formatting
- [ ] Comments are helpful

## Post-Installation Verification

### LocalStorage Check
1. Open DevTools → Application → LocalStorage
2. Find `kothi_picture_audio_pairs`
3. Verify data structure is correct

### Console Check
- [ ] No errors in console
- [ ] No warnings (or only expected ones)
- [ ] Clean console output

### File Structure Check
```bash
ls -la src/
ls -la src/components/
ls -la src/hooks/
ls -la src/utils/
```

**Verify:**
- [ ] All expected directories exist
- [ ] All component files present
- [ ] No extra/unexpected files

## Common Issues & Solutions

### Issue: npm install fails
**Solution:**
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### Issue: Port 3000 already in use
**Solution:**
- Kill process on port 3000
- Or change port in `vite.config.js`

### Issue: Audio recording not working
**Solution:**
- Use HTTPS or localhost
- Grant microphone permission
- Check browser compatibility

### Issue: Images not displaying
**Solution:**
- Check file size (<10MB)
- Verify file format (JPEG, PNG, GIF, WebP)
- Check browser console for errors

### Issue: Data not persisting
**Solution:**
- Check LocalStorage is enabled
- Clear old data if corrupted
- Check browser privacy settings

## Success Criteria

All checkboxes above should be checked for a successful installation. If any critical feature fails, review the relevant code section in the documentation.

## Next Steps After Testing

1. ✓ Installation verified
2. → Read QUICKSTART.md for usage guide
3. → Read ARCHITECTURE.md for code structure
4. → Start customizing for your needs
5. → Deploy to production

---

**Note:** This checklist ensures the application is working correctly in your environment before development or deployment.
