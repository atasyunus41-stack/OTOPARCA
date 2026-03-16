const redis = require('../config/redis');

module.exports = ttl => async (req, res, next) => {
  const key = `cache:${req.originalUrl}`;
  try {
    const cached = await redis.get(key);
    if (cached) return res.json(JSON.parse(cached));

    const originalJson = res.json.bind(res);
    res.json = body => {
      redis.setex(key, ttl, JSON.stringify(body)).catch(() => null);
      return originalJson(body);
    };
  } catch {
    // continue without cache
  }
  next();
};
