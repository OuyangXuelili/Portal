const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const newsRoutes = require('./routes/newsController'); // Updated to use controller-based routes
const uploadRoutes = require('./routes/upload'); // Add upload routes
const commentRoutes = require('./routes/comments'); // Add comment routes

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:3001'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ Connected to MongoDB Atlas');
  
  // Create default admin user if it doesn't exist
  createDefaultAdmin();
})
.catch((error) => {
  console.error('❌ MongoDB connection error:', error);
  process.exit(1);
});

// Create default admin user
const createDefaultAdmin = async () => {
  try {
    const User = require('./models/User');
    
    const adminExists = await User.findOne({ username: 'admin' });
    
    if (!adminExists) {
      const defaultAdmin = new User({
        username: 'admin',
        fullName: 'Administrator',
        email: 'admin@ptit.edu.vn',
        password: 'admin123',
        role: 'Admin',
        phone: '0123456789'
      });
      
      await defaultAdmin.save();
      console.log('✅ Default admin user created');
      console.log('📧 Email: admin@ptit.edu.vn');
      console.log('🔑 Password: admin123');
    } else {
      console.log('ℹ️  Admin user already exists');
    }
  } catch (error) {
    if (error.code === 11000) {
      console.log('ℹ️  Admin user already exists (duplicate key)');
    } else {
      console.error('Error creating default admin:', error);
    }
  }
};

// Test route
app.get('/api/test', (req, res) => {
  res.json({ 
    message: 'Backend is working!', 
    timestamp: new Date().toISOString(),
    port: process.env.PORT || 5001
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/upload', uploadRoutes); // Add upload routes
app.use('/api/comments', commentRoutes); // Add comment routes

// Serve static files (uploaded images)
app.use('/uploads', express.static('uploads'));

// Root route
app.get('/api', (req, res) => {
  res.json({
    message: 'PTIT Portal API Server',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    message: 'Route not found',
    path: req.originalUrl
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Server Error:', error);
  
  if (error.name === 'ValidationError') {
    const errors = Object.values(error.errors).map(err => err.message);
    return res.status(400).json({
      message: 'Validation Error',
      errors
    });
  }
  
  if (error.code === 11000) {
    const field = Object.keys(error.keyValue)[0];
    return res.status(400).json({
      message: `${field} đã tồn tại`
    });
  }
  
  res.status(500).json({
    message: 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { error: error.message })
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📖 API docs available at http://localhost:${PORT}/api`);
  console.log(`🏥 Health check at http://localhost:${PORT}/api/health`);
});
