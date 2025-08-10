const mongoose = require('mongoose');

const OfferSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  price: Number,
  originalPrice: Number,
  pickupTime: String,
  merchant: { type: mongoose.Schema.Types.ObjectId, ref: 'Merchant' },
  available: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Offer', OfferSchema);
