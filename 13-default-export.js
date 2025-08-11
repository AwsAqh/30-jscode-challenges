// Challenge 13: Default Export in Modules
// Write a module that exports a default function called greet(), which
// accepts a name and returns a greeting message. Import it in another file
// and call it.

function greet(name = 'World') {
    return `Hello, ${name}!`;
}

module.exports = greet; 