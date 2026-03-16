const http = require('http');
const { Server } = require('socket.io');
const env = require('./config/env');
const app = require('./app');
const connectDb = require('./config/db');
const redis = require('./config/redis');
const initSockets = require('./sockets');

(async () => {
  await connectDb();
  await redis.connect().catch(() => null);

  const server = http.createServer(app);
  const io = new Server(server, { cors: { origin: env.frontendUrl, credentials: true } });
  app.use((req, _res, next) => { req.io = io; next(); });
  initSockets(io);

  server.listen(env.port, () => console.log(`API running on ${env.port}`));
})();
