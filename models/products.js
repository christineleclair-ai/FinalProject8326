const mongoose = require('mongoose');

// Set up the Schema for Product documents in MongoDB
const productSchema = new mongoose.Schema({
   
    productName: {
        type: String,
        required: true,
        trim: true // removes whitespace at beginning and end of name 
    },
    price: {
        type: Number,
        required: true,
    },
    storeID: {
        type: Number,
        required: true,
    },
    storeName: {
        type: String,
        required: true,
    }
}
);

module.exports = mongoose.model('Product', productSchema); 