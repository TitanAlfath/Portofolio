# FIRESTORE DATABASE SCHEMA & INDEXES SPECIFICATION
**Version:** 1.0.0  
**Database:** Google Cloud Firestore (Native Mode)  

---

## 1. Collections Architecture

### 1.1 `users`
Menyimpan data identitas admin terverifikasi.
```typescript
interface UserDocument {
  uid: string;                    // Firebase Auth UID
  email: string;                  // admin email
  displayName: string;            // "Titan Alfatah"
  role: 'admin' | 'editor';       // Role-based access
  photoURL?: string;
  createdAt: FirebaseFirestore.Timestamp;
  lastLoginAt: FirebaseFirestore.Timestamp;
}
```

### 1.2 `projects`
Showcase proyek perangkat lunak, arsitektur, dan rekayasa.
```typescript
interface ProjectDocument {
  id: string;                     // Auto-generated ID or slug
  title: string;                  // e.g. "Distributed Task Queue Engine"
  slug: string;                   // unique slug for SEO URL
  summary: string;                // 1-2 sentence high-level overview
  problemStatement: string;       // Detailed description of the challenge
  solutionOverview: string;       // Architectural approach and technical solution
  technologies: string[];         // ["TypeScript", "Node.js", "Redis", "Docker"]
  category: 'Full-Stack' | 'Systems & Backend' | 'Mobile' | 'Cloud & DevOps' | 'Research';
  status: 'In Development' | 'Production' | 'Archived';
  isFeatured: boolean;            // Display on homepage
  isPublished: boolean;           // Public visibility toggle
  order: number;                  // Custom display ordering
  thumbnailUrl: string;           // Primary visual preview
  galleryUrls: string[];          // Architectural diagrams, screenshots
  demoUrl?: string;               // Live interactive demo link
  githubUrl?: string;             // Repository source URL
  createdAt: FirebaseFirestore.Timestamp;
  updatedAt: FirebaseFirestore.Timestamp;
}
```

### 1.3 `experiences`
Jejak karir profesional, magang, dan peran teknis.
```typescript
interface ExperienceDocument {
  id: string;
  role: string;                   // e.g. "Lead Software Engineer"
  company: string;                // e.g. "Tech Innovate Labs"
  location: string;               // e.g. "Jakarta, Indonesia / Remote"
  startDate: string;              // "2023-01"
  endDate?: string;               // "2024-06" or null if current
  isCurrent: boolean;
  type: 'Full-time' | 'Contract' | 'Internship' | 'Part-time';
  description: string[];          // Bullet points of accomplishments
  technologies: string[];
  order: number;
  isPublished: boolean;
  createdAt: FirebaseFirestore.Timestamp;
  updatedAt: FirebaseFirestore.Timestamp;
}
```

### 1.4 `organizations`
Pengalaman organisasi, kepanitiaan, dan kepemimpinan.
```typescript
interface OrganizationDocument {
  id: string;
  role: string;                   // e.g. "Head of Technology & Innovation"
  organization: string;           // e.g. "Student Executive Board / Tech Club"
  period: string;                 // e.g. "2023 - 2024"
  type: 'Leadership' | 'Committee' | 'Volunteering';
  description: string[];          // Key impact & initiatives
  highlights?: string;
  order: number;
  isPublished: boolean;
  createdAt: FirebaseFirestore.Timestamp;
  updatedAt: FirebaseFirestore.Timestamp;
}
```

### 1.5 `certificates`
Sertifikasi resmi terverifikasi.
```typescript
interface CertificateDocument {
  id: string;
  title: string;                  // e.g. "AWS Certified Solutions Architect"
  issuer: string;                 // e.g. "Amazon Web Services"
  issueDate: string;              // "2024-03"
  expirationDate?: string;        // "2027-03"
  credentialId?: string;          // Verification credential ID
  credentialUrl?: string;         // Official verification link
  fileUrl?: string;               // Stored PDF or image scan URL
  skills: string[];
  order: number;
  isPublished: boolean;
  createdAt: FirebaseFirestore.Timestamp;
  updatedAt: FirebaseFirestore.Timestamp;
}
```

