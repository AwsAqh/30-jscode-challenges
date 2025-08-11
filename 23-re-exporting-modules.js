// Challenge 23: Re-exporting Modules
// Create a module shapes.js that imports from circle.js and square.js,
// then re-exports the functions from both modules.

// First, let's create the individual shape modules inline for demonstration
const circleModule = {
    getArea: function(radius) {
        return Math.PI * radius * radius;
    },
    
    getCircumference: function(radius) {
        return 2 * Math.PI * radius;
    }
};

const squareModule = {
    getArea: function(side) {
        return side * side;
    },
    
    getPerimeter: function(side) {
        return 4 * side;
    }
};

const shapesModule = {
   
    getCircleArea: circleModule.getArea,
    getCircleCircumference: circleModule.getCircumference,

    getSquareArea: squareModule.getArea,
    getSquarePerimeter: squareModule.getPerimeter,
 
    getCircleInfo: function(radius) {
        return {
            radius: radius,
            area: this.getCircleArea(radius),
            circumference: this.getCircleCircumference(radius)
        };
    },
    
    getSquareInfo: function(side) {
        return {
            side: side,
            area: this.getSquareArea(side),
            perimeter: this.getSquarePerimeter(side)
        };
    }
};


function demonstrateShapesModule() {
   
    const radius = 5;
    const side = 4;
    
    console.log('\n--- Circle Calculations ---');
    console.log('Radius:', radius);
    console.log('Area:', shapesModule.getCircleArea(radius));
    console.log('Circumference:', shapesModule.getCircleCircumference(radius));
    
    console.log('\n--- Square Calculations ---');
    console.log('Side:', side);
    console.log('Area:', shapesModule.getSquareArea(side));
    console.log('Perimeter:', shapesModule.getSquarePerimeter(side));
    
   
}


demonstrateShapesModule();


module.exports = shapesModule; 