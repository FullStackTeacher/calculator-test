document.addEventListener('DOMContentLoaded', () => {
  const display = document.getElementById('display');
  const numbers = document.querySelectorAll('.number');
  const operators = document.querySelectorAll('.operator');
  const equals = document.querySelector('.equals');
  const clear = document.querySelector('.clear');

  let inputs = []; // 数字と演算子を順に格納
  let justCalculated = false;

  // 数字ボタン
  numbers.forEach(btn => {
    btn.addEventListener('click', () => {
      if (justCalculated) {
        // 計算後に数字を押したらリセット
        inputs = [];
        justCalculated = false;
      }
      inputs.push(btn.dataset.number);
      updateDisplay();
    });
  });

  // 演算子ボタン
  operators.forEach(btn => {
    btn.addEventListener('click', () => {
      if (inputs.length === 0) return; // 最初に演算子は押せない
      const last = inputs[inputs.length - 1];
      if (['+', '-', '*', '/'].includes(last)) {
        // 直前が演算子なら上書き
        inputs[inputs.length - 1] = btn.dataset.operator;
      } else {
        inputs.push(btn.dataset.operator);
      }
      updateDisplay();
      justCalculated = false;
    });
  });

  // イコールボタン
  equals.addEventListener('click', () => {
    if (inputs.length < 3) return; // 計算に必要な要素がない場合は何もしない
    const result = safeCalculate(inputs);
    display.value = result;
    // 結果を次の計算に利用
    inputs = [result];
    justCalculated = true;
  });

  // クリアボタン
  clear.addEventListener('click', () => {
    inputs = [];
    display.value = '';
    justCalculated = false;
  });

  // display に途中式を表示
  function updateDisplay() {
    display.value = inputs.join(' ');
  }

  // 安全な計算処理（eval 不使用）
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

