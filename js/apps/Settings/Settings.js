/**
 * Settings App
 */
import { BaseApp } from '../BaseApp.js';
import { stateManager } from '../../core/StateManager.js';

export class Settings extends BaseApp {
    constructor() {
        super({
            id: 'settings',
            name: 'Settings',
            icon: '⚙️',
            width: 800,
            height: 600,
            minWidth: 700,
            minHeight: 500
        });
    }

    render() {
        const container = document.createElement('div');
        container.className = 'settings';

        const currentTheme = stateManager.get('theme');

        container.innerHTML = `
            <style>
                .settings {
                    display: flex;
                    height: 100%;
                }
                .settings-sidebar {
                    width: 200px;
                    background: var(--bg-secondary);
                    border-right: 1px solid var(--border-color);
                    padding: 16px;
                }
                .settings-sidebar-item {
                    padding: 12px;
                    border-radius: 6px;
                    cursor: pointer;
                    font-size: 14px;
                    margin-bottom: 4px;
                    transition: background-color 0.15s;
                }
                .settings-sidebar-item:hover {
                    background: var(--button-hover-bg);
                }
                .settings-sidebar-item.active {
                    background: var(--accent-light);
                    color: var(--accent-color);
                }
                .settings-content {
                    flex: 1;
                    padding: 24px;
                    overflow-y: auto;
                }
                .settings-section {
                    margin-bottom: 32px;
                }
                .settings-section-title {
                    font-size: 20px;
                    font-weight: 600;
                    margin-bottom: 16px;
                }
                .settings-option {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 16px;
                    background: var(--bg-secondary);
                    border: 1px solid var(--border-color);
                    border-radius: 8px;
                    margin-bottom: 12px;
                }
                .settings-option-label {
                    font-size: 14px;
                }
                .settings-option-description {
                    font-size: 12px;
                    color: var(--text-secondary);
                    margin-top: 4px;
                }
                .settings-toggle {
                    position: relative;
                    width: 48px;
                    height: 24px;
                    background: var(--border-color);
                    border-radius: 12px;
                    cursor: pointer;
                    transition: background-color 0.2s;
                }
                .settings-toggle.active {
                    background: var(--accent-color);
                }
                .settings-toggle::after {
                    content: '';
                    position: absolute;
                    top: 2px;
                    left: 2px;
                    width: 20px;
                    height: 20px;
                    background: white;
                    border-radius: 50%;
                    transition: transform 0.2s;
                }
                .settings-toggle.active::after {
                    transform: translateX(24px);
                }
                .theme-selector {
                    display: flex;
                    gap: 12px;
                }
                .theme-option {
                    flex: 1;
                    padding: 16px;
                    background: var(--bg-secondary);
                    border: 2px solid var(--border-color);
                    border-radius: 8px;
                    cursor: pointer;
                    text-align: center;
                    transition: all 0.2s;
                }
                .theme-option:hover {
                    background: var(--button-hover-bg);
                }
                .theme-option.active {
                    border-color: var(--accent-color);
                    background: var(--accent-light);
                }
                .theme-icon {
                    font-size: 32px;
                    margin-bottom: 8px;
                }
                .theme-name {
                    font-size: 14px;
                    font-weight: 500;
                }
            </style>
            <div class="settings-sidebar">
                <div class="settings-sidebar-item active" data-section="personalization">
                    🎨 Personalization
                </div>
                <div class="settings-sidebar-item" data-section="system">
                    💻 System
                </div>
            </div>
            <div class="settings-content">
                <div class="settings-section">
                    <h2 class="settings-section-title">Personalization</h2>

                    <div class="settings-option">
                        <div>
                            <div class="settings-option-label">Theme</div>
                            <div class="settings-option-description">Choose your app theme</div>
                        </div>
                    </div>

                    <div class="theme-selector">
                        <div class="theme-option ${currentTheme === 'light' ? 'active' : ''}" data-theme="light">
                            <div class="theme-icon">☀️</div>
                            <div class="theme-name">Light</div>
                        </div>
                        <div class="theme-option ${currentTheme === 'dark' ? 'active' : ''}" data-theme="dark">
                            <div class="theme-icon">🌙</div>
                            <div class="theme-name">Dark</div>
                        </div>
                    </div>
                </div>

                <div class="settings-section">
                    <h2 class="settings-section-title">About</h2>
                    <div class="settings-option">
                        <div>
                            <div class="settings-option-label">Windows 11 Simulator</div>
                            <div class="settings-option-description">Version 1.0.0</div>
                            <div class="settings-option-description">Built with vanilla HTML/CSS/JavaScript</div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        return container;
    }

    mount() {
        // Theme selector
        const themeOptions = this.getContentElement().querySelectorAll('.theme-option');
        themeOptions.forEach(option => {
            option.addEventListener('click', () => {
                const theme = option.dataset.theme;
                this.changeTheme(theme);
            });
        });

        // Sidebar navigation
        const sidebarItems = this.getContentElement().querySelectorAll('.settings-sidebar-item');
        sidebarItems.forEach(item => {
            item.addEventListener('click', () => {
                sidebarItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');
            });
        });
    }

    changeTheme(theme) {
        stateManager.set('theme', theme);
        document.body.setAttribute('data-theme', theme);

        // Update active state
        const themeOptions = this.getContentElement().querySelectorAll('.theme-option');
        themeOptions.forEach(option => {
            option.classList.toggle('active', option.dataset.theme === theme);
        });
    }
}
