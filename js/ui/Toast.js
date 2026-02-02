/**
 * Toast - Notification toast component
 */
export class Toast {
    constructor() {
        this.container = document.getElementById('toast-container');
    }

    /**
     * Show a toast notification
     * @param {Object} options - Toast options
     */
    show(options = {}) {
        const {
            title = 'Notification',
            message = '',
            duration = 3000,
            icon = 'ℹ️'
        } = options;

        const toast = document.createElement('div');
        toast.className = 'toast';

        toast.innerHTML = `
            <div class="toast-header">
                <span class="toast-icon">${icon}</span>
                <span class="toast-title">${title}</span>
                <button class="toast-close">×</button>
            </div>
            ${message ? `<div class="toast-message">${message}</div>` : ''}
        `;

        const closeButton = toast.querySelector('.toast-close');
        closeButton.addEventListener('click', () => {
            this.close(toast);
        });

        this.container.appendChild(toast);

        // Auto close after duration
        if (duration > 0) {
            setTimeout(() => {
                this.close(toast);
            }, duration);
        }

        return toast;
    }

    /**
     * Close a toast
     */
    close(toast) {
        toast.classList.add('closing');
        setTimeout(() => {
            toast.remove();
        }, 250);
    }

    /**
     * Show success toast
     */
    success(title, message) {
        return this.show({ title, message, icon: '✅' });
    }

    /**
     * Show error toast
     */
    error(title, message) {
        return this.show({ title, message, icon: '❌' });
    }

    /**
     * Show warning toast
     */
    warning(title, message) {
        return this.show({ title, message, icon: '⚠️' });
    }

    /**
     * Show info toast
     */
    info(title, message) {
        return this.show({ title, message, icon: 'ℹ️' });
    }
}

// Export singleton instance
export const toast = new Toast();
