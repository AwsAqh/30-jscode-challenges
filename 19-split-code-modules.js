// Challenge 19: Use Module with export and import to Split Code
// Split a large program into multiple files, where each file contains
// different functionalities. Use export and import to tie them together.

const { createCounter } = require('./01-closure-counter.js');
const { createPrivateVariable } = require('./02-private-variable-closure.js');
const { createAdder } = require('./03-create-adder.js');
const { calculatorModule } = require('./18-simple-calculator-module.js');

const stringUtils = {
    capitalize: function(str) {
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    },
    
    reverse: function(str) {
        return str.split('').reverse().join('');
    },
    
    truncate: function(str, length) {
        if (str.length <= length) return str;
        return str.substring(0, length) + '...';
    },
    
    countWords: function(str) {
        return str.trim().split(/\s+/).length;
    },
    
    isPalindrome: function(str) {
        const cleanStr = str.toLowerCase().replace(/[^a-z0-9]/g, '');
        return cleanStr === cleanStr.split('').reverse().join('');
    }
};

const arrayUtils = {
    shuffle: function(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    },
    
    chunk: function(array, size) {
        const chunks = [];
        for (let i = 0; i < array.length; i += size) {
            chunks.push(array.slice(i, i + size));
        }
        return chunks;
    },
    
    unique: function(array) {
        return [...new Set(array)];
    },
    
    flatten: function(array) {
        return array.reduce((flat, item) => {
            return flat.concat(Array.isArray(item) ? this.flatten(item) : item);
        }, []);
    },
    
    groupBy: function(array, key) {
        return array.reduce((groups, item) => {
            const group = item[key];
            groups[group] = groups[group] || [];
            groups[group].push(item);
            return groups;
        }, {});
    }
};

const dateUtils = {
    formatDate: function(date, format = 'YYYY-MM-DD') {
        const d = new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
       
        
        return format
            .replace('YYYY', year)
            .replace('MM', month)
            .replace('DD', day)
    },
    
};

const validationUtils = {
    isValidEmail: function(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },
    
    
    isValidPassword: function(password) {
        return password.length >= 8 && 
               /[a-z]/.test(password) && 
               /[A-Z]/.test(password) && 
               /\d/.test(password);
    },
    
   
};

const modules = {
    counter: createCounter(),
    privateVar: createPrivateVariable(0),
    adder: createAdder(10),
    calculator: calculatorModule,
    string: stringUtils,
    array: arrayUtils,
    date: dateUtils,
    validation: validationUtils
};

module.exports = {
    modules,
    stringUtils,
    arrayUtils,
    dateUtils,
    validationUtils
}; 