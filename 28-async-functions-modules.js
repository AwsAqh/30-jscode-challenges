// Challenge 28: Async Functions in Modules
// Create a module that includes an async function that fetches data
// from an API. Import this function into another file and handle the promise.

// API service module with async functions
const apiService = {
   
    async fetchData(endpoint) {
        console.log(`Fetching data from: ${endpoint}`);
        
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockData = {
            id: Math.floor(Math.random() * 1000),
            name: 'Sample Data',
            endpoint: endpoint,
            timestamp: new Date().toISOString()
        };
        
        return mockData;
    },
    
   
    async fetchDataWithError(endpoint) {
        console.log(`Fetching data from: ${endpoint}`);
        
     
        await new Promise(resolve => setTimeout(resolve, 500));
        
     
        if (Math.random() < 0.3) {
            throw new Error(`Failed to fetch data from ${endpoint}`);
        }
        
        return {
            id: Math.floor(Math.random() * 1000),
            name: 'Success Data',
            endpoint: endpoint,
            timestamp: new Date().toISOString()
        };
    },
    
  
    async fetchMultipleData(endpoints) {
        console.log(`Fetching data from ${endpoints.length} endpoints`);
        
        const promises = endpoints.map(endpoint => this.fetchData(endpoint));
        const results = await Promise.all(promises);
        
        return results;
    }
};

// Application module that uses the async API service
const app = {
  
    async handleApiCall(endpoint) {
        try {
            const data = await apiService.fetchData(endpoint);
            console.log('API call successful:', data);
            return data;
        } catch (error) {
            console.error('API call failed:', error.message);
            throw error;
        }
    },
    
   
    async handleApiCallWithError(endpoint) {
        try {
            const data = await apiService.fetchDataWithError(endpoint);
            console.log('API call successful:', data);
            return data;
        } catch (error) {
            console.error('API call failed:', error.message);
            return null;
        }
    },
    
   
    async handleMultipleApiCalls(endpoints) {
        try {
            const data = await apiService.fetchMultipleData(endpoints);
            console.log('Multiple API calls successful:', data);
            return data;
        } catch (error) {
            console.error('Multiple API calls failed:', error.message);
            throw error;
        }
    }
};


async function demonstrateAsyncFunctions() {
   
    console.log('\n--- Single API Call ---');
    try {
        const data1 = await app.handleApiCall('/users');
        console.log('Received data:', data1);
    } catch (error) {
        console.error('Error:', error.message);
    }
    
    console.log('\n--- API Call with Error Handling ---');
    const data2 = await app.handleApiCallWithError('/posts');
    if (data2) {
        console.log('Received data:', data2);
    } else {
        console.log('No data received due to error');
    }
    
    console.log('\n--- Multiple API Calls ---');
    try {
        const endpoints = ['/users', '/posts', '/comments'];
        const data3 = await app.handleMultipleApiCalls(endpoints);
        console.log('All data received:', data3);
    } catch (error) {
        console.error('Error in multiple calls:', error.message);
    }
    
    console.log('\n--- Using Promise.then() syntax ---');
    app.handleApiCall('/profile')
        .then(data => {
            console.log('Profile data received:', data);
        })
        .catch(error => {
            console.error('Profile error:', error.message);
        });
}


demonstrateAsyncFunctions();


module.exports = { apiService, app }; 