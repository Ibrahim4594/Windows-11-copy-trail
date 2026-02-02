/**
 * Notepad App
 */
import { BaseApp } from '../BaseApp.js';
import { fileSystem } from '../../core/FileSystem.js';

export class Notepad extends BaseApp {
    constructor(options = {}) {
        super({
            id: 'notepad',
            name: 'Notepad',
            icon: '📝',
            width: 700,
            height: 500,
            minWidth: 400,
            minHeight: 300
        });

        this.filePath = options.filePath || null;
        this.content = '';
        this.isDirty = false;
    }

    async init() {
        if (this.filePath) {
            const file = fileSystem.findByPath(this.filePath);
            if (file && file.type === 'file') {
                this.content = file.content || '';
                this.updateTitle(`${file.name} - Notepad`);
            }
        }
    }

    render() {
        const container = document.createElement('div');
        container.className = 'notepad';
        container.innerHTML = `
            <style>
                .notepad {
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                }
                .notepad-menu {
                    display: flex;
                    gap: 16px;
                    padding: 8px 16px;
                    background: var(--bg-secondary);
                    border-bottom: 1px solid var(--border-color);
                }
                .notepad-menu-item {
                    padding: 4px 8px;
                    border-radius: 4px;
                    cursor: pointer;
                    font-size: 14px;
                    transition: background-color 0.15s;
                }
                .notepad-menu-item:hover {
                    background: var(--button-hover-bg);
                }
                .notepad-editor {
                    flex: 1;
                    padding: 16px;
                    background: var(--window-bg);
                    border: none;
                    outline: none;
                    resize: none;
                    font-family: 'Consolas', 'Courier New', monospace;
                    font-size: 14px;
                    line-height: 1.6;
                    color: var(--text-primary);
                }
            </style>
            <div class="notepad-menu">
                <div class="notepad-menu-item" data-action="new">New</div>
                <div class="notepad-menu-item" data-action="save">Save</div>
            </div>
            <textarea class="notepad-editor" placeholder="Start typing...">${this.content}</textarea>
        `;

        return container;
    }

    mount() {
        const editor = this.getContentElement().querySelector('.notepad-editor');
        const menuItems = this.getContentElement().querySelectorAll('.notepad-menu-item');

        editor.addEventListener('input', () => {
            this.content = editor.value;
            this.isDirty = true;
            this.updateTitleWithDirty();
        });

        menuItems.forEach(item => {
            item.addEventListener('click', () => {
                const action = item.dataset.action;
                this.handleMenuAction(action);
            });
        });
    }

    handleMenuAction(action) {
        switch (action) {
            case 'new':
                this.newFile();
                break;
            case 'save':
                this.saveFile();
                break;
        }
    }

    newFile() {
        if (this.isDirty) {
            if (!confirm('You have unsaved changes. Continue?')) {
                return;
            }
        }

        this.content = '';
        this.filePath = null;
        this.isDirty = false;
        this.updateTitle('Notepad');

        const editor = this.getContentElement().querySelector('.notepad-editor');
        if (editor) {
            editor.value = '';
        }
    }

    saveFile() {
        if (!this.filePath) {
            const filename = prompt('Enter filename:', 'Untitled.txt');
            if (!filename) return;

            try {
                const file = fileSystem.createFile('C:\\Users\\User\\Documents', filename, this.content);
                this.filePath = file.path;
                this.isDirty = false;
                this.updateTitle(`${filename} - Notepad`);
            } catch (error) {
                alert('Error saving file: ' + error.message);
            }
        } else {
            try {
                fileSystem.updateFileContent(this.filePath, this.content);
                this.isDirty = false;
                const file = fileSystem.findByPath(this.filePath);
                if (file) {
                    this.updateTitle(`${file.name} - Notepad`);
                }
            } catch (error) {
                alert('Error saving file: ' + error.message);
            }
        }
    }

    updateTitleWithDirty() {
        const baseTitle = this.filePath ?
            `${fileSystem.findByPath(this.filePath)?.name || 'Untitled'} - Notepad` :
            'Notepad';
        this.updateTitle(this.isDirty ? `${baseTitle} *` : baseTitle);
    }
}
