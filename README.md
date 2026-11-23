# TITAN ALFATAH — PROFESSIONAL DIGITAL IDENTITY PLATFORM & CMS

[![Architecture: Monorepo](https://img.shields.io/badge/Architecture-Clean%20Monorepo-0284C7.svg)](#)
[![Frontend: React + Vite + TS](https://img.shields.io/badge/Frontend-React%2018%20%2B%20TypeScript%20%2B%20Vite-61DAFB.svg)](#)
[![Styling: Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS%20(Editorial%20Minimalist)-38BDF8.svg)](#)
[![Backend: Node + Express + TS](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express%20%2B%20TypeScript-339933.svg)](#)
[![Database: Firebase Firestore](https://img.shields.io/badge/Database-Cloud%20Firestore-FFCA28.svg)](#)
[![Auth: Firebase Authentication](https://img.shields.io/badge/Auth-Firebase%20Auth%20%2B%20RBAC-FF6F00.svg)](#)
[![Security: OWASP Hardened](https://img.shields.io/badge/Security-Helmet%20%2B%20Zod%20%2B%20RateLimit-emerald.svg)](#)

---

## 1. Ikhtisar Platform (Overview)

Platform **Titan Alfatah** adalah pusat identitas digital (Digital Identity Hub) dan sistem CMS arsitektural yang dirancang untuk menampilkan:
- **Profil & Rekam Jejak Akademik:** Riwayat pendidikan di Institut Teknologi Sepuluh Nopember (ITS), spesialisasi teknis, dan bidang riset.
- **Katalog Proyek & Studi Kasus Rekayasa:** Permasalahan (*problem statement*), rancangan arsitektur teknis (*solution overview*), visual diagram, tautan demo live, dan repositori GitHub.
- **Jejak Karir & Kepemimpinan:** Pengalaman profesional, kepemimpinan organisasi, kepanitiaan nasional, dan timeline interaktif.
- **Sertifikasi & Rekognisi:** Sertifikasi internasional terverifikasi (AWS, Google Cloud) dan penghargaan kompetisi/hackathon nasional.
- **Jurnal & Refleksi Rekayasa (Blog CMS):** Artikel pemikiran sistem terdistribusi, *clean architecture*, dan budaya engineering dengan Markdown reader.
- **Galeri Dokumentasi Lapangan:** Foto kegiatan konferensi, lab, dan hackathon dengan filter kategori.
- **Portal Kontak & Inisiasi Kolaborasi:** Formulir kontak terlindungi rate-limiting dengan pencatatan inquiry langsung.
- **Admin Dashboard & CMS Terintegrasi (`/admin`):** Antarmuka terproteksi Firebase Authentication untuk operasi CRUD penuh (Create, Read, Update, Delete), pengelolaan draft/publish, manajemen pesan, dan pengaturan profil secara live tanpa perlu deployment ulang.

---

## 2. Struktur Monorepo

```
portfolio/
├── frontend/                     # React.js + TypeScript + Vite + Tailwind CSS
│   ├── public/                   # Favicon, robots.txt, sitemap.xml
│   ├── src/
│   │   ├── components/common/    # Navbar, Footer, SectionHeading, Badge, Skeleton
│   │   ├── hooks/                # useAuth, useTheme
│   │   ├── layouts/              # PublicLayout, AdminLayout
│   │   ├── pages/                # Home, About, Projects, Experience, Achievements, Journal, Gallery, Contact
│   │   │   └── admin/            # Dashboard, Projects, Articles, Messages, Settings, etc.
│   │   ├── services/             # API client, Firebase Client SDK
│   │   ├── styles/               # Tailwind & custom tokens
│   │   ├── types/                # Domain models
│   │   ├── App.tsx               # Client-side router
│   │   └── main.tsx              # DOM mounting point
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── backend/                      # Node.js + Express.js + TypeScript
│   ├── src/
│   │   ├── config/               # Firebase Admin SDK & Environment
│   │   ├── controllers/          # PublicController, AdminController
│   │   ├── middleware/           # auth, rateLimiter, errorHandler
│   │   ├── routes/               # public.routes, admin.routes
│   │   ├── scripts/              # create-admin.ts, seed.ts
│   │   ├── services/             # firestore.service.ts
│   │   ├── validators/           # schemas.ts (Zod)
│   │   └── server.ts             # Express entrypoint
│   ├── test/                     # Unit & Integration test suite
│   ├── package.json
│   └── tsconfig.json
│
├── firebase/                     # Firebase Infrastructure as Code
│   ├── firestore.rules           # Production Deny-by-default security rules
│   ├── firestore.indexes.json    # Composite indexes for querying
│   └── storage.rules             # File validation & upload size rules
│
├── api/                          # Vercel Serverless Function adapter
│   └── index.ts
│
├── docs/                         # Dokumen Arsitektur & Spesifikasi
│   ├── architecture.md
│   ├── design-system.md
│   ├── database-schema.md
│   ├── security-model.md
│   └── api-specification.md
│
├── .env.example                  # Template konfigurasi environment
├── vercel.json                   # Konfigurasi deployment hosting Vercel
├── package.json                  # Root monorepo scripts
└── README.md
```

---

## 3. Panduan Instalasi & Menjalankan Local Development

### Prasyarat
- Node.js versi 18.x atau 20.x ke atas.
- npm versi 9.x ke atas.

### Langkah 1: Kloning & Pemasangan Dependensi
```bash
# Pemasangan dependensi backend
cd backend
npm install

# Pemasangan dependensi frontend
cd ../frontend
npm install
```

### Langkah 2: Konfigurasi Environment Variables
Salin file `.env.example` menjadi `.env` di folder `backend` dan `frontend`:

**Untuk `frontend/.env`:**
```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

**Untuk `backend/.env`:**
```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
CORS_ORIGIN=http://localhost:5173
FIREBASE_SERVICE_ACCOUNT_PATH=./serviceAccountKey.json
```

*(Catatan: Jika berjalan di local development tanpa Firebase credentials, server otomatis menggunakan secure in-memory resilient fallback dengan dataset otentik Titan Alfatah sehingga seluruh halaman dan API dapat langsung diuji tanpa crash).*

### Langkah 3: Menjalankan Test Suite
```bash
npm run test
```
*Hasil: 10 test lulus (Zod validations, input sanitization, public endpoints, RBAC security, token guard).*

### Langkah 4: Menjalankan Server Lokal
```bash
# Terminal 1: Jalankan Backend API (port 5000)
npm run dev:backend

# Terminal 2: Jalankan Frontend Vite (port 5173)
npm run dev
```
Buka browser pada: `http://localhost:5173`

---

## 4. Keamanan & Provisioning Akun Admin

Mengikuti prinsip **OWASP** dan **Least Privilege**:
1. Tidak ada endpoint registrasi publik untuk akun admin.
2. Pembuatan akun admin dilakukan melalui CLI script provisioning aman:
```bash
cd backend
npm run create-admin -- --email=admin@titanalfatah.com --password=SandiSuperKuat123! --name="Titan Alfatah"
```
Script tersebut akan:
- Mendaftarkan user ke Firebase Authentication.
- Menetapkan Custom Claim `{ role: 'admin' }`.
- Membuat record dokumen admin di Firestore collection `users/{uid}`.

### Mode Demonstrasi Pengujian Offline
Jika Firebase client SDK belum dihubungkan ke project nyata di environment lokal:
- Email demo: `admin@titanalfatah.com`
- Password demo: `TitanAdmin2024!`
- Token dev bypass: `dev-admin-bypass-token`

---

## 5. Deployment ke Vercel & Domain Kustom

Platform ini siap di-deploy ke Vercel dengan satu repositori monorepo terpadu:

1. **Push ke GitHub:**
   ```bash
   git add .
   git commit -m "feat: complete Titan Alfatah Digital Identity Platform"
   git push origin main
   ```
2. **Import ke Vercel:**
   - Masuk ke dashboard [Vercel](https://vercel.com).
   - Klik **Add New Project** → pilih repositori GitHub Anda.
   - Build Settings:
     - Framework Preset: **Vite**
     - Build Command: `npm run build`
     - Output Directory: `frontend/dist`
3. **Environment Variables di Vercel:**
   - `FIREBASE_SERVICE_ACCOUNT_KEY`: Paste isi string JSON service account Firebase Anda.
   - `VITE_API_BASE_URL`: `/api/v1`
   - `VITE_FIREBASE_API_KEY`: API Key Firebase project Anda.
   - `VITE_FIREBASE_AUTH_DOMAIN`: `your-app.firebaseapp.com`
   - `VITE_FIREBASE_PROJECT_ID`: `your-project-id`
   - `VITE_FIREBASE_STORAGE_BUCKET`: `your-app.appspot.com`
4. **Konfigurasi Domain Pribadi:**
   - Di dashboard Vercel, masuk ke **Settings** → **Domains**.
   - Tambahkan domain kustom Anda (misal `titanalfatah.com` dan `www.titanalfatah.com`).
   - Atur DNS Record (A Record ke `76.76.21.21` atau CNAME ke `cname.vercel-dns.com`).
   - Sertifikat SSL otomatis diterbitkan oleh Vercel dalam beberapa menit.

---

## 6. Audit & Checklist Kepatuhan Kebutuhan

| Modul / Persyaratan | Status | Catatan Implementasi |
|---|---|---|
| Frontend React + TypeScript + Vite | ✅ Selesai | Type-safe, modular, bundle teroptimasi |
| Styling Tailwind CSS Editorial | ✅ Selesai | Monokromatik hitam/putih/abu-abu, aksen biru terbatas |
| Backend Node.js + Express + TypeScript | ✅ Selesai | Clean architecture (Routes, Controllers, Services, Middleware) |
| Firebase Cloud Firestore & Storage Rules | ✅ Selesai | Deny-by-default rules di folder `firebase/` |
| Verifikasi Token Firebase ID Token | ✅ Selesai | Middleware `requireAuth` & `requireAdmin` |
| Rate Limiting & Helmet Security Headers | ✅ Selesai | Proteksi brute force, DoS, dan XSS |
| Validasi Input Zod | ✅ Selesai | Skema komprehensif untuk setiap entitas |
| Admin Dashboard CMS Terpisah | ✅ Selesai | Terproteksi di `/admin`, fitur CRUD lengkap untuk 9 koleksi |
| SEO & Aksesibilitas | ✅ Selesai | Semantic HTML, Open Graph, robots.txt, sitemap.xml |
| Test Suite Terverifikasi | ✅ Selesai | 10/10 test unit & integrasi lulus |
