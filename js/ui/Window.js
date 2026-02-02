/**
 * Window - Draggable, resizable window component
 */
import { eventBus } from '../core/EventBus.js';

export class Window {
    constructor(config) {
        this.config = config;
        this.id = config.id;
        this.x = config.x;
        this.y = config.y;
        this.width = config.width;
        this.height = config.height;
        this.minWidth = config.minWidth || 300;
        this.minHeight = config.minHeight || 200;

        this.isDragging = false;
        this.isResizing = false;
        this.dragOffset = { x: 0, y: 0 };
        this.resizeDirection = null;
        this.previousBounds = null;

        this.element = this.createWindowElement();
        this.attachEventListeners();
        this.setPosition(this.x, this.y);
        this.setSize(this.width, this.height);
    }

    createWindowElement() {
        const win = document.createElement('div');
        win.className = 'window opening';
        win.id = this.id;

        win.innerHTML = `
            <div class="window-titlebar">
                <div class="window-titlebar-left">
                    <div class="window-icon">${this.config.icon}</div>
                    <div class="window-title">${this.config.title}</div>
                </div>
                <div class="window-controls">
                    <button class="window-control minimize" title="Minimize">
                        <svg viewBox="0 0 10 10" fill="currentColor">
                            <rect x="0" y="4" width="10" height="1"/>
                        </svg>
                    </button>
                    <button class="window-control maximize" title="Maximize">
                        <svg viewBox="0 0 10 10" fill="currentColor">
                            <rect x="0" y="0" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1"/>
                        </svg>
                    </button>
                    <button class="window-control close" title="Close">
                        <svg viewBox="0 0 10 10" fill="currentColor">
                            <path d="M0,0 L10,10 M10,0 L0,10" stroke="currentColor" stroke-width="1"/>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="window-content"></div>
        `;

        // Add content if provided
        if (this.config.content) {
            const contentElement = win.querySelector('.window-content');
            if (typeof this.config.content === 'string') {
                contentElement.innerHTML = this.config.content;
            } else if (this.config.content instanceof HTMLElement) {
                contentElement.appendChild(this.config.content);
            }
        }

        // Add resize handles if resizable
        if (this.config.resizable !== false) {
            const handles = ['top', 'right', 'bottom', 'left', 'top-left', 'top-right', 'bottom-left', 'bottom-right'];
            handles.forEach(direction => {
                const handle = document.createElement('div');
                handle.className = `window-resize-handle ${direction}`;
                handle.dataset.direction = direction;
                win.appendChild(handle);
            });
        }

        return win;
    }

    attachEventListeners() {
        const titlebar = this.element.querySelector('.window-titlebar');
        const minimizeBtn = this.element.querySelector('.minimize');
        const maximizeBtn = this.element.querySelector('.maximize');
        const closeBtn = this.element.querySelector('.close');

        // Dragging
        titlebar.addEventListener('mousedown', (e) => {
            if (e.target === titlebar || e.target.closest('.window-titlebar-left')) {
                this.startDrag(e);
            }
        });

        // Double-click to maximize
        titlebar.addEventListener('dblclick', () => {
            eventBus.emit('window:maximize', { windowId: this.id });
        });

        // Window controls
        minimizeBtn.addEventListener('click', () => {
            eventBus.emit('window:minimize', { windowId: this.id });
        });

        maximizeBtn.addEventListener('click', () => {
            eventBus.emit('window:maximize', { windowId: this.id });
        });

        closeBtn.addEventListener('click', () => {
            eventBus.emit('window:close', { windowId: this.id });
        });

        // Resizing
        if (this.config.resizable !== false) {
            const handles = this.element.querySelectorAll('.window-resize-handle');
            handles.forEach(handle => {
                handle.addEventListener('mousedown', (e) => {
                    this.startResize(e, handle.dataset.direction);
                });
            });
        }

        // Focus on click
        this.element.addEventListener('mousedown', () => {
            eventBus.emit('window:focus', { windowId: this.id });
        });

        // Remove opening animation class after animation
        setTimeout(() => {
            this.element.classList.remove('opening');
        }, 350);
    }

    startDrag(e) {
        this.isDragging = true;
        this.dragOffset = {
            x: e.clientX - this.x,
            y: e.clientY - this.y
        };

        const onMouseMove = (e) => this.drag(e);
        const onMouseUp = () => {
            this.isDragging = false;
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
        };

        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    }

    drag(e) {
        if (!this.isDragging) return;

        requestAnimationFrame(() => {
            const newX = e.clientX - this.dragOffset.x;
            const newY = e.clientY - this.dragOffset.y;
            this.setPosition(newX, newY);
        });
    }

    startResize(e, direction) {
        e.stopPropagation();
        this.isResizing = true;
        this.resizeDirection = direction;
        this.resizeStart = {
            x: e.clientX,
            y: e.clientY,
            width: this.width,
            height: this.height,
            left: this.x,
            top: this.y
        };

        const onMouseMove = (e) => this.resize(e);
        const onMouseUp = () => {
            this.isResizing = false;
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
        };

        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    }

    resize(e) {
        if (!this.isResizing) return;

        requestAnimationFrame(() => {
            const deltaX = e.clientX - this.resizeStart.x;
            const deltaY = e.clientY - this.resizeStart.y;

            let newWidth = this.width;
            let newHeight = this.height;
            let newX = this.x;
            let newY = this.y;

            // Handle different resize directions
            if (this.resizeDirection.includes('right')) {
                newWidth = Math.max(this.minWidth, this.resizeStart.width + deltaX);
            }
            if (this.resizeDirection.includes('left')) {
                const proposedWidth = this.resizeStart.width - deltaX;
                if (proposedWidth >= this.minWidth) {
                    newWidth = proposedWidth;
                    newX = this.resizeStart.left + deltaX;
                }
            }
            if (this.resizeDirection.includes('bottom')) {
                newHeight = Math.max(this.minHeight, this.resizeStart.height + deltaY);
            }
            if (this.resizeDirection.includes('top')) {
                const proposedHeight = this.resizeStart.height - deltaY;
                if (proposedHeight >= this.minHeight) {
                    newHeight = proposedHeight;
                    newY = this.resizeStart.top + deltaY;
                }
            }

            this.setPosition(newX, newY);
            this.setSize(newWidth, newHeight);
        });
    }

    setPosition(x, y) {
        this.x = x;
        this.y = y;
        this.element.style.left = `${x}px`;
        this.element.style.top = `${y}px`;
    }

    setSize(width, height) {
        this.width = width;
        this.height = height;
        this.element.style.width = `${width}px`;
        this.element.style.height = `${height}px`;
    }

    setTitle(title) {
        this.config.title = title;
        const titleElement = this.element.querySelector('.window-title');
        if (titleElement) {
            titleElement.textContent = title;
        }
    }

    getContentElement() {
        return this.element.querySelector('.window-content');
    }

    setContent(content) {
        const contentElement = this.getContentElement();
        if (contentElement) {
            if (typeof content === 'string') {
                contentElement.innerHTML = content;
            } else if (content instanceof HTMLElement) {
                contentElement.innerHTML = '';
                contentElement.appendChild(content);
            }
        }
    }
}
