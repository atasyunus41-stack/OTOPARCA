module.exports = io => {
  io.on('connection', socket => {
    socket.on('auth:join', userId => socket.join(userId));
    socket.on('typing', payload => io.to(payload.to).emit('typing', payload));
  });
};
