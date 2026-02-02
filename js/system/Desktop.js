/**
 * Desktop - Manages desktop icons and interactions
 */
import { eventBus } from '../core/EventBus.js';
import { stateManager } from '../core/StateManager.js';

export class Desktop {
    constructor() {
        this.element = document.getElementById('desktop');
        this.iconsContainer = document.getElementById('desktop-icons');
        this.selectedIcon = null;

        this.desktopIcons = [
            { id: 'this-pc', name: 'This PC', icon: '💻', type: 'folder' },
            { id: 'recycle-bin', name: 'Recycle Bin', icon: '🗑️', type: 'folder' },
            { id: 'user-folder', name: 'User', icon: '👤', type: 'folder' }
        ];

        this.init();
    }

    init() {
        this.renderIcons();

        // Desktop right-click
        this.element.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            eventBus.emit('context-menu:show', {
                x: e.clientX,
                y: e.clientY,
                items: this.getDesktopContextMenu()
            });
        });

        // Clear selection on desktop click
        this.element.addEventListener('click', (e) => {
            if (e.target === this.element || e.target === this.iconsContainer) {
                this.clearSelection();
            }
        });

        // Apply wallpaper
        this.applyWallpaper();

        // Listen for theme changes
        stateManager.subscribe('settings.wallpaper', (wallpaper) => {
            this.applyWallpaper();
        });
    }

    renderIcons() {
        this.iconsContainer.innerHTML = '';

        this.desktopIcons.forEach(icon => {
            const iconElement = document.createElement('div');
            iconElement.className = 'desktop-icon';
            iconElement.dataset.iconId = icon.id;

            iconElement.innerHTML = `
                <div class="desktop-icon-image">${icon.icon}</div>
                <div class="desktop-icon-label">${icon.name}</div>
            `;

            // Double-click to open
            iconElement.addEventListener('dblclick', () => {
                this.openIcon(icon);
            });

            // Single click to select
            iconElement.addEventListener('click', (e) => {
                e.stopPropagation();
                this.selectIcon(iconElement);
            });

            // Right-click for context menu
            iconElement.addEventListener('contextmenu', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.selectIcon(iconElement);
                eventBus.emit('context-menu:show', {
                    x: e.clientX,
                    y: e.clientY,
                    items: this.getIconContextMenu(icon)
                });
            });

            this.iconsContainer.appendChild(iconElement);
        });
    }

    selectIcon(iconElement) {
        this.clearSelection();
        iconElement.classList.add('selected');
        this.selectedIcon = iconElement;
    }

    clearSelection() {
        if (this.selectedIcon) {
            this.selectedIcon.classList.remove('selected');
            this.selectedIcon = null;
        }
    }

    openIcon(icon) {
        if (icon.id === 'this-pc' || icon.id === 'user-folder') {
            eventBus.emit('app:launch', { appId: 'file-explorer', appName: 'File Explorer' });
        } else if (icon.id === 'recycle-bin') {
            eventBus.emit('app:launch', { appId: 'file-explorer', appName: 'Recycle Bin', path: 'RecycleBin' });
        }
    }

    getDesktopContextMenu() {
        return [
            {
                label: 'View',
                icon: '👁️',
                submenu: [
                    { label: 'Large icons', action: () => {} },
                    { label: 'Medium icons', action: () => {} },
                    { label: 'Small icons', action: () => {} }
                ]
            },
            { divider: true },
            { label: 'Refresh', icon: '🔄', action: () => this.renderIcons() },
            { divider: true },
            { label: 'Personalize', icon: '🎨', action: () => eventBus.emit('app:launch', { appId: 'settings', appName: 'Settings' }) }
        ];
    }

    getIconContextMenu(icon) {
        return [
            { label: 'Open', icon: '📂', action: () => this.openIcon(icon) },
            { divider: true },
            { label: 'Properties', icon: 'ℹ️', action: () => {} }
        ];
    }

    applyWallpaper() {
        const wallpaper = stateManager.get('settings.wallpaper');
        if (wallpaper) {
            // For now, use a gradient as default wallpaper
            this.element.style.backgroundImage = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        }
    }
}
