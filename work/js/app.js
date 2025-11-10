document.addEventListener('DOMContentLoaded', () => {
  const display = document.getElementById('display');
  const numbers = document.querySelectorAll('.number');
  const operators = document.querySelectorAll('.operator');
  const equals = document.querySelector('.equals');
  const clear = document.querySelector('.clear');

  let inputs = []; 
  let justCalculated = false;

  numbers.forEach(btn => {
    btn.addEventListener('click', () => {
      if (justCalculated) {
        inputs = [];
        justCalculated = false;
      }
      inputs.push(btn.dataset.number);
      updateDisplay();
    });
  });

  operators.forEach(btn => {
    btn.addEventListener('click', () => {
      if (inputs.length === 0) return; 
      const last = inputs[inputs.length - 1];
      if (['+', '-', '*', '/'].includes(last)) {
        inputs[inputs.length - 1] = btn.dataset.operator;
      } else {
        inputs.push(btn.dataset.operator);
      }
      updateDisplay();
      justCalculated = false;
    });
  });

  equals.addEventListener('click', () => {
    if (inputs.length < 3) return; 
    const result = safeCalculate(inputs);
    display.value = result;
    inputs = [result];
    justCalculated = true;
  });

  clear.addEventListener('click', () => {
    inputs = [];
    display.value = '';
    justCalculated = false;
  });

  function updateDisplay() {
    display.value = inputs.join(' ');
  }

  function safeCalculate(arr) {
    let result = parseFloat(arr[0]);
    for (let i = 1; i < arr.length; i += 2) {
      const op = arr[i];
      const num = parseFloat(arr[i + 1]);
      if (isNaN(num)) return 'Error';
      switch (op) {
        case '+': result += num; break;
        case '-': result -= num; break;
        case '*': result *= num; break;
        case '/': result = num !== 0 ? result / num : 'Error'; break;
        default: return 'Error';
      }
    }
    return result.toString();
  }
});


