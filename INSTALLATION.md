# Installation & Usage Guide

## Quick Start (2 Minutes)

### Step 1: Start the Server

Open a terminal in the `windows11-sim` directory and run:

```bash
# Using Python 3 (recommended)
python -m http.server 8000

# OR using Python 2
python -m SimpleHTTPServer 8000

# OR using Node.js
npx http-server -p 8000

# OR using PHP
php -S localhost:8000
```

### Step 2: Open in Browser

Navigate to: **http://localhost:8000**

That's it! 🎉

## What You'll See

1. **Desktop** with a beautiful gradient wallpaper
2. **Taskbar** at the bottom (centered, Windows 11 style)
3. **Start Menu** button (Windows icon)
4. **System Tray** with clock showing current time

## First Actions

### 1. Open Start Menu
Click the Windows icon (⊞) in the taskbar center

You'll see:
- Search bar at top
- Grid of pinned apps
- User profile at bottom

### 2. Launch File Explorer
Click on "📁 File Explorer" in the Start Menu

Try:
- Navigate to Documents folder
- Click "📁+" to create a new folder
- Click "📄+" to create a new file
- Double-click a file to open it in Notepad

### 3. Try Calculator
Click "🔢 Calculator" in the Start Menu

Features:
- Basic operations (+, -, ×, ÷)
- Clear (C), sign change (±), percentage (%)
- Click or use keyboard

### 4. Open Settings
Click "⚙️ Settings" in the Start Menu

Try:
- Switch between Light and Dark themes
- Changes apply immediately
- Theme preference is saved

### 5. Create and Edit Files
1. Open File Explorer
2. Click "📄+" (New File button)
3. Enter filename: "Test.txt"
4. Double-click the new file
5. Notepad opens automatically
6. Type some text
7. Click "Save" menu item
8. Close Notepad
9. Refresh browser - your file persists!

## Features to Explore

### Window Management

**Dragging**
- Click and hold title bar
- Drag window anywhere
- Smooth 60fps movement

**Resizing**
- Hover over window edges or corners
- Cursor changes to resize indicator
- Drag to resize
- Minimum size enforced

**Minimize/Maximize**
- Click minimize button (−)
- Window hides to taskbar
- Click taskbar icon to restore
- Click maximize button (□)
- Double-click title bar to toggle maximize

**Focus**
- Click any window to bring to front
- Active window has higher z-index
- Taskbar icon highlights active app

### File System Operations

**Create Folder**
1. Open File Explorer
2. Navigate to desired location
3. Click "📁+" button
4. Enter folder name
5. Press Enter

**Create File**
1. Click "📄+" button
2. Enter filename with extension
3. File appears in current folder

**Delete Items**
1. Right-click file or folder
2. Select "Delete" from menu
3. Confirm deletion

**Rename Items**
1. Right-click item
2. Select "Rename"
3. Enter new name
4. Press Enter

**Navigate**
- Double-click folders to enter
- Click "↑" button to go up one level
- Use "←" and "→" for history navigation

### Desktop

**Desktop Icons**
- This PC
- Recycle Bin
- User folder

**Right-click Desktop**
- View options
- Refresh
- Personalize (opens Settings)

### Start Menu

**Search**
- Click search box
- Type app name
- Results filter in real-time

