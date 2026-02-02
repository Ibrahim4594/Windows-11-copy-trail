/**
 * Main entry point - Initialize Windows 11 Simulation
 */

// Core imports
import { eventBus } from './core/EventBus.js';
import { stateManager } from './core/StateManager.js';
import { storageManager } from './core/StorageManager.js';
import { windowManager } from './core/WindowManager.js';
import { fileSystem } from './core/FileSystem.js';

// System imports
import { Taskbar } from './system/Taskbar.js';
import { StartMenu } from './system/StartMenu.js';
import { Desktop } from './system/Desktop.js';
import { ContextMenu } from './system/ContextMenu.js';

// App imports
import { Calculator } from './apps/Calculator/Calculator.js';
import { Notepad } from './apps/Notepad/Notepad.js';
import { FileExplorer } from './apps/FileExplorer/FileExplorer.js';
import { Settings } from './apps/Settings/Settings.js';
import { Browser } from './apps/Browser/Browser.js';

class Windows11Simulator {
    constructor() {
        this.apps = new Map();
        this.init();
    }

    async init() {
        console.log('Initializing Windows 11 Simulator...');

        try {
            // Initialize storage
            await storageManager.init();
            console.log('✓ Storage initialized');

            // Initialize file system
            await fileSystem.init();
            console.log('✓ File system initialized');

            // Restore state
            await stateManager.restore();
            console.log('✓ State restored');

            // Initialize system components
            new Taskbar();
            new StartMenu();
            new Desktop();
            new ContextMenu();
            console.log('✓ System UI initialized');

            // Register apps
            this.registerApps();
            console.log('✓ Apps registered');

            // Listen for app launch events
            eventBus.on('app:launch', ({ appId, appName, options }) => {
                this.launchApp(appId, options);
            });

            // Listen for window restore events (from taskbar)
            eventBus.on('window:restore', ({ windowId }) => {
                windowManager.restoreWindow(windowId);
            });

            // Keyboard shortcuts
            this.setupKeyboardShortcuts();
            console.log('✓ Keyboard shortcuts registered');

            console.log('✓ Windows 11 Simulator ready!');

        } catch (error) {
            console.error('Failed to initialize Windows 11 Simulator:', error);
        }
    }

    registerApps() {
        this.apps.set('calculator', Calculator);
        this.apps.set('notepad', Notepad);
        this.apps.set('file-explorer', FileExplorer);
        this.apps.set('settings', Settings);
        this.apps.set('browser', Browser);
    }

    async launchApp(appId, options = {}) {
        const AppClass = this.apps.get(appId);
        if (!AppClass) {
            console.warn(`App "${appId}" not found`);
            return;
        }

        try {
            const app = new AppClass(options);
            await app.launch();
        } catch (error) {
            console.error(`Failed to launch app "${appId}":`, error);
        }
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Windows key (for Start Menu) - simulate with Ctrl+Escape or just Escape
            if (e.key === 'Escape' && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                const startMenu = document.getElementById('start-menu');
                if (!startMenu.classList.contains('hidden')) {
                    return; // Let Start Menu handle it
                }
            }

            // Alt+F4 to close active window
            if (e.key === 'F4' && e.altKey) {
                e.preventDefault();
                const activeWindowId = stateManager.get('windows.activeId');
                if (activeWindowId) {
                    eventBus.emit('window:close', { windowId: activeWindowId });
                }
            }

            // Ctrl+N for new window (in active app)
            if (e.key === 'n' && e.ctrlKey && !e.shiftKey && !e.altKey) {
                // Could be implemented per-app
            }

            // Win+E to open File Explorer (Ctrl+E as alternative)
            if (e.key === 'e' && e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                this.launchApp('file-explorer');
            }
        });
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new Windows11Simulator();
    });
} else {
    new Windows11Simulator();
}
