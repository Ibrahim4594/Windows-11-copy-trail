/**
 * StartMenu - Manages Start Menu functionality
 */
import { eventBus } from '../core/EventBus.js';

export class StartMenu {
    constructor() {
        this.element = document.getElementById('start-menu');
        this.startButton = document.getElementById('start-button');
        this.appsGrid = document.getElementById('pinned-apps-grid');
        this.searchInput = this.element.querySelector('.start-search');
        this.isOpen = false;

        this.pinnedApps = [
            { id: 'file-explorer', name: 'File Explorer', icon: '📁' },
            { id: 'notepad', name: 'Notepad', icon: '📝' },
            { id: 'calculator', name: 'Calculator', icon: '🔢' },
            { id: 'browser', name: 'Browser', icon: '🌐' },
            { id: 'settings', name: 'Settings', icon: '⚙️' },
            { id: 'photos', name: 'Photos', icon: '🖼️' },
            { id: 'music', name: 'Music', icon: '🎵' },
            { id: 'videos', name: 'Videos', icon: '🎬' },
            { id: 'store', name: 'Store', icon: '🛒' },
            { id: 'mail', name: 'Mail', icon: '📧' },
            { id: 'calendar', name: 'Calendar', icon: '📅' },
            { id: 'weather', name: 'Weather', icon: '🌤️' }
        ];

        this.init();
    }

    init() {
        this.renderPinnedApps();

        // Start button click
        this.startButton.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggle();
        });

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (this.isOpen && !this.element.contains(e.target) && e.target !== this.startButton) {
                this.close();
            }
        });

        // Search functionality
        this.searchInput.addEventListener('input', (e) => {
            this.filterApps(e.target.value);
        });

        // Listen for app launch events
        eventBus.on('app:launch', ({ appId }) => {
            this.close();
        });
    }

    renderPinnedApps() {
        this.appsGrid.innerHTML = '';

        this.pinnedApps.forEach(app => {
            const appItem = document.createElement('div');
            appItem.className = 'app-item';
            appItem.dataset.appId = app.id;

            appItem.innerHTML = `
                <div class="app-icon">${app.icon}</div>
                <div class="app-name">${app.name}</div>
            `;

            appItem.addEventListener('click', () => {
                eventBus.emit('app:launch', { appId: app.id, appName: app.name });
            });

            this.appsGrid.appendChild(appItem);
        });
    }

    filterApps(query) {
        const lowerQuery = query.toLowerCase();
        const appItems = this.appsGrid.querySelectorAll('.app-item');

        appItems.forEach(item => {
            const appName = item.querySelector('.app-name').textContent.toLowerCase();
            if (appName.includes(lowerQuery)) {
                item.style.display = '';
            } else {
                item.style.display = 'none';
            }
        });
    }

    toggle() {
        if (this.isOpen) {
            this.close();
        } else {
            this.open();
        }
    }

    open() {
        this.isOpen = true;
        this.element.classList.remove('hidden', 'closing');
        this.element.classList.add('opening');
        this.startButton.classList.add('active');

        setTimeout(() => {
            this.element.classList.remove('opening');
        }, 250);

        // Focus search input
        this.searchInput.focus();

        eventBus.emit('start-menu:open');
    }

    close() {
        this.isOpen = false;
        this.element.classList.add('closing');
        this.startButton.classList.remove('active');

        setTimeout(() => {
            this.element.classList.add('hidden');
            this.element.classList.remove('closing');
            this.searchInput.value = '';
            this.filterApps(''); // Reset filter
        }, 250);

        eventBus.emit('start-menu:close');
    }
}
