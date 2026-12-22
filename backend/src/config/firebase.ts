import admin from 'firebase-admin';
import path from 'path';
import fs from 'fs';

let isInitialized = false;

export function initializeFirebaseAdmin(): { db: FirebaseFirestore.Firestore | null; auth: admin.auth.Auth | null; storage: admin.storage.Storage | null } {
  if (process.env.NODE_ENV === 'test' || process.env.NODE_TEST_CONTEXT) {
    return { db: null, auth: null, storage: null };
  }

  if (isInitialized && admin.apps.length > 0) {
    return {
      db: admin.firestore(),
      auth: admin.auth(),
      storage: admin.storage(),
    };
  }

  try {
    // 1. Cek apakah ada stringified Service Account Key di env (Vercel Production)
    if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
      const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        storageBucket: process.env.FIREBASE_STORAGE_BUCKET || `${serviceAccount.project_id}.appspot.com`,
      });
      isInitialized = true;
      console.log('✅ Firebase Admin initialized from FIREBASE_SERVICE_ACCOUNT_KEY');
      return {
        db: admin.firestore(),
        auth: admin.auth(),
        storage: admin.storage(),
      };
    }

    // 2. Cek apakah ada path file json lokal (Local Development)
    const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || path.resolve(process.cwd(), 'serviceAccountKey.json');
    if (fs.existsSync(serviceAccountPath)) {
      const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        storageBucket: process.env.FIREBASE_STORAGE_BUCKET || `${serviceAccount.project_id}.appspot.com`,
      });
      isInitialized = true;
      console.log(`✅ Firebase Admin initialized from file: ${serviceAccountPath}`);
      return {
        db: admin.firestore(),
        auth: admin.auth(),
        storage: admin.storage(),
      };
    }

    // 3. Fallback: Google Application Default Credentials
    if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
      admin.initializeApp({
        credential: admin.credential.applicationDefault(),
      });
      isInitialized = true;
      console.log('✅ Firebase Admin initialized from GOOGLE_APPLICATION_CREDENTIALS');
      return {
        db: admin.firestore(),
        auth: admin.auth(),
        storage: admin.storage(),
      };
    }

    console.warn('⚠️ No Firebase Admin credentials found. Server running in disconnected/mock memory mode.');
    return { db: null, auth: null, storage: null };
  } catch (error) {
    console.error('❌ Failed to initialize Firebase Admin SDK:', error);
    return { db: null, auth: null, storage: null };
  }
}

export const firebaseAdmin = initializeFirebaseAdmin();
