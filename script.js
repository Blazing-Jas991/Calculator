let curNumber;
let prevNumber;
let calOperation;

const calculate = (curNumber, calOperation, prevNumber) => {
    let result;
    switch(calOperation) {
        case '+':
            result = prevNumber + curNumber;
            break;
        case '-':
            result = prevNumber - curNumber;
            break;
        case '/':
            result = prevNumber / curNumber;
            break;
        case '*':
            result = prevNumber * curNumber;
            break;
        default:
            return;
    };
    return result;

};

console.log(calculate(3, '*', 4));

const display = document.querySelector('.display');
const equalSign = document.querySelector('.result-btn');
const numberButton = document.querySelectorAll('.number-btn');
const operatorButton = document.querySelectorAll('.operator-btn');
const decimalButton = document.querySelector('.decimal-btn');
const clearButton = document.querySelector('#clear-btn');

display.textContent = '';

numberButton.forEach(button => {
    button.addEventListener('click', () => {
        let number = button.textContent;

        if(display.textContent === '') {
            display.textContent = number;
        } else {
            display.textContent += number;
        };
    });
}); 

operatorButton.forEach(button => {
    button.addEventListener('click', () => {
        let operator = button.textContent;
        decimalButton.disabled = false;

        if(display.textContent === '') {
            return;
        } else {
            display.textContent += operator;
        };
    });
});

decimalButton.addEventListener('click', () => {
    display.textContent += '.';
    decimalButton.disabled = true;
});

equalSign.addEventListener('click', () => {
    calculate();
    display.textContent = curNumber;
});

clearButton.addEventListener('click', () => {
    display.textContent = '';
});