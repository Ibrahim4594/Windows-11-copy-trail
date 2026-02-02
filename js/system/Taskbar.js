/**
 * Taskbar - Manages taskbar apps and interactions
 */
import { eventBus } from '../core/EventBus.js';
import { stateManager } from '../core/StateManager.js';

export class Taskbar {
    constructor() {
        this.element = document.getElementById('taskbar');
        this.appsContainer = document.getElementById('taskbar-apps');
        this.init();
    }

    init() {
        this.updateClock();
        setInterval(() => this.updateClock(), 1000);

        // Listen for window events
        eventBus.on('window:open', ({ windowId, window: win }) => {
            this.addAppIcon(windowId, win.config);
        });

        eventBus.on('window:closed', ({ windowId }) => {
            this.removeAppIcon(windowId);
        });

        eventBus.on('window:focused', ({ windowId }) => {
            this.updateActiveIcon(windowId);
        });

        eventBus.on('window:minimized', ({ windowId }) => {
            this.updateIconState(windowId);
        });

        eventBus.on('window:restored', ({ windowId }) => {
            this.updateIconState(windowId);
        });
    }

    updateClock() {
        const clockTime = document.querySelector('.clock-time');
        const clockDate = document.querySelector('.clock-date');

        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours % 12 || 12;

        clockTime.textContent = `${displayHours}:${minutes.toString().padStart(2, '0')} ${ampm}`;
        clockDate.textContent = `${now.getMonth() + 1}/${now.getDate()}/${now.getFullYear()}`;
    }

    addAppIcon(windowId, config) {
        const existing = this.appsContainer.querySelector(`[data-window-id="${windowId}"]`);
        if (existing) return;

        const icon = document.createElement('button');
        icon.className = 'taskbar-app has-window';
        icon.dataset.windowId = windowId;
        icon.innerHTML = config.icon;
        icon.title = config.title;

        icon.addEventListener('click', () => {
            const windowState = stateManager.get('windows.instances').get(windowId);
            if (!windowState) return;

            if (windowState.isMinimized) {
                eventBus.emit('window:restore', { windowId });
            } else if (stateManager.get('windows.activeId') === windowId) {
                eventBus.emit('window:minimize', { windowId });
            } else {
                eventBus.emit('window:focus', { windowId });
            }
        });

        this.appsContainer.appendChild(icon);
    }

    removeAppIcon(windowId) {
        const icon = this.appsContainer.querySelector(`[data-window-id="${windowId}"]`);
        if (icon) {
            icon.remove();
        }
    }

    updateActiveIcon(windowId) {
        // Remove active class from all icons
        this.appsContainer.querySelectorAll('.taskbar-app').forEach(icon => {
            icon.classList.remove('active');
        });

        // Add active class to current window
        const icon = this.appsContainer.querySelector(`[data-window-id="${windowId}"]`);
        if (icon) {
            icon.classList.add('active');
        }
    }

    updateIconState(windowId) {
        const icon = this.appsContainer.querySelector(`[data-window-id="${windowId}"]`);
        if (!icon) return;

        const windowState = stateManager.get('windows.instances').get(windowId);
        if (windowState && windowState.isMinimized) {
            icon.classList.remove('active');
        }
    }
}
