/**
 * WindowManager - Manages window lifecycle, z-index, and positioning
 */
import { eventBus } from './EventBus.js';
import { stateManager } from './StateManager.js';
import { Window } from '../ui/Window.js';

export class WindowManager {
    constructor() {
        this.windows = new Map();
        this.container = null;
        this.init();
    }

    init() {
        this.container = document.getElementById('windows-container');

        // Listen for window events
        eventBus.on('window:close', ({ windowId }) => this.closeWindow(windowId));
        eventBus.on('window:minimize', ({ windowId }) => this.minimizeWindow(windowId));
        eventBus.on('window:maximize', ({ windowId }) => this.maximizeWindow(windowId));
        eventBus.on('window:focus', ({ windowId }) => this.focusWindow(windowId));
    }

    /**
     * Create a new window
     * @param {Object} options - Window configuration
     * @returns {Window} Window instance
     */
    createWindow(options) {
        const windowId = `window-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

        const windowConfig = {
            id: windowId,
            title: options.title || 'Untitled',
            icon: options.icon || '📄',
            width: options.width || 800,
            height: options.height || 600,
            x: options.x || (window.innerWidth / 2 - (options.width || 800) / 2),
            y: options.y || (window.innerHeight / 2 - (options.height || 600) / 2),
            minWidth: options.minWidth || 300,
            minHeight: options.minHeight || 200,
            resizable: options.resizable !== false,
            content: options.content || null,
            onClose: options.onClose
        };

        const win = new Window(windowConfig);
        this.windows.set(windowId, win);

        // Update state
        stateManager.get('windows.instances').set(windowId, {
            id: windowId,
            title: windowConfig.title,
            icon: windowConfig.icon,
            isMinimized: false,
            isMaximized: false
        });

        // Add to container
        this.container.appendChild(win.element);

        // Focus the window
        this.focusWindow(windowId);

        // Emit event
        eventBus.emit('window:open', { windowId, window: win });

        return win;
    }

    /**
     * Close a window
     * @param {string} windowId - Window ID
     */
    closeWindow(windowId) {
        const win = this.windows.get(windowId);
        if (!win) return;

        // Call onClose callback if provided
        if (win.config.onClose) {
            win.config.onClose();
        }

        // Add closing animation
        win.element.classList.add('closing');

        setTimeout(() => {
            // Remove from DOM
            win.element.remove();

            // Remove from state
            this.windows.delete(windowId);
            stateManager.get('windows.instances').delete(windowId);

            // Update active window
            if (stateManager.get('windows.activeId') === windowId) {
                const remainingWindows = Array.from(this.windows.keys());
                if (remainingWindows.length > 0) {
                    this.focusWindow(remainingWindows[remainingWindows.length - 1]);
                } else {
                    stateManager.set('windows.activeId', null);
                }
            }

            // Emit event
            eventBus.emit('window:closed', { windowId });
        }, 250);
    }

    /**
     * Minimize a window
     * @param {string} windowId - Window ID
     */
    minimizeWindow(windowId) {
        const win = this.windows.get(windowId);
        if (!win) return;

        const windowState = stateManager.get('windows.instances').get(windowId);
        windowState.isMinimized = true;

        win.element.classList.add('minimized');
        win.element.classList.add('animate-minimize');

        setTimeout(() => {
            win.element.classList.remove('animate-minimize');
        }, 250);

        // Update active window
        if (stateManager.get('windows.activeId') === windowId) {
            const visibleWindows = Array.from(this.windows.entries())
                .filter(([id, w]) => !stateManager.get('windows.instances').get(id).isMinimized)
                .map(([id]) => id);

            if (visibleWindows.length > 0) {
                this.focusWindow(visibleWindows[visibleWindows.length - 1]);
            } else {
                stateManager.set('windows.activeId', null);
            }
        }

        eventBus.emit('window:minimized', { windowId });
    }

    /**
     * Restore a minimized window
     * @param {string} windowId - Window ID
     */
    restoreWindow(windowId) {
        const win = this.windows.get(windowId);
        if (!win) return;

        const windowState = stateManager.get('windows.instances').get(windowId);
        windowState.isMinimized = false;

        win.element.classList.remove('minimized');
        win.element.classList.add('animate-restore');

        setTimeout(() => {
            win.element.classList.remove('animate-restore');
        }, 250);

        this.focusWindow(windowId);

        eventBus.emit('window:restored', { windowId });
    }

    /**
     * Maximize or restore a window
     * @param {string} windowId - Window ID
     */
    maximizeWindow(windowId) {
        const win = this.windows.get(windowId);
        if (!win) return;

        const windowState = stateManager.get('windows.instances').get(windowId);

        if (windowState.isMaximized) {
            // Restore
            windowState.isMaximized = false;
            win.element.classList.remove('maximized');

            // Restore previous position and size
            if (win.previousBounds) {
                win.setPosition(win.previousBounds.x, win.previousBounds.y);
                win.setSize(win.previousBounds.width, win.previousBounds.height);
            }
        } else {
            // Maximize
            windowState.isMaximized = true;

            // Save current bounds
            win.previousBounds = {
                x: win.x,
                y: win.y,
                width: win.width,
                height: win.height
            };

            win.element.classList.add('maximized');
        }

        eventBus.emit('window:maximized', { windowId, isMaximized: windowState.isMaximized });
    }

    /**
     * Focus a window
     * @param {string} windowId - Window ID
     */
    focusWindow(windowId) {
        const win = this.windows.get(windowId);
        if (!win) return;

        // Remove focus from all windows
        this.windows.forEach((w) => {
            w.element.classList.remove('focused');
        });

        // Focus this window
        win.element.classList.add('focused');

        // Update z-index
        const zIndex = stateManager.get('windows.zIndexCounter') + 1;
        stateManager.set('windows.zIndexCounter', zIndex);
        win.element.style.zIndex = zIndex;

        // Update active window
        stateManager.set('windows.activeId', windowId);

        eventBus.emit('window:focused', { windowId });
    }

    /**
     * Get a window by ID
     * @param {string} windowId - Window ID
     * @returns {Window|null} Window instance
     */
    getWindow(windowId) {
        return this.windows.get(windowId) || null;
    }

    /**
     * Get all windows
     * @returns {Array} Array of window instances
     */
    getAllWindows() {
        return Array.from(this.windows.values());
    }

    /**
     * Close all windows
     */
    closeAll() {
        const windowIds = Array.from(this.windows.keys());
        windowIds.forEach(id => this.closeWindow(id));
    }
}

// Export singleton instance
export const windowManager = new WindowManager();
