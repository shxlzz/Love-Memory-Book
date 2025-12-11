# 🛠️ Installation & Setup Guide

## System Requirements

Before installing, make sure you have:
- **Node.js** (v14.0.0 or higher) - [Download](https://nodejs.org/)
- **npm** (v6.0.0 or higher) - Comes with Node.js
- **A code editor** (VS Code recommended) - [Download](https://code.visualstudio.com/)
- **Modern web browser** (Chrome, Firefox, Safari, or Edge)

---

## ✅ Verify Prerequisites

### Check Node.js Installation
Open your terminal/command prompt and run:
```bash
node --version
```
You should see something like: `v16.14.0` (version number)

### Check npm Installation
```bash
npm --version
```
You should see something like: `8.3.1` (version number)

---

## 📥 Installation Steps

### Step 1: Navigate to Project Directory
```bash
cd "Love Memory Book"
```
This takes you to the project folder.

### Step 2: Install Dependencies
```bash
npm install
```
This creates a `node_modules` folder and installs all required packages.
**Wait time:** 2-5 minutes depending on internet speed

**Expected output:**
```
added 1000+ packages in 2m
```

### Step 3: Start Development Server
```bash
npm start
```
This launches the React development server.

**Expected output:**
```
Compiled successfully!

You can now view love-memory-book in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

### Step 4: Open in Browser
Your browser will automatically open to `http://localhost:3000`

✅ **Your app is now running!**

---

## 🎉 First Launch Checklist

When you first open the app, verify:
- ✅ Header shows "❤️ Our Love Memory Book"
- ✅ Three tabs visible: "📖 Diary", "📅 Timeline", "💑 Our Firsts"
- ✅ Theme selector works in header
- ✅ Diary page shows left (memories) and right (write) sides
- ✅ Can type in memory text area
- ✅ Can select dates
- ✅ Can attach files
- ✅ Save button is functional

If all checks pass, you're ready to go! 🎉

---

## 🚀 Running the Application

### Development Mode
```bash
npm start
```
- **Port:** http://localhost:3000
- **Auto-refresh:** On file save
- **Console:** Shows errors and warnings
- **Memory:** Hot reloads changes

### Production Build
```bash
npm run build
```
Creates optimized `build/` folder for deployment

### Testing
```bash
npm test
```
Runs any unit tests

---

## 🆘 Troubleshooting

### Problem 1: "npm: command not found"
**Solution:**
1. Node.js is not installed
2. Download from https://nodejs.org/
3. Install and restart terminal
4. Try `npm --version` again

### Problem 2: Port 3000 Already in Use
**Error Message:** `Something is already listening on port 3000`

**Solution A - Kill process (Recommended):**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

**Solution B - Use different port:**
```bash
PORT=3001 npm start
```

### Problem 3: "Cannot find module react"
**Error:** `Cannot find module 'react'`

**Solution:**
1. Make sure you ran `npm install`
2. Delete `node_modules` folder
3. Delete `package-lock.json` file
4. Run `npm install` again

```bash
rm -r node_modules
rm package-lock.json
npm install
```

### Problem 4: Memories Not Saving
**Symptoms:** Memories disappear after page refresh

**Possible Causes:**
- Private/Incognito window (no persistence)
- localStorage disabled
- Browser cache cleared
- Insufficient storage space

**Solutions:**
1. Use regular browser window (not incognito)
2. Enable localStorage in browser settings
3. Try a different browser
4. Free up browser storage space
5. Check console for errors (F12)

### Problem 5: Media Files Not Uploading
**Symptoms:** Photos/videos won't upload

**Possible Causes:**
- Unsupported file format
- File too large
- Browser storage full
- JavaScript error

**Solutions:**
1. Check file format (JPG, PNG, MP4, etc.)
2. Try smaller file (< 2MB)
3. Clear browser cache
4. Try different browser
5. Check browser console (F12) for errors

### Problem 6: App Loads but Looks Broken
**Symptoms:** Layout broken, colors wrong, buttons missing

**Possible Causes:**
- CSS not loaded
- Browser cache issue
- JavaScript error
- Partial install

**Solutions:**
```bash
# Hard refresh browser
Ctrl+Shift+R  (Windows/Linux)
Cmd+Shift+R   (Mac)

# Or clear cache and reload
1. Open DevTools (F12)
2. Right-click refresh button
3. Select "Empty cache and hard refresh"

# Or restart server
1. Ctrl+C in terminal (stop server)
2. npm start (restart)
```

### Problem 7: "ENOSPC: no space left on device"
**Error:** Happens during npm install

**Solution:**
- Your disk is full
- Free up space on hard drive
- Try on a different drive/computer
- Delete old files/applications

### Problem 8: Terminal Shows Errors
**Solution:**
1. Check error message carefully
2. Copy error to search engine
3. Check npm documentation
4. Reinstall dependencies
5. Update Node.js to latest version

### Problem 9: Can't Find Project Folder
**Solution:**
```bash
# List current directory contents
dir  (Windows)
ls   (Mac/Linux)

# Find Love Memory Book folder
dir /s "Love Memory Book"  (Windows)

# Navigate to it
cd "C:\Users\ASUS\Desktop\Love Memory Book"
```

### Problem 10: App Crashes on Startup
**Solution:**
1. Check console for error messages (F12)
2. Verify all files exist in src/ folder
3. Check for syntax errors in code
4. Restart development server
5. Reinstall dependencies

```bash
npm install
npm start
```

---

## 🔧 Environment Setup

### VS Code Setup (Recommended)
1. Download VS Code: https://code.visualstudio.com/
2. Open the project folder in VS Code
3. Install recommended extensions:
   - ES7+ React/Redux/React-Native snippets
   - Prettier - Code formatter
   - Live Server
   - Thunder Client (for API testing)

### Terminal/Command Prompt
- **Windows:** Use PowerShell or CMD
- **Mac:** Use Terminal.app
- **Linux:** Use your preferred terminal
- **VS Code:** Use built-in terminal (Ctrl+`)

---

## 📝 Important Notes

### Package.json
Located in root directory, defines:
- Project metadata
- Dependencies (react, react-scripts)
- Scripts (start, build, test)
- Never edit version numbers without reason

### node_modules Folder
- Created after `npm install`
- Contains all dependencies
- NOT needed for version control (in .gitignore)
- Safe to delete and reinstall with `npm install`

### Browser Storage
- localStorage holds your memories
- ~5-10MB limit (varies by browser)
- Cleared by "Clear browsing data"
- Survives browser restart

### File Paths
- Forward slashes work on all platforms
- Backslashes only on Windows
- Relative paths from project root
- Absolute paths usually not needed

---

## 🚀 Advanced Setup

### Using Different Terminals
**PowerShell (Windows):**
```powershell
cd "Love Memory Book"
npm start
```

**Bash (Mac/Linux):**
```bash
cd "Love Memory Book"
npm start
```

**Git Bash (Windows):**
```bash
cd "Love Memory Book"
npm start
```

### Using IDE Terminals
**VS Code Terminal:**
1. Press Ctrl+`
2. Automatically opens in project root
3. Run: `npm start`

**WebStorm/IntelliJ:**
1. Terminal at bottom → New Session
2. Run: `npm start`

### Development Tools
**React Developer Tools:**
- Browser extension for debugging
- Shows component tree
- Inspects state/props
- Download from browser extension store

**VS Code Debugger:**
1. Install VS Code
2. Install Debugger for Chrome extension
3. Set breakpoints in code
4. Press F5 to start debugging

---

## 📱 Testing on Multiple Devices

### Local Network Access
If you need to access app from another device:

1. Find your computer's IP address:
```bash
# Windows
ipconfig

# Mac/Linux
ifconfig
```

2. Note the IPv4 address (like 192.168.1.100)

3. From other device, visit:
```
http://192.168.1.100:3000
```

### Mobile Testing
- On same WiFi network, use IP address above
- Or use Chrome DevTools mobile simulator (F12)
- Test different screen sizes
- Check touch interactions

---

## 🔄 Updating Dependencies

### Check for Updates
```bash
npm outdated
```

### Update All Packages
```bash
npm update
```

### Update Specific Package
```bash
npm install package-name@latest
```

### Security Audit
```bash
npm audit
npm audit fix
```

---

## 💾 Backing Up Project

### Create Backup
```bash
# Copy entire folder
cp -r "Love Memory Book" "Love Memory Book Backup"
```

### Cloud Backup
1. Initialize git: `git init`
2. Add remote: `git remote add origin [github-url]`
3. Push to GitHub
4. Cloud backup complete!

### Export Memories
1. (Feature coming) Export as JSON
2. Store memories safe
3. Can reimport later

---

## ⚡ Performance Tips

### Make App Run Faster
1. Close unnecessary browser tabs
2. Close other applications
3. Ensure good internet (for CDN)
4. Use modern browser
5. Clear browser cache periodically

### Optimize Storage
1. Compress large images before upload
2. Delete old unused memories
3. Limit video file size
4. Archive old data periodically

---

## 🔐 Security Setup

### Keep Project Safe
1. Don't share source code publicly
2. Don't commit sensitive info to git
3. Use .gitignore for node_modules
4. Review code before deployment
5. Validate user inputs (good practice)

### Browser Security
1. Use HTTPS in production
2. Keep browser updated
3. Disable unnecessary extensions
4. Clear cookies/cache periodically
5. Use strong passwords if sharing device

---

## 📚 Documentation Reference

| Document | Purpose |
|----------|---------|
| README.md | User features & overview |
| QUICKSTART.md | 3-step setup & first use |
| FEATURES.md | Detailed feature docs |
| DEVELOPER.md | Technical documentation |
| INSTALLATION.md | This file - setup help |

---

## ✨ Final Checklist

Before considering setup complete:
- ✅ Node.js installed (check: `node --version`)
- ✅ npm installed (check: `npm --version`)
- ✅ Project folder accessible
- ✅ Dependencies installed (`npm install` completed)
- ✅ Server running (`npm start` no errors)
- ✅ Browser shows app at localhost:3000
- ✅ All UI elements visible
- ✅ Can write and save memories
- ✅ Theme switching works
- ✅ Data persists after refresh

---

## 🎯 Next Steps

Once setup is complete:
1. Read QUICKSTART.md
2. Create your first memory
3. Add photos/videos
4. Explore all features
5. Try different themes
6. Share with partner
7. Keep adding memories!

---

## 📞 Getting Help

### If Stuck
1. Check this troubleshooting section
2. Read the documentation
3. Check browser console (F12)
4. Search error on Google
5. Try restarting everything

### Common Resources
- Node.js docs: https://nodejs.org/docs/
- npm docs: https://docs.npmjs.com/
- React docs: https://react.dev/
- Stack Overflow: https://stackoverflow.com/

---

## 🎉 Congratulations!

You're now ready to start using Love Memory Book!

**Start creating memories and preserving your love story!** 💑❤️

---

**Created with ❤️ for lovers everywhere**

*Questions? Check README.md, QUICKSTART.md, or FEATURES.md*
