/**
 * Calculator App
 */
import { BaseApp } from '../BaseApp.js';

export class Calculator extends BaseApp {
    constructor() {
        super({
            id: 'calculator',
            name: 'Calculator',
            icon: '🔢',
            width: 350,
            height: 500,
            minWidth: 350,
            minHeight: 500,
            resizable: false
        });

        this.display = '0';
        this.currentValue = 0;
        this.previousValue = 0;
        this.operation = null;
        this.shouldResetDisplay = false;
    }

    render() {
        const container = document.createElement('div');
        container.className = 'calculator';
        container.innerHTML = `
            <style>
                .calculator {
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                    background: var(--window-bg);
                    padding: 16px;
                    gap: 12px;
                }
                .calculator-display {
                    background: var(--bg-secondary);
                    border: 1px solid var(--border-color);
                    border-radius: 8px;
                    padding: 24px 16px;
                    text-align: right;
                    font-size: 32px;
                    font-weight: 300;
                    min-height: 80px;
                    display: flex;
                    align-items: flex-end;
                    justify-content: flex-end;
                    word-break: break-all;
                }
                .calculator-buttons {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 8px;
                    flex: 1;
                }
                .calculator-button {
                    background: var(--bg-secondary);
                    border: 1px solid var(--border-color);
                    border-radius: 6px;
                    font-size: 18px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.15s;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .calculator-button:hover {
                    background: var(--button-hover-bg);
                }
                .calculator-button:active {
                    transform: scale(0.95);
                }
                .calculator-button.operator {
                    background: var(--accent-color);
                    color: white;
                    border-color: var(--accent-color);
                }
                .calculator-button.operator:hover {
                    background: var(--accent-hover);
                }
                .calculator-button.equals {
                    grid-column: span 2;
                    background: var(--accent-color);
                    color: white;
                    border-color: var(--accent-color);
                }
                .calculator-button.zero {
                    grid-column: span 2;
                }
            </style>
            <div class="calculator-display">${this.display}</div>
            <div class="calculator-buttons">
                <button class="calculator-button" data-action="clear">C</button>
                <button class="calculator-button" data-action="sign">±</button>
                <button class="calculator-button" data-action="percent">%</button>
                <button class="calculator-button operator" data-action="divide">÷</button>

                <button class="calculator-button" data-number="7">7</button>
                <button class="calculator-button" data-number="8">8</button>
                <button class="calculator-button" data-number="9">9</button>
                <button class="calculator-button operator" data-action="multiply">×</button>

                <button class="calculator-button" data-number="4">4</button>
                <button class="calculator-button" data-number="5">5</button>
                <button class="calculator-button" data-number="6">6</button>
                <button class="calculator-button operator" data-action="subtract">−</button>

                <button class="calculator-button" data-number="1">1</button>
                <button class="calculator-button" data-number="2">2</button>
                <button class="calculator-button" data-number="3">3</button>
                <button class="calculator-button operator" data-action="add">+</button>

                <button class="calculator-button zero" data-number="0">0</button>
                <button class="calculator-button" data-action="decimal">.</button>
                <button class="calculator-button equals" data-action="equals">=</button>
            </div>
        `;

        return container;
    }

    mount() {
        const buttons = this.getContentElement().querySelectorAll('.calculator-button');
        buttons.forEach(button => {
            button.addEventListener('click', () => this.handleButtonClick(button));
        });
    }

    handleButtonClick(button) {
        const number = button.dataset.number;
        const action = button.dataset.action;

        if (number !== undefined) {
            this.inputNumber(number);
        } else if (action) {
            this.handleAction(action);
        }

        this.updateDisplay();
    }

    inputNumber(num) {
        if (this.shouldResetDisplay) {
            this.display = num;
            this.shouldResetDisplay = false;
        } else {
            this.display = this.display === '0' ? num : this.display + num;
        }
    }

    handleAction(action) {
        const current = parseFloat(this.display);

        switch (action) {
            case 'clear':
                this.display = '0';
                this.currentValue = 0;
                this.previousValue = 0;
                this.operation = null;
                break;

            case 'sign':
                this.display = String(parseFloat(this.display) * -1);
                break;

            case 'percent':
                this.display = String(parseFloat(this.display) / 100);
                break;

            case 'decimal':
                if (!this.display.includes('.')) {
                    this.display += '.';
                }
                break;

            case 'add':
            case 'subtract':
            case 'multiply':
            case 'divide':
                if (this.operation && !this.shouldResetDisplay) {
                    this.calculate();
                }
                this.previousValue = current;
                this.operation = action;
                this.shouldResetDisplay = true;
                break;

            case 'equals':
                this.calculate();
                this.operation = null;
                break;
        }
    }

    calculate() {
        const prev = this.previousValue;
        const current = parseFloat(this.display);
        let result = current;

        switch (this.operation) {
            case 'add':
                result = prev + current;
                break;
            case 'subtract':
                result = prev - current;
                break;
            case 'multiply':
                result = prev * current;
                break;
            case 'divide':
                result = current !== 0 ? prev / current : 0;
                break;
        }

        this.display = String(result);
        this.currentValue = result;
        this.shouldResetDisplay = true;
    }

    updateDisplay() {
        const displayElement = this.getContentElement().querySelector('.calculator-display');
        if (displayElement) {
            displayElement.textContent = this.display;
        }
    }
}
