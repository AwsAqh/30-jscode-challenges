// Challenge 30: Module to Handle User Input
// Create a module input.js that exports a function to capture user input
// (such as a form field). Import this module into your app and handle
// the input accordingly.

const inputModule = {
   
    captureText: function(prompt = 'Enter text: ') {
        const mockInput = 'Sample user input';
        console.log(`Prompt: ${prompt}`);
        console.log(`User entered: ${mockInput}`);
        return mockInput;
    },
   
    
  
    captureEmail: function(prompt = 'Enter email: ') {
        const mockInput = 'user@example.com';
        console.log(`Prompt: ${prompt}`);
        console.log(`User entered: ${mockInput}`);
        return mockInput;
    },
    
};


const app = {

    handleUserRegistration: function() {
     
        const name = inputModule.captureText('Enter your name: ');
        const email = inputModule.captureEmail('Enter your email: ');
        
    },
    
    
    handleFormSubmission: function() {
     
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
    
    
};


function demonstrateInputHandling() {
  
    const user = app.handleUserRegistration();
    
    const formData = app.handleFormSubmission();
    
   
  
}
demonstrateInputHandling();


module.exports = { inputModule, app }; 