// Challenge 14: Module with Object Export
// Create a module that exports an object representing a book, containing
// properties like title, author, and price. Import and display these
// properties in another file.

const bookModule = {
    book: {
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        price: 12.99,
        language: 'English',
    },

    getBookInfo: function() {
        return {
            title: this.book.title,
            author: this.book.author,
            price: this.book.price,
            language: this.book.language,
        };
    },

    getFullDetails: function() {
        return { ...this.book };
    },

    updatePrice: function(newPrice) {
        if (typeof newPrice === 'number' && newPrice > 0) {
            this.book.price = newPrice;
            return true;
        }
        return false;
    },

    getFormattedPrice: function(currency = 'USD') {
        const currencies = {
            USD: '$',
            EUR: '€',
            GBP: '£',
            JPY: '¥'
        };
        const symbol = currencies[currency] || '$';
        return `${symbol}${this.book.price.toFixed(2)}`;
    },

    isOnSale: function() {
        return this.book.price < 15.00;
    },

};

module.exports = bookModule; 