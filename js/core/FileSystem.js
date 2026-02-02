/**
 * FileSystem - Virtual file system with CRUD operations
 */
import { storageManager } from './StorageManager.js';
import { eventBus } from './EventBus.js';

export class FileSystem {
    constructor() {
        this.root = null;
        this.initialized = false;
    }

    /**
     * Initialize file system
     */
    async init() {
        if (this.initialized) return;

        // Try to load from storage
        const stored = await storageManager.get('fileSystem', 'root');
        if (stored && stored.tree) {
            this.root = stored.tree;
        } else {
            // Create default file system
            this.root = this.createDefaultFileSystem();
            await this.save();
        }

        this.initialized = true;
        eventBus.emit('filesystem:ready');
    }

    /**
     * Create default Windows file system structure
     */
    createDefaultFileSystem() {
        return {
            name: 'C:',
            path: 'C:',
            type: 'folder',
            children: [
                {
                    name: 'Users',
                    path: 'C:\\Users',
                    type: 'folder',
                    children: [
                        {
                            name: 'User',
                            path: 'C:\\Users\\User',
                            type: 'folder',
                            children: [
                                {
                                    name: 'Desktop',
                                    path: 'C:\\Users\\User\\Desktop',
                                    type: 'folder',
                                    children: []
                                },
                                {
                                    name: 'Documents',
                                    path: 'C:\\Users\\User\\Documents',
                                    type: 'folder',
                                    children: [
                                        {
                                            name: 'Welcome.txt',
                                            path: 'C:\\Users\\User\\Documents\\Welcome.txt',
                                            type: 'file',
                                            size: 150,
                                            content: 'Welcome to Windows 11 Simulator!\n\nThis is a fully functional file system.\nYou can create, edit, and delete files and folders.',
                                            dateCreated: new Date().toISOString(),
                                            dateModified: new Date().toISOString()
                                        }
                                    ]
                                },
                                {
                                    name: 'Downloads',
                                    path: 'C:\\Users\\User\\Downloads',
                                    type: 'folder',
                                    children: []
                                },
                                {
                                    name: 'Pictures',
                                    path: 'C:\\Users\\User\\Pictures',
                                    type: 'folder',
                                    children: []
                                },
                                {
                                    name: 'Videos',
                                    path: 'C:\\Users\\User\\Videos',
                                    type: 'folder',
                                    children: []
                                },
                                {
                                    name: 'Music',
                                    path: 'C:\\Users\\User\\Music',
                                    type: 'folder',
                                    children: []
                                }
                            ]
                        }
                    ]
                }
            ]
        };
    }

    /**
     * Find a node by path
     */
    findByPath(path, node = this.root) {
        if (!node) return null;
        if (node.path === path) return node;

        if (node.children) {
            for (const child of node.children) {
                const found = this.findByPath(path, child);
                if (found) return found;
            }
        }

        return null;
    }

    /**
     * Create a new folder
     */
    createFolder(parentPath, name) {
        const parent = this.findByPath(parentPath);
        if (!parent || parent.type !== 'folder') {
            throw new Error('Parent folder not found');
        }

        // Check if name already exists
        if (parent.children.some(child => child.name === name)) {
            throw new Error('Item with this name already exists');
        }

        const newFolder = {
            name,
            path: `${parentPath}\\${name}`,
            type: 'folder',
            children: [],
            dateCreated: new Date().toISOString(),
            dateModified: new Date().toISOString()
        };

        parent.children.push(newFolder);
        this.save();

        eventBus.emit('filesystem:item-created', { item: newFolder });
        return newFolder;
    }

    /**
     * Create a new file
     */
    createFile(parentPath, name, content = '') {
        const parent = this.findByPath(parentPath);
        if (!parent || parent.type !== 'folder') {
            throw new Error('Parent folder not found');
        }

        // Check if name already exists
        if (parent.children.some(child => child.name === name)) {
            throw new Error('Item with this name already exists');
        }

        const newFile = {
            name,
            path: `${parentPath}\\${name}`,
            type: 'file',
            content,
            size: content.length,
            dateCreated: new Date().toISOString(),
            dateModified: new Date().toISOString()
        };

        parent.children.push(newFile);
        this.save();

        eventBus.emit('filesystem:item-created', { item: newFile });
        return newFile;
    }

    /**
     * Delete an item
     */
    deleteItem(path) {
        const pathParts = path.split('\\');
        const parentPath = pathParts.slice(0, -1).join('\\');
        const parent = this.findByPath(parentPath);

        if (!parent) {
            throw new Error('Parent folder not found');
        }

        const index = parent.children.findIndex(child => child.path === path);
        if (index === -1) {
            throw new Error('Item not found');
        }

        const item = parent.children[index];
        parent.children.splice(index, 1);
        this.save();

        eventBus.emit('filesystem:item-deleted', { item });
        return item;
    }

    /**
     * Rename an item
     */
    renameItem(path, newName) {
        const item = this.findByPath(path);
        if (!item) {
            throw new Error('Item not found');
        }

        const pathParts = path.split('\\');
        const parentPath = pathParts.slice(0, -1).join('\\');
        const parent = this.findByPath(parentPath);

        // Check if new name already exists
        if (parent && parent.children.some(child => child.name === newName && child.path !== path)) {
            throw new Error('Item with this name already exists');
        }

        const oldPath = item.path;
        const newPath = `${parentPath}\\${newName}`;

        item.name = newName;
        item.path = newPath;
        item.dateModified = new Date().toISOString();

        // Update children paths recursively
        this.updateChildPaths(item, oldPath, newPath);

        this.save();

        eventBus.emit('filesystem:item-renamed', { item, oldPath, newPath });
        return item;
    }

    /**
     * Update file content
     */
    updateFileContent(path, content) {
        const file = this.findByPath(path);
        if (!file || file.type !== 'file') {
            throw new Error('File not found');
        }

        file.content = content;
        file.size = content.length;
        file.dateModified = new Date().toISOString();

        this.save();

        eventBus.emit('filesystem:file-updated', { file });
        return file;
    }

    /**
     * Recursively update child paths
     */
    updateChildPaths(node, oldPath, newPath) {
        if (node.children) {
            node.children.forEach(child => {
                child.path = child.path.replace(oldPath, newPath);
                this.updateChildPaths(child, oldPath, newPath);
            });
        }
    }

    /**
     * Save file system to storage
     */
    async save() {
        try {
            await storageManager.set('fileSystem', {
                path: 'root',
                tree: this.root
            });
        } catch (error) {
            console.error('Failed to save file system:', error);
        }
    }

    /**
     * Get all items in a folder
     */
    getChildren(path) {
        const folder = this.findByPath(path);
        if (!folder || folder.type !== 'folder') {
            return [];
        }
        return folder.children || [];
    }

    /**
     * Search for items
     */
    search(query, node = this.root, results = []) {
        if (!node) return results;

        if (node.name.toLowerCase().includes(query.toLowerCase())) {
            results.push(node);
        }

        if (node.children) {
            node.children.forEach(child => {
                this.search(query, child, results);
            });
        }

        return results;
    }
}

// Export singleton instance
export const fileSystem = new FileSystem();
