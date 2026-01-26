let curNumber = '';
let prevNumber = '';
let calOperator = '';
let result;
let decimal = '.';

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
        console.log('this is Operator:', operator);

        decimalButton.disabled = false;
        prevNumber = curNumber;
        curNumber = '';
        console.log('this is prevNumber:', prevNumber);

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
    calculate(curNumber, calOperator, prevNumber);
    curNumber = result;
    display.textContent = result;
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