// src/Calculator.jsx
import React, { useState } from 'react';
import './Calculator.css'; // We'll create this file next

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [formula, setFormula] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);

  const handleClear = () => {
    setDisplay('0');
    setFormula('');
    setIsCalculated(false);
  };

  const handleNumber = (value) => {
    // If the display is '0' and the value is not '0', replace it
    if (display === '0' && value !== '0') {
      setDisplay(value);
      setFormula(value);
    } else if (display !== '0') {
      // Append the value to the current display and formula
      setDisplay(display + value);
      setFormula(formula + value);
    }
  };

  const handleDecimal = () => {
    // Prevent multiple decimals in one number
    if (!display.includes('.')) {
      setDisplay(display + '.');
      setFormula(formula + '.');
    }
  };

  const handleOperator = (value) => {
    // Start a new calculation with the previous result
    if (isCalculated) {
      setFormula(display + value);
      setIsCalculated(false);
    } 
    // Handle consecutive operators
    else if (/[+\-*/]/.test(formula.slice(-1)) && value !== '-') {
      setFormula(formula.slice(0, -1) + value);
    } else {
      setFormula(formula + value);
    }
    setDisplay(value);
  };

  const handleEquals = () => {
    try {
      // Use JavaScript's eval() for simplicity as per project note
      // For production, a more robust library like math.js is recommended
      const result = eval(formula);
      setDisplay(result.toString());
      setFormula(result.toString());
      setIsCalculated(true);
    } catch (error) {
      setDisplay('Error');
    }
  };

  return (
    <div id="calculator">
      <div id="display-container">
        <div className="formula-display">{formula}</div>
        <div id="display">{display}</div>
      </div>
      <div className="button-grid">
        <button id="clear" onClick={handleClear} className="span-two">AC</button>
        <button id="divide" onClick={() => handleOperator('/')}>/</button>
        <button id="multiply" onClick={() => handleOperator('*')}>x</button>

        <button id="seven" onClick={() => handleNumber('7')}>7</button>
        <button id="eight" onClick={() => handleNumber('8')}>8</button>
        <button id="nine" onClick={() => handleNumber('9')}>9</button>
        <button id="subtract" onClick={() => handleOperator('-')}>-</button>

        <button id="four" onClick={() => handleNumber('4')}>4</button>
        <button id="five" onClick={() => handleNumber('5')}>5</button>
        <button id="six" onClick={() => handleNumber('6')}>6</button>
        <button id="add" onClick={() => handleOperator('+')}>+</button>
        
        <button id="one" onClick={() => handleNumber('1')}>1</button>
        <button id="two" onClick={() => handleNumber('2')}>2</button>
        <button id="three" onClick={() => handleNumber('3')}>3</button>

        <button id="zero" onClick={() => handleNumber('0')} className="span-two">0</button>
        <button id="decimal" onClick={handleDecimal}>.</button>
        <button id="equals" onClick={handleEquals}>=</button>
      </div>
    </div>
  );
};

export default Calculator;