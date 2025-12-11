# 🛠️ Developer Documentation - Love Memory Book

## Component Architecture

### Component Hierarchy
```
App (Main)
├── Header
│   └── Theme Selector
├── Navigation Tabs
└── Content Container
    ├── DiaryBook (conditional)
    │   └── MemoryForm
    ├── TimelineView (conditional)
    └── OurFirstsSection (conditional)
```

## Components Reference

### 1. **App Component** (Main Container)
**File:** `App.js`
**Role:** Root component managing overall state and routing

#### State Variables:
```javascript
const [theme, setTheme] = useState('classic');           // Current theme
const [currentInput, setCurrentInput] = useState('');     // For textarea
const [entries, setEntries] = useState([]);               // All memories
const [activeTab, setActiveTab] = useState('diary');      // Current tab
const [firsts, setFirsts] = useState({});                 // Milestone data
```

#### Key Functions:
```javascript
handleAddMemory(memory)          // Adds new memory entry
handleDeleteEntry(index)          // Removes memory entry
handleThemeChange(newTheme)        // Updates theme and saves
```

#### Effects:
- Load from localStorage on mount
- Auto-save entries on change
- Auto-save firsts on change

---

### 2. **DiaryBook Component**
**File:** `App.js`
**Role:** Main diary display with two-page layout

#### Props:
```javascript
{
  theme: string,                  // Current theme name
  entries: array,                 // Array of memory objects
  currentInput: string,           // Current textarea value
  setCurrentInput: function,      // Updates textarea
  onAddMemory: function,          // Callback to add memory
  onDeleteEntry: function,        // Callback to delete memory
  firsts: object,                 // Milestone data
  setFirsts: function             // Updates firsts
}
```

#### Features:
- Left page: displays past memories
- Right page: memory form
- Responsive layout
- Theme-aware styling

---

### 3. **MemoryForm Component**
**File:** `App.js`
**Role:** Form to create new memories

#### Props:
```javascript
{
  onAddMemory: function   // Called with memory object
}
```

#### State:
```javascript
const [memoryText, setMemoryText] = useState('');
const [memoryDate, setMemoryDate] = useState(new Date().toISOString().split('T')[0]);
const [mediaFiles, setMediaFiles] = useState([]);
```

#### Methods:
```javascript
handleMediaUpload(e)           // Processes file uploads
handleSubmit()                 // Creates memory object
removeMedia(index)             // Removes media file
```

#### Features:
- Date picker (defaults to today)
- Text area for memory content
- Media upload with preview
- Media removal functionality
- Form validation (text required)

---

### 4. **TimelineView Component**
**File:** `App.js`
**Role:** Chronological display of memories

#### Props:
```javascript
{
  timelineEntries: array,       // Memories to display
  onDeleteEntry: function       // Delete callback
}
```

#### Features:
- Sorts entries by date (newest first)
- Visual timeline with markers
- Media gallery per entry
- Delete buttons for each entry
- Responsive design

#### Layout:
- Centered vertical timeline
- Alternating left/right content
- Circular markers
- Shadow effects

---

### 5. **OurFirstsSection Component**
**File:** `App.js`
**Role:** Manage relationship milestones

#### Props:
```javascript
{
  firsts: object,       // Current firsts data
  setFirsts: function   // Updates firsts
}
```

#### Milestone Configuration:
```javascript
const firstsPrompts = [
  { key: 'firstMeeting', label: '💫 First Meeting' },
  { key: 'firstDate', label: '🍽️ First Date' },
  { key: 'firstKiss', label: '💋 First Kiss' },
  { key: 'firstLoveWords', label: '💬 First "I Love You"' },
  { key: 'firstTrip', label: '✈️ First Trip Together' },
  { key: 'firstGift', label: '🎁 First Gift' },
];
```

#### Features:
- 6 predefined milestones
- Date input for each
- Story text area for each
- Card-based layout
- Auto-saves on change

#### Storage Structure:
```javascript
{
  firstMeeting: "2020-01-10",
  firstMeeting_story: "We met at...",
  firstDate: "2020-01-17",
  firstDate_story: "Our first date was...",
  // ... etc
}
```

---

## Data Structures

### Memory Object
```javascript
{
  text: string,                          // Memory content
  date: string,                          // ISO date (YYYY-MM-DD)
  mediaFiles: array<string>              // Array of base64 data URLs
}
```

### Entries Array
```javascript
Array<MemoryObject>                      // Array of memories
// Stored newest first
// Stored in localStorage as JSON
```

### Firsts Object
```javascript
{
  [key_name]: string,                    // Date string (YYYY-MM-DD)
  [key_name_story]: string,              // Story text
  // Repeated for each milestone
}
```

---

## localStorage API Usage

### Keys Used:
```javascript
'loveBookEntries'     // JSON array of memories
'loveBookTheme'       // Current theme name
'loveBookFirsts'      // JSON object of milestone data
```

