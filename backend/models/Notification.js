const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['new_message', 'listing_approved', 'favorite_received', 'announcement'], required: true },
  text: { type: String, required: true },
  readAt: Date
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
