// Challenge 9: Closure for Counting Function Calls
// Write a function callCounter() that keeps track of how many
// times a function has been called, using a closure.

function callCounter() {
    let count = 0;
    
    return function() {
        count++;
        return count;
    };
}

module.exports = { callCounter }; 