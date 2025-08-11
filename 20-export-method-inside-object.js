// Challenge 20: Module to Export a Method Inside an Object
// Create an object with multiple methods and export it as a module.
// Import the object and invoke the methods.

// Create an object with multiple methods
const userService = {
    // Method to create a user
    createUser: function(name, email) {
        return {
            id: Date.now(),
            name: name,
            email: email,
            createdAt: new Date()
        };
    },
    
    // Method to update user name
    updateUserName: function(user, newName) {
        user.name = newName;
        user.updatedAt = new Date();
        return user;
    },
    
    // Method to update user email
    updateUserEmail: function(user, newEmail) {
        user.email = newEmail;
        user.updatedAt = new Date();
        return user;
    },
    
    // Method to get user info
    getUserInfo: function(user) {
        return `${user.name} (${user.email}) - Created: ${user.createdAt.toDateString()}`;
    },
    
    // Method to check if user is active
    isUserActive: function(user) {
        return user.email && user.name;
    }
};

// Example usage
function demonstrateUserService() {
   
    const user = userService.createUser('Awss', 'Aws@example.com');
    console.log('Created user:', user);
    
   
    userService.updateUserName(user, 'Aws');
    console.log('Updated user:', user);
    
   
    const userInfo = userService.getUserInfo(user);
    console.log('User info:', userInfo);
    
    
    const isActive = userService.isUserActive(user);
    console.log('Is user active:', isActive);
}


demonstrateUserService();


module.exports = userService; 