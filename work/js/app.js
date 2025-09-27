document.addEventListener('DOMContentLoaded', ()=>{
  const display = document.getElementById('display'),
        numbers = document.querySelectorAll('.number'),
        operators = document.querySelectorAll('.operator'),
        equals = document.querySelector('.equals'),
        clear = document.querySelector('.clear');

  // 数字ボタン
  for(let i=0; i<numbers.length; i++){
    numbers[i].addEventListener('click', function(){
      display.value += this.getAttribute('data-number');
    });
  }

  // 演算子ボタン
  for(let i=0; i<operators.length; i++){
    operators[i].addEventListener('click', function(){
      display.value += ' ' + this.getAttribute('data-operator') + ' ';
    });
  }

  // イコール（計算実行）
  equals.addEventListener('click', function(){
    display.value = eval(display.value);
  });

  // クリア
  clear.addEventListener('click', function(){
    display.value = '';
  });
});
