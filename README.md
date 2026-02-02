# Windows 11 Simulator

A fully functional Windows 11 simulation built with vanilla HTML, CSS, and JavaScript. Features authentic Fluent Design aesthetics, a working window system, virtual file system, and multiple applications.

## Features

### Core System
- ✅ **Authentic Fluent Design UI** - Acrylic effects, rounded corners, modern aesthetics
- ✅ **Window Management** - Drag, resize, minimize, maximize, snap to edges
- ✅ **Centered Taskbar** - Windows 11-style centered taskbar with app icons
- ✅ **Start Menu** - Searchable app launcher with pinned apps
- ✅ **Desktop** - Desktop icons with context menus
- ✅ **Virtual File System** - Complete file system with IndexedDB persistence
- ✅ **Theme Support** - Light and dark themes
- ✅ **Context Menus** - Right-click menus throughout the UI
- ✅ **Keyboard Shortcuts** - Alt+F4, Ctrl+E, and more

### Applications

#### File Explorer 📁
- Navigate through virtual file system
- Create, delete, rename files and folders
- Grid and list views
- Context menu operations
- Navigation history (back/forward)

#### Notepad 📝
- Create and edit text files
- Save to virtual file system
- New/Save functionality
- Dirty state tracking

#### Calculator 🔢
- Basic arithmetic operations
- Sign change and percentage
- Clean, modern UI

#### Settings ⚙️
- Theme switcher (Light/Dark)
- Personalization options
- System information

## Architecture

### Design Patterns
- **Module Pattern** - Encapsulated functionality
- **Observer Pattern** - EventBus for pub/sub communication
- **Singleton Pattern** - Single instance managers
- **Component Pattern** - Reusable UI components

### Core Components

#### EventBus
Central communication hub using pub/sub pattern for loosely coupled components.

#### StateManager
Reactive state management with path-based subscriptions and automatic persistence.

#### WindowManager
Manages window lifecycle, z-index ordering, focus, and positioning.

#### FileSystem
Virtual file system with CRUD operations, stored in IndexedDB with localStorage fallback.

#### StorageManager
Handles IndexedDB with graceful fallback to localStorage.

### UI Components

#### Window
Draggable, resizable window component with:
- 8-direction resize handles
- Title bar dragging
- Minimize/maximize animations
- Focus management

#### BaseApp
Abstract base class for all applications with lifecycle methods:
- `init()` - Initialize app
- `render()` - Create UI
- `mount()` - Post-mount logic
- `destroy()` - Cleanup

## Project Structure

```
windows11-sim/
├── index.html
├── css/
│   ├── core/                    # Core styles (reset, variables, animations)
│   ├── components/              # Component styles (taskbar, windows, etc.)
│   └── apps/                    # App-specific styles
├── js/
│   ├── main.js                  # Entry point
│   ├── core/                    # Core systems
│   │   ├── EventBus.js
│   │   ├── StateManager.js
│   │   ├── WindowManager.js
│   │   ├── FileSystem.js
│   │   └── StorageManager.js
│   ├── system/                  # System UI
│   │   ├── Taskbar.js
│   │   ├── StartMenu.js
│   │   ├── Desktop.js
│   │   └── ContextMenu.js
│   ├── ui/                      # UI components
│   │   └── Window.js
│   └── apps/                    # Applications
│       ├── BaseApp.js
│       ├── FileExplorer/
│       ├── Calculator/
│       ├── Notepad/
│       └── Settings/
└── assets/                      # Icons, wallpapers, fonts
```

## Getting Started

### Installation

1. Clone or download this repository
2. Open `index.html` in a modern web browser

No build process or dependencies required!

### Browser Requirements

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

Requires support for:
- ES6 Modules
- IndexedDB
- CSS backdrop-filter (for blur effects)

### Usage

**Start Menu**
- Click the Windows icon in the taskbar
- Search for apps
- Click any app to launch

**File Explorer**
- Create folders and files using toolbar buttons
- Double-click folders to navigate
- Double-click files to open in Notepad
- Right-click for context menu

**Windows**
- Drag title bar to move
- Drag edges/corners to resize
- Double-click title bar to maximize
- Click minimize/maximize/close buttons

**Keyboard Shortcuts**
- `Alt+F4` - Close active window
- `Ctrl+E` - Open File Explorer
- `Escape` - Close Start Menu

## Persistence

The simulator automatically saves:
- File system structure and file contents (IndexedDB)
- Settings and theme preferences (localStorage)
- Desktop and taskbar configuration

State is restored on page refresh.

## Customization

### Adding a New App

1. Create a new class extending `BaseApp`:

```javascript
import { BaseApp } from './BaseApp.js';

export class MyApp extends BaseApp {
    constructor() {
        super({
            id: 'my-app',
            name: 'My App',
            icon: '🎨',
            width: 800,
            height: 600
        });
    }

    render() {
        const container = document.createElement('div');
        container.innerHTML = '<h1>My App</h1>';
        return container;
    }

    mount() {
        // Add event listeners, etc.
    }
}
```

2. Register the app in `main.js`:

```javascript
import { MyApp } from './apps/MyApp/MyApp.js';
// ...
this.apps.set('my-app', MyApp);
```

3. Add to Start Menu pinned apps in `StartMenu.js`

### Changing Theme Colors

Edit CSS variables in `css/core/variables.css`:

```css
:root {
    --accent-color: #0067c0;  /* Change this */
    --bg-primary: #f3f3f3;
    /* ... */
}
```

## Performance Optimizations

- **RAF for dragging** - Smooth 60fps window dragging using requestAnimationFrame
- **Debounced persistence** - State saves are debounced to reduce storage writes
- **Event delegation** - Efficient event handling for large lists
- **CSS transforms** - GPU-accelerated animations

## Browser Compatibility

The simulator works best in modern browsers with full support for:
- CSS backdrop-filter (Acrylic/Mica effects)
- IndexedDB (file system persistence)
- ES6 Modules

Graceful fallbacks are provided where possible.

## Known Limitations

- No multi-monitor support
- File system is simulated (not connected to real OS)
- Apps are simplified versions
- Some advanced Windows features not implemented

## Future Enhancements

- [ ] Drag and drop files between folders
- [ ] Copy/paste operations
- [ ] More apps (Paint, Photos, etc.)
- [ ] Notification center
- [ ] Window snapping animations
- [ ] Virtual keyboard
- [ ] Touch support for tablets

## Credits

Built with ❤️ using vanilla JavaScript, HTML, and CSS.

Inspired by Windows 11's Fluent Design System.

## License

This project is open source and available under the MIT License.