**Launch Apps**
- Click any app icon
- App opens in new window
- Start Menu closes automatically

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Alt+F4` | Close active window |
| `Ctrl+E` | Open File Explorer |
| `Escape` | Close Start Menu or context menu |

## Testing Persistence

1. Create some files and folders
2. Open multiple apps
3. Change theme to Dark
4. Refresh the page (F5)

**Result**: Everything is restored!
- Files and folders remain
- Theme preference saved
- Only windows are not restored (by design)

## Understanding the UI

### Taskbar Elements

**Left to Center**
- Start Menu button (Windows icon)

**Center**
- App icons for open windows
- Active app highlighted
- Indicator line under active apps

**Right**
- System icons (Network, Volume, Battery)
- Clock with time and date

### Window Elements

**Title Bar**
- App icon
- Window title
- Minimize button (−)
- Maximize button (□)
- Close button (×)

**Content Area**
- App-specific content
- Scrollable if needed

**Resize Handles**
- 8 directions (corners and edges)
- Visible on hover

### Context Menus

**Desktop Right-click**
- View options
- Refresh
- Personalize

**File/Folder Right-click**
- Open
- Delete
- Rename
- Properties (placeholder)

## Advanced Usage

### Opening Multiple Windows

1. Launch File Explorer
2. Launch Calculator
3. Launch Notepad
4. Drag to arrange windows
5. Click taskbar to switch

All windows can be:
- Moved independently
- Resized separately
- Minimized/maximized individually

### Working with Files

**Create a Document**
1. Open File Explorer
2. Navigate to Documents
3. Create new file: "MyDocument.txt"
4. Double-click to open in Notepad
5. Type content
6. Save
7. Close Notepad

**Edit Existing File**
1. In File Explorer, navigate to Documents
2. Find "Welcome.txt" (default file)
3. Double-click to open
4. Edit content
5. Save changes

### Customization

**Change Theme**
1. Open Settings
2. Click Light or Dark theme
3. Entire UI updates instantly
4. Preference saved automatically

## Troubleshooting

### Blank Screen
**Issue**: Page loads but nothing appears

**Solutions**:
1. Open browser console (F12)
2. Check for errors
3. Verify server is running
4. Try hard refresh (Ctrl+Shift+R)
5. Clear browser cache

### Module Loading Errors
**Issue**: "Failed to load module script"

**Solution**: Must use HTTP server (not file://)
```bash
# Start server first
python -m http.server 8000
```

### Blur Effects Not Working
**Issue**: Taskbar/Start Menu look flat

**Solution**: Enable backdrop-filter in browser
- **Firefox**: `about:config` → `layout.css.backdrop-filter.enabled` → true
- **Chrome/Edge**: Enabled by default
- **Safari**: Enabled by default

### Files Not Persisting
**Issue**: Files disappear after refresh

**Solutions**:
1. Check IndexedDB is enabled
2. Not in private/incognito mode
3. Check browser storage settings
4. Try different browser

### Slow Performance
**Issue**: Animations are choppy

**Solutions**:
1. Close other browser tabs
2. Enable hardware acceleration
3. Use Chromium-based browser
4. Close resource-intensive apps

## Browser Requirements

### Minimum Versions
- Chrome 90+
- Edge 90+
- Firefox 88+
- Safari 14+

### Required Features
- ES6 Modules
- IndexedDB
- CSS Grid & Flexbox
- CSS backdrop-filter (for blur effects)

### Best Experience
- Latest Chrome or Edge
- Hardware acceleration enabled
- 8GB+ RAM
- Modern GPU

## Performance Tips

1. **Limit Open Windows**: Keep under 20 windows
2. **Clear Old Files**: Delete unneeded files from file system
3. **Use Latest Browser**: Best performance optimizations
4. **Enable Hardware Acceleration**: In browser settings

## Storage Information

### What's Stored

**IndexedDB** (~1-5 MB):
- File system structure
- File contents
- Large data

**LocalStorage** (~50 KB):
- Settings and preferences
- Theme selection
- Small configuration

### Clearing Data

**Option 1**: Browser DevTools
1. F12 → Application tab
2. Clear Storage
3. Click "Clear site data"

**Option 2**: Browser Settings
1. Settings → Privacy
2. Clear browsing data
3. Select "Cookies and site data"

## Development

### Adding New Apps

1. Create app class extending BaseApp
2. Implement render() and mount()
3. Register in main.js
4. Add to Start Menu pinned apps

See `README.md` for detailed guide.

### Customizing Theme

Edit `css/core/variables.css`:
```css
:root {
    --accent-color: #0067c0;  /* Change primary color */
    --bg-primary: #f3f3f3;    /* Change background */
}
```

## Getting Help

1. Check browser console for errors (F12)
2. Read README.md for features
3. Review code comments
4. Check QUICKSTART.md for basics

## Demo Workflow

**Complete Feature Demo** (5 minutes):

1. **Start**: Click Windows icon
2. **File Explorer**: Create folder "Projects"
3. **Navigate**: Enter Projects folder
4. **Create File**: Make "Todo.txt"
5. **Edit**: Double-click to open in Notepad
6. **Type**: Add some tasks
7. **Save**: Click Save menu
8. **Calculator**: Open calculator, do math
9. **Settings**: Switch to dark theme
10. **Refresh**: Press F5 - everything persists!

## Summary

You now have a fully functional Windows 11 simulator running locally!

Explore, experiment, and enjoy! 🚀
