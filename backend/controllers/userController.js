const User = require('../models/User');
const Listing = require('../models/Listing');
const Favorite = require('../models/Favorite');
const Message = require('../models/Message');

exports.me = async (req, res) => res.json(req.user);
exports.updateMe = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.user._id, req.body, { new: true });
  res.json(user);
};
exports.publicSeller = async (req, res) => {
  const seller = await User.findById(req.params.id).select('-password -refreshToken');
  const listings = await Listing.find({ seller: seller._id, approved: true }).limit(20);
  res.json({ seller, listings });
};
exports.myListings = async (req, res) => res.json(await Listing.find({ seller: req.user._id }));
exports.myFavorites = async (req, res) => res.json(await Favorite.find({ user: req.user._id }).populate('listing'));
exports.myMessages = async (req, res) => {
  const messages = await Message.find({ $or: [{ sender: req.user._id }, { receiver: req.user._id }] }).sort('-createdAt').limit(50);
  res.json(messages);
};
