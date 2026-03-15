// DOM
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const operators = document.querySelectorAll(".operator");
const equals = document.getElementById("equals");
const clear = document.getElementById("clear");

let expression = "";

// Events (numbers)
buttons.forEach(button => {
    button.addEventListener("click", () => {
        expression += button.textContent;
        display.value = expression;
    });
});

// Events (operators)
operators.forEach(op => {
    op.addEventListener("click", () => {
        expression += op.textContent;
        display.value = expression;
    });
});

// Logic (calculate)
equals.addEventListener("click", () => {
    try{
        expression = eval(expression);
        display.value = expression;
    }catch{
        display.value = "Error";
    }
});

// Clear
clear.addEventListener("click", () => {
    expression = "";
    display.value = "";
});