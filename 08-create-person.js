// Challenge 8: Closure for Setting Multiple Properties
// Write a function createPerson() that accepts a name and age, and
// returns an object with methods to get and set both name and age using
// closures.

function createPerson(name, age) {
    let personName = name;
    let personAge = age;
    
    return {
        getName: function() {
            return personName;
        },
        
        getAge: function() {
            return personAge;
        },
        
        setName: function(newName) {
            if (typeof newName === 'string' && newName.trim().length > 0) {
                personName = newName.trim();
                return true;
            }
            return false;
        },
        
        setAge: function(newAge) {
            if (typeof newAge === 'number' && newAge >= 0 && newAge <= 150) {
                personAge = Math.floor(newAge);
                return true;
            }
            return false;
        },
        
        getInfo: function() {
            return `${personName} is ${personAge} years old`;
        },
        
        haveBirthday: function() {
            personAge++;
            return personAge;
        },
        
        isAdult: function() {
            return personAge >= 18;
        },
        
        canVote: function() {
            return personAge >= 18;
        },
        
        canDrive: function() {
            return personAge >= 16;
        }
    };
}

module.exports = { createPerson }; 