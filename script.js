
/*
const calculate = (curNumber, calOperator, prevNumber) => {
    if(calOperator === '+') {
        result = parseFloat(prevNumber) + parseFloat(curNumber);
    } else if(calOperator === '-') {
        result = prevNumber - curNumber;
    } else if(calOperator === '/' && prevNumber !== 0) {
        result = prevNumber / curNumber
    } else if(calOperator === '*') {
        result = prevNumber * curNumber;
    } else {
        result = '';
    };
};
*/
let curNumber = '';
let prevNumber = '';
let calOperator = '';
let decimal = '.';

function calculate() {
    let result;
    const prev = parseFloat(prevNumber);
    const current = parseFloat(curNumber);

    if (isNaN(prev) || isNaN(current) || calOperator === null) return;

    switch (calOperator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            result = prev / current;
            break;
        default:
            return;
    }
    curNumber = result.toString();
    calOperator = null;
    prevNumber = '';
    display.textContent = curNumber;
};

const display = document.querySelector('.display');
const equalSign = document.querySelector('.result-btn');
const numberButton = document.querySelectorAll('.number-btn');
const operatorButton = document.querySelectorAll('.operator-btn');
const decimalButton = document.querySelector('.decimal-btn');
const clearButton = document.querySelector('#clear-btn');
const backspace = document.querySelector('.backspace-btn');


// display.textContent = '';

numberButton.forEach(button => {
    button.addEventListener('click', () => {
        let number = button.textContent;
        curNumber += number;
        console.log('this is curNumber:', curNumber);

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
        calOperator = operator;
        display.textContent += calOperator;
        console.log('this is Operator:', operator);

        decimalButton.disabled = false;
        prevNumber = curNumber;
        curNumber = '';
        console.log('this is prevNumber:', prevNumber);
        
        if (curNumber !== '') return;
        if (prevNumber !== '') {
            calculate(); // If an operator is pressed again, calculate the previous operation
        };

        if(display.textContent !== '') {
            display.textContent += operator;
        } else {
            display.textContent = '';
        };
    });
});

decimalButton.addEventListener('click', () => {
    display.textContent += decimal;
    curNumber += decimal;
    decimalButton.disabled = true;
});

equalSign.addEventListener('click', () => {
    calculate();
    calOperator = '';
    console.log(curNumber);
});

clearButton.addEventListener('click', () => {
    display.textContent = '';
    curNumber = '';
    prevNumber = '';
    calOperator = '';
    decimalButton.disabled = false;
});