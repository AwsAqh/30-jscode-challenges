// Challenge 3: Use Closure to Create a Function That Adds a Number
// Write a function createAdder() that takes a number as input and
// returns another function that adds that number to any given input.

function createAdder(baseNumber) {
    return function(numberToAdd) {
        return baseNumber + numberToAdd;
    };
}

module.exports = { createAdder }; 