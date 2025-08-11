// Challenge 21: Using Module to Encapsulate Variables
// Create a module that encapsulates a counter variable and exposes only
// a method to increment the counter. Import this module and use it to
// manipulate the counter.

// Module that encapsulates a counter variable
const counterModule = (function() {
    // Private variable - not accessible from outside
    let count = 0;
    
    // Public method to increment counter
    function increment() {
        count++;
        return count;
    }
    
    // Public method to get current count
    function getCount() {
        return count;
    }
    
    // Public method to reset counter
    function reset() {
        count = 0;
        return count;
    }
    
    // Return only the public methods
    return {
        increment: increment,
        getCount: getCount,
        reset: reset
    };
})();

// Example usage
function demonstrateCounterModule() {
  
    
    console.log('Initial count:', counterModule.getCount()); 
    
    console.log('After increment:', counterModule.increment()); 
    console.log('After increment:', counterModule.increment()); 
    console.log('After increment:', counterModule.increment()); 
    
    console.log('Current count:', counterModule.getCount());
    console.log('After reset:', counterModule.reset());
    console.log('Current count:', counterModule.getCount()); 
}


demonstrateCounterModule();


module.exports = counterModule; 