/**
 * Browser App - Simple web browser
 */
import { BaseApp } from '../BaseApp.js';

export class Browser extends BaseApp {
    constructor() {
        super({
            id: 'browser',
            name: 'Browser',
            icon: '🌐',
            width: 1000,
            height: 700,
            minWidth: 600,
            minHeight: 400
        });

        this.currentUrl = 'about:blank';
        this.history = ['about:blank'];
        this.historyIndex = 0;
    }

    render() {
        const container = document.createElement('div');
        container.className = 'browser';

        container.innerHTML = `
            <style>
                .browser {
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                    background: var(--window-bg);
                }
                .browser-toolbar {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 8px 16px;
                    background: var(--bg-secondary);
                    border-bottom: 1px solid var(--border-color);
                }
                .browser-nav-button {
                    width: 32px;
                    height: 32px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 4px;
                    cursor: pointer;
                    transition: background-color 0.15s;
                    font-size: 16px;
                }
                .browser-nav-button:hover {
                    background: var(--button-hover-bg);
                }
                .browser-nav-button.disabled {
                    opacity: 0.4;
                    cursor: not-allowed;
                    pointer-events: none;
                }
                .browser-address-bar {
                    flex: 1;
                    height: 32px;
                    padding: 0 12px;
                    background: var(--bg-tertiary);
                    border: 1px solid var(--border-color);
                    border-radius: 16px;
                    font-size: 13px;
                    color: var(--text-primary);
                }
                .browser-content {
                    flex: 1;
                    background: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--text-secondary);
                }
                .browser-welcome {
                    text-align: center;
                    max-width: 500px;
                    padding: 40px;
                }
                .browser-welcome h1 {
                    font-size: 48px;
                    margin-bottom: 16px;
                }
                .browser-welcome p {
                    font-size: 16px;
                    line-height: 1.6;
                    margin-bottom: 24px;
                }
                .browser-suggestions {
                    display: flex;
                    gap: 12px;
                    justify-content: center;
                }
                .browser-suggestion {
                    padding: 12px 24px;
                    background: var(--bg-secondary);
                    border: 1px solid var(--border-color);
                    border-radius: 8px;
                    cursor: pointer;
                    transition: all 0.15s;
                    font-size: 14px;
                }
                .browser-suggestion:hover {
                    background: var(--button-hover-bg);
                    transform: translateY(-2px);
                }
            </style>
            <div class="browser-toolbar">
                <button class="browser-nav-button disabled" data-action="back" title="Back">←</button>
                <button class="browser-nav-button disabled" data-action="forward" title="Forward">→</button>
                <button class="browser-nav-button" data-action="refresh" title="Refresh">↻</button>
                <input type="text" class="browser-address-bar" value="${this.currentUrl}" placeholder="Enter URL or search...">
                <button class="browser-nav-button" data-action="home" title="Home">🏠</button>
            </div>
            <div class="browser-content">
                <div class="browser-welcome">
                    <h1>🌐</h1>
                    <h2>Welcome to Browser</h2>
                    <p>This is a simulated browser. In a real implementation, this would load web pages.</p>
                    <div class="browser-suggestions">
                        <div class="browser-suggestion">Quick Links</div>
                        <div class="browser-suggestion">Bookmarks</div>
                        <div class="browser-suggestion">History</div>
                    </div>
                </div>
            </div>
        `;

        return container;
    }

    mount() {
        const addressBar = this.getContentElement().querySelector('.browser-address-bar');
        const navButtons = this.getContentElement().querySelectorAll('.browser-nav-button');

        // Address bar
        addressBar.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.navigate(addressBar.value);
            }
        });

        // Navigation buttons
        navButtons.forEach(button => {
            button.addEventListener('click', () => {
                const action = button.dataset.action;
                this.handleNavigation(action);
            });
        });
    }

    navigate(url) {
        this.currentUrl = url;
        this.history = this.history.slice(0, this.historyIndex + 1);
        this.history.push(url);
        this.historyIndex++;
        this.updateContent();
        this.updateNavigationButtons();
    }

    handleNavigation(action) {
        switch (action) {
            case 'back':
                if (this.historyIndex > 0) {
                    this.historyIndex--;
                    this.currentUrl = this.history[this.historyIndex];
                    this.updateContent();
                    this.updateNavigationButtons();
                }
                break;
            case 'forward':
                if (this.historyIndex < this.history.length - 1) {
                    this.historyIndex++;
                    this.currentUrl = this.history[this.historyIndex];
                    this.updateContent();
                    this.updateNavigationButtons();
                }
                break;
            case 'refresh':
                this.updateContent();
                break;
            case 'home':
                this.navigate('about:blank');
                break;
        }
    }

    updateContent() {
        const addressBar = this.getContentElement().querySelector('.browser-address-bar');
        if (addressBar) {
            addressBar.value = this.currentUrl;
        }
        // In a real browser, this would load the actual page
    }

    updateNavigationButtons() {
        const backButton = this.getContentElement().querySelector('[data-action="back"]');
        const forwardButton = this.getContentElement().querySelector('[data-action="forward"]');

        if (backButton) {
            backButton.classList.toggle('disabled', this.historyIndex <= 0);
        }
        if (forwardButton) {
            forwardButton.classList.toggle('disabled', this.historyIndex >= this.history.length - 1);
        }
    }
}
