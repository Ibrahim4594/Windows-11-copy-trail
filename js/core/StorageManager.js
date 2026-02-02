/**
 * StorageManager - Handles IndexedDB and localStorage with graceful fallback
 */
export class StorageManager {
    constructor() {
        this.dbName = 'Windows11SimDB';
        this.dbVersion = 1;
        this.db = null;
        this.isIndexedDBAvailable = this.checkIndexedDB();
    }

    /**
     * Check if IndexedDB is available
     */
    checkIndexedDB() {
        return typeof indexedDB !== 'undefined';
    }

    /**
     * Initialize IndexedDB
     */
    async init() {
        if (!this.isIndexedDBAvailable) {
            console.warn('IndexedDB not available, using localStorage fallback');
            return;
        }

        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.dbVersion);

            request.onerror = () => {
                console.error('IndexedDB error:', request.error);
                this.isIndexedDBAvailable = false;
                resolve();
            };

            request.onsuccess = () => {
                this.db = request.result;
                resolve();
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;

                // Create object stores
                if (!db.objectStoreNames.contains('fileSystem')) {
                    db.createObjectStore('fileSystem', { keyPath: 'path' });
                }
                if (!db.objectStoreNames.contains('fileContent')) {
                    db.createObjectStore('fileContent', { keyPath: 'path' });
                }
                if (!db.objectStoreNames.contains('settings')) {
                    db.createObjectStore('settings', { keyPath: 'key' });
                }
            };
        });
    }

    /**
     * Get data from IndexedDB or localStorage
     */
    async get(storeName, key) {
        if (this.isIndexedDBAvailable && this.db) {
            return new Promise((resolve, reject) => {
                const transaction = this.db.transaction([storeName], 'readonly');
                const store = transaction.objectStore(storeName);
                const request = store.get(key);

                request.onsuccess = () => resolve(request.result);
                request.onerror = () => reject(request.error);
            });
        } else {
            // localStorage fallback
            const data = localStorage.getItem(`${storeName}:${key}`);
            return data ? JSON.parse(data) : null;
        }
    }

    /**
     * Set data in IndexedDB or localStorage
     */
    async set(storeName, data) {
        if (this.isIndexedDBAvailable && this.db) {
            return new Promise((resolve, reject) => {
                const transaction = this.db.transaction([storeName], 'readwrite');
                const store = transaction.objectStore(storeName);
                const request = store.put(data);

                request.onsuccess = () => resolve();
                request.onerror = () => reject(request.error);
            });
        } else {
            // localStorage fallback
            const key = data.path || data.key;
            localStorage.setItem(`${storeName}:${key}`, JSON.stringify(data));
        }
    }

    /**
     * Get all data from a store
     */
    async getAll(storeName) {
        if (this.isIndexedDBAvailable && this.db) {
            return new Promise((resolve, reject) => {
                const transaction = this.db.transaction([storeName], 'readonly');
                const store = transaction.objectStore(storeName);
                const request = store.getAll();

                request.onsuccess = () => resolve(request.result);
                request.onerror = () => reject(request.error);
            });
        } else {
            // localStorage fallback
            const results = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key.startsWith(`${storeName}:`)) {
                    results.push(JSON.parse(localStorage.getItem(key)));
                }
            }
            return results;
        }
    }

    /**
     * Delete data from IndexedDB or localStorage
     */
    async delete(storeName, key) {
        if (this.isIndexedDBAvailable && this.db) {
            return new Promise((resolve, reject) => {
                const transaction = this.db.transaction([storeName], 'readwrite');
                const store = transaction.objectStore(storeName);
                const request = store.delete(key);

                request.onsuccess = () => resolve();
                request.onerror = () => reject(request.error);
            });
        } else {
            // localStorage fallback
            localStorage.removeItem(`${storeName}:${key}`);
        }
    }

    /**
     * Clear all data from a store
     */
    async clear(storeName) {
        if (this.isIndexedDBAvailable && this.db) {
            return new Promise((resolve, reject) => {
                const transaction = this.db.transaction([storeName], 'readwrite');
                const store = transaction.objectStore(storeName);
                const request = store.clear();

                request.onsuccess = () => resolve();
                request.onerror = () => reject(request.error);
            });
        } else {
            // localStorage fallback
            const keysToRemove = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key.startsWith(`${storeName}:`)) {
                    keysToRemove.push(key);
                }
            }
            keysToRemove.forEach(key => localStorage.removeItem(key));
        }
    }
}

// Export singleton instance
export const storageManager = new StorageManager();
