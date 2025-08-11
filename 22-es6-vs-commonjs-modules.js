// Challenge 22: ES6 Modules vs CommonJS
// Write a CommonJS module and convert it to an ES6 module.
// Compare the differences and import both into a main JavaScript file.

// CommonJS module
const commonJSModule = {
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
    }
};

const es6Module = {
    add: (a, b) => a + b,
    
    subtract: (a, b) => a - b,
    
    multiply: (a, b) => a * b,
    
    divide: (a, b) => {
        if (b === 0) {
            throw new Error('Division by zero');
        }
        return a / b;
    }
};

// Function to demonstrate both modules
function demonstrateBothModules() {
  
    console.log('5 + 3 =', commonJSModule.add(5, 3));
    console.log('10 - 4 =', commonJSModule.subtract(10, 4));
    console.log('6 * 7 =', commonJSModule.multiply(6, 7));
    console.log('20 / 5 =', commonJSModule.divide(20, 5));
    
    console.log('\n--- ES6 Module ---');
    console.log('5 + 3 =', es6Module.add(5, 3));
    console.log('10 - 4 =', es6Module.subtract(10, 4));
    console.log('6 * 7 =', es6Module.multiply(6, 7));
    console.log('20 / 5 =', es6Module.divide(20, 5));
}
demonstrateBothModules();


module.exports = { commonJSModule, es6Module }; 