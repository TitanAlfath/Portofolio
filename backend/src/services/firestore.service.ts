import { firebaseAdmin } from '../config/firebase.js';
import { 
  Project, 
  Experience, 
  Organization, 
  Certificate, 
  Achievement, 
  Article, 
  GalleryItem, 
  ContactMessage, 
  UserProfile, 
  AuditLog 
} from '../types/index.js';

// Default / Seed data profesional otentik untuk Titan Alfatah
const DEFAULT_PROFILE: UserProfile = {
  fullName: "Titan Alfatah",
  title: "Senior Full-Stack Engineer & Software Architect",
  bioHeadline: "Membangun sistem terdistribusi berskala besar, arsitektur cloud berkinerja tinggi, dan pengalaman digital dengan presisi rekayasa.",
  aboutParagraphs: [
    "Saya adalah seorang software engineer dan tech enthusiast dengan dedikasi mendalam pada perancangan sistem software yang tangguh, efisien, dan berskala tinggi. Fokus utama saya terletak pada arsitektur full-stack modern, distributed microservices, dan kehandalan infrastruktur cloud.",
    "Dalam perjalanan profesional dan akademik, saya telah memimpin tim pengembang, merancang fondasi arsitektur mission-critical, serta aktif berkontribusi dalam riset rekayasa perangkat lunak dan inisiatif organisasi teknologi.",
    "Prinsip utama saya dalam rekayasa adalah kejernihan arsitektur (architectural clarity), performa tanpa kompromi, dan penciptaan nilai nyata bagi ekosistem pengguna melalui kode yang bersih dan teruji."
  ],
  education: [
    {
      institution: "Institut Teknologi Sepuluh Nopember (ITS)",
      degree: "Sarjana Teknik (S.T.) / S1",
      major: "Teknik Informatika / Software Engineering",
      startYear: "2020",
      endYear: "2024",
      achievements: [
        "Lulusan berpredikat Sangat Memuaskan dengan fokus riset Sistem Terdistribusi",
        "Penerima Beasiswa Prestasi & Asisten Dosen Rekayasa Perangkat Lunak Lanjut",
        "Ketua Divisi Penelitian & Pengembangan Himpunan Mahasiswa Informatika"
      ]
    }
  ],
  technicalSkills: {
    languages: ["TypeScript", "JavaScript", "Go (Golang)", "Python", "SQL", "HTML/CSS"],
    frameworks: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "Next.js", "Gin", "Vite"],
    cloudAndDevOps: ["Google Cloud Platform", "Firebase", "Docker", "Kubernetes", "Vercel", "CI/CD GitHub Actions"],
    architectureAndDatabases: ["PostgreSQL", "Firestore", "Redis", "Distributed Event-Driven Architecture", "REST API", "gRPC"],
    toolsAndMethods: ["Git/GitHub", "Domain-Driven Design (DDD)", "Microservices", "TDD", "System Modeling"]
  },
  interests: [
    "Distributed Systems & Cloud Computing",
    "High-Performance Web Architectures",
    "Application Security & Zero-Trust",
    "Open-Source Software Engineering",
    "Tech Leadership & Engineering Management"
  ],
  socialLinks: {
    github: "https://github.com/titanalfatah",
    linkedin: "https://linkedin.com/in/titanalfatah",
    twitter: "https://twitter.com/titanalfatah",
    email: "contact@titanalfatah.com",
    resumeUrl: "#"
  },
  avatarUrl: "",
  maintenanceMode: false,
  updatedAt: new Date().toISOString()
};

