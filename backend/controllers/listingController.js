const Listing = require('../models/Listing');
const AnalyticsEvent = require('../models/AnalyticsEvent');

const buildFilter = q => ({
  approved: true,
  ...(q.category && { category: q.category }),
  ...(q.subcategory && { subcategory: q.subcategory }),
  ...(q.carBrand && { carBrand: q.carBrand }),
  ...(q.carModel && { carModel: q.carModel }),
  ...(q.city && { city: q.city }),
  ...(q.condition && { condition: q.condition }),
  ...(q.minPrice || q.maxPrice
    ? { price: { ...(q.minPrice && { $gte: Number(q.minPrice) }), ...(q.maxPrice && { $lte: Number(q.maxPrice) }) } }
    : {})
});

exports.create = async (req, res) => {
  const images = (req.files || []).map(f => `/uploads/${f.filename}`);
  const listing = await Listing.create({ ...req.body, seller: req.user._id, images, thumbnail: images[0] });
  res.status(201).json(listing);
};

exports.update = async (req, res) => res.json(await Listing.findOneAndUpdate({ _id: req.params.id, seller: req.user._id }, req.body, { new: true }));
exports.remove = async (req, res) => { await Listing.findOneAndDelete({ _id: req.params.id, seller: req.user._id }); res.status(204).send(); };

exports.list = async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 24);
  const sort = req.query.sort === 'cheapest' ? { price: 1 } : { createdAt: -1 };
  const [items, total] = await Promise.all([
    Listing.find(buildFilter(req.query)).sort(sort).skip((page - 1) * limit).limit(limit).populate('seller', 'name ratingAvg city'),
    Listing.countDocuments(buildFilter(req.query))
  ]);
  res.json({ items, total, page, pages: Math.ceil(total / limit) });
};

exports.detail = async (req, res) => {
  const listing = await Listing.findByIdAndUpdate(req.params.id, { $inc: { viewsCount: 1 } }, { new: true }).populate('seller', 'name phone email city ratingAvg');
  await AnalyticsEvent.create({ eventType: 'listing_view', user: req.user?._id, listing: listing._id, path: req.originalUrl, ip: req.ip });
  const similar = await Listing.find({ category: listing.category, _id: { $ne: listing._id }, approved: true }).limit(8);
  res.json({ listing, similar });
};
