const Rating = require('../models/Rating');
const User = require('../models/User');

exports.create = async (req, res) => {
  const rating = await Rating.create({ ...req.body, buyer: req.user._id });
  const stats = await Rating.aggregate([
    { $match: { seller: rating.seller } },
    { $group: { _id: '$seller', avg: { $avg: '$stars' }, count: { $sum: 1 } } }
  ]);
  await User.findByIdAndUpdate(rating.seller, { ratingAvg: stats[0].avg, ratingCount: stats[0].count });
  res.status(201).json(rating);
};
