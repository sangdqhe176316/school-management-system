const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config({ path: './config.env' });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
const connectToMongoDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/school_management', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(' Connected to MongoDB successfully');
    console.log(` Database: ${process.env.MONGODB_URI || 'mongodb://localhost:27017/school_management'}`);
  } catch (err) {
    console.error(' MongoDB connection error:', err.message);
    console.error(' Make sure MongoDB is running on your system');
    console.error(' You can start MongoDB with: mongod');
    console.error(' Or use Docker: docker-compose up mongodb');
    
    // Try fallback connection without authentication
    try {
      console.log(' Trying fallback connection...');
      await mongoose.connect('mongodb://localhost:27017/school_management', {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log(' Connected to MongoDB with fallback connection');
    } catch (fallbackErr) {
      console.error(' Fallback connection also failed:', fallbackErr.message);
    }
  }
};

connectToMongoDB();

// Routes
app.use('/api/parents', require('./routers/parentRoutes'));
app.use('/api/students', require('./routers/studentRoutes'));
app.use('/api/classes', require('./routers/classRoutes'));
app.use('/api/registrations', require('./routers/classRegistrationRoutes'));
app.use('/api/subscriptions', require('./routers/subscriptionRoutes'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(' Server error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

app.listen(PORT, () => {
  console.log(` Server is running on port ${PORT}`);
  console.log(` Health check: http://localhost:${PORT}/health`);
});
