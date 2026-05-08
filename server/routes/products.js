const express = require('express');
const Product = require('../models/Product');
const { auth, authorize } = require('../middleware/auth');
const router = express.Router();

// @route   GET /api/products
// @desc    Get all available products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({ status: 'available' }).populate('farmer', 'name');
    res.json(products);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// @route   POST /api/products
// @desc    Create product (farmers only)
router.post('/', auth, authorize('farmer'), async (req, res) => {
  const { name, description, price, quantity, contractDuration } = req.body;

  try {
    const product = new Product({
      farmer: req.user.id,
      name,
      description,
      price,
      quantity,
      contractDuration
    });
    await product.save();
    await product.populate('farmer', 'name');
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;

