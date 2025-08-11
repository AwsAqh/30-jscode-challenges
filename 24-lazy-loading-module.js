// Challenge 24: Module with Lazy Loading
// Implement lazy loading for a module in JavaScript using import()
// and only load the module when needed, for example, on a button click.

// Simulate a heavy module that we want to load lazily
const heavyModule = {
    heavyFunction: function() {
      
        let result = 0;
        for (let i = 0; i < 1000000; i++) {
            result += Math.random();
        }
        return result;
    },
    
    getData: function() {
        return {
            message: 'This is heavy data',
            timestamp: new Date(),
            randomValue: Math.random()
        };
    }
};


const lazyLoader = {
    
    loadedModules: {},
    
   
    loadModule: function(moduleName) {
        if (this.loadedModules[moduleName]) {
            console.log(`Module ${moduleName} already loaded`);
            return Promise.resolve(this.loadedModules[moduleName]);
        }
        
       
        return new Promise((resolve) => {
            setTimeout(() => {
                this.loadedModules[moduleName] = heavyModule;
                console.log(`Module ${moduleName} loaded successfully`);
                resolve(heavyModule);
            }, 1000); // Simulate loading time
        });
    },
    

    isModuleLoaded: function(moduleName) {
        return !!this.loadedModules[moduleName];
    },
    
  
    getLoadedModule: function(moduleName) {
        return this.loadedModules[moduleName];
    }
};


function demonstrateLazyLoading() {
   
    
    console.log('\n--- Before Loading ---');
    console.log('Is heavy module loaded?', lazyLoader.isModuleLoaded('heavyModule'));
    
    console.log('\n--- Loading Module ---');
    lazyLoader.loadModule('heavyModule')
        .then((module) => {
            console.log('\n--- After Loading ---');
            console.log('Is heavy module loaded?', lazyLoader.isModuleLoaded('heavyModule'));
            
            console.log('\n--- Using Loaded Module ---');
            const result = module.heavyFunction();
            console.log('Heavy function result:', result);
            
            const data = module.getData();
            console.log('Module data:', data);
        })
        .catch((error) => {
            console.error('Error loading module:', error);
        });
    
    console.log('\n--- Loading Same Module Again (Should Use Cache) ---');
    lazyLoader.loadModule('heavyModule')
        .then((module) => {
            console.log('Module loaded from cache');
        });
}

// Simulate button click event
function simulateButtonClick() {
    console.log('\n=== Simulating Button Click ===');
    lazyLoader.loadModule('heavyModule')
        .then((module) => {
            console.log('Module loaded on button click');
            const data = module.getData();
            console.log('Data from button click:', data);
        });
}


demonstrateLazyLoading();


setTimeout(simulateButtonClick, 3000);


module.exports = { lazyLoader, heavyModule }; 