### Save Operations:
```javascript
// Save entries
localStorage.setItem('loveBookEntries', JSON.stringify(entries));

// Save theme
localStorage.setItem('loveBookTheme', newTheme);

// Save firsts
localStorage.setItem('loveBookFirsts', JSON.stringify(firsts));
```

### Load Operations:
```javascript
const saved = localStorage.getItem('loveBookEntries');
if (saved) {
  setEntries(JSON.parse(saved));
}
```

---

## CSS Architecture

### BEM Naming Convention:
```
.block-name
.block-name__element
.block-name--modifier
```

### Theme Classes:
```css
.theme-classic { }
.theme-classic .diary-page { }
.theme-classic .save-button { }
```

### Responsive Classes:
```css
@media (max-width: 768px) { }
@media (max-width: 480px) { }
```

### Key CSS Classes:
```
Layout:
- .app-wrapper
- .app-header
- .nav-tabs
- .content-container
- .diary-container
- .diary-book

Components:
- .diary-page
- .memory-form
- .timeline-container
- .our-firsts-container

Elements:
- .memory-entry
- .form-group
- .timeline-item
- .first-card
```

---

## Styling Variables

### Colors:
```css
Primary Red:      #e74c3c
Dark Red:         #c0392b
Dark Blue:        #1a1a2e, #16213e
Light White:      #ffffff
Cream:            #f4e4bc
Modern Blue:      #3498db
```

### Typography:
```css
Display:  'Dancing Script', cursive
Serif:    'Playfair Display', serif
Hand:     'Indie Flower', cursive
Sans:     'Quicksand', sans-serif
```

### Spacing:
```css
Small:   5px, 10px
Medium:  15px, 20px
Large:   25px, 30px
```

---

## Event Handling

### Key Event Handlers:

#### App Component:
```javascript
onChange={(e) => handleThemeChange(e.target.value)}    // Theme selector
onClick={() => setActiveTab('diary')}                  // Tab buttons
onClick={() => setActiveTab('timeline')}
onClick={() => setActiveTab('firsts')}
```

#### MemoryForm:
```javascript
onChange={(e) => setMemoryText(e.target.value)}       // Text input
onChange={(e) => setMemoryDate(e.target.value)}       // Date input
onChange={handleMediaUpload}                           // File upload
onClick={() => handleSubmit()}                         // Submit button
onClick={() => removeMedia(index)}                     // Remove media
```

#### TimelineView:
```javascript
onClick={() => onDeleteEntry(index)}                  // Delete entry
```

#### OurFirstsSection:
```javascript
onChange={(e) => handleFirstChange(key, e.target.value)}  // Input change
```

---

## File Handling

### Media Upload Process:
```javascript
1. User selects file(s) via input
2. onChange handler triggered
3. FileReader reads file as Data URL
4. Base64 string stored in state
5. Preview shown to user
6. Optional: User removes media
7. On save: mediaFiles array sent with memory
8. Entire memory object stored to localStorage
```

### File Size Considerations:
```javascript
// Base64 encoding increases size by ~33%
// localStorage typically supports 5-10MB
// Example: 3MB image = ~4MB in localStorage
```

---

## Responsive Design Implementation

### Mobile-First Approach:
```css
/* Base styles for mobile */
.component { }

/* Tablet and up */
@media (min-width: 769px) { }

/* Desktop */
@media (min-width: 1200px) { }
```

### Key Breakpoints:
```
- 480px:  Extra small devices
- 768px:  Tablets
- 1200px: Large desktop
```

### Responsive Components:
- **Diary Book:** Stack vertical on mobile
- **Timeline:** Single-column on mobile
- **Firsts Grid:** Single column → Multi-column
- **Navigation:** Wrapping on small screens

---

## Performance Optimization

### Current Optimizations:
1. **useState** for local state (efficient updates)
2. **useEffect** for side effects (proper cleanup)
3. **CSS Grid/Flexbox** (efficient layouts)
4. **Media thumbnails** (downsized display)

### Potential Improvements:
1. **React.memo** - Prevent unnecessary re-renders
2. **useCallback** - Memoize functions
3. **Code splitting** - Lazy load components
4. **Image optimization** - Compress uploads
5. **Pagination** - Load memories in chunks

---

## Browser Compatibility

### Supported Features:
- ✅ localStorage API
- ✅ FileReader API
- ✅ CSS Grid & Flexbox
- ✅ Gradient backgrounds
- ✅ Box shadows
- ✅ CSS transforms

### Tested Browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Fallbacks:
- No fallback for localStorage (assume modern browser)
- CSS Flexbox fallback to float layouts if needed

---

## Development Workflow

### Install Dependencies:
```bash
npm install
```

### Run Development Server:
```bash
npm start
```

