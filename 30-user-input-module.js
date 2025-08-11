// Challenge 30: Module to Handle User Input
// Create a module input.js that exports a function to capture user input
// (such as a form field). Import this module into your app and handle
// the input accordingly.

// Input handling module
const inputModule = {
    // Capture text input
    captureText: function(prompt = 'Enter text: ') {
        // In a real browser environment, this would use prompt() or form input
        // For demonstration, we'll simulate user input
        const mockInput = 'Sample user input';
        console.log(`Prompt: ${prompt}`);
        console.log(`User entered: ${mockInput}`);
        return mockInput;
    },
    
    // Capture number input
    captureNumber: function(prompt = 'Enter a number: ') {
        const mockInput = Math.floor(Math.random() * 100) + 1;
        console.log(`Prompt: ${prompt}`);
        console.log(`User entered: ${mockInput}`);
        return mockInput;
    },
    
    // Capture email input
    captureEmail: function(prompt = 'Enter email: ') {
        const mockInput = 'user@example.com';
        console.log(`Prompt: ${prompt}`);
        console.log(`User entered: ${mockInput}`);
        return mockInput;
    },
    
    // Validate input
    validateInput: function(input, type = 'text') {
        switch (type) {
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return emailRegex.test(input);
            case 'number':
                return !isNaN(input) && !isNaN(parseFloat(input));
            case 'text':
                return input && input.trim().length > 0;
            default:
                return true;
        }
    },
    
    // Process form data
    processForm: function(formData) {
        const processed = {};
        
        for (const [key, value] of Object.entries(formData)) {
            processed[key] = value.trim();
        }
        
        return processed;
    }
};

// Application that uses the input module
const app = {
    // Handle user registration
    handleUserRegistration: function() {
        console.log('=== User Registration ===');
        
        const name = inputModule.captureText('Enter your name: ');
        const email = inputModule.captureEmail('Enter your email: ');
        const age = inputModule.captureNumber('Enter your age: ');
        
        // Validate inputs
        const validation = {
            name: inputModule.validateInput(name, 'text'),
            email: inputModule.validateInput(email, 'email'),
            age: inputModule.validateInput(age, 'number')
        };
        
        if (validation.name && validation.email && validation.age) {
            const user = { name, email, age };
            console.log('Registration successful:', user);
            return user;
        } else {
            console.log('Validation failed:', validation);
            return null;
        }
    },
    
    // Handle form submission
    handleFormSubmission: function() {
        console.log('\n=== Form Submission ===');
        
        const formData = {
            firstName: inputModule.captureText('Enter first name: '),
            lastName: inputModule.captureText('Enter last name: '),
            email: inputModule.captureEmail('Enter email: '),
            phone: inputModule.captureText('Enter phone: ')
        };
        
        const processed = inputModule.processForm(formData);
        console.log('Processed form data:', processed);
        
        return processed;
    },
    
    // Handle search input
    handleSearch: function() {
        console.log('\n=== Search Functionality ===');
        
        const searchTerm = inputModule.captureText('Enter search term: ');
        
        if (inputModule.validateInput(searchTerm, 'text')) {
            console.log(`Searching for: ${searchTerm}`);
            // Simulate search results
            const results = [
                `Result 1 for "${searchTerm}"`,
                `Result 2 for "${searchTerm}"`,
                `Result 3 for "${searchTerm}"`
            ];
            console.log('Search results:', results);
            return results;
        } else {
            console.log('Invalid search term');
            return [];
        }
    }
};

// Example usage
function demonstrateInputHandling() {
    console.log('=== User Input Module Demonstration ===');
    
    // User registration
    const user = app.handleUserRegistration();
    
    // Form submission
    const formData = app.handleFormSubmission();
    
    // Search functionality
    const searchResults = app.handleSearch();
    
    console.log('\n=== Summary ===');
    console.log('Registered user:', user);
    console.log('Form data:', formData);
    console.log('Search results count:', searchResults.length);
}

// Run demonstration
demonstrateInputHandling();

// Export the modules
module.exports = { inputModule, app }; 