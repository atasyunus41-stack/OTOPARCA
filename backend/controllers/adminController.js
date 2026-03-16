const User = require('../models/User');
const Listing = require('../models/Listing');
const Report = require('../models/Report');
const AnalyticsEvent = require('../models/AnalyticsEvent');

exports.users = async (_req, res) => res.json(await User.find().select('-password -refreshToken'));
exports.banUser = async (req, res) => res.json(await User.findByIdAndUpdate(req.params.id, { banned: true }, { new: true }));
exports.deleteUser = async (req, res) => { await User.findByIdAndDelete(req.params.id); res.status(204).send(); };
exports.approveListing = async (req, res) => res.json(await Listing.findByIdAndUpdate(req.params.id, { approved: true, rejectedReason: null }, { new: true }));
exports.rejectListing = async (req, res) => res.json(await Listing.findByIdAndUpdate(req.params.id, { approved: false, rejectedReason: req.body.reason }, { new: true }));
exports.deleteListing = async (req, res) => { await Listing.findByIdAndDelete(req.params.id); res.status(204).send(); };
exports.reports = async (_req, res) => res.json(await Report.find().sort('-createdAt'));
exports.analytics = async (_req, res) => {
  const [totalUsers, totalListings, dailyTraffic, topCategories] = await Promise.all([
    User.countDocuments(),
    Listing.countDocuments(),
    AnalyticsEvent.aggregate([{ $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, visits: { $sum: 1 } } }, { $sort: { _id: -1 } }, { $limit: 30 }]),
    Listing.aggregate([{ $group: { _id: '$category', total: { $sum: 1 } } }, { $sort: { total: -1 } }, { $limit: 10 }])
  ]);
  res.json({ totalUsers, totalListings, dailyTraffic, topCategories });
};