### 1.6 `achievements`
Penghargaan kompetisi, rekognisi akademik, dan apresiasi.
```typescript
interface AchievementDocument {
  id: string;
  title: string;                  // e.g. "1st Place Winner - National Hackathon"
  event: string;                  // e.g. "National Tech Innovation Summit"
  issuer: string;                 // e.g. "Ministry of Communication & Information"
  date: string;                   // "2023-11"
  category: 'Competition' | 'Academic' | 'Honor' | 'Grant';
  description: string;
  rank?: string;                  // "1st Place", "Finalist", etc.
  mediaUrl?: string;
  order: number;
  isPublished: boolean;
  createdAt: FirebaseFirestore.Timestamp;
  updatedAt: FirebaseFirestore.Timestamp;
}
```

### 1.7 `articles`
Jurnal pemikiran teknis, studi riset, dan arsitektur software.
```typescript
interface ArticleDocument {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;                // Markdown or sanitized HTML
  category: string;               // e.g. "System Design", "Engineering Leadership"
  tags: string[];
  coverImageUrl?: string;
  publishedAt?: FirebaseFirestore.Timestamp;
  isPublished: boolean;
  readTimeMinutes: number;
  viewsCount: number;
  seo: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
  };
  createdAt: FirebaseFirestore.Timestamp;
  updatedAt: FirebaseFirestore.Timestamp;
}
```

### 1.8 `gallery`
Dokumentasi visual kegiatan asli, lab, konferensi, dan workshop.
```typescript
interface GalleryItemDocument {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  category: 'Conference' | 'Field Work' | 'Hackathon' | 'Project Demo' | 'Leadership';
  date: string;                   // "2024-02"
  location?: string;
  isFeatured: boolean;
  isPublished: boolean;
  order: number;
  createdAt: FirebaseFirestore.Timestamp;
  updatedAt: FirebaseFirestore.Timestamp;
}
```

### 1.9 `messages`
Pesan masuk dari formulir kontak publik & inquiry kolaborasi.
```typescript
interface MessageDocument {
  id: string;
  name: string;
  email: string;
  subject: string;
  inquiryType: 'General' | 'Project Collaboration' | 'Consultation' | 'Speaking';
  message: string;
  ipAddress?: string;             // Salted hashed or masked for privacy & rate check
  userAgent?: string;
  isRead: boolean;
  isArchived: boolean;
  createdAt: FirebaseFirestore.Timestamp;
}
```

### 1.10 `settings`
Konfigurasi profil global, bio, SEO master, dan link media sosial.
Doc ID: `global_profile`
```typescript
interface GlobalSettingsDocument {
  fullName: string;               // "Titan Alfatah"
  title: string;                  // "Senior Full-Stack Engineer & Software Architect"
  bioHeadline: string;
  aboutParagraphs: string[];
  education: Array<{
    institution: string;
    degree: string;
    major: string;
    startYear: string;
    endYear: string;
    achievements: string[];
  }>;
  technicalSkills: {
    languages: string[];
    frameworks: string[];
    cloudAndDevOps: string[];
    architectureAndDatabases: string[];
    toolsAndMethods: string[];
  };
  interests: string[];
  socialLinks: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    email?: string;
    resumeUrl?: string;
  };
  maintenanceMode: boolean;
  updatedAt: FirebaseFirestore.Timestamp;
}
```

### 1.11 `audit_logs`
Rekam jejak setiap aksi mutasi admin untuk kepatuhan dan audit keamanan.
```typescript
interface AuditLogDocument {
  id: string;
  adminUid: string;
  adminEmail: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'PUBLISH' | 'UNPUBLISH';
  collection: string;
  documentId: string;
  details?: Record<string, any>;
  timestamp: FirebaseFirestore.Timestamp;
}
```
