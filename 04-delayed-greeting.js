// Challenge 4: Callback with Closure
// Write a function delayedGreeting() that takes a message and a
// delay (in milliseconds), and uses a closure to display the message after
// the delay.

function delayedGreeting(message, delay) {
    return function() {
        setTimeout(() => {
            console.log(message);
        }, delay);
    };
}

module.exports = { delayedGreeting }; 