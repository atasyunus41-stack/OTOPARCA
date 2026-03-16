const Favorite = require('../models/Favorite');
const Listing = require('../models/Listing');

exports.add = async (req, res) => {
  const favorite = await Favorite.create({ user: req.user._id, listing: req.params.listingId });
  await Listing.findByIdAndUpdate(req.params.listingId, { $inc: { favoritesCount: 1 } });
  res.status(201).json(favorite);
};

exports.remove = async (req, res) => {
  await Favorite.findOneAndDelete({ user: req.user._id, listing: req.params.listingId });
  await Listing.findByIdAndUpdate(req.params.listingId, { $inc: { favoritesCount: -1 } });
  res.status(204).send();
};
