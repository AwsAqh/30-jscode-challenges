// Challenge 16: Module that Exports a Class
// Create a module that exports a class and demonstrate its usage.

class Person {
    constructor(name, age, email = '') {
        this.name = name;
        this.age = age;
        this.email = email;
    }
    
    _generateId() {
        return 'person_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
    
    get fullName() {
        return this.name;
    }
    
    get isAdult() {
        return this.age >= 18;
    }
    
    get isTeenager() {
        return this.age >= 13 && this.age <= 19;
    }
    
    
    set fullName(value) {
        if (typeof value === 'string' && value.trim().length > 0) {
            this.name = value.trim();
            this.updatedAt = new Date();
        }
    }
    
    greet(greeting = 'Hello') {
        return `${greeting}, my name is ${this.name}!`;
    }
    
    
    updateEmail(newEmail) {
        if (this.isValidEmail(newEmail)) {
            this.email = newEmail;
            this.updatedAt = new Date();
            return true;
        }
        return false;
    }
    
    
    getInfo() {
        return {
            id: this.id,
            name: this.name,
            age: this.age,
            email: this.email,
        };
    }
    
  
   
    
}

module.exports = Person; 