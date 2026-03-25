const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = (io) => {
  // Middleware to authenticate socket connections
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      
      if (!token) {
        return next(new Error('Authentication error'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id);

      if (!user) {
        return next(new Error('User not found'));
      }

      socket.user = user;
      next();
    } catch (error) {
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`✅ User connected: ${socket.user.name} (${socket.user._id})`);

    // Join user's personal room
    socket.join(`user-${socket.user._id}`);

    // Join ride chat room
    socket.on('join-ride-chat', ({ rideId }) => {
      socket.join(`ride-${rideId}`);
      console.log(`User ${socket.user.name} joined ride-${rideId}`);
      
      socket.to(`ride-${rideId}`).emit('user-joined', {
        userId: socket.user._id,
        userName: socket.user.name
      });
    });

    // Leave ride chat room
    socket.on('leave-ride-chat', ({ rideId }) => {
      socket.leave(`ride-${rideId}`);
      console.log(`User ${socket.user.name} left ride-${rideId}`);
      
      socket.to(`ride-${rideId}`).emit('user-left', {
        userId: socket.user._id,
        userName: socket.user.name
      });
    });

    // Handle chat messages (also handled by API, this is for real-time)
    socket.on('send-message', async ({ rideId, text }) => {
      const messageData = {
        rideId,
        message: {
          sender: {
            _id: socket.user._id,
            name: socket.user.name,
            email: socket.user.email
          },
          text,
          createdAt: new Date()
        }
      };

      // Broadcast to ride room
      io.to(`ride-${rideId}`).emit('new-message', messageData);
    });

    // Handle location updates
    socket.on('location-update', ({ rideId, location }) => {
      socket.to(`ride-${rideId}`).emit('location-update', {
        userId: socket.user._id,
        location,
        timestamp: new Date()
      });
    });

    // Handle typing indicator
    socket.on('typing', ({ rideId }) => {
      socket.to(`ride-${rideId}`).emit('user-typing', {
        userId: socket.user._id,
        userName: socket.user.name
      });
    });

    socket.on('stop-typing', ({ rideId }) => {
      socket.to(`ride-${rideId}`).emit('user-stop-typing', {
        userId: socket.user._id
      });
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      console.log(`❌ User disconnected: ${socket.user.name}`);
    });

    // Handle errors
    socket.on('error', (error) => {
      console.error('Socket error:', error);
    });
  });

  console.log('📡 Socket.io handlers initialized');
};
