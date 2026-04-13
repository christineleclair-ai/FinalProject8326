const express = require('express');
//cors = cross origin resource sharing
const cors = require('cors');
const db = require('../models/db');
const Products = require("../models/products");
const app = express();
const path = require('path');

app.use(express.json());
app.use(cors());
//used for troubleshooting the issues serving html file
console.log("Serving static files from:", path.join(__dirname, 'public'));
//serves the static files in public folder
app.use(express.static('public'));

//Routes 
//CREATE 
app.post('/products', async (req, res) => {
    try {
        const product = new Products(req.body);
        await product.save();
        res.status(201).json(product);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// READ ALL 
app.get('/products', async (req, res) => {
    try {
        const product = await Products.find();
        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// READ ONE 
app.get('/products/:id', async (req, res) => {
    try {
        const product = await Products.findById(req.params.id);
        if (!product) return res.status(404).json({ error: 'Product not found' });
        res.json(product);
    } catch (err) {
        res.status(400).json({ error: 'Invalid Product ID' })
    }
});

//UPDATE 
app.put('/products/:id', async (req, res) => {
    try {
        const product = await
            Products.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!product) return res.status(404).json({ error: 'Product not found' });
        res.json(product);
    } catch (err) {
        res.status(400).json({ error: 'Invalid Product ID' });
    }
});

//DELETE 
app.delete('/products/:id', async (req, res) => {
    try {
        const product = await Products.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ error: 'Product Not Found' });
        res.json({ message: 'Product deleted successefully' });
    } catch (err) {
        res.status(400).json({ error: 'Invalid Product ID' })
    }
});

//Start server 
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));  
