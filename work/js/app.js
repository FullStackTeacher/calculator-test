const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {

        // Cボタン
        if (button.classList.contains("clear")) {
            expression = "";
            display.value = "";
            return;
        }

        // =ボタン
        if (button.classList.contains("equals")) {

            const last = expression.slice(-1);

            // ラストが演算子の場合は反応しない
            if (["+", "-", "*", "/"].includes(last)) {
                return;
            }

            try {
                const result = operations(expression);
                display.value = result;
                expression = result.toString();
            } catch {
                return;
            }
            return;
        }

        // 数字 & 演算子
        const value = button.textContent;

        // 空白をつける
        if (["+", "-", "*", "/"].includes(value)) {
            expression += " " + value + " ";
        } else {
            expression += value;
        }

        display.value = expression;

    });
});

function operations(expr) {
    return Function("return " + expr)();
}