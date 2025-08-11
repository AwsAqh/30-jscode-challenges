// Challenge 11: Create and Import a Simple Module
// Create a module math.js that exports a function to add two numbers,
// and import it into another file to use that function.

const mathModule = {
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
            throw new Error('Division by zero is not allowed');
        }
        return a / b;
    }
};

module.exports = mathModule; 