const jwt = require('jsonwebtoken');
const env = require('../config/env');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');

const protect = async (req, _res, next) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;
  if (!token) return next(new ApiError(401, 'Unauthorized'));

  const decoded = jwt.verify(token, env.jwtAccessSecret);
  const user = await User.findById(decoded.id);
  if (!user || user.banned) return next(new ApiError(401, 'Invalid token'));
  req.user = user;
  next();
};

const authorize = (...roles) => (req, _res, next) => {
  if (!roles.includes(req.user.role)) return next(new ApiError(403, 'Forbidden'));
  next();
};

module.exports = { protect, authorize };
