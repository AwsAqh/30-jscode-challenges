// Challenge 15: Create a Module with a Constant
// Write a module that exports a constant PI and import it in another file
// to calculate the circumference of a circle with a given radius.

const constantsModule = {
    PI: 3.141592653589793,
};

const circleModule = {
    PI: constantsModule.PI,
    
    getCircumference: function(radius) {
        if (radius <= 0) {
            throw new Error('Radius must be positive');
        }
        return 2 * this.PI * radius;
    },
    
    getArea: function(radius) {
        if (radius <= 0) {
            throw new Error('Radius must be positive');
        }
        return this.PI * radius * radius;
    },
    
    getDiameter: function(radius) {
        if (radius <= 0) {
            throw new Error('Radius must be positive');
        }
        return 2 * radius;
    },
};

module.exports = {
    constantsModule,
    circleModule
}; 