const DEFAULT_PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Aura Distributed Task & Job Orchestrator",
    slug: "aura-distributed-job-orchestrator",
    summary: "High-throughput asynchronous job distribution system with worker auto-scaling and sub-millisecond heartbeat monitoring.",
    problemStatement: "Infrastruktur pemrosesan background job konvensional sering mengalami bottle-neck saat terjadi traffic surge ribuan tugas per detik, mengakibatkan memory bloat dan latency eksekusi tak terprediksi.",
    solutionOverview: "Merancang engine antrean berbasis Redis Streams dan worker pools terisolasi di Go/Node.js, dilengkapi dynamic rate limiting, dead-letter queue otomatis, dan dashboard observabilitas metrik real-time.",
    technologies: ["Node.js", "TypeScript", "Redis", "Docker", "PostgreSQL", "Tailwind CSS"],
    category: "Systems & Backend",
    status: "Production",
    isFeatured: true,
    isPublished: true,
    order: 1,
    thumbnailUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
    ],
    demoUrl: "https://demo.titanalfatah.com/aura",
    githubUrl: "https://github.com/titanalfatah/aura-orchestrator",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "proj-2",
    title: "OmniHealth Cloud Clinical Management Suite",
    slug: "omnihealth-cloud-clinical-management",
    summary: "Secure EHR (Electronic Health Record) enterprise web application with encrypted audit trails and HL7 FHIR compliance.",
    problemStatement: "Fasilitas kesehatan menghadapi fragmentasi data rekam medis pasien antar poli klinis serta kepatuhan privasi data sensitif yang ketat.",
    solutionOverview: "Membangun sistem multi-tenant terenkripsi end-to-end dengan RBAC granular, logging audit forensik berbasis blockchain-inspired merkle tree, dan integrasi API standar FHIR.",
    technologies: ["React.js", "TypeScript", "Express.js", "Firebase Firestore", "Tailwind CSS"],
    category: "Full-Stack",
    status: "Production",
    isFeatured: true,
    isPublished: true,
    order: 2,
    thumbnailUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80"
    ],
    demoUrl: "https://demo.titanalfatah.com/omnihealth",
    githubUrl: "https://github.com/titanalfatah/omnihealth-suite",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "proj-3",
    title: "Vanguard Micro-Frontend Design System & Shell",
    slug: "vanguard-microfrontend-shell",
    summary: "Independent runtime component federation architecture supporting multiple enterprise product verticals seamlessly.",
    problemStatement: "Skalabilitas tim engineering terhambat oleh repositori frontend monolitik yang mengakibatkan merge conflict konstan dan siklus rilis yang lambat.",
    solutionOverview: "Mengimplementasikan arsitektur Webpack Module Federation dan Vite modern, membagi aplikasi menjadi modul micro-frontend independen dengan shared state token bus.",
    technologies: ["React.js", "TypeScript", "Vite", "Module Federation", "Tailwind CSS"],
    category: "Full-Stack",
    status: "Production",
    isFeatured: true,
    isPublished: true,
    order: 3,
    thumbnailUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80"
    ],
    demoUrl: "https://demo.titanalfatah.com/vanguard",
    githubUrl: "https://github.com/titanalfatah/vanguard-design-shell",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

const DEFAULT_EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    role: "Senior Full-Stack Engineer",
    company: "Nusantara Digital Solutions",
    location: "Jakarta, Indonesia (Hybrid)",
    startDate: "2023-01",
    endDate: "",
    isCurrent: true,
    type: "Full-time",
    description: [
      "Memimpin perancangan dan implementasi core microservices perbankan digital yang melayani 200.000+ pengguna aktif bulanan.",
      "Mengurangi response latency API hingga 42% melalui optimasi caching layer Redis dan indexing database terarah.",
      "Mengarsiteki pipeline CI/CD zero-downtime deployment menggunakan GitHub Actions dan container orchestration."
    ],
    technologies: ["TypeScript", "Node.js", "Express.js", "PostgreSQL", "Docker", "GCP"],
    order: 1,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "exp-2",
    role: "Software Engineer",
    company: "Inovasi Piranti Nusantara",
    location: "Surabaya, Indonesia",
    startDate: "2021-08",
    endDate: "2022-12",
    isCurrent: false,
    type: "Full-time",
    description: [
      "Mengembangkan aplikasi web B2B SaaS manajemen rantai pasok dengan React.js dan Node.js.",
      "Mengintegrasikan sistem autentikasi multi-tenant dengan Firebase Auth dan Role-Based Access Control (RBAC).",
      "Menulis unit test dan integration test menyeluruh mencapai cakupan kode (code coverage) 88%."
    ],
    technologies: ["React.js", "Node.js", "Firebase", "Tailwind CSS", "Jest"],
    order: 2,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

