/**
 * StateManager - Centralized reactive state management with path-based subscriptions
 */
import { storageManager } from './StorageManager.js';

export class StateManager {
    constructor() {
        this.state = {
            windows: {
                activeId: null,
                instances: new Map(),
                zIndexCounter: 1000
            },
            apps: {
                running: new Set()
            },
            fileSystem: {
                tree: null,
                currentPath: 'C:\\Users\\User\\Desktop'
            },
            theme: 'light',
            settings: {
                accentColor: '#0067c0',
                wallpaper: 'default.jpg'
            },
            desktop: {
                icons: []
            },
            taskbar: {
                pinnedApps: []
            }
        };

        this.subscribers = new Map();
        this.persistTimer = null;
    }

    /**
     * Get state value by path
     * @param {string} path - Dot-separated path (e.g., 'windows.activeId')
     */
    get(path) {
        const keys = path.split('.');
        let value = this.state;

        for (const key of keys) {
            if (value === undefined || value === null) return undefined;
            value = value[key];
        }

        return value;
    }

    /**
     * Set state value by path
     * @param {string} path - Dot-separated path
     * @param {*} value - New value
     */
    set(path, value) {
        const keys = path.split('.');
        let obj = this.state;

        for (let i = 0; i < keys.length - 1; i++) {
            const key = keys[i];
            if (!(key in obj)) {
                obj[key] = {};
            }
            obj = obj[key];
        }

        const lastKey = keys[keys.length - 1];
        const oldValue = obj[lastKey];
        obj[lastKey] = value;

        // Notify subscribers
        this.notify(path, value, oldValue);

        // Schedule persist
        this.schedulePersist();
    }

    /**
     * Subscribe to state changes at a specific path
     * @param {string} path - Dot-separated path
     * @param {Function} callback - Callback function(newValue, oldValue)
     * @returns {Function} Unsubscribe function
     */
    subscribe(path, callback) {
        if (!this.subscribers.has(path)) {
            this.subscribers.set(path, new Set());
        }
        this.subscribers.get(path).add(callback);

        // Return unsubscribe function
        return () => {
            if (this.subscribers.has(path)) {
                this.subscribers.get(path).delete(callback);
            }
        };
    }

    /**
     * Notify subscribers of state changes
     */
    notify(path, newValue, oldValue) {
        // Notify exact path subscribers
        if (this.subscribers.has(path)) {
            this.subscribers.get(path).forEach(callback => {
                try {
                    callback(newValue, oldValue);
                } catch (error) {
                    console.error(`Error in state subscriber for "${path}":`, error);
                }
            });
        }

        // Notify parent path subscribers
        const pathParts = path.split('.');
        for (let i = pathParts.length - 1; i > 0; i--) {
            const parentPath = pathParts.slice(0, i).join('.');
            if (this.subscribers.has(parentPath)) {
                this.subscribers.get(parentPath).forEach(callback => {
                    try {
                        callback(this.get(parentPath));
                    } catch (error) {
                        console.error(`Error in state subscriber for "${parentPath}":`, error);
                    }
                });
            }
        }
    }

    /**
     * Schedule state persistence (debounced)
     */
    schedulePersist() {
        if (this.persistTimer) {
            clearTimeout(this.persistTimer);
        }
        this.persistTimer = setTimeout(() => this.persist(), 500);
    }

    /**
     * Persist state to storage
     */
    async persist() {
        try {
            const persistableState = {
                theme: this.state.theme,
                settings: this.state.settings,
                desktop: this.state.desktop,
                taskbar: this.state.taskbar,
                fileSystem: {
                    currentPath: this.state.fileSystem.currentPath
                }
            };

            await storageManager.set('settings', {
                key: 'appState',
                data: persistableState
            });
        } catch (error) {
            console.error('Failed to persist state:', error);
        }
    }

    /**
     * Restore state from storage
     */
    async restore() {
        try {
            const stored = await storageManager.get('settings', 'appState');
            if (stored && stored.data) {
                this.state = {
                    ...this.state,
                    ...stored.data,
                    windows: this.state.windows, // Don't restore windows
                    apps: this.state.apps // Don't restore running apps
                };

                // Apply theme
                if (this.state.theme) {
                    document.body.setAttribute('data-theme', this.state.theme);
                }
            }
        } catch (error) {
            console.error('Failed to restore state:', error);
        }
    }

    /**
     * Reset state to defaults
     */
    reset() {
        this.state = {
            windows: {
                activeId: null,
                instances: new Map(),
                zIndexCounter: 1000
            },
            apps: {
                running: new Set()
            },
            fileSystem: {
                tree: null,
                currentPath: 'C:\\Users\\User\\Desktop'
            },
            theme: 'light',
            settings: {
                accentColor: '#0067c0',
                wallpaper: 'default.jpg'
            },
            desktop: {
                icons: []
            },
            taskbar: {
                pinnedApps: []
            }
        };

        this.notify('*', this.state);
        this.persist();
    }
}

// Export singleton instance
export const stateManager = new StateManager();
