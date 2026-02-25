const express = require('express');
const router = express.Router();
const JsonDb = require('../utils/jsonDb');
const Product = new JsonDb('products');
const auth = require('../middleware/auth');

// @route   GET /api/products
// @desc    Get all products
router.get('/', async (req, res) => {
    try {
        const products = await Product.find({ isAvailable: true });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route   POST /api/products
// @desc    Add a new product (Admin Only)
router.post('/', auth, async (req, res) => {
    const productData = {
        name: req.body.name,
        price: req.body.price,
        description: req.body.description,
        image: req.body.image,
        unit: req.body.unit,
        category: req.body.category,
        isAvailable: true
    };

    try {
        const newProduct = await Product.save(productData);
        res.status(201).json(newProduct);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// @route   PUT /api/products/:id
// @desc    Update a product (Admin Only)
router.put('/:id', auth, async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedProduct);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// @route   DELETE /api/products/:id
// @desc    Delete a product (Admin Only)
router.delete('/:id', auth, async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'Product deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
