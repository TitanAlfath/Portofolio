import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import publicRoutes from './routes/public.routes.js';
import adminRoutes from './routes/admin.routes.js';
import { globalLimiter } from './middleware/rateLimiter.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middleware: Helmet with strict Content-Security-Policy & HSTS
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        imgSrc: ["'self'", "data:", "https://images.unsplash.com", "https://*.googleusercontent.com", "https://firebasestorage.googleapis.com"],
        connectSrc: ["'self'", "https://*.firebaseio.com", "https://*.googleapis.com"],
      },
    },
    crossOriginEmbedderPolicy: false,
  })
);

// CORS Allowlist
const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim())
  : ['http://localhost:5173', 'http://127.0.0.1:5173'];

app.use(
  cors({
    origin: (origin, callback) => {
      // allow requests with no origin (like mobile apps, curl, server-to-server)
      if (!origin || allowedOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
        callback(null, true);
      } else {
        callback(new Error(`CORS blocked for origin: ${origin}`));
      }
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    credentials: true,
  })
);

// Body Parsing with safe limit to support PNG images & large payloads
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Global Rate Limiter
app.use('/api/', globalLimiter);

// Health check endpoint
app.get('/api/v1/health', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Titan Alfatah Portfolio Platform API',
    version: '1.0.0',
  });
});

// Mount Routes
app.use('/api/v1', publicRoutes);
app.use('/api/v1/admin', adminRoutes);

// Centralized Secure Error Handler
app.use(errorHandler);

// Only listen when running directly (not during test suite execution or in Vercel Serverless Function export mode)
if (process.env.NODE_ENV !== 'test' && !process.env.VERCEL && !process.env.NODE_TEST_CONTEXT) {
  app.listen(PORT, () => {
    console.log(`🚀 Titan Alfatah Portfolio Backend listening on port ${PORT}`);
    console.log(`🛡️  Security headers active with Helmet & Rate Limiter`);
  });
}

export default app;
