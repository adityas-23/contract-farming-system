const express = require('express');
const Product = require('../models/Product');
const Contract = require('../models/Contract');
const { auth } = require('../middleware/auth');
const router = express.Router();

// @route   GET /api/contracts
// @desc    Get user contracts (farmer or buyer)
router.get('/', auth, async (req, res) => {
  try {
    const query = {
      $or: [{ farmer: req.user.id }, { buyer: req.user.id }]
    };
    const contracts = await Contract.find(query).populate('product farmer buyer');
    res.json(contracts);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// @route   POST /api/contracts/accept/:productId
// @desc    Buyer accepts product contract
router.post('/accept/:productId', auth, async (req, res) => {
  try {
    const product = await Product.findById(req.params.productId);
    if (!product || product.status !== 'available') {
      return res.status(400).json({ msg: 'Product not available' });
    }

    const contract = new Contract({
      product: product._id,
      farmer: product.farmer,
      buyer: req.user.id,
      status: 'pending'
    });
    await contract.save();

    // Update product status
    product.status = 'contracted';
    await product.save();

    await contract.populate(['product', 'farmer', 'buyer']);
    res.status(201).json(contract);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;

