const AnalyticsEvent = require('../models/AnalyticsEvent');

exports.track = async (req, res) => {
  await AnalyticsEvent.create({ ...req.body, user: req.user?._id, ip: req.ip, path: req.path });
  res.status(201).json({ ok: true });
};
