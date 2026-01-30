let curNumber = '';
let prevNumber = '';
let calOperator = '';
let decimal = '.';
let result;

function calculate() {
    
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
            if(prev === '0'){
                result = 'Error';
            } else {
                result = prev / current;
            };
            break;
        default:
            return;
    }
    curNumber = result.toString();
    calOperator = '';
    prevNumber = '';
    display.textContent = curNumber;
};

const display = document.getElementById('display');
const equalSign = document.querySelector('.result-btn');
const numberButton = document.querySelectorAll('.number-btn');
const operatorButton = document.querySelectorAll('.operator-btn');
const decimalButton = document.querySelector('.decimal-btn');
const clearButton = document.querySelector('#clear-btn');
const backspace = document.querySelector('.backspace-btn');
document.addEventListener('keydown', keyboardKeys);

function keyboardKeys(e) {
    const key = e.key;

    if(key >= '0' && key <= '9') {
        ;
    };

    if(key === '+' || key === '-' || key === '*' || key === '/') {
        
    };

    if(key === '.') {
        decimalPoint();
    };
    
    if(key === 'Enter' || key === '=') {
        equals();
    };

    if(key === 'Escape' || key === 'c' || key === 'C') {
        clear();
    };

    if(key === 'Backspace') {
        deleteButton();
    };
};

display.textContent = '';

numberButton.forEach(button => {
    button.addEventListener('click', () => {
        let number = button.textContent;
        // Assign the first number that is pressed to 'CurNumber' if 'CurNumber' is empty
        // or if 'CurNumber' isn't empty(meaning another number was assigned initially), then add the number to the 'CurNumber's current value.
        if(curNumber === '') {
            curNumber = number;
        } else {
            curNumber += number;
        };
        // If the display screen is empty, display the number pressed,
        // But if it's not empty, then add the number that was pressed to whatever number that is already on the screen
        if(display.textContent === '' || display.textContent === result) {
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
// If the 'CurNumber' and the 'Operator sign' had values assigned to them already before i clicked on the button, 
// then calculate the values immediately, display the result and then add the new operator sign to the display
// And then assign the new operator sign that i clicked to the 'calOperator' for the next calculation
        if(curNumber !== '' && operator !== '') {
            calculate();
            calOperator = operator;
        };

        if(display.textContent === result) {
            curNumber = result;
        };
// If the 'curNumber' has already been assigned a value and I click on an operator button, 
// Move the 'curNumber's ' value to the 'preNumber' value and store it, and make the 'curNumber' empty so I can input another value;
        if(curNumber !== '') {
            prevNumber = curNumber;
            curNumber = '';
            console.log("This is the previous Number:", prevNumber);
        };
// If there was nothing displayed on the screen when i clicked an operator button, don't add the operator value
// But if there were numbers or a number on the screen already, add the operator sign and assign the operator value to the 'calOperator' for calculation.
        if(display.textContent === '') {
            display.textContent = '';
            operator = null;
        } else if(display.textContent !== '' && calOperator !== '' ) {
            operator = null;
            handleOperator(calOperator);
            console.log("This is the Operator:", calOperator);
        } else {
            calOperator = operator;
            display.textContent += calOperator;
        }; 
        decimalButton.disabled = false;
    });
    
});

function handleOperator(operator) {
    const lastChar = display.textContent.slice(-1);

  // If last character is an operator, replace it
    if (['+', '-', '*', '/'].includes(lastChar)) {
        display.textContent = display.textContent.slice(0, -1) + operator;
    } else {
    // Otherwise, append it
        display.textContent += operator;
    };
};

function decimalPoint() {
    display.textContent += decimal;
    curNumber += decimal;
    decimalButton.disabled = true;
};
decimalButton.addEventListener('click', decimalPoint);

function equals() {
    if(curNumber !== '' && calOperator !== '' && prevNumber !== '') {
        calculate();
        result = curNumber;
        curNumber = '';
        display.textContent = result;
    } else if(calOperator === '' || prevNumber === ''){
        curNumber = '';
        prevNumber = ''
        calOperator = '';
    } else {
        curNumber = '';
        prevNumber = ''
        calOperator = '';
    };
    
    
    console.log("This is the answer and the new current Number:", curNumber);
};
equalSign.addEventListener('click', equals)

function clear() {
    display.textContent = '';
    curNumber = '';
    prevNumber = '';
    calOperator = '';
    decimalButton.disabled = false;
};
clearButton.addEventListener('click', clear);

function deleteButton() {
    display.textContent = display.textContent.slice(0, -1);
};
backspace.addEventListener('click', deleteButton);