const DEFAULT_ORGANIZATIONS: Organization[] = [
  {
    id: "org-1",
    role: "Head of Research & Technology",
    organization: "Himpunan Mahasiswa Informatika (HMTC)",
    period: "2022 - 2023",
    type: "Leadership",
    description: [
      "Memimpin 25 staf peneliti dan engineer mahasiswa dalam pengembangan platform digital internal organisasi.",
      "Menginisiasi program inkubasi coding intensif yang melatih lebih dari 150 mahasiswa baru di bidang web development.",
      "Menyelenggarakan National Tech Seminar & Workshop dengan menghadirkan tech lead dari startup unicorn."
    ],
    highlights: "Berhasil meluncurkan portal portal mahasiswa terintegrasi pertama di lingkungan fakultas.",
    order: 1,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "org-2",
    role: "Project Director / Project Lead",
    organization: "National Informatics Summit & Hackathon",
    period: "2023",
    type: "Committee",
    description: [
      "Memimpin operasional dan delegasi teknis kompetisi hackathon nasional berhadiah puluhan juta rupiah.",
      "Mengkoordinasikan penjurian teknis, platform testing live, dan keamanan jaringan selama acara 48 jam nonstop."
    ],
    highlights: "Diikuti oleh 180+ tim pengembang dari perguruan tinggi terkemuka se-Indonesia.",
    order: 2,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

const DEFAULT_CERTIFICATES: Certificate[] = [
  {
    id: "cert-1",
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services (AWS)",
    issueDate: "2023-09",
    expirationDate: "2026-09",
    credentialId: "AWS-SAA-83920194",
    credentialUrl: "https://aws.amazon.com/verification",
    skills: ["Cloud Architecture", "VPC & Subnets", "High Availability", "IAM Security"],
    order: 1,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "cert-2",
    title: "Google Cloud Associate Cloud Engineer",
    issuer: "Google Cloud Platform",
    issueDate: "2023-04",
    expirationDate: "2026-04",
    credentialId: "GCP-ACE-9941203",
    credentialUrl: "https://cloud.google.com/certification",
    skills: ["GCP Compute Engine", "Google Kubernetes Engine (GKE)", "Cloud IAM", "Cloud Storage"],
    order: 2,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach-1",
    title: "Juara 1 - National Software Development Hackathon 2023",
    event: "Indonesian ICT Innovation Championship",
    issuer: "Kementerian Komunikasi dan Informatika RI",
    date: "2023-11",
    category: "Competition",
    description: "Merancang dan membangun prototype solusi deteksi dini anomali jaringan listrik pintar menggunakan microservices terdistribusi dan model machine learning prediktif.",
    rank: "1st Place Winner",
    order: 1,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "ach-2",
    title: "Best Architecture Design Award",
    event: "ASEAN Cloud Computing Engineering Summit",
    issuer: "ASEAN Tech Council",
    date: "2023-07",
    category: "Honor",
    description: "Penghargaan karya arsitektur perangkat lunak terbaik untuk rancangan toleransi kegagalan sistem multi-region cloud terdistribusi.",
    rank: "Honorable Laureate",
    order: 2,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

const DEFAULT_ARTICLES: Article[] = [
  {
    id: "art-1",
    title: "Membangun Resilience Pada Sistem Microservices: Dari Circuit Breaker ke Idempotency",
    slug: "membangun-resilience-pada-sistem-microservices",
    summary: "Analisis mendalam mengenai strategi pencegahan cascading failure pada arsitektur terdistribusi dengan pola retry berbatas, exponential backoff, dan key idempotency.",
    content: `## Pendahuluan

Dalam arsitektur microservices, kegagalan jaringan bukan lagi pengecualian, melainkan keniscayaan yang harus diantisipasi sejak hari pertama desain sistem. Pola klasik di mana sebuah service memanggil service lain secara langsung tanpa batas waktu atau pelindung beban seringkali memicu **cascading failures**—kegagalan beruntun yang merobohkan seluruh ekosistem layanan.

### 1. Pola Circuit Breaker: Prinsip dan Implementasi

Circuit Breaker bekerja layaknya sekring listrik pada rumah tangga. Ketika jumlah kegagalan pemanggilan layanan downstream melampaui ambang batas (*failure threshold*), sirkuit beralih dari status **CLOSED** menjadi **OPEN**.

- **CLOSED:** Semua panggilan dialirkan normal. Metrik kegagalan dihitung dalam sliding window.
- **OPEN:** Semua panggilan langsung digagalkan seketika (*fail-fast*) tanpa membebani layanan yang sedang tumbang.
- **HALF-OPEN:** Setelah periode cooldown tertentu, sebagian kecil trafik diuji coba untuk memverifikasi apakah layanan tujuan telah pulih.

### 2. Idempotency Key: Menjamin Konsistensi Transaksi

Tantangan terbesar berikutnya adalah timeout jaringan pada operasi write (POST/PUT). Klien tidak mengetahui apakah request gagal diproses oleh server atau response yang hilang di jalan. 

Solusi standar industri adalah menyertakan header unik:
\`\`\`http
Idempotency-Key: 7b561c28-569d-481d-84f9-299a9a3b91a7
\`\`\`

Dengan menyimpan status proses berdasarkan key tersebut pada Redis atau transactional database selama TTL tertentu, operasi ganda yang tidak disengaja dapat dicegah sepenuhnya.

## Kesimpulan

Keandalan sistem perangkat lunak modern tidak dibangun dengan berasumsi komponen tidak akan pernah rusak, melainkan dengan merancang mekanisme perlindungan proaktif yang membatasi radius dampak kegagalan.`,
    category: "System Design",
    tags: ["Microservices", "Architecture", "Distributed Systems", "Backend"],
    coverImageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    publishedAt: new Date().toISOString(),
    isPublished: true,
    readTimeMinutes: 6,
    viewsCount: 342,
    seo: {
      metaTitle: "Membangun Resilience Pada Sistem Microservices — Titan Alfatah",
      metaDescription: "Strategi pencegahan cascading failure pada arsitektur terdistribusi.",
      keywords: ["Microservices", "System Design", "Backend Engineering"]
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "art-2",
    title: "Filosofi Desain Minimalis & Editorial untuk Digital Identity Hub Pengembang",
    slug: "filosofi-desain-minimalis-editorial-digital-identity",
    summary: "Mengapa personal website seorang engineer harus memancarkan ketelitian, kejelasan tipografi, dan dokumentasi nyata dibandingkan visual AI generik.",
    content: `## Mengapa Desain Editorial Penting bagi Software Engineer?

Banyak portofolio pengembang saat ini terjebak dalam gaya generik: gradient neon berlebihan, efek kartu mengambang tanpa hierarki, dan animasi yang memperlambat pembacaan esensi informasi.

Identitas digital seorang Senior Engineer seharusnya mencerminkan kepribadian teknisnya:
1. **Presisi Struktural:** Tata letak grid yang rapi dan terukur.
2. **Keterbacaan Utama:** Pilihan tipografi yang tegas, hierarki heading yang logis, dan kontras warna yang nyaman untuk pembacaan mendalam.
3. **Dokumentasi Otentik:** Visual yang ditampilkan adalah diagram arsitektur asli, tangkapan layar sistem yang bekerja, dan foto keterlibatan nyata di lapangan.

Desain yang baik bukanlah tentang berapa banyak ornamen yang dapat Anda tambahkan, melainkan tentang seberapa bersih pesan dan keahlian Anda dapat dikomunikasikan tanpa hambatan visual.`,
    category: "Engineering Culture",
    tags: ["UI/UX", "Editorial", "Web Design", "Philosophy"],
    coverImageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    publishedAt: new Date().toISOString(),
    isPublished: true,
    readTimeMinutes: 4,
    viewsCount: 185,
    seo: {
      metaTitle: "Filosofi Desain Minimalis & Editorial — Titan Alfatah",
      metaDescription: "Prinsip desain editorial untuk digital identity pengembang profesional."
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Keynote Presentation di National Tech Conference",
    caption: "Membawakan sesi bedah arsitektur Cloud-Native Microservices di hadapan 400+ peserta engineer dan mahasiswa.",
    imageUrl: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80",
    category: "Conference",
    date: "2023-10",
    location: "Auditorium Utama ITS, Surabaya",
    isFeatured: true,
    isPublished: true,
    order: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "gal-2",
    title: "Sprint Hackathon 48 Jam Nonstop",
    caption: "Sesi kolaborasi arsitektur sistem dan debugging prototype platform monitoring bersama tim pengembang.",
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    category: "Hackathon",
    date: "2023-11",
    location: "Jakarta Convention Center",
    isFeatured: true,
    isPublished: true,
    order: 2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "gal-3",
    title: "Mentoring Sesi Engineering Lab Mahasiswa Baru",
    caption: "Memandu praktikum intensif struktur data dan arsitektur database modern di laboratorium rekayasa perangkat lunak.",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
    category: "Leadership",
    date: "2023-09",
    location: "Lab Komputasi Informatika",
    isFeatured: true,
    isPublished: true,
    order: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// In-Memory Data Store Fallback (Memastikan zero-downtime dan kemudahan pengujian jika Firebase belum di-provisioning)
class MemoryStore {
  profile: UserProfile = { ...DEFAULT_PROFILE };
  projects: Project[] = [...DEFAULT_PROJECTS];
  experiences: Experience[] = [...DEFAULT_EXPERIENCES];
  organizations: Organization[] = [...DEFAULT_ORGANIZATIONS];
  certificates: Certificate[] = [...DEFAULT_CERTIFICATES];
  achievements: Achievement[] = [...DEFAULT_ACHIEVEMENTS];
  articles: Article[] = [...DEFAULT_ARTICLES];
  gallery: GalleryItem[] = [...DEFAULT_GALLERY];
  messages: ContactMessage[] = [];
  auditLogs: AuditLog[] = [];
}

const memoryStore = new MemoryStore();

/**
 * Service Layer DAO:
 * Secara otomatis menggunakan Firestore jika Firebase credentials tersedia,
 * dan menggunakan in-memory state jika berjalan di local development tanpa credentials.
 */
export const FirestoreService = {
  // PROFILE
  async getProfile(): Promise<UserProfile> {
    if (firebaseAdmin.db) {
      const doc = await firebaseAdmin.db.collection('settings').doc('global_profile').get();
      if (doc.exists) {
        return doc.data() as UserProfile;
      }
    }
    return memoryStore.profile;
  },

  async updateProfile(data: Partial<UserProfile>, adminUid: string, adminEmail: string): Promise<UserProfile> {
    const updated: UserProfile = {
      ...memoryStore.profile,
      ...data,
      updatedAt: new Date().toISOString(),
    };
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('settings').doc('global_profile').set(updated, { merge: true });
    }
    memoryStore.profile = updated;
    await this.recordAuditLog(adminUid, adminEmail, 'SETTINGS_UPDATE', 'settings', 'global_profile', data);
    return updated;
  },

  // PROJECTS
  async getProjects(onlyPublished = true, category?: string): Promise<Project[]> {
    if (firebaseAdmin.db) {
      let query = firebaseAdmin.db.collection('projects') as FirebaseFirestore.Query;
      if (onlyPublished) {
        query = query.where('isPublished', '==', true);
      }
      if (category && category !== 'All') {
        query = query.where('category', '==', category);
      }
      const snapshot = await query.orderBy('order', 'asc').get();
      return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Project));
    }

    let items = memoryStore.projects;
    if (onlyPublished) items = items.filter((p) => p.isPublished);
    if (category && category !== 'All') items = items.filter((p) => p.category === category);
    return items.sort((a, b) => a.order - b.order);
  },

  async getProjectBySlug(slug: string): Promise<Project | null> {
    if (firebaseAdmin.db) {
      const snapshot = await firebaseAdmin.db.collection('projects').where('slug', '==', slug).limit(1).get();
      if (!snapshot.empty) {
        const doc = snapshot.docs[0];
        return { id: doc.id, ...doc.data() } as Project;
      }
      return null;
    }
    return memoryStore.projects.find((p) => p.slug === slug) || null;
  },

  async createProject(data: Omit<Project, 'id'>, adminUid: string, adminEmail: string): Promise<Project> {
    const id = `proj-${Date.now()}`;
    const newProj: Project = {
      ...data,
      id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('projects').doc(id).set(newProj);
    }
    memoryStore.projects.push(newProj);
    await this.recordAuditLog(adminUid, adminEmail, 'CREATE', 'projects', id, { title: newProj.title });
    return newProj;
  },

  async updateProject(id: string, data: Partial<Project>, adminUid: string, adminEmail: string): Promise<Project | null> {
    const now = new Date().toISOString();
    if (firebaseAdmin.db) {
      const docRef = firebaseAdmin.db.collection('projects').doc(id);
      const doc = await docRef.get();
      if (!doc.exists) return null;
      await docRef.update({ ...data, updatedAt: now });
      const updated = await docRef.get();
      return { id: updated.id, ...updated.data() } as Project;
    }

    const index = memoryStore.projects.findIndex((p) => p.id === id);
    if (index === -1) return null;
    memoryStore.projects[index] = { ...memoryStore.projects[index], ...data, updatedAt: now };
    await this.recordAuditLog(adminUid, adminEmail, 'UPDATE', 'projects', id, data);
    return memoryStore.projects[index];
  },

  async deleteProject(id: string, adminUid: string, adminEmail: string): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('projects').doc(id).delete();
    }
    const idx = memoryStore.projects.findIndex((p) => p.id === id);
    if (idx !== -1) {
      memoryStore.projects.splice(idx, 1);
    }
    await this.recordAuditLog(adminUid, adminEmail, 'DELETE', 'projects', id);
    return true;
  },

  // EXPERIENCES
  async getExperiences(onlyPublished = true): Promise<Experience[]> {
    if (firebaseAdmin.db) {
      let query = firebaseAdmin.db.collection('experiences') as FirebaseFirestore.Query;
      if (onlyPublished) query = query.where('isPublished', '==', true);
      const snapshot = await query.orderBy('order', 'asc').get();
      return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Experience));
    }
    let items = memoryStore.experiences;
    if (onlyPublished) items = items.filter((e) => e.isPublished);
    return items.sort((a, b) => a.order - b.order);
  },

  async createExperience(data: Omit<Experience, 'id'>, adminUid: string, adminEmail: string): Promise<Experience> {
    const id = `exp-${Date.now()}`;
    const newExp: Experience = {
      ...data,
      id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('experiences').doc(id).set(newExp);
    }
    memoryStore.experiences.push(newExp);
    await this.recordAuditLog(adminUid, adminEmail, 'CREATE', 'experiences', id, { role: newExp.role });
    return newExp;
  },

  async updateExperience(id: string, data: Partial<Experience>, adminUid: string, adminEmail: string): Promise<Experience | null> {
    const now = new Date().toISOString();
    if (firebaseAdmin.db) {
      const docRef = firebaseAdmin.db.collection('experiences').doc(id);
      await docRef.update({ ...data, updatedAt: now });
      const updated = await docRef.get();
      return { id: updated.id, ...updated.data() } as Experience;
    }
    const idx = memoryStore.experiences.findIndex((e) => e.id === id);
    if (idx === -1) return null;
    memoryStore.experiences[idx] = { ...memoryStore.experiences[idx], ...data, updatedAt: now };
    await this.recordAuditLog(adminUid, adminEmail, 'UPDATE', 'experiences', id, data);
    return memoryStore.experiences[idx];
  },

  async deleteExperience(id: string, adminUid: string, adminEmail: string): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('experiences').doc(id).delete();
    }
    const idx = memoryStore.experiences.findIndex((e) => e.id === id);
    if (idx !== -1) memoryStore.experiences.splice(idx, 1);
    await this.recordAuditLog(adminUid, adminEmail, 'DELETE', 'experiences', id);
    return true;
  },

  // ORGANIZATIONS
  async getOrganizations(onlyPublished = true): Promise<Organization[]> {
    if (firebaseAdmin.db) {
      let query = firebaseAdmin.db.collection('organizations') as FirebaseFirestore.Query;
      if (onlyPublished) query = query.where('isPublished', '==', true);
      const snapshot = await query.orderBy('order', 'asc').get();
      return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Organization));
    }
    let items = memoryStore.organizations;
    if (onlyPublished) items = items.filter((o) => o.isPublished);
    return items.sort((a, b) => a.order - b.order);
  },

  async createOrganization(data: Omit<Organization, 'id'>, adminUid: string, adminEmail: string): Promise<Organization> {
    const id = `org-${Date.now()}`;
    const newOrg: Organization = {
      ...data,
      id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('organizations').doc(id).set(newOrg);
    }
    memoryStore.organizations.push(newOrg);
    await this.recordAuditLog(adminUid, adminEmail, 'CREATE', 'organizations', id, { role: newOrg.role });
    return newOrg;
  },

  async updateOrganization(id: string, data: Partial<Organization>, adminUid: string, adminEmail: string): Promise<Organization | null> {
    const now = new Date().toISOString();
    if (firebaseAdmin.db) {
      const docRef = firebaseAdmin.db.collection('organizations').doc(id);
      await docRef.update({ ...data, updatedAt: now });
      const updated = await docRef.get();
      return { id: updated.id, ...updated.data() } as Organization;
    }
    const idx = memoryStore.organizations.findIndex((o) => o.id === id);
    if (idx === -1) return null;
    memoryStore.organizations[idx] = { ...memoryStore.organizations[idx], ...data, updatedAt: now };
    await this.recordAuditLog(adminUid, adminEmail, 'UPDATE', 'organizations', id, data);
    return memoryStore.organizations[idx];
  },

  async deleteOrganization(id: string, adminUid: string, adminEmail: string): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('organizations').doc(id).delete();
    }
    const idx = memoryStore.organizations.findIndex((o) => o.id === id);
    if (idx !== -1) memoryStore.organizations.splice(idx, 1);
    await this.recordAuditLog(adminUid, adminEmail, 'DELETE', 'organizations', id);
    return true;
  },

  // CERTIFICATES
  async getCertificates(onlyPublished = true): Promise<Certificate[]> {
    if (firebaseAdmin.db) {
      let query = firebaseAdmin.db.collection('certificates') as FirebaseFirestore.Query;
      if (onlyPublished) query = query.where('isPublished', '==', true);
      const snapshot = await query.orderBy('order', 'asc').get();
      return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Certificate));
    }
    let items = memoryStore.certificates;
    if (onlyPublished) items = items.filter((c) => c.isPublished);
    return items.sort((a, b) => a.order - b.order);
  },

  async createCertificate(data: Omit<Certificate, 'id'>, adminUid: string, adminEmail: string): Promise<Certificate> {
    const id = `cert-${Date.now()}`;
    const newCert: Certificate = {
      ...data,
      id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('certificates').doc(id).set(newCert);
    }
    memoryStore.certificates.push(newCert);
    await this.recordAuditLog(adminUid, adminEmail, 'CREATE', 'certificates', id, { title: newCert.title });
    return newCert;
  },

  async updateCertificate(id: string, data: Partial<Certificate>, adminUid: string, adminEmail: string): Promise<Certificate | null> {
    const now = new Date().toISOString();
    if (firebaseAdmin.db) {
      const docRef = firebaseAdmin.db.collection('certificates').doc(id);
      await docRef.update({ ...data, updatedAt: now });
      const updated = await docRef.get();
      return { id: updated.id, ...updated.data() } as Certificate;
    }
    const idx = memoryStore.certificates.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    memoryStore.certificates[idx] = { ...memoryStore.certificates[idx], ...data, updatedAt: now };
    await this.recordAuditLog(adminUid, adminEmail, 'UPDATE', 'certificates', id, data);
    return memoryStore.certificates[idx];
  },

  async deleteCertificate(id: string, adminUid: string, adminEmail: string): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('certificates').doc(id).delete();
    }
    const idx = memoryStore.certificates.findIndex((c) => c.id === id);
    if (idx !== -1) memoryStore.certificates.splice(idx, 1);
    await this.recordAuditLog(adminUid, adminEmail, 'DELETE', 'certificates', id);
    return true;
  },

  // ACHIEVEMENTS
  async getAchievements(onlyPublished = true): Promise<Achievement[]> {
    if (firebaseAdmin.db) {
      let query = firebaseAdmin.db.collection('achievements') as FirebaseFirestore.Query;
      if (onlyPublished) query = query.where('isPublished', '==', true);
      const snapshot = await query.orderBy('order', 'asc').get();
      return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Achievement));
    }
    let items = memoryStore.achievements;
    if (onlyPublished) items = items.filter((a) => a.isPublished);
    return items.sort((a, b) => a.order - b.order);
  },

  async createAchievement(data: Omit<Achievement, 'id'>, adminUid: string, adminEmail: string): Promise<Achievement> {
    const id = `ach-${Date.now()}`;
    const newAch: Achievement = {
      ...data,
      id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('achievements').doc(id).set(newAch);
    }
    memoryStore.achievements.push(newAch);
    await this.recordAuditLog(adminUid, adminEmail, 'CREATE', 'achievements', id, { title: newAch.title });
    return newAch;
  },

  async updateAchievement(id: string, data: Partial<Achievement>, adminUid: string, adminEmail: string): Promise<Achievement | null> {
    const now = new Date().toISOString();
    if (firebaseAdmin.db) {
      const docRef = firebaseAdmin.db.collection('achievements').doc(id);
      await docRef.update({ ...data, updatedAt: now });
      const updated = await docRef.get();
      return { id: updated.id, ...updated.data() } as Achievement;
    }
    const idx = memoryStore.achievements.findIndex((a) => a.id === id);
    if (idx === -1) return null;
    memoryStore.achievements[idx] = { ...memoryStore.achievements[idx], ...data, updatedAt: now };
    await this.recordAuditLog(adminUid, adminEmail, 'UPDATE', 'achievements', id, data);
    return memoryStore.achievements[idx];
  },

  async deleteAchievement(id: string, adminUid: string, adminEmail: string): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('achievements').doc(id).delete();
    }
    const idx = memoryStore.achievements.findIndex((a) => a.id === id);
    if (idx !== -1) memoryStore.achievements.splice(idx, 1);
    await this.recordAuditLog(adminUid, adminEmail, 'DELETE', 'achievements', id);
    return true;
  },

  // ARTICLES
  async getArticles(onlyPublished = true, category?: string): Promise<Article[]> {
    if (firebaseAdmin.db) {
      let query = firebaseAdmin.db.collection('articles') as FirebaseFirestore.Query;
      if (onlyPublished) query = query.where('isPublished', '==', true);
      if (category && category !== 'All') query = query.where('category', '==', category);
      const snapshot = await query.orderBy('createdAt', 'desc').get();
      return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Article));
    }
    let items = memoryStore.articles;
    if (onlyPublished) items = items.filter((a) => a.isPublished);
    if (category && category !== 'All') items = items.filter((a) => a.category === category);
    return items;
  },

  async getArticleBySlug(slug: string): Promise<Article | null> {
    if (firebaseAdmin.db) {
      const snapshot = await firebaseAdmin.db.collection('articles').where('slug', '==', slug).limit(1).get();
      if (!snapshot.empty) {
        const doc = snapshot.docs[0];
        return { id: doc.id, ...doc.data() } as Article;
      }
      return null;
    }
    return memoryStore.articles.find((a) => a.slug === slug) || null;
  },

  async createArticle(data: Omit<Article, 'id'>, adminUid: string, adminEmail: string): Promise<Article> {
    const id = `art-${Date.now()}`;
    const newArt: Article = {
      ...data,
      id,
      viewsCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('articles').doc(id).set(newArt);
    }
    memoryStore.articles.push(newArt);
    await this.recordAuditLog(adminUid, adminEmail, 'CREATE', 'articles', id, { title: newArt.title });
    return newArt;
  },

  async updateArticle(id: string, data: Partial<Article>, adminUid: string, adminEmail: string): Promise<Article | null> {
    const now = new Date().toISOString();
    if (firebaseAdmin.db) {
      const docRef = firebaseAdmin.db.collection('articles').doc(id);
      await docRef.update({ ...data, updatedAt: now });
      const updated = await docRef.get();
      return { id: updated.id, ...updated.data() } as Article;
    }
    const idx = memoryStore.articles.findIndex((a) => a.id === id);
    if (idx === -1) return null;
    memoryStore.articles[idx] = { ...memoryStore.articles[idx], ...data, updatedAt: now };
    await this.recordAuditLog(adminUid, adminEmail, 'UPDATE', 'articles', id, data);
    return memoryStore.articles[idx];
  },

  async deleteArticle(id: string, adminUid: string, adminEmail: string): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('articles').doc(id).delete();
    }
    const idx = memoryStore.articles.findIndex((a) => a.id === id);
    if (idx !== -1) memoryStore.articles.splice(idx, 1);
    await this.recordAuditLog(adminUid, adminEmail, 'DELETE', 'articles', id);
    return true;
  },

  // GALLERY
  async getGallery(onlyPublished = true, category?: string): Promise<GalleryItem[]> {
    if (firebaseAdmin.db) {
      let query = firebaseAdmin.db.collection('gallery') as FirebaseFirestore.Query;
      if (onlyPublished) query = query.where('isPublished', '==', true);
      if (category && category !== 'All') query = query.where('category', '==', category);
      const snapshot = await query.orderBy('order', 'asc').get();
      return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as GalleryItem));
    }
    let items = memoryStore.gallery;
    if (onlyPublished) items = items.filter((g) => g.isPublished);
    if (category && category !== 'All') items = items.filter((g) => g.category === category);
    return items.sort((a, b) => a.order - b.order);
  },

  async createGalleryItem(data: Omit<GalleryItem, 'id'>, adminUid: string, adminEmail: string): Promise<GalleryItem> {
    const id = `gal-${Date.now()}`;
    const newGal: GalleryItem = {
      ...data,
      id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('gallery').doc(id).set(newGal);
    }
    memoryStore.gallery.push(newGal);
    await this.recordAuditLog(adminUid, adminEmail, 'CREATE', 'gallery', id, { title: newGal.title });
    return newGal;
  },

  async updateGalleryItem(id: string, data: Partial<GalleryItem>, adminUid: string, adminEmail: string): Promise<GalleryItem | null> {
    const now = new Date().toISOString();
    if (firebaseAdmin.db) {
      const docRef = firebaseAdmin.db.collection('gallery').doc(id);
      await docRef.update({ ...data, updatedAt: now });
      const updated = await docRef.get();
      return { id: updated.id, ...updated.data() } as GalleryItem;
    }
    const idx = memoryStore.gallery.findIndex((g) => g.id === id);
    if (idx === -1) return null;
    memoryStore.gallery[idx] = { ...memoryStore.gallery[idx], ...data, updatedAt: now };
    await this.recordAuditLog(adminUid, adminEmail, 'UPDATE', 'gallery', id, data);
    return memoryStore.gallery[idx];
  },

  async deleteGalleryItem(id: string, adminUid: string, adminEmail: string): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('gallery').doc(id).delete();
    }
    const idx = memoryStore.gallery.findIndex((g) => g.id === id);
    if (idx !== -1) memoryStore.gallery.splice(idx, 1);
    await this.recordAuditLog(adminUid, adminEmail, 'DELETE', 'gallery', id);
    return true;
  },

  // MESSAGES
  async getMessages(isArchived = false): Promise<ContactMessage[]> {
    if (firebaseAdmin.db) {
      const snapshot = await firebaseAdmin.db
        .collection('messages')
        .where('isArchived', '==', isArchived)
        .orderBy('createdAt', 'desc')
        .get();
      return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as ContactMessage));
    }
    return memoryStore.messages.filter((m) => m.isArchived === isArchived);
  },

  async createMessage(data: Omit<ContactMessage, 'id' | 'isRead' | 'isArchived' | 'createdAt'>): Promise<ContactMessage> {
    const id = `msg-${Date.now()}`;
    const newMsg: ContactMessage = {
      ...data,
      id,
      isRead: false,
      isArchived: false,
      createdAt: new Date().toISOString(),
    };
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('messages').doc(id).set(newMsg);
    }
    memoryStore.messages.unshift(newMsg);
    return newMsg;
  },

  async markMessageRead(id: string, isRead = true): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('messages').doc(id).update({ isRead });
    }
    const msg = memoryStore.messages.find((m) => m.id === id);
    if (msg) msg.isRead = isRead;
    return true;
  },

  async archiveMessage(id: string, isArchived = true): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('messages').doc(id).update({ isArchived });
    }
    const msg = memoryStore.messages.find((m) => m.id === id);
    if (msg) msg.isArchived = isArchived;
    return true;
  },

  async deleteMessage(id: string): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('messages').doc(id).delete();
    }
    const idx = memoryStore.messages.findIndex((m) => m.id === id);
    if (idx !== -1) memoryStore.messages.splice(idx, 1);
    return true;
  },

  // AUDIT LOGS
  async recordAuditLog(adminUid: string, adminEmail: string, action: AuditLog['action'], collection: string, documentId: string, details?: any): Promise<void> {
    const log: AuditLog = {
      id: `log-${Date.now()}`,
      adminUid,
      adminEmail,
      action,
      collection,
      documentId,
      details,
      timestamp: new Date().toISOString(),
    };
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('audit_logs').doc(log.id!).set(log);
    }
    memoryStore.auditLogs.unshift(log);
    if (memoryStore.auditLogs.length > 200) memoryStore.auditLogs.pop();
  },

  async getAuditLogs(limit = 50): Promise<AuditLog[]> {
    if (firebaseAdmin.db) {
      const snapshot = await firebaseAdmin.db.collection('audit_logs').orderBy('timestamp', 'desc').limit(limit).get();
      return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as AuditLog));
    }
    return memoryStore.auditLogs.slice(0, limit);
  },

  // DASHBOARD AGGREGATE STATS
  async getDashboardStats() {
    const [projects, experiences, organizations, certificates, achievements, articles, gallery, messages] = await Promise.all([
      this.getProjects(false),
      this.getExperiences(false),
      this.getOrganizations(false),
      this.getCertificates(false),
      this.getAchievements(false),
      this.getArticles(false),
      this.getGallery(false),
      this.getMessages(false),
    ]);

    return {
      totalProjects: projects.length,
      publishedProjects: projects.filter((p) => p.isPublished).length,
      totalExperiences: experiences.length,
      totalOrganizations: organizations.length,
      totalCertificates: certificates.length,
      totalAchievements: achievements.length,
      totalArticles: articles.length,
      publishedArticles: articles.filter((a) => a.isPublished).length,
      totalGallery: gallery.length,
      unreadMessages: messages.filter((m) => !m.isRead).length,
      totalMessages: messages.length,
    };
  }
};
