import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { connectDB } from './config/database.js';
import config from './config/config.js';
import authRoutes from './routes/authRoutes.js';
import universityRoutes from './routes/universityRoutes.js';
import careerRoutes from './routes/careerRoutes.js';
import studentRoutes from './routes/studentRoutes.js';
import cvRoutes from './routes/cvRoutes.js';
import mentorshipRoutes from './routes/mentorshipRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import ruleRecommendationRoutes from './routes/ruleRecommendationRoutes.js';
import { authenticate } from './middleware/auth.js';

const app = express();

// ============================================
// Middleware
// ============================================

// Security
app.use(helmet());

// CORS
app.use(
  cors({
    origin: config.corsOrigins,
    credentials: true,
    optionsSuccessStatus: 200,
  })
);

// Logging
app.use(morgan('combined'));

// Body Parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// ============================================
// Health Check
// ============================================

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    environment: config.env,
  });
});

// ============================================
// API Routes
// ============================================

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/universities', universityRoutes);
app.use('/api/v1/careers', careerRoutes);
app.use('/api/v1/student', studentRoutes);
app.use('/api/v1/cv', cvRoutes);
app.use('/api/v1/mentorship', mentorshipRoutes);
app.use('/api/v1/chat', chatRoutes);
// Rule-based recommendation system (no AI)
app.use('/api/v1/rule-recommendations', ruleRecommendationRoutes);

// Protected route example
app.get('/api/v1/protected', authenticate, (req, res) => {
  res.json({
    success: true,
    message: 'This is a protected route',
    user: req.user,
  });
});

// ============================================
// 404 Handler
// ============================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.path,
  });
});

// ============================================
// Global Error Handler
// ============================================

app.use((err, req, res, next) => {
  console.error('Error:', err);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    message,
    ...(config.env === 'development' && { stack: err.stack }),
  });
});

// ============================================
// Start Server
// ============================================

const startServer = async () => {
  try {
    // Connect to database
    await connectDB();

    // Start listening
    const server = app.listen(config.port, () => {
      console.log(`
╔════════════════════════════════════════╗
║   University Finder Backend Server     ║
║   ✅ Server running on port ${config.port}      ║
║   Environment: ${config.env.toUpperCase().padEnd(23)}║
╚════════════════════════════════════════╝
      `);
    });

    // Handle server errors
    server.on('error', (error) => {
      console.error('Server error:', error);
      process.exit(1);
    });

    // Handle process errors
    process.on('unhandledRejection', (error) => {
      console.error('Unhandled rejection:', error);
    });

    process.on('uncaughtException', (error) => {
      console.error('Uncaught exception:', error);
      process.exit(1);
    });

  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Start server
startServer();

export default app;
