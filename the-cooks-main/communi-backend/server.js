const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const http = require('http');
const socketIO = require('socket.io');

// Load environment variables
dotenv.config();

// Import routes
const authRoutes = require('./routes/auth');
const rideRoutes = require('./routes/rides');
const chatRoutes = require('./routes/chat');
const emergencyRoutes = require('./routes/emergency');
const ratingRoutes = require('./routes/ratings');
const notificationRoutes = require('./routes/notifications');

// Import socket handlers
const socketHandler = require('./socket/socketHandler');

// Initialize Express app
const app = express();
const server = http.createServer(app);

// Initialize Socket.io
const io = socketIO(server, {
  cors: {
    origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization']
  }
});

// Middleware
app.use(helmet()); // Security headers
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Make io accessible to routes
app.set('io', io);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/rides', rideRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/emergency', emergencyRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/notifications', notificationRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'success', 
    message: 'CommUni Backend API is running',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    status: 'error', 
    message: 'Route not found' 
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    status: 'error',
    message: err.message || 'Internal server error'
  });
});

// Socket.io connection handling
socketHandler(io);

// Database connection
console.log('🔄 Attempting to connect to MongoDB...');
console.log('📡 MongoDB URI:', process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/communi');

mongoose.set('debug', true); // Enable mongoose debugging
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/communi')
.then(() => {
  console.log('✅ Connected to MongoDB successfully');
  
  // Start server with port fallback
  const startServer = async (port) => {
    try {
      await new Promise((resolve, reject) => {
        server.once('error', (err) => {
          if (err.code === 'EADDRINUSE') {
            console.log(`⚠️ Port ${port} is in use, trying ${port + 1}`);
            server.close();
            resolve(startServer(port + 1));
          } else {
            reject(err);
          }
        });
        
        server.listen(port, () => {
          console.log(`🚀 CommUni Backend running on port ${port}`);
          console.log(`📡 Socket.io ready for connections`);
          console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
          resolve();
        });
      });
    } catch (err) {
      console.error('Server error:', err);
      process.exit(1);
    }
  };

  const PORT = parseInt(process.env.PORT || '5000');
  startServer(PORT);
})
.catch((error) => {
  console.error('❌ MongoDB connection error:', error);
  process.exit(1);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
  server.close(() => process.exit(1));
});
