const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        trim: true
    },
    image: {
        type: String,
        required: true
    },
    unit: {
        type: String,
        enum: ['kg', 'piece'],
        default: 'kg'
    },
    category: {
        type: String,
        required: true,
        enum: ['Fresh Chicken', 'Frozen Chicken', 'Special Cuts', 'Eggs']
    },
    isAvailable: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
