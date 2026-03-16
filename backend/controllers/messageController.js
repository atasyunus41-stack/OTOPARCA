const Message = require('../models/Message');

exports.listConversations = async (req, res) => {
  const messages = await Message.find({ $or: [{ sender: req.user._id }, { receiver: req.user._id }] }).sort('-createdAt').limit(200);
  res.json(messages);
};

exports.history = async (req, res) => {
  const conversationId = [req.user._id.toString(), req.params.userId].sort().join(':');
  const messages = await Message.find({ conversationId }).sort('createdAt');
  res.json(messages);
};

exports.send = async (req, res) => {
  const conversationId = [req.user._id.toString(), req.params.userId].sort().join(':');
  const message = await Message.create({
    conversationId,
    sender: req.user._id,
    receiver: req.params.userId,
    listing: req.body.listing,
    body: req.body.body
  });
  req.io.to(req.params.userId).emit('message:new', message);
  res.status(201).json(message);
};