### Build for Production:
```bash
npm run build
```

### Test Application:
```bash
npm test
```

### File Structure:
```
src/
├── App.js          (Main component)
├── App.css         (All styling)
├── index.js        (Entry point)
└── index.css       (Global styles)

public/
└── index.html      (HTML template)

Root/
├── package.json    (Dependencies)
├── README.md       (User guide)
├── QUICKSTART.md   (Quick setup)
├── FEATURES.md     (Feature docs)
└── DEVELOPER.md    (This file)
```

---

## Debugging Tips

### Check localStorage:
```javascript
// In browser console
localStorage.getItem('loveBookEntries')
localStorage.getItem('loveBookTheme')
localStorage.getItem('loveBookFirsts')
```

### Monitor State Changes:
```javascript
// Add console.logs in useEffect
useEffect(() => {
  console.log('Entries updated:', entries);
}, [entries]);
```

### Test Media Upload:
```javascript
// Check base64 strings in console
const files = e.target.files;
console.log('Selected files:', files);
```

### Inspect Theme:
```css
/* Check computed styles */
const styles = window.getComputedStyle(element);
console.log(styles);
```

---

## Common Modifications

### Add New Theme:
```javascript
// 1. Add to theme selector in App.js
<option value="newtheme">New Theme</option>

// 2. Add CSS in App.css
.theme-newtheme .diary-book {
  background: #color;
}
.theme-newtheme .diary-page {
  background-color: #color;
  color: #color;
}
```

### Add New Milestone:
```javascript
// 1. Add to firstsPrompts array
{ key: 'newMilestone', label: '💕 New Milestone' }

// 2. Component automatically creates input fields
```

### Modify Colors:
```css
/* Search and replace in App.css */
#e74c3c     (Primary red)
#c0392b     (Dark red)
#ffffff     (White)
```

### Change Fonts:
```css
/* Update font imports */
@import url('new-font-url');

/* Update font-family */
font-family: 'New Font', fallback;
```

---

## API Reference

### Key Functions:

#### App.handleAddMemory(memory)
**Purpose:** Add new memory to entries
**Params:** `{ text, date, mediaFiles }`
**Returns:** void
**Side Effects:** Updates state, saves to localStorage, shows alert

#### App.handleDeleteEntry(index)
**Purpose:** Remove memory by index
**Params:** `index` (number)
**Returns:** void
**Side Effects:** Shows confirmation, updates state, saves to localStorage

#### App.handleThemeChange(newTheme)
**Purpose:** Switch theme
**Params:** `newTheme` (string: 'classic'|'vintage'|'modern'|'midnight')
**Returns:** void
**Side Effects:** Updates state, saves to localStorage

#### MemoryForm.handleMediaUpload(e)
**Purpose:** Process selected files
**Params:** `e` (change event from input)
**Returns:** void
**Side Effects:** Reads files, converts to base64, updates state

---

## Testing Scenarios

### Test Case 1: Add Memory
1. Write text in memory form
2. Click Save Memory
3. Verify entry appears in diary
4. Refresh page
5. Verify entry still exists

### Test Case 2: Upload Media
1. Select photo from computer
2. See preview thumbnail
3. Submit with memory
4. Verify photo in timeline
5. Verify photo persists on reload

### Test Case 3: Timeline Display
1. Add 5+ memories with different dates
2. Click Timeline tab
3. Verify chronological order
4. Verify dates display correctly

### Test Case 4: Theme Switching
1. Change theme to each option
2. Verify colors update
3. Verify fonts change
4. Refresh page
5. Verify theme persists

### Test Case 5: Firsts Section
1. Fill first meeting date
2. Add story
3. Fill another milestone
4. Check localStorage
5. Refresh and verify data

---

## Troubleshooting Guide

### Memory Not Saving:
1. Check console for errors
2. Verify localStorage is not full
3. Check if entering valid text
4. Try clearing cache and reload

### Media Not Uploading:
1. Check file format
2. Verify file size reasonable
3. Try different browser
4. Check console for FileReader errors

### Theme Not Changing:
1. Verify dropdown selecting
2. Check if class names in CSS match
3. Clear cache and refresh
4. Check localStorage.getItem('loveBookTheme')

### Performance Issues:
1. Reduce number of memories if many
2. Compress large media files
3. Clear browser cache
4. Try different browser

---

## Version History

### v1.0.0 (Initial Release)
- ✅ Diary with date support
- ✅ Media upload functionality
- ✅ Timeline view
- ✅ Our Firsts section
- ✅ 4 themes
- ✅ localStorage persistence
- ✅ Responsive design

### Future Versions:
- 🔜 Cloud sync
- 🔜 Sharing features
- 🔜 Edit memories
- 🔜 Search functionality
- 🔜 Categories/tags
- 🔜 Export to PDF

---

**Created with ❤️ by developers for love**
