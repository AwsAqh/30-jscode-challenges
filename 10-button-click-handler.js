// Challenge 10: Closure for Event Handlers
// Write a function buttonClickHandler() that creates a closure to
// keep track of the number of times a button has been clicked.

function buttonClickHandler() {
    let clickCount = 0;
    let lastClickTime = null;
    let clickHistory = [];
    
    return function(event) {
        clickCount++;
        const currentTime = Date.now();
        
        const clickInfo = {
            count: clickCount,
            timestamp: currentTime,
            timeSinceLastClick: lastClickTime ? currentTime - lastClickTime : 0,
            event: event
        };
        
        clickHistory.push(clickInfo);
        lastClickTime = currentTime;
        
        return clickInfo;
    };
}

module.exports = { buttonClickHandler }; 