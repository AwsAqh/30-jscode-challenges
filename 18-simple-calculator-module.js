// Challenge 18: Create a Simple Calculator Module
// Write a module calculator.js that exports functions like add(),
// subtract(), multiply(), and divide(). Import and use them to
// perform calculations.

// Basic calculator module
const calculatorModule = {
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

// Example usage and demonstration
function demonstrateCalculator() {
   
    try {
        console.log('Addition:', calculatorModule.add(5, 3)); 
        console.log('Subtraction:', calculatorModule.subtract(10, 4)); 
        console.log('Multiplication:', calculatorModule.multiply(6, 7)); 
        console.log('Division:', calculatorModule.divide(20, 5)); 
    } catch (error) {
        console.error('Error in basic operations:', error.message);
    }
    
    try {
        calculatorModule.divide(10, 0); // This will throw an error
    } catch (error) {
        console.log('Division by zero error:', error.message);
    }
}

// Run demonstration
demonstrateCalculator();

// Export the module
module.exports = { calculatorModule }; 