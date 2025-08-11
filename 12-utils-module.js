// Challenge 12: Export and Import Multiple Functions
// Create a module utils.js that exports multiple utility functions,
// such as sum(), multiply(), and divide(). Import and use them
// in another file.

const utilsModule = {
    sum: function(...numbers) {
        return numbers.reduce((total, num) => total + num, 0);
    },
    
    multiply: function(...numbers) {
        return numbers.reduce((total, num) => total * num, 1);
    },
    
    divide: function(a, b) {
        if (b === 0) {
            throw new Error('Division by zero is not allowed');
        }
        return a / b;
    },
    
    capitalize: function(str) {
        if (typeof str !== 'string') return str;
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    },
    
};

module.exports = utilsModule; 