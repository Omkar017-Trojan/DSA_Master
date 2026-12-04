require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();

// CORS configuration - allow all origins for Render deployment
const allowedOrigins = [
  process.env.CLIENT_URL,
  'https://dsa-master-client.onrender.com',  // Frontend service
  'https://dsa-master.onrender.com',         // Unified service
  'http://localhost:5173',                   // Local development
  'http://localhost:3000',                   // Alternative dev port
  'http://127.0.0.1:5173'                    // Alternative localhost
].filter(Boolean);

// Middleware
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl, etc.)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    
    // In production, allow all Render domains for flexibility
    if (process.env.NODE_ENV === 'production' && origin.includes('onrender.com')) {
      return callback(null, true);
    }
    
    console.log('CORS blocked origin:', origin);
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint (add this early!)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running', timestamp: new Date().toISOString() });
});

// API Routes FIRST (before static file serving)
const authRoutes = require('./routes/authRoutes');
const problemRoutes = require('./routes/problemRoutes');
const progressRoutes = require('./routes/progressRoutes');
const streakRoutes = require('./routes/streakRoutes');
const noteRoutes = require('./routes/noteRoutes');
const planRoutes = require('./routes/planRoutes');
const groupRoutes = require('./routes/groupRoutes');
const badgeRoutes = require('./routes/badgeRoutes');
const conceptRoutes = require('./routes/conceptRoutes');
const dailyChallengeRoutes = require('./routes/dailyChallengeRoutes');
const cardRoutes = require('./routes/cardRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/problems', problemRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/streaks', streakRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/plans', planRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/badges', badgeRoutes);
app.use('/api/concepts', conceptRoutes);
app.use('/api/daily', dailyChallengeRoutes);
app.use('/api/users', cardRoutes);

// Return JSON 404 for unknown API routes before any SPA fallback
app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
});

// Serve React Frontend in Production when a built client exists
const clientPath = path.join(__dirname, '../../client/dist');
const clientIndexPath = path.join(clientPath, 'index.html');
if (process.env.NODE_ENV === 'production' && fs.existsSync(clientIndexPath)) {
  app.use(express.static(clientPath));

  app.get('*', (req, res) => {
    res.sendFile(clientIndexPath);
  });
} else {
  app.get('/', (req, res) => {
    res.json({
      success: true,
      message: 'DSA Master API is running!',
      endpoints: {
        auth: '/api/auth/login, /api/auth/register',
        health: '/api/health'
      }
    });
  });
}

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.path} not found`
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

module.exports = app;
