const express = require('express');
const Message = require('../models/Message');
const Contract = require('../models/Contract');
const { auth } = require('../middleware/auth');
const router = express.Router();

// @route   GET /api/messages/:contractId
// @desc    Get messages for contract
router.get('/:contractId', auth, async (req, res) => {
  try {
    // Check if user is part of contract
    const contract = await Contract.findById(req.params.contractId).populate('farmer buyer');
    if (!contract || ![contract.farmer._id, contract.buyer._id].includes(req.user.id)) {
      return res.status(403).json({ msg: 'Access denied' });
    }

    const messages = await Message.find({ contract: req.params.contractId })
      .populate('sender', 'name')
      .sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;

