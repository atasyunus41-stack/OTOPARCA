const mongoose = require('mongoose');

const analyticsEventSchema = new mongoose.Schema({
  eventType: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  listing: { type: mongoose.Schema.Types.ObjectId, ref: 'Listing' },
  metadata: mongoose.Schema.Types.Mixed,
  path: String,
  ip: String
}, { timestamps: true });

module.exports = mongoose.model('AnalyticsEvent', analyticsEventSchema);
