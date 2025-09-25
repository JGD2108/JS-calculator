// Calculator functionality - Shows full operation in display
class Calculator {
    constructor() {
        this.display = document.getElementById('display');
        this.expression = '';  // Store the full expression like "9*6"
        this.shouldCalculate = false;
        
        this.initializeButtons();
        this.updateDisplay();
    }
    
    initializeButtons() {
        // Number buttons (0-9)
        const numberButtons = document.querySelectorAll('.number');
        numberButtons.forEach(button => {
            button.addEventListener('click', () => {
                this.inputNumber(button.textContent);
            });
        });
        
        // Operator buttons
        document.getElementById('add').addEventListener('click', () => this.inputOperator('+'));
        document.getElementById('subtract').addEventListener('click', () => this.inputOperator('-'));
        document.getElementById('multiply').addEventListener('click', () => this.inputOperator('*'));
        document.getElementById('divide').addEventListener('click', () => this.inputOperator('/'));
        
        // Special buttons
        document.getElementById('equals').addEventListener('click', () => this.calculate());
        document.getElementById('clear').addEventListener('click', () => this.clear());
        document.getElementById('backspace').addEventListener('click', () => this.backspace());
        document.getElementById('decimal').addEventListener('click', () => this.inputDecimal());
    }
    
    inputNumber(number) {
        // If we just calculated, start fresh
        if (this.shouldCalculate) {
            this.expression = number;
            this.shouldCalculate = false;
        } else {
            // If display is empty or just "0", replace it
            if (this.expression === '' || this.expression === '0') {
                this.expression = number;
            } else {
                this.expression += number;
            }
        }
        this.updateDisplay();
    }
    
    inputOperator(operator) {
        // Don't add operator if expression is empty
        if (this.expression === '') return;
        
        // If last character is already an operator, replace it
        const lastChar = this.expression.slice(-1);
        if (['+', '-', '*', '/'].includes(lastChar)) {
            this.expression = this.expression.slice(0, -1) + operator;
        } else {
            this.expression += operator;
        }
        
        this.shouldCalculate = false;
        this.updateDisplay();
    }
    
    inputDecimal() {
        // If we just calculated, start fresh with "0."
        if (this.shouldCalculate) {
            this.expression = '0.';
            this.shouldCalculate = false;
        } else {
            // Check if current number already has a decimal
            const parts = this.expression.split(/[\+\-\*\/]/);
            const currentNumber = parts[parts.length - 1];
            
            if (currentNumber.indexOf('.') === -1) {
                // If expression is empty or ends with operator, add "0."
                if (this.expression === '' || ['+', '-', '*', '/'].includes(this.expression.slice(-1))) {
                    this.expression += '0.';
                } else {
                    this.expression += '.';
                }
            }
        }
        this.updateDisplay();
    }
    
    calculate() {
        if (this.expression === '') return;
        
        try {
            // Use eval to calculate the expression (be careful in production!)
            // For learning purposes, this is fine
            const result = eval(this.expression);
            
            // Check for division by zero
            if (!isFinite(result)) {
                alert('¡No se puede dividir por cero!');
                this.clear();
                return;
            }
            
            // Show the result and mark that we should start fresh on next input
            this.expression = result.toString();
            this.shouldCalculate = true;
            this.updateDisplay();
            
        } catch (error) {
            alert('Error en la operación');
            this.clear();
        }
    }
    
    clear() {
        this.expression = '';
        this.shouldCalculate = false;
        this.updateDisplay();
    }
    
    backspace() {
        if (this.expression.length > 0) {
            this.expression = this.expression.slice(0, -1);
            this.updateDisplay();
        }
    }
    
    updateDisplay() {
        // Show the full expression, or "0" if empty
        this.display.value = this.expression || '0';
    }
}

// Initialize calculator when page loads
document.addEventListener('DOMContentLoaded', function() {
    new Calculator();
});