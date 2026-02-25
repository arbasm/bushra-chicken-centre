const express = require('express');
const router = express.Router();
const JsonDb = require('../utils/jsonDb');
const Order = new JsonDb('orders');
const { calculateDistance, STORE_LOCATION } = require('../utils/distance');
const auth = require('../middleware/auth');

// @route   POST /api/orders
// @desc    Create a new order
router.post('/', async (req, res) => {
    try {
        const { customerName, phoneNumber, address, items, totalAmount, location } = req.body;

        const distance = calculateDistance(
            STORE_LOCATION.lat,
            STORE_LOCATION.lng,
            location.lat,
            location.lng
        );

        if (distance > 5) {
            return res.status(400).json({ message: 'Delivery only available within 5km radius' });
        }

        const orderData = {
            customerName,
            phoneNumber,
            address,
            items,
            totalAmount,
            location,
            distanceFromStore: distance,
            status: 'pending'
        };

        const savedOrder = await Order.save(orderData);

        // Emit real-time event to admin
        req.io.to('admin_room').emit('new_order', savedOrder);

        res.status(201).json(savedOrder);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// @route   GET /api/orders
// @desc    Get all orders (Admin Only)
router.get('/', auth, async (req, res) => {
    try {
        const orders = await Order.find();
        // Sorting manually for JSON DB
        orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order status (Admin Only)
router.put('/:id/status', auth, async (req, res) => {
    try {
        const { status } = req.body;
        const updatedOrder = await Order.findByIdAndUpdate(
            req.params.id,
            { status }
        );

        if (!updatedOrder) return res.status(404).json({ message: 'Order not found' });

        // Emit update to anyone listening for this order (optional but good)
        req.io.emit('order_status_update', updatedOrder);

        res.json(updatedOrder);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// @route   DELETE /api/orders/:id
// @desc    Delete an order (Admin Only)
router.delete('/:id', auth, async (req, res) => {
    try {
        const deletedOrder = await Order.findByIdAndDelete(req.params.id);
        if (!deletedOrder) return res.status(404).json({ message: 'Order not found' });
        res.json({ message: 'Order deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
