# Quick Start Guide

## Running the Windows 11 Simulator

### Option 1: Using Python HTTP Server (Recommended)

1. Open a terminal/command prompt
2. Navigate to the `windows11-sim` directory:
   ```bash
   cd windows11-sim
   ```
3. Start the HTTP server:
   ```bash
   # Python 3
   python -m http.server 8000

   # Python 2
   python -m SimpleHTTPServer 8000
   ```
4. Open your browser and navigate to:
   ```
   http://localhost:8000
   ```

### Option 2: Using Node.js HTTP Server

1. Install http-server globally (if not already installed):
   ```bash
   npm install -g http-server
   ```
2. Navigate to the `windows11-sim` directory:
   ```bash
   cd windows11-sim
   ```
3. Start the server:
   ```bash
   http-server -p 8000
   ```
4. Open your browser and navigate to:
   ```
   http://localhost:8000
   ```

### Option 3: Using VS Code Live Server

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## First Steps

Once the simulator loads:

1. **Open Start Menu**: Click the Windows icon in the taskbar (bottom center)
2. **Launch Apps**: Click on any app in the Start Menu:
   - 📁 File Explorer - Browse the virtual file system
   - 📝 Notepad - Create and edit text files
   - 🔢 Calculator - Perform calculations
   - ⚙️ Settings - Change theme and preferences
   - 🌐 Browser - Simple web browser simulation

3. **Create Files**:
   - Open File Explorer
   - Click the "📁+" button to create a new folder
   - Click the "📄+" button to create a new file
   - Double-click files to open them in Notepad

4. **Change Theme**:
   - Open Settings from Start Menu
   - Click on Light or Dark theme

5. **Window Management**:
   - Drag windows by the title bar
   - Resize by dragging edges
   - Minimize, maximize, or close with buttons
   - Double-click title bar to maximize

## Keyboard Shortcuts

- `Alt+F4` - Close active window
- `Ctrl+E` - Open File Explorer
- `Escape` - Close Start Menu or context menus

## Features to Try

### File System Operations
1. Open File Explorer
2. Create a new folder
3. Create a new text file
4. Double-click the file to open in Notepad
5. Edit and save the file
6. Right-click for context menu options

### Multiple Windows
1. Open File Explorer
2. Open Calculator
3. Open Notepad
4. Arrange windows by dragging
5. Click taskbar icons to switch between windows

### Persistence
1. Create some files and folders
2. Change the theme to dark
3. Refresh the page (F5)
4. Notice everything is restored!

## Troubleshooting

### Module Import Errors
If you see errors like "Failed to load module script", make sure you're running the app through an HTTP server, not by opening `index.html` directly in your browser. ES6 modules require a server.

### Blank Screen
1. Open browser developer console (F12)
2. Check for any JavaScript errors
3. Verify all CSS and JS files loaded successfully
4. Make sure you're using a modern browser (Chrome 90+, Firefox 88+, Safari 14+)

### Acrylic/Blur Effects Not Working
The blur effects require CSS `backdrop-filter` support:
- Chrome/Edge: Full support
- Firefox: Enable `layout.css.backdrop-filter.enabled` in `about:config`
- Safari: Full support on macOS

### IndexedDB Not Working
The app will automatically fall back to localStorage if IndexedDB is unavailable. Some browsers disable IndexedDB in private/incognito mode.

## Browser Compatibility

Tested and working in:
- ✅ Chrome 90+
- ✅ Edge 90+
- ✅ Firefox 88+ (enable backdrop-filter for blur effects)
- ✅ Safari 14+

## Performance Tips

For best performance:
- Use a Chromium-based browser (Chrome/Edge)
- Enable hardware acceleration in browser settings
- Close other tabs if experiencing lag
- The simulator performs well with 10-20 windows open

## What's Next?

Explore the code! The project is well-structured and documented:
- Check `js/core/` for core systems
- Look at `js/apps/` to see how apps are built
- Modify `css/core/variables.css` to customize colors

Have fun exploring Windows 11 Simulator!
