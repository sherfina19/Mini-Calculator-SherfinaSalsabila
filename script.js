const calculator = document.querySelector('.calculator');
const keys = calculator.querySelector('.calculator-keys');
const display = calculator.querySelector('.calculator-screen');

let firstValue = null;
let operator = null;
let waitingForSecondValue = false;


function updateDisplay(value) {
    display.value = value;
}


function inputDigit(digit) {
    const currentValue = display.value;
    
    if (waitingForSecondValue === true) {
       
        display.value = digit;
        waitingForSecondValue = false;
    } else {
            display.value = currentValue === '0' ? digit : currentValue + digit;
    }
}


function inputDecimal(dot) {
    
    if (!display.value.includes(dot)) {
        display.value += dot;
    }
}


function handleOperator(nextOperator) {
    const inputValue = parseFloat(display.value);
    
    
    if (operator && waitingForSecondValue) {
        operator = nextOperator;
        return;
    }
    
    if (firstValue === null) {
        firstValue = inputValue;
    } else if (operator) {
        
        const result = calculate(firstValue, inputValue, operator);
                
        display.value = String(result);
        firstValue = result;
    }
    
    waitingForSecondValue = true;
    operator = nextOperator;
}


function calculate(first, second, op) {
    if (op === '+') return first + second;
    if (op === '-') return first - second;
    if (op === '*') return first * second;
    if (op === '/') return first / second;
    
    return second; 
}


function resetCalculator() {
    firstValue = null;
    operator = null;
    waitingForSecondValue = false;
    display.value = '0';
}


keys.addEventListener('click', (event) => {
    const { target } = event;
    const { value } = target;
    
    
    if (!target.matches('button')) {
        return;
    }
    
    switch (value) {
        case '+':
        case '-':
        case '*':
        case '/':
            handleOperator(value);
            break;
        case '.':
            inputDecimal(value);
            break;
        case 'all-clear':
            resetCalculator();
            break;
        case '=':
            handleOperator(value); 
            
            break;
        default:
           
            if (Number.isInteger(parseFloat(value))) {
                inputDigit(value);
            }
    }
});