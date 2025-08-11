// Challenge 6: Using Closure for Memoization
// Write a function that calculates the Fibonacci series. Use a closure to
// memoize the results for faster calculations.

function createFibonacciCalculator() {
    const memo = new Map();
    
    memo.set(0, 0);
    memo.set(1, 1);
    
    return function fibonacci(n) {
        if (memo.has(n)) {
            return memo.get(n);
        }
        
        const result = fibonacci(n - 1) + fibonacci(n - 2);
        memo.set(n, result);
        
        return result;
    };
}

module.exports = { createFibonacciCalculator }; 