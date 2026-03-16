const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  targetType: { type: String, enum: ['listing', 'user'], required: true },
  targetId: { type: mongoose.Schema.Types.ObjectId, required: true },
  reporter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  reason: { type: String, required: true },
  status: { type: String, enum: ['open', 'closed'], default: 'open' }
}, { timestamps: true });

module.exports = mongoose.model('Report', reportSchema);
