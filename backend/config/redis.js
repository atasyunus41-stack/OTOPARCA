const Redis = require('ioredis');
const env = require('./env');

const redis = new Redis(env.redisUrl, { lazyConnect: true, maxRetriesPerRequest: 1 });

redis.on('error', err => console.error('Redis error', err.message));

module.exports = redis;
