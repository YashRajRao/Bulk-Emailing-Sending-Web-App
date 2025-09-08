
const express = require('express');
const cors = require('cors');
const path = require('path');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const emailRoutes = require('./routes/email'); // ← Fix path
const app = express();

// ✅ FIXED CORS for responsive mode
// CORS se pehle ye add karo
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// ✅ RELAXED Rate limiting for development
const emailLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100, // ← Increased limit
  message: { message: 'Too many email requests, try again later' },
  skip: (req) => {
    // Skip rate limiting in development/responsive mode
    return process.env.NODE_ENV === 'development' || 
           req.headers['user-agent']?.includes('Chrome');
  }
});

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ✅ Apply rate limiting only to send-emails
app.use('/api/send-emails', emailLimiter);

// Routes
app.use('/api', emailRoutes);

app.get('/api', (req, res) => {
  res.json({ message: 'API is working ✅' });
});

// CORS se pehle ye middleware add karo
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path} - User-Agent: ${req.headers['user-agent']?.substring(0, 50)}`);
  next();
});
app.use(cors({
  origin: [
    'http://localhost:3000', 
    'http://localhost:5173',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:5173'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  optionsSuccessStatus: 200 // ← Add this
}));
// Health check route
app.get('/health', (req, res) => {
  res.json({ 
    status: 'Server is running', 
    timestamp: new Date().toISOString(),
    cors: 'enabled for responsive mode'
  });
});

// ✅ IMPROVED Error handling
app.use((err, req, res, next) => {
  console.error('Server Error:', err.stack);
  
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ 
      message: 'File size too large. Maximum 10MB allowed.',
      success: [], failed: [] 
    });
  }
  
  res.status(500).json({ 
    message: 'Something went wrong on server!',
    success: [], failed: [],
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, '0.0.0.0', () => { // ← Listen on all interfaces
  console.log(` Server running on port ${PORT}`);
  console.log(` Email service ready`);
  console.log(` Accessible at: http://localhost:${PORT}`);
  console.log(` Responsive mode: CORS enabled`);
});
