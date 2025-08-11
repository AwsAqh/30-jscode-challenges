// Challenge 2: Simple Closure with Private Variable
// Create a closure that simulates private variables. The outer function
// should initialize a private variable, and the inner function should allow
// modifying that private variable.

function createPrivateVariable(initialValue) {
    let privateVar = initialValue;
    
    return {
        getValue: function() {
            return privateVar;
        },
        setValue: function(newValue) {
            privateVar = newValue;
            return privateVar;
        },
        increment: function() {
            privateVar++;
            return privateVar;
        },
        decrement: function() {
            privateVar--;
            return privateVar;
        }
    };
}

module.exports = { createPrivateVariable }; 