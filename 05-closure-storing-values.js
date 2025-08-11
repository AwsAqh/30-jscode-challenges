// Challenge 5: Function with Closure Storing Values
// Create a closure where the outer function keeps track of a list of values,
// and the inner function allows adding new values to that list.

function createValueStore(initialValues = []) {
    let values = [...initialValues];
    
    return {
        addValue: function(value) {
            values.push(value);
            return values;
        },
        removeValue: function(value) {
            const index = values.indexOf(value);
            if (index > -1) {
                values.splice(index, 1);
            }
            return values;
        },
        getValues: function() {
            return [...values];
        },
        getCount: function() {
            return values.length;
        },
        clear: function() {
            values = [];
            return values;
        },
        hasValue: function(value) {
            return values.includes(value);
        },
        filterValues: function(predicate) {
            return values.filter(predicate);
        }
    };
}

module.exports = { createValueStore }; 