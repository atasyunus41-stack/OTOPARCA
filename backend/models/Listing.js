const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true },
  subcategory: String,
  carBrand: String,
  carModel: String,
  carYear: Number,
  condition: { type: String, enum: ['new', 'used'], default: 'used' },
  description: String,
  images: [String],
  thumbnail: String,
  city: String,
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  viewsCount: { type: Number, default: 0 },
  favoritesCount: { type: Number, default: 0 },
  approved: { type: Boolean, default: false },
  rejectedReason: String
}, { timestamps: true });

module.exports = mongoose.model('Listing', listingSchema);
