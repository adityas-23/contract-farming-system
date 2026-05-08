const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  farmer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Product name required']
  },
  description: {
    type: String,
    required: [true, 'Description required']
  },
  price: {
    type: Number,
    required: [true, 'Price required']
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity required']
  },
  contractDuration: {
    type: String, // e.g. '3 months'
    required: [true, 'Contract duration required']
  },
  status: {
    type: String,
    enum: ['available', 'contracted'],
    default: 'available'
  }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);

