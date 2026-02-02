/**
 * File Explorer App
 */
import { BaseApp } from '../BaseApp.js';
import { fileSystem } from '../../core/FileSystem.js';
import { eventBus } from '../../core/EventBus.js';

export class FileExplorer extends BaseApp {
    constructor(options = {}) {
        super({
            id: 'file-explorer',
            name: 'File Explorer',
            icon: '📁',
            width: 900,
            height: 600,
            minWidth: 600,
            minHeight: 400
        });

        this.currentPath = options.path || 'C:\\Users\\User\\Desktop';
        this.history = [this.currentPath];
        this.historyIndex = 0;
    }

    render() {
        const container = document.createElement('div');
        container.className = 'file-explorer';

        const items = fileSystem.getChildren(this.currentPath);

        container.innerHTML = `
            <style>
                .file-explorer {
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                    background: var(--window-bg);
                }
                .file-explorer-toolbar {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 8px 16px;
                    background: var(--bg-secondary);
                    border-bottom: 1px solid var(--border-color);
                }
                .file-explorer-nav-button {
                    width: 32px;
                    height: 32px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 4px;
                    cursor: pointer;
                    transition: background-color 0.15s;
                }
                .file-explorer-nav-button:hover {
                    background: var(--button-hover-bg);
                }
                .file-explorer-nav-button.disabled {
                    opacity: 0.4;
                    cursor: not-allowed;
                    pointer-events: none;
                }
                .file-explorer-address-bar {
                    flex: 1;
                    height: 32px;
                    padding: 0 12px;
                    background: var(--bg-tertiary);
                    border: 1px solid var(--border-color);
                    border-radius: 4px;
                    font-size: 13px;
                    color: var(--text-primary);
                }
                .file-explorer-content {
                    flex: 1;
                    overflow-y: auto;
                    padding: 16px;
                }
                .file-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
                    gap: 16px;
                }
                .file-item {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 8px;
                    padding: 12px;
                    border-radius: 6px;
                    cursor: pointer;
                    transition: background-color 0.15s;
                    user-select: none;
                }
                .file-item:hover {
                    background: var(--button-hover-bg);
                }
                .file-item.selected {
                    background: var(--accent-light);
                }
                .file-item-icon {
                    font-size: 48px;
                }
                .file-item-name {
                    font-size: 13px;
                    text-align: center;
                    word-break: break-word;
                    max-width: 100%;
                }
            </style>
            <div class="file-explorer-toolbar">
                <button class="file-explorer-nav-button" data-action="back" title="Back">
                    ←
                </button>
                <button class="file-explorer-nav-button" data-action="forward" title="Forward">
                    →
                </button>
                <button class="file-explorer-nav-button" data-action="up" title="Up">
                    ↑
                </button>
                <input type="text" class="file-explorer-address-bar" value="${this.currentPath}" readonly>
                <button class="file-explorer-nav-button" data-action="new-folder" title="New Folder">
                    📁+
                </button>
                <button class="file-explorer-nav-button" data-action="new-file" title="New File">
                    📄+
                </button>
            </div>
            <div class="file-explorer-content">
                <div class="file-grid">
                    ${items.map(item => `
                        <div class="file-item" data-path="${item.path}" data-type="${item.type}">
                            <div class="file-item-icon">${item.type === 'folder' ? '📁' : '📄'}</div>
                            <div class="file-item-name">${item.name}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        return container;
    }

    mount() {
        this.attachEventListeners();
        this.updateNavigationButtons();
    }

    attachEventListeners() {
        const content = this.getContentElement();

        // Navigation buttons
        content.querySelectorAll('.file-explorer-nav-button').forEach(button => {
            button.addEventListener('click', () => {
                const action = button.dataset.action;
                this.handleToolbarAction(action);
            });
        });

        // File items
        content.querySelectorAll('.file-item').forEach(item => {
            item.addEventListener('dblclick', () => {
                this.handleItemOpen(item.dataset.path, item.dataset.type);
            });

            item.addEventListener('click', () => {
                this.selectItem(item);
            });

            item.addEventListener('contextmenu', (e) => {
                e.preventDefault();
                this.selectItem(item);
                this.showItemContextMenu(e, item.dataset.path);
            });
        });
    }

