const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const { signAccessToken, signRefreshToken } = require('../utils/tokens');

const loginSelector = ({ email, phone }) => (email ? { email } : { phone });

exports.register = async (req, res) => {
  const user = await User.create(req.body);
  const payload = { id: user._id, role: user.role };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  user.refreshToken = refreshToken;
  await user.save();
  res.status(201).json({ user, accessToken, refreshToken });
};

exports.login = async (req, res, next) => {
  const { password } = req.body;
  const user = await User.findOne(loginSelector(req.body));
  if (!user || !(await user.comparePassword(password))) return next(new ApiError(401, 'Invalid credentials'));
  const payload = { id: user._id, role: user.role };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  user.refreshToken = refreshToken;
  await user.save();
  res.json({ user, accessToken, refreshToken });
};

exports.refresh = async (req, res, next) => {
  const { refreshToken } = req.body;
  const user = await User.findOne({ refreshToken });
  if (!user) return next(new ApiError(401, 'Invalid refresh token'));
  const accessToken = signAccessToken({ id: user._id, role: user.role });
  res.json({ accessToken });
};
