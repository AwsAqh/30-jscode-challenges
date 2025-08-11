// Challenge 7: Create a Closure for User Authentication
// Write a function authenticate() that uses a closure to store the password.
// It should return another function that checks if the input password matches
// the stored password.

function authenticate(storedPassword) {
    
    const maxAttempts = 3;
    let isLocked = false;
    
    return function(inputPassword) {
        
        if (inputPassword === storedPassword) {
           
            return {
                success: true,
                message: 'Authentication successful!',
                attemptsRemaining: maxAttempts
            };
        } else {
           
            return {
                success: false,
                message: `Invalid password. `,
              
            };
        }
    };
}

module.exports = { authenticate }; 