    handleToolbarAction(action) {
        switch (action) {
            case 'back':
                this.navigateBack();
                break;
            case 'forward':
                this.navigateForward();
                break;
            case 'up':
                this.navigateUp();
                break;
            case 'new-folder':
                this.createNewFolder();
                break;
            case 'new-file':
                this.createNewFile();
                break;
        }
    }

    handleItemOpen(path, type) {
        if (type === 'folder') {
            this.navigateTo(path);
        } else {
            // Open file in Notepad
            eventBus.emit('app:launch', {
                appId: 'notepad',
                appName: 'Notepad',
                options: { filePath: path }
            });
        }
    }

    navigateTo(path) {
        this.currentPath = path;
        this.history = this.history.slice(0, this.historyIndex + 1);
        this.history.push(path);
        this.historyIndex++;
        this.refresh();
    }

    navigateBack() {
        if (this.historyIndex > 0) {
            this.historyIndex--;
            this.currentPath = this.history[this.historyIndex];
            this.refresh();
        }
    }

    navigateForward() {
        if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            this.currentPath = this.history[this.historyIndex];
            this.refresh();
        }
    }

    navigateUp() {
        const parts = this.currentPath.split('\\');
        if (parts.length > 1) {
            const parentPath = parts.slice(0, -1).join('\\');
            this.navigateTo(parentPath);
        }
    }

    createNewFolder() {
        const name = prompt('Enter folder name:', 'New Folder');
        if (!name) return;

        try {
            fileSystem.createFolder(this.currentPath, name);
            this.refresh();
        } catch (error) {
            alert('Error creating folder: ' + error.message);
        }
    }

    createNewFile() {
        const name = prompt('Enter file name:', 'New File.txt');
        if (!name) return;

        try {
            fileSystem.createFile(this.currentPath, name, '');
            this.refresh();
        } catch (error) {
            alert('Error creating file: ' + error.message);
        }
    }

    selectItem(item) {
        this.getContentElement().querySelectorAll('.file-item').forEach(el => {
            el.classList.remove('selected');
        });
        item.classList.add('selected');
    }

    showItemContextMenu(e, path) {
        eventBus.emit('context-menu:show', {
            x: e.clientX,
            y: e.clientY,
            items: [
                { label: 'Open', icon: '📂', action: () => {
                    const item = fileSystem.findByPath(path);
                    if (item) {
                        this.handleItemOpen(path, item.type);
                    }
                }},
                { divider: true },
                { label: 'Delete', icon: '🗑️', action: () => {
                    if (confirm('Are you sure you want to delete this item?')) {
                        try {
                            fileSystem.deleteItem(path);
                            this.refresh();
                        } catch (error) {
                            alert('Error deleting item: ' + error.message);
                        }
                    }
                }},
                { label: 'Rename', icon: '✏️', action: () => {
                    const item = fileSystem.findByPath(path);
                    if (!item) return;

                    const newName = prompt('Enter new name:', item.name);
                    if (!newName) return;

                    try {
                        fileSystem.renameItem(path, newName);
                        this.refresh();
                    } catch (error) {
                        alert('Error renaming item: ' + error.message);
                    }
                }}
            ]
        });
    }

    refresh() {
        const newContent = this.render();
        this.updateContent(newContent);
        this.attachEventListeners();
        this.updateNavigationButtons();

        // Update address bar
        const addressBar = this.getContentElement().querySelector('.file-explorer-address-bar');
        if (addressBar) {
            addressBar.value = this.currentPath;
        }
    }

    updateNavigationButtons() {
        const content = this.getContentElement();
        const backButton = content.querySelector('[data-action="back"]');
        const forwardButton = content.querySelector('[data-action="forward"]');
        const upButton = content.querySelector('[data-action="up"]');

        if (backButton) {
            backButton.classList.toggle('disabled', this.historyIndex <= 0);
        }
        if (forwardButton) {
            forwardButton.classList.toggle('disabled', this.historyIndex >= this.history.length - 1);
        }
        if (upButton) {
            const parts = this.currentPath.split('\\');
            upButton.classList.toggle('disabled', parts.length <= 1);
        }
    }
}
