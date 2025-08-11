// Challenge 26: Mixing Named and Default Exports
// Write a module that combines both named exports and a default export.
// Import both types of exports in another file.

// Named exports
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        throw new Error('Division by zero');
    }
    return a / b;
}

// Default export - a calculator object
const calculator = {
    add: add,
    subtract: subtract,
    multiply: multiply,
    divide: divide,
    
    // Additional method
    calculate: function(operation, a, b) {
        switch (operation) {
            case 'add': return this.add(a, b);
            case 'subtract': return this.subtract(a, b);
            case 'multiply': return this.multiply(a, b);
            case 'divide': return this.divide(a, b);
            default: throw new Error('Unknown operation');
        }
    }
};

// Example usage
function demonstrateMixedExports() {
  
    console.log('\n--- Using Named Exports ---');
    console.log('5 + 3 =', add(5, 3));
    console.log('10 - 4 =', subtract(10, 4));
    console.log('6 * 7 =', multiply(6, 7));
    console.log('20 / 5 =', divide(20, 5));
    
    console.log('\n--- Using Default Export ---');
    console.log('5 + 3 =', calculator.add(5, 3));
    console.log('10 - 4 =', calculator.subtract(10, 4));
    console.log('6 * 7 =', calculator.multiply(6, 7));
    console.log('20 / 5 =', calculator.divide(20, 5));
    
    console.log('\n--- Using Calculator Method ---');
    console.log('add(5, 3) =', calculator.calculate('add', 5, 3));
    console.log('subtract(10, 4) =', calculator.calculate('subtract', 10, 4));
    console.log('multiply(6, 7) =', calculator.calculate('multiply', 6, 7));
    console.log('divide(20, 5) =', calculator.calculate('divide', 20, 5));
}


demonstrateMixedExports();

// Export both named functions and default calculator
module.exports = calculator;
module.exports.add = add;
module.exports.subtract = subtract;
module.exports.multiply = multiply;
module.exports.divide = divide; 