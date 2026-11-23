/**
 * SECURE ADMIN PROVISIONING SCRIPT
 * Run via: npm run create-admin -- --email=admin@titanalfatah.com --password=SecurePassword123!
 * Atau: node dist/scripts/create-admin.js
 */
import admin from 'firebase-admin';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

dotenv.config();

async function main() {
  const args = process.argv.slice(2);
  let email = '';
  let password = '';
  let displayName = 'Titan Alfatah';

  for (const arg of args) {
    if (arg.startsWith('--email=')) email = arg.split('=')[1];
    if (arg.startsWith('--password=')) password = arg.split('=')[1];
    if (arg.startsWith('--name=')) displayName = arg.split('=')[1];
  }

  if (!email || !password) {
    console.error('❌ Error: Both --email and --password are required.');
    console.log('Usage: npm run create-admin -- --email=admin@titanalfatah.com --password=YourSecurePassword123!');
    process.exit(1);
  }

  if (password.length < 8) {
    console.error('❌ Error: Password must be at least 8 characters long.');
    process.exit(1);
  }

  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || path.resolve(process.cwd(), 'serviceAccountKey.json');
  if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
    admin.initializeApp({
      credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)),
    });
  } else if (fs.existsSync(serviceAccountPath)) {
    admin.initializeApp({
      credential: admin.credential.cert(JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'))),
    });
  } else {
    console.error('❌ Error: Firebase Admin Service Account Key is required to provision admin.');
    console.error(`Missing file: ${serviceAccountPath}`);
    process.exit(1);
  }

  const auth = admin.auth();
  const db = admin.firestore();

  try {
    let userRecord: admin.auth.UserRecord;

    try {
      userRecord = await auth.getUserByEmail(email);
      console.log(`ℹ️ Existing user found with UID: ${userRecord.uid}`);
      await auth.updateUser(userRecord.uid, { password, displayName });
    } catch {
      userRecord = await auth.createUser({
        email,
        password,
        displayName,
        emailVerified: true,
      });
      console.log(`✅ Created new Firebase user with UID: ${userRecord.uid}`);
    }

    // Assign custom claim 'role: admin'
    await auth.setCustomUserClaims(userRecord.uid, { role: 'admin' });
    console.log(`🔒 Custom Claim { role: 'admin' } granted to UID: ${userRecord.uid}`);

    // Create / Update Firestore 'users' collection document
    await db.collection('users').doc(userRecord.uid).set(
      {
        uid: userRecord.uid,
        email: userRecord.email,
        displayName,
        role: 'admin',
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        lastLoginAt: admin.firestore.FieldValue.serverTimestamp(),
      },
      { merge: true }
    );

    console.log(`✅ Admin profile document created in Firestore 'users/${userRecord.uid}'`);
    console.log('🎉 Admin provisioning completed securely.');
    process.exit(0);
  } catch (error: any) {
    console.error('❌ Failed to provision admin:', error.message);
    process.exit(1);
  }
}

main();
