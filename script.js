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
    calOperator = '';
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


display.textContent = '';

numberButton.forEach(button => {
    button.addEventListener('click', () => {
        let number = button.textContent;
        
        if(curNumber === '') {
            curNumber = number;
        } else {
            curNumber += number;
        };

        if(display.textContent === '') {
            display.textContent = number;
        } else {
            display.textContent += number;
        };
        console.log("This is the current Number:", curNumber);
    });
}); 

operatorButton.forEach(button => {
    button.addEventListener('click', () => {
        let operator = button.textContent;

        if(curNumber !== '' && operator !== '') {
            calculate();
    //  display.textContent += operator;
            calOperator = operator;
        };

        if(curNumber !== '') {
            prevNumber = curNumber;
            curNumber = '';
            console.log("This is the previous Number:", prevNumber);
        };

        if(display.textContent === '') {
            display.textContent = '';
            operator = null;
        } else {
            display.textContent += operator;
            calOperator = operator;
            console.log("This is the Operator:", calOperator);
        }; 
        decimalButton.disabled = false;
    });
    
});

decimalButton.addEventListener('click', () => {
    display.textContent += decimal;
    curNumber += decimal;
    decimalButton.disabled = true;
});

equalSign.addEventListener('click', () => {
    calculate();
    display.textContent = curNumber;
    console.log("This is the answer and the new current Number:", curNumber);
});

clearButton.addEventListener('click', () => {
    display.textContent = '';
    curNumber = '';
    prevNumber = '';
    calOperator = '';
    decimalButton.disabled = false;
});