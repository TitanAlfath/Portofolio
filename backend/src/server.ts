import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import publicRoutes from './routes/public.routes.js';
import adminRoutes from './routes/admin.routes.js';
import { firebaseAdmin } from './config/firebase.js';
import { globalLimiter } from './middleware/rateLimiter.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Trust reverse proxy (Vercel / Nginx) for accurate IP rate-limiting
app.set('trust proxy', 1);

// Security Middleware: Helmet with strict Content-Security-Policy & HSTS
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        imgSrc: ["'self'", "data:", "blob:", "https:"],
        connectSrc: [
          "'self'",
          "https://*.firebaseio.com",
          "https://*.googleapis.com",
          "https://identitytoolkit.googleapis.com",
          "https://securetoken.googleapis.com",
        ],
      },
    },
    crossOriginEmbedderPolicy: false,
  })
);

// CORS Allowlist
const envOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim()).filter(Boolean)
  : ['http://localhost:5173', 'http://127.0.0.1:5173'];

const dynamicOrigins = [
  process.env.FRONTEND_URL,
  process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '',
  process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '',
].filter(Boolean) as string[];

const allowedOrigins = Array.from(new Set([...envOrigins, ...dynamicOrigins]));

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
    storageMode: firebaseAdmin.db ? 'firestore' : 'local-fallback',
  });
});

// Mount Routes
app.use('/api/v1', publicRoutes);
app.use('/api/v1/admin', adminRoutes);

// Serve built frontend static bundle when running outside Vercel serverless mode
if (!process.env.VERCEL && process.env.NODE_ENV !== 'test' && !process.env.NODE_TEST_CONTEXT) {
  const candidateDistPaths = [
    path.resolve(process.cwd(), '../frontend/dist'),
    path.resolve(process.cwd(), 'frontend/dist'),
    typeof __dirname !== 'undefined' ? path.resolve(__dirname, '../../../frontend/dist') : '',
    typeof __dirname !== 'undefined' ? path.resolve(__dirname, '../../frontend/dist') : '',
  ].filter(Boolean);
  const frontendDist = candidateDistPaths.find((p) => fs.existsSync(path.join(p, 'index.html')));
  if (frontendDist) {
    app.use(express.static(frontendDist));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) return next();
      res.sendFile(path.join(frontendDist, 'index.html'));
    });
  }
}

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
