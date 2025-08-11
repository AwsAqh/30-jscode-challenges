// Challenge 29: Named Imports with Aliases
// Create a module with multiple exports and import them in another file
// using aliases. For example, import add as sum and subtract as difference.

// Math operations module with multiple exports
const mathOperations = {
    add: function(a, b) {
        return a + b;
    },
    
    subtract: function(a, b) {
        return a - b;
    },
    
    multiply: function(a, b) {
        return a * b;
    },
    
    divide: function(a, b) {
        if (b === 0) {
            throw new Error('Division by zero');
        }
        return a / b;
    },
    
    power: function(base, exponent) {
        return Math.pow(base, exponent);
    },
    
    squareRoot: function(number) {
        if (number < 0) {
            throw new Error('Cannot calculate square root of negative number');
        }
        return Math.sqrt(number);
    }
};

// String operations module
const stringOperations = {
    capitalize: function(str) {
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    },
    
    reverse: function(str) {
        return str.split('').reverse().join('');
    },
    
    countWords: function(str) {
        return str.trim().split(/\s+/).length;
    }
};

// Example usage with aliases
function demonstrateAliases() {
    
    console.log('\n--- Using Original Names ---');
    console.log('add(5, 3) =', mathOperations.add(5, 3));
    console.log('subtract(10, 4) =', mathOperations.subtract(10, 4));
    console.log('multiply(6, 7) =', mathOperations.multiply(6, 7));
    
   
    const sum = mathOperations.add;
    const difference = mathOperations.subtract;
    const product = mathOperations.multiply;
    const quotient = mathOperations.divide;
    const power = mathOperations.power;
    const sqrt = mathOperations.squareRoot;
    
    console.log('\n--- Using Aliases ---');
    console.log('sum(5, 3) =', sum(5, 3));
    console.log('difference(10, 4) =', difference(10, 4));
    console.log('product(6, 7) =', product(6, 7));
    console.log('quotient(20, 5) =', quotient(20, 5));
    console.log('power(2, 8) =', power(2, 8));
    console.log('sqrt(16) =', sqrt(16));
    
    // String operations with aliases
    const cap = stringOperations.capitalize;
    const rev = stringOperations.reverse;
    const wordCount = stringOperations.countWords;
    
    console.log('\n--- String Operations with Aliases ---');
    console.log('cap("hello") =', cap('hello'));
    console.log('rev("world") =', rev('world'));
    console.log('wordCount("Hello world") =', wordCount('Hello world'));
    
   
    console.log('\n--- Alias Demonstration ---');
    const operations = {
        sum: sum,
        difference: difference,
        product: product,
        quotient: quotient
    };
    
    console.log('operations.sum(15, 25) =', operations.sum(15, 25));
    console.log('operations.difference(50, 20) =', operations.difference(50, 20));
}


demonstrateAliases();
module.exports = { mathOperations, stringOperations }; 