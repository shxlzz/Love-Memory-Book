# Love Memory Book 💑

A beautiful, interactive digital diary application to preserve and celebrate your cherished memories together as a couple.

## 🌟 Features

### 1. **📖 Digital Diary**
- Write and store beautiful memory entries
- Multiple elegant theme styles (Classic Romance, Vintage Traveller, Modern Minimalist, Midnight Secret)
- Each entry is dated and displayed in an elegant diary format
- Delete memories when needed

### 2. **📸 Media Upload**
- Attach photos and videos to each memory entry
- Preview media thumbnails in the diary and timeline
- Supports multiple file uploads per memory

### 3. **📅 Timeline View**
- Visualize all memories in chronological order
- Interactive timeline with beautiful design
- View memories with their attached media
- Filter and manage memories easily

### 4. **💑 Our Firsts Section**
- Dedicated section for recording relationship milestones
- Pre-defined milestone categories:
  - 💫 First Meeting
  - 🍽️ First Date
  - 💋 First Kiss
  - 💬 First "I Love You"
  - ✈️ First Trip Together
  - 🎁 First Gift
- Store dates and stories for each milestone
- Beautiful card-based layout

## 🎨 Themes

The app includes 4 beautiful themes:
1. **Classic Romance** - Red leather diary aesthetic with vintage paper
2. **Vintage Traveller** - Old paper look with handwriting style fonts
3. **Modern Minimalist** - Clean, minimal white design with blue accents
4. **Midnight Secret** - Dark theme with elegant typography

## 💾 Data Persistence

- All data is stored locally in your browser's localStorage
- Your memories are private and never sent to external servers
- Data persists even after closing the browser

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd "Love Memory Book"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

## 📝 How to Use

### Adding a Memory:
1. Click on the **"Diary"** tab
2. Fill in the memory date (auto-filled with today)
3. Write your memory in the text area
4. (Optional) Attach photos/videos
5. Click **"Save Memory ❤️"**

### Viewing Timeline:
1. Click on the **"Timeline"** tab
2. All memories are displayed in chronological order
3. View attached media for each memory
4. Delete old memories if needed

### Recording Firsts:
1. Click on the **"Our Firsts"** tab
2. Fill in the date for each milestone
3. Write the story behind each moment
4. Data is automatically saved

### Changing Theme:
1. Select your preferred theme from the dropdown in the header
2. Theme preference is saved automatically
3. All existing memories adapt to the new theme

## 📱 Responsive Design

The application is fully responsive and works beautifully on:
- Desktop computers
- Tablets
- Mobile phones

## 🛠️ Technology Stack

- **React** - UI framework
- **CSS3** - Styling with animations and gradients
- **LocalStorage API** - Data persistence
- **HTML5** - File upload support

## 📂 Project Structure

```
Love Memory Book/
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🎯 Key Components

- **DiaryBook** - Main diary display component with two-page layout
- **MemoryForm** - Form to add new memories with media support
- **TimelineView** - Chronological display of all memories
- **OurFirstsSection** - Section for recording relationship milestones

## 🔐 Privacy

All your data is stored locally on your device. No information is sent to external servers. Your memories are completely private!

## 🚀 Building for Production

To create a production build:

```bash
npm run build
```

This creates an optimized build in the `build` folder that can be deployed to any web server.

## 📄 License

This project is created with love for couples everywhere.

## 💝 Features to Consider

- Photo galleries with captions
- Shared access with partner
- Calendar view
- Search functionality
- Export memories as PDF
- Password protection

---

**Made with ❤️ for lovers everywhere**
