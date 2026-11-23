# TITAN ALFATAH - PLATFORM ARCHITECTURE SPECIFICATION
**Version:** 1.0.0  
**Role:** Senior Full-Stack Engineer, UI/UX Designer, Software Architect, Application Security Engineer  

---

## 1. System Overview & Core Objectives

**Titan Alfatah** adalah personal portfolio platform profesional yang dirancang sebagai pusat identitas digital (Digital Identity Hub). Platform ini mengintegrasikan:
- Showcase proyek rekayasa perangkat lunak dengan studi kasus mendalam (problem, solution, architecture, outcome).
- Jejak kepemimpinan, pengalaman organisasi, dan profesional.
- Arsip pencapaian, sertifikasi terverifikasi, dan rekognisi akademik/kompetisi.
- Jurnal pemikiran teknis dan kepemimpinan (Blog / Journal CMS).
- Galeri dokumentasi visual kegiatan nyata dengan kategorisasi editorial.
- Portal kontak langsung & inquiry kolaborasi.
- Admin CMS Dashboard terisolasi dan secured untuk manajemen data tanpa perlu redeployment kode.

---

## 2. Architecture & Monorepo Structure

```
portfolio/
├── frontend/                     # React.js + TypeScript + Vite + Tailwind CSS
│   ├── public/                   # Static assets, robots.txt, sitemap.xml
│   ├── src/
│   │   ├── components/           # UI Reusable components (Header, Footer, Cards, Modal, Skeletons)
│   │   ├── pages/                # Public pages (Home, About, Projects, Experience, Achievements, Journal, Gallery, Contact)
│   │   │   └── admin/            # CMS Dashboard & management modules
│   │   ├── layouts/              # PublicLayout, AdminLayout, AuthLayout
│   │   ├── hooks/                # Custom React hooks (useAuth, useTheme, useFetch, etc.)
│   │   ├── services/             # API client services & Firebase SDK bindings
│   │   ├── types/                # TypeScript interfaces & domain models
│   │   ├── utils/                # Helpers (date formatting, sanitization, image loader)
│   │   └── styles/               # Global CSS, typography, and Tailwind tokens
│   ├── index.html
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── backend/                      # Node.js + Express.js + TypeScript
│   ├── src/
│   │   ├── routes/               # API route definitions
│   │   ├── controllers/          # Request handlers
│   │   ├── services/             # Business logic & Firestore DAO layer
│   │   ├── middleware/           # Auth, RBAC, Rate Limiting, Error handling, Audit Log
│   │   ├── validators/           # Zod schema request validation
│   │   ├── config/               # Firebase Admin SDK, Cors, Helmet, Environment configs
│   │   ├── types/                # Express & domain types
│   │   └── server.ts             # Express application entrypoint
│   ├── tsconfig.json
│   └── package.json
│
├── firebase/                     # Firebase Infrastructure as Code
│   ├── firestore.rules           # Production-ready Deny-by-default rules
│   ├── firestore.indexes.json    # Composite indexes for pagination and filtering
│   └── storage.rules             # File validation rules for images and media
│
├── docs/                         # Architecture, Security, Design System, API specs
│   ├── architecture.md
│   ├── design-system.md
│   ├── database-schema.md
│   ├── security-model.md
│   └── api-specification.md
│
├── .gitignore
├── .env.example                  # Environment configuration template
└── README.md                     # Comprehensive setup and operations guide
```

---

## 3. High-Level Data Flow

1. **Public Read Operations:**
   - Visitor mengakses website frontend.
   - Frontend memanggil Express REST API (`/api/v1/*`) atau membaca snapshot teroptimasi.
   - Backend memvalidasi kueri publik (`isPublished: true`), menerapkan pagination (`cursor/page`), dan mengembalikan response terstruktur.
   - Asset gambar di-load secara lazy dari Firebase Storage CDN atau placeholder visual yang teroptimasi.

2. **Admin Operations & CMS:**
   - Administrator melakukan login menggunakan email & password via Firebase Authentication Client SDK.
   - Frontend memperoleh Firebase ID Token (JWT).
   - Setiap mutasi atau request admin ke `/api/v1/admin/*` menyertakan `Authorization: Bearer <ID_TOKEN>`.
   - Middleware backend memverifikasi keaslian token melalui Firebase Admin SDK (`admin.auth().verifyIdToken()`).
   - Backend memeriksa Custom Claims (`role === 'admin'`) atau collection `users/{uid}` untuk memastikan privilese sebelum mengizinkan aksi.
   - Semua aksi mutasi (Create, Update, Delete) divalidasi dengan Zod dan dicatat ke dalam audit log (`audit_logs` collection).

---

## 4. Technology Stack Justification

| Layer | Technology | Justification |
|---|---|---|
| **Frontend Framework** | React 18 + Vite + TypeScript | Lightning-fast HMR, type safety, modular client-side routing, minimal bundle footprint. |
| **Styling** | Tailwind CSS | Utility-first, konsistensi token desain (spacing, colors, typographic scale), zero runtime CSS overhead. |
| **Animation** | Framer Motion (Restricted) | Transisi halaman halus (micro-interactions), modal transitions, tanpa efek visual berlebihan. |
| **Icons** | Lucide React | Modern, clean, outline iconography yang selaras dengan gaya editorial minimalis. |
| **Backend Runtime** | Node.js + Express.js + TypeScript | Robust REST API architecture, strong middleware pipeline, seamless Firebase Admin SDK integration. |
| **Database** | Firebase Cloud Firestore | NoSQL document database, real-time capability, automatic scaling, sub-second query latency. |
| **Authentication** | Firebase Authentication | Enterprise-grade security, secure password hashing, OAuth/Token lifecycle management. |
| **Storage** | Firebase Cloud Storage | Resilient media asset hosting with granular security rules and CDN distribution. |
| **Deployment Target** | Vercel (Frontend & Serverless Backend) | Global Edge CDN, automated preview builds, zero-maintenance SSL, serverless function adapter. |

---

## 5. Non-Functional Requirements & Performance Budget

- **First Contentful Paint (FCP):** < 1.0s
- **Time to Interactive (TTI):** < 2.0s
- **Lighthouse Performance Score:** >= 95
- **Accessibility Score:** 100 (Semantic HTML, WCAG 2.1 AA compliant contrast, ARIA landmarks, keyboard navigable)
- **Zero Secret Leakage:** Strict separation of client environment variables (`VITE_FIREBASE_*`) and server-side secrets (`FIREBASE_SERVICE_ACCOUNT_KEY`).
