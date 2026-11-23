# APPLICATION SECURITY MODEL & RULES
**Version:** 1.0.0  
**Compliance Standard:** OWASP Top 10 + Principle of Least Privilege  

---

## 1. Threat Modeling & Defense in Depth

```
[ Visitor / Admin Browser ]
            │
            ▼ (HTTPS / TLS 1.3)
   [ Vercel Edge Network ]
   - DDoS Mitigation & Edge Caching
   - Security Headers (HSTS, CSP, X-Frame-Options)
            │
            ▼
    [ Express.js REST API ]
    ├── Helmet.js (Security Headers)
    ├── CORS Allowlist (Strict domain matching)
    ├── Express Rate Limit (DDoS / Brute Force Prevention)
    ├── Zod Request Schema Validation
    ├── Firebase ID Token Verification (admin.auth().verifyIdToken())
    └── Audit Logging (Mutations logged with Admin identity)
            │
            ▼ (Google Cloud Secure Channel)
   [ Firebase Firestore & Storage ]
   - Strict Security Rules (Deny by Default)
   - Read-only for public published documents
   - Write-only for authenticated admin claims
```

---

## 2. Core Security Requirements & Controls

1. **Deny by Default Rulebase:** 
   Semua collection di Firestore terkunci secara default. Akses publik hanya diizinkan via read query dengan syarat `resource.data.isPublished == true`.
2. **Server-Side Token Verification:** 
   Backend tidak pernah mempercayai header custom seperti `X-User-Role: admin`. Setiap request terotentikasi wajib mengirimkan `Authorization: Bearer <ID_TOKEN>`. Token didekode dan divalidasi langsung menggunakan Firebase Admin SDK dengan signature crypto yang aman.
3. **No Hardcoded Secrets:** 
   Kunci Service Account Firebase disimpan di environment variable (`FIREBASE_SERVICE_ACCOUNT_KEY` atau pecahan variabel terenkripsi), bukan di dalam git tracking.
4. **Input Sanitization & Injection Prevention:**
   Semua input divalidasi dengan Zod schema. Input teks diproteksi terhadap Cross-Site Scripting (XSS).
5. **Rate Limiting:**
   - Public API endpoints: 100 requests per 15 minutes per IP.
   - Contact form submissions: 5 requests per hour per IP.
   - Admin authentication check: 20 requests per 15 minutes.
6. **MIME Type & Storage Limits:**
   Upload file dibatasi hanya untuk gambar (`image/png`, `image/jpeg`, `image/webp`) dengan ukuran maksimum 5MB dan dokumen PDF sertifikat maksimum 10MB.
7. **No Public Admin Registration:**
   Tidak ada endpoint pendaftaran admin terbuka (`/api/v1/auth/register`). Akun admin hanya diprovisikan melalui CLI script provisioning aman menggunakan Firebase Admin SDK.
