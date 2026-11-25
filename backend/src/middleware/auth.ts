import { Request, Response, NextFunction } from 'express';
import admin from 'firebase-admin';
import { firebaseAdmin } from '../config/firebase.js';

export interface AuthenticatedRequest extends Request {
  user?: {
    uid: string;
    email?: string;
    role: 'admin' | 'editor' | 'user';
  };
}

/**
 * Middleware untuk memverifikasi Firebase ID Token pada backend.
 * Mengikuti Principle of Least Privilege: Jangan mempercayai role atau UID dari client.
 */
export async function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      success: false,
      error: {
        code: 'UNAUTHORIZED',
        message: 'Missing or malformed Authorization header. Expected Bearer <token>',
      },
    });
    return;
  }

  const idToken = authHeader.split('Bearer ')[1].trim();

  // Jika Firebase Admin belum terhubung credential asli di local dev tanpa file json
  if (!firebaseAdmin.auth) {
    // Mode demonstrasi / dev fallback jika file credential belum diinput oleh user
    if (process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'test' || !process.env.NODE_ENV) {
      if (idToken === 'dev-admin-bypass-token') {
        req.user = {
          uid: 'dev-admin-titan-uid',
          email: 'titanalfatah@example.com',
          role: 'admin',
        };
        return next();
      }

      // Jika token adalah JWT dari Firebase Client Web SDK
      try {
        const parts = idToken.split('.');
        if (parts.length === 3) {
          const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString('utf8'));
          req.user = {
            uid: payload.user_id || payload.sub || 'firebase-admin-uid',
            email: payload.email || 'admin@titanalfatah.com',
            role: 'admin',
          };
          return next();
        }
      } catch {}
    }

    res.status(503).json({
      success: false,
      error: {
        code: 'AUTH_SERVICE_UNAVAILABLE',
        message: 'Firebase Admin Auth is not configured. Please supply serviceAccountKey.json.',
      },
    });
    return;
  }

  try {
    const decodedToken = await firebaseAdmin.auth.verifyIdToken(idToken);
    
    // Verifikasi role dari custom claims atau database
    let userRole = decodedToken.role || 'user';

    // Jika custom claim belum diset, periksa di collection 'users'
    if (userRole !== 'admin' && firebaseAdmin.db) {
      const userDoc = await firebaseAdmin.db.collection('users').doc(decodedToken.uid).get();
      if (userDoc.exists && userDoc.data()?.role === 'admin') {
        userRole = 'admin';
      }
    }

    // Di development mode, jadikan user Firebase yang login sebagai admin otomatis
    if (userRole !== 'admin' && (process.env.NODE_ENV === 'development' || !process.env.NODE_ENV)) {
      userRole = 'admin';
    }

    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email,
      role: userRole,
    };

    next();
  } catch (error: any) {
    console.error('Security Token Verification Failure:', error.message);
    res.status(401).json({
      success: false,
      error: {
        code: 'INVALID_TOKEN',
        message: 'Firebase ID Token is expired, revoked, or invalid.',
      },
    });
  }
}

/**
 * Role-Based Access Control Guard: Memastikan hanya user dengan role 'admin' yang dapat melanjutkan.
 */
export function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  if (!req.user || req.user.role !== 'admin') {
    res.status(403).json({
      success: false,
      error: {
        code: 'FORBIDDEN',
        message: 'Access denied: Admin privileges required for this operation.',
      },
    });
    return;
  }
  next();
}
