const jwt = require('jsonwebtoken');
const env = require('../config/env');

const signAccessToken = payload => jwt.sign(payload, env.jwtAccessSecret, { expiresIn: env.accessTokenTtl });
const signRefreshToken = payload => jwt.sign(payload, env.jwtRefreshSecret, { expiresIn: env.refreshTokenTtl });

module.exports = { signAccessToken, signRefreshToken };
