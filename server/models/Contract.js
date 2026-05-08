const mongoose = require('mongoose');

const contractSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  farmer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  buyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'rejected', 'completed'],
    default: 'pending'
  }
}, { timestamps: true });

// Interview tip: Populate refs for full data
contractSchema.methods.populateContract = function() {
  return this.populate(['product', 'farmer', 'buyer']);
};

module.exports = mongoose.model('Contract', contractSchema);

