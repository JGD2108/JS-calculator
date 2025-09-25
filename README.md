# 🧮 JavaScript Calculator

A sleek, modern calculator built with vanilla HTML, CSS, and JavaScript. Features a clean interface with CSS Grid layout and full expression display.

## 🌟 Features

- **Full Expression Display**: Shows complete operations (e.g., "9*6") instead of individual numbers
- **Responsive Grid Layout**: Perfectly aligned buttons using CSS Grid
- **Modern UI Design**: Dark theme with hover effects and smooth transitions
- **Complete Functionality**: 
  - Basic arithmetic operations (+, -, *, /)
  - Decimal number support
  - Clear and backspace functions
  - Error handling for invalid operations
- **Keyboard-Friendly**: Clean button layout inspired by real calculators

## 🚀 Demo

Open `index.html` in your browser to try the calculator!

## 📁 Project Structure

```
JS-calculator/
├── index.html          # Main HTML structure
├── index.css          # Styling with CSS Grid layout
├── calculator.js      # Calculator functionality
└── README.md         # Project documentation
```

## 🛠️ Technologies Used

- **HTML5**: Semantic structure and accessibility
- **CSS3**: 
  - CSS Grid for button layout
  - Flexbox for centering
  - Custom properties and animations
- **Vanilla JavaScript**: 
  - ES6+ classes
  - Event handling
  - DOM manipulation

## 💡 Key Learning Concepts

### CSS Grid Implementation
- **4-column grid system** for consistent button alignment
- **Grid positioning** (`grid-column: 1 / 3`) for wider buttons
- **Empty space handling** for incomplete rows

### JavaScript Architecture
- **Class-based structure** for organized code
- **Expression-based calculation** showing full operations
- **State management** for calculator logic

## 🎯 How It Works

1. **Input Handling**: Numbers and operators are appended to create expressions like "9*6"
2. **Display Updates**: Real-time display of the complete expression being built
3. **Calculation**: Uses `eval()` to compute the final result (safe for this learning project)
4. **Error Handling**: Manages division by zero and invalid expressions

## 🔧 Installation & Usage

1. **Clone the repository**:
   ```bash
   git clone https://github.com/JGD2108/JS-calculator.git
   cd JS-calculator
   ```

2. **Open in browser**:
   - Simply double-click `index.html`
   - Or serve with a local server for development

3. **Use the calculator**:
   - Click numbers to build expressions
   - Click operators (+, -, *, /) to add operations
   - Press = to calculate results
   - Use C to clear or ← to backspace

## 🎨 Design Features

- **Dark Theme**: Professional calculator appearance
- **Button Hover Effects**: Interactive feedback
- **Grid Alignment**: All buttons perfectly aligned in columns
- **Responsive Width**: "0" button spans two columns like real calculators
- **Color Coding**:
  - Numbers: Gray
  - Operators: Teal
  - Clear/Backspace: Red
  - Display: Black with white text

## 📚 Code Highlights

### CSS Grid Layout
```css
.buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}

#zero {
    grid-column: 1 / 3;  /* Spans 2 columns */
}
```

### Expression-Based Calculation
```javascript
inputNumber(number) {
    this.expression += number;
    this.updateDisplay();
}

calculate() {
    const result = eval(this.expression);
    this.expression = result.toString();
}
```

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**JGD2108**
- GitHub: [@JGD2108](https://github.com/JGD2108)

---

*Built as a learning project to practice HTML, CSS Grid, and vanilla JavaScript* ⚡
