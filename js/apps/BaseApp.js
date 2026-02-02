/**
 * BaseApp - Abstract base class for all applications
 */
import { windowManager } from '../core/WindowManager.js';
import { eventBus } from '../core/EventBus.js';

export class BaseApp {
    constructor(config = {}) {
        this.id = config.id || `app-${Date.now()}`;
        this.name = config.name || 'Untitled';
        this.icon = config.icon || '📄';
        this.window = null;
        this.windowConfig = {
            title: this.name,
            icon: this.icon,
            width: config.width || 800,
            height: config.height || 600,
            minWidth: config.minWidth || 400,
            minHeight: config.minHeight || 300,
            resizable: config.resizable !== false,
            onClose: () => this.onClose()
        };
    }

    /**
     * Initialize the app (override in subclass)
     */
    async init() {
        // Override in subclass
    }

    /**
     * Create and render the app UI (override in subclass)
     */
    render() {
        // Override in subclass
        return document.createElement('div');
    }

    /**
     * Launch the app
     */
    async launch() {
        await this.init();

        const content = this.render();
        this.windowConfig.content = content;

        this.window = windowManager.createWindow(this.windowConfig);

        this.mount();

        eventBus.emit('app:launched', { appId: this.id, app: this });
    }

    /**
     * Called after window is created and mounted
     */
    mount() {
        // Override in subclass for post-mount logic
    }

    /**
     * Called when window is closed
     */
    onClose() {
        this.destroy();
    }

    /**
     * Clean up resources
     */
    destroy() {
        eventBus.emit('app:destroyed', { appId: this.id });
    }

    /**
     * Update window content
     */
    updateContent(content) {
        if (this.window) {
            if (typeof content === 'string') {
                this.window.setContent(content);
            } else if (content instanceof HTMLElement) {
                this.window.setContent(content);
            }
        }
    }

    /**
     * Update window title
     */
    updateTitle(title) {
        if (this.window) {
            this.window.setTitle(title);
        }
    }

    /**
     * Get window content element
     */
    getContentElement() {
        return this.window ? this.window.getContentElement() : null;
    }
}
