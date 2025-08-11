// Challenge 1: Closure Example with Counter
// Write a function that returns another function that acts as a counter.
// Every time the returned function is called, it increments the counter by 1.

function createCounter() {
    let count = 0;
    
    return function() {
        count++;
        return count;
    };
}

// Example usage
const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

// Test with multiple counters
const counter1 = createCounter();
const counter2 = createCounter();

console.log('Counter 1:', counter1()); // 1
console.log('Counter 2:', counter2()); // 1
console.log('Counter 1:', counter1()); // 2
console.log('Counter 2:', counter2()); // 2

module.exports = { createCounter }; 