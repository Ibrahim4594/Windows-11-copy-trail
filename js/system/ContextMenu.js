/**
 * ContextMenu - Right-click context menu
 */
import { eventBus } from '../core/EventBus.js';

export class ContextMenu {
    constructor() {
        this.element = document.getElementById('context-menu');
        this.isOpen = false;
        this.init();
    }

    init() {
        // Listen for show events
        eventBus.on('context-menu:show', ({ x, y, items }) => {
            this.show(x, y, items);
        });

        // Close when clicking outside
        document.addEventListener('click', () => {
            if (this.isOpen) {
                this.close();
            }
        });

        // Close on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });
    }

    show(x, y, items) {
        this.element.innerHTML = '';
        this.isOpen = true;

        items.forEach(item => {
            if (item.divider) {
                const divider = document.createElement('div');
                divider.className = 'context-menu-divider';
                this.element.appendChild(divider);
            } else {
                const menuItem = document.createElement('div');
                menuItem.className = 'context-menu-item';
                if (item.disabled) {
                    menuItem.classList.add('disabled');
                }

                menuItem.innerHTML = `
                    ${item.icon ? `<span class="context-menu-icon">${item.icon}</span>` : ''}
                    <span class="context-menu-label">${item.label}</span>
                    ${item.shortcut ? `<span class="context-menu-shortcut">${item.shortcut}</span>` : ''}
                `;

                if (item.action && !item.disabled) {
                    menuItem.addEventListener('click', (e) => {
                        e.stopPropagation();
                        item.action();
                        this.close();
                    });
                }

                this.element.appendChild(menuItem);
            }
        });

        // Position menu
        this.element.style.left = `${x}px`;
        this.element.style.top = `${y}px`;

        // Show menu
        this.element.classList.remove('hidden');
        this.element.classList.add('opening');

        setTimeout(() => {
            this.element.classList.remove('opening');
        }, 150);

        // Adjust position if off-screen
        setTimeout(() => {
            const rect = this.element.getBoundingClientRect();
            if (rect.right > window.innerWidth) {
                this.element.style.left = `${x - rect.width}px`;
            }
            if (rect.bottom > window.innerHeight) {
                this.element.style.top = `${y - rect.height}px`;
            }
        }, 0);
    }

    close() {
        this.isOpen = false;
        this.element.classList.add('hidden');
    }
}
