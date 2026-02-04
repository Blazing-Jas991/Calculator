let curNumber = '';
let prevNumber = '';
let calOperator = '';
let decimal = '.';
let result;

const display = document.getElementById('display');
display.textContent = '';
const equalSign = document.querySelector('.result-btn');
const numberButton = document.querySelectorAll('.number-btn');
const operatorButton = document.querySelectorAll('.operator-btn');
const decimalButton = document.querySelector('.decimal-btn');
const clearButton = document.querySelector('#clear-btn');
const backspace = document.querySelector('.backspace-btn');
document.addEventListener('keydown', keyboardKeys);

function calculate() {


    switch (calOperator) {
        case '+':
            result = parseFloat(prevNumber) + parseFloat(curNumber);
            break;
        case '-':
            result = prevNumber - curNumber;
            break;
        case '*':
            result = prevNumber * curNumber;
            break;
        case '/':
            if(prev === '0'){
                result = 'Error';
            } else {
                result = prevNumber / curNumber;
            };
            break;
        default:
            return;
    };

    result = result.toString();
    calOperator = '';
    curNumber = '';
    prevNumber = '';
    display.textContent = result;
};

function keyboardOperatorKeys(operator) {
    if(curNumber !== '' && calOperator !== '') {
        calculate();
        calOperator = operator;
    };

    if(curNumber !== '' && prevNumber === '') {
        calOperator = operator;
        prevNumber = curNumber;
        curNumber = '';
    };

    if(display.textContent === result) {
        prevNumber = result;
        result = '';
        curNumber = '';
    };

    if(display.textContent === '') {
        // display.textContent = '';
        calOperator = '';
        operator = null;
    } else if(display.textContent !== '' && calOperator !== '' ) {
        // operator = null;
        handleOperator(calOperator);
    } else if(display.textContent !== '' && calOperator === '') {
        calOperator = operator;
        display.textContent += calOperator;
    }; 
    decimalButton.disabled = false;
};


function keyboardNumberKeys(number) {

    if(curNumber === '' && display.textContent === '') {
            curNumber = number;
            display.textContent = curNumber;
        } else if(display.textContent !== '' && curNumber === '') {
            curNumber += number;
            display.textContent += curNumber;
        } else if(curNumber !== '' && display.textContent !== '') {
            curNumber += number;
            display.textContent += number;
        } else {
            return;
    };

    if(display.textContent === result) {
        display.textContent = curNumber;
    };
};

numberButton.forEach(button => {
    button.addEventListener('click', () => {
        let number = button.textContent;

        if(curNumber === '' && display.textContent === '') {
            curNumber = number;
            display.textContent = curNumber;
        } else if(display.textContent !== '' && curNumber === '') {
            curNumber = number;
            display.textContent += curNumber;
        } else if(curNumber !== '' && display.textContent !== '') {
            curNumber += number;
            display.textContent += number;
        } else {
            return;
        };

        if(display.textContent === result) {
            curNumber = number;
            display.textContent = curNumber;
        };
    });
}); 

operatorButton.forEach(button => {
    button.addEventListener('click', () => {
        let operator = button.textContent;
        
        if(curNumber !== '' && calOperator !== '') {
            calculate();
            calOperator = operator;
        };

        if(curNumber !== '' && prevNumber === '') {
            calOperator = operator;
            prevNumber = curNumber;
            curNumber = '';
        };

        if(display.textContent === result) {
            prevNumber = result;
            result = '';
            curNumber = '';
        };

        if(display.textContent === '') {
            // display.textContent = '';
            calOperator = '';
            operator = null;
        } else if(display.textContent !== '' && calOperator !== '' ) {
            // operator = null;
            handleOperator(calOperator);
        } else if(display.textContent !== '' && calOperator === '') {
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
    } else if(curNumber === '' || prevNumber === '' || calOperator === '') {
        return;
    };
    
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
    if(curNumber !== '' && calOperator === '') {
        curNumber = curNumber.slice(0, -1);
        console.log("This is the new current number:", curNumber);
        display.textContent = display.textContent.slice(0, -1);
    } else if(curNumber !== '' && prevNumber !== '') {
        curNumber = curNumber.slice(0, -1);
        console.log("This is the new current number:", curNumber);
        display.textContent = display.textContent.slice(0, -1);
    } else if(curNumber === '' && calOperator !== '') {
        calOperator = '';
        console.log("This is now the Operator:", calOperator);
        display.textContent = display.textContent.slice(0, -1);
    } else if(curNumber === '' && calOperator === '') {
        prevNumber = prevNumber.slice(0, -1);
        prevNumber = curNumber;
        console.log("This is the new previous number:", prevNumber);
        display.textContent = display.textContent.slice(0, -1);
    };

    if(display.textContent === result) {
        clear();
    };
};
backspace.addEventListener('click', deleteButton);

function keyboardKeys(e) {
    const key = e.key;

    if(key >= '0' && key <= '9') {
        keyboardNumberKeys(key);
    }; 

    if(key === '+' || key === '-' || key === '*' || key === '/') {
        keyboardOperatorKeys(key);
    };

    if(key === '.') {
        decimalPoint();
    };

    if(key === 'Escape' || key === 'c' || key === 'C') {
        clear();
    };

    if(key === 'Backspace') {
        deleteButton();
        if(display.textContent === result) {
            clear();
        };
    };
};

document.addEventListener('keydown', (e) => {
    let key = e.key
    if(e.key === 'Enter') {
        e.preventDefault();
        equals();
        return;
    };
});