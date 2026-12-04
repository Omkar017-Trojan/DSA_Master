require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint (add this early!)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running', timestamp: new Date().toISOString() });
});

// Root redirect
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

// *** CRITICAL: Serve React Frontend in Production ***
const clientPath = path.join(__dirname, '../../client/dist');
if (process.env.NODE_ENV === 'production') {
  // Serve static React build files
  app.use(express.static(clientPath));
  
  // All unmatched requests serve index.html (for React Router)
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientPath, 'index.html'));
  });
}

// 404 handler (only reached in non-production or if files missing)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.path} not found`,
    note: 'Check if NODE_ENV is set to production for React frontend'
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
