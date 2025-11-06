const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIO = require('socket.io');

// Load environment variables
dotenv.config();

// Import routes
const authRoutes = require('./routes/auth');
const seriesRoutes = require('./routes/series');
const watchlistRoutes = require('./routes/watchlist');
const clubRoutes = require('./routes/clubs');
const reviewRoutes = require('./routes/reviews');
const recommendationRoutes = require('./routes/recommendations');
const analyticsRoutes = require('./routes/analytics');
const mockDataMiddleware = require('./middleware/mockData');

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(mockDataMiddleware);

// Database connection
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/anime_tracker';
console.log('🔗 Attempting to connect to MongoDB...');

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ MongoDB connected successfully!');
  const dbName = mongoURI.includes('@') 
    ? mongoURI.split('/')[2].split('@')[1] 
    : 'localhost';
  console.log(`   Database: ${mongoURI.includes('anime_tracker') ? 'anime_tracker' : 'anime_tracker'}`);
  console.log(`   Host: ${dbName}`);
})
.catch(err => {
  console.error('❌ MongoDB connection error:', err.message);
  console.log('');
  console.log('⚠️  Server running in MOCK MODE with sample data.');
  console.log('');
  console.log('📚 To use a real database, choose one:');
  console.log('   1. MongoDB Atlas (Cloud - Recommended): https://www.mongodb.com/cloud/atlas');
  console.log('   2. Local MongoDB (Docker): docker run -d -p 27017:27017 --name anime_mongo mongo:latest');
  console.log('   3. Local MongoDB (Windows): https://www.mongodb.com/try/download/community');
  console.log('');
  console.log('📖 Full setup guide: See MONGODB_SETUP.md in project root');
  console.log('');
});

// Socket.IO for real-time features
io.on('connection', (socket) => {
  console.log('👤 User connected:', socket.id);

  socket.on('join-club', (clubId) => {
    socket.join(`club-${clubId}`);
    console.log(`User joined club: ${clubId}`);
  });

  socket.on('disconnect', () => {
    console.log('👤 User disconnected:', socket.id);
  });
});

// Make io accessible to routes
app.set('io', io);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/series', seriesRoutes);
app.use('/api/watchlist', watchlistRoutes);
app.use('/api/clubs', clubRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/recommendations', recommendationRoutes);
app.use('/api/analytics', analyticsRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Anime & TV Series Tracker API is running',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('[ERROR]', err);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Catch unhandled rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('[Unhandled Rejection]', reason);
});

process.on('uncaughtException', (error) => {
  console.error('[Uncaught Exception]', error);
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📡 Environment: ${process.env.NODE_ENV || 'development'}`);
});
