function add(num1, num2) {
    sum = num1 + num2;
    return sum;
};
console.log(add(4, 6));

function subtract(num1, num2) {
    sum = num1 - num2;
    return sum;
};
console.log(subtract(89, 56));

function multiply(num1, num2) {
    sum = num1 * num2;
    return sum;
};
console.log(multiply(9, 12));

function divide(num1, num2) {
    sum = num1 / num2;
    return sum;
};
console.log(divide(9000, 6)); 

let numerator = '';
let denominator = '';
let operator = '+' || '-' || '/' || '*';

function operate(a, operator, b) {
    if(operator === "+") {
        return add(a, b);
    } else if(operator === "-") {
        return subtract(a, b)
    } else if(operator === "*") {
        return multiply(a, b)
    } else if(operator === "/") {
        return divide(a, b);
    };
};
console.log(operate(7, '+', 9));













/*

let display = document.getElementById('display');

function appendToDisplay(value) {
    display.value += value;
};

function clearDisplay() {
    display.value = '';
};

function calculate() {
    try {
        // Use the built-in eval() function to evaluate the expression
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
}; */
