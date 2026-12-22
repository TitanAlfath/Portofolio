import fs from 'fs';
import path from 'path';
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
  title: "Full-Stack Engineer & Software Architect",
  bioHeadline: "Membangun sistem terdistribusi berskala besar, arsitektur cloud berkinerja tinggi, dan pengalaman digital dengan presisi rekayasa.",
  heroQuote: "Turning ideas into powerful digital experiences.",
  heroStats: {
    mode: "auto",
    yearsExperience: "",
    projectsCompleted: "",
    happyClients: "",
  },
  aboutParagraphs: [
    "Saya adalah seorang software engineer dan tech enthusiast dengan dedikasi mendalam pada perancangan sistem software yang tangguh, efisien, dan berskala tinggi. Fokus utama saya terletak pada arsitektur full-stack modern, distributed microservices, dan kehandalan infrastruktur cloud.",
    "Dalam perjalanan profesional dan akademik, saya telah memimpin tim pengembang, merancang fondasi arsitektur mission-critical, serta aktif berkontribusi dalam riset rekayasa perangkat lunak dan inisiatif organisasi teknologi.",
    "Prinsip utama saya dalam rekayasa adalah kejernihan arsitektur (architectural clarity), performa tanpa kompromi, dan penciptaan nilai nyata bagi ekosistem pengguna melalui kode yang bersih dan teruji."
  ],
  education: [],
  technicalSkills: {
    languages: ["TypeScript", "JavaScript", "Go (Golang)", "Python", "SQL", "HTML/CSS"],
    frameworks: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "Next.js", "Vite"],
    cloudAndDevOps: ["Google Cloud Platform", "Firebase", "Docker", "Kubernetes", "Vercel"],
    architectureAndDatabases: ["PostgreSQL", "Firestore", "Redis", "Distributed Systems", "REST API"],
    toolsAndMethods: ["Git/GitHub", "Domain-Driven Design (DDD)", "Microservices", "TDD"]
  },
  interests: [
    "Distributed Systems & Cloud Computing",
    "High-Performance Web Architectures",
    "Application Security & Zero-Trust"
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

const DEFAULT_PROJECTS: Project[] = [];
const DEFAULT_EXPERIENCES: Experience[] = [];
const DEFAULT_ORGANIZATIONS: Organization[] = [];
const DEFAULT_CERTIFICATES: Certificate[] = [];
const DEFAULT_ACHIEVEMENTS: Achievement[] = [];
const DEFAULT_ARTICLES: Article[] = [];
const DEFAULT_GALLERY: GalleryItem[] = [];

// In-Memory Data Store Fallback dengan persistensi file lokal (saat Firebase belum dikonfigurasi)
const IS_TEST_ENV =
  process.env.NODE_ENV === 'test' ||
  Boolean(process.env.NODE_TEST_CONTEXT);
const LOCAL_STORE_PATH = path.resolve(process.cwd(), 'data', 'local-store.json');

interface StoreSnapshot {
  profile: UserProfile;
  projects: Project[];
  experiences: Experience[];
  organizations: Organization[];
  certificates: Certificate[];
  achievements: Achievement[];
  articles: Article[];
  gallery: GalleryItem[];
  messages: ContactMessage[];
  auditLogs: AuditLog[];
}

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

  constructor() {
    this.loadFromDisk();
  }

  private loadFromDisk(): void {
    if (IS_TEST_ENV || firebaseAdmin.db || process.env.VERCEL) return;
    try {
      if (!fs.existsSync(LOCAL_STORE_PATH)) return;
      const raw = fs.readFileSync(LOCAL_STORE_PATH, 'utf8');
      const parsed = JSON.parse(raw) as Partial<StoreSnapshot>;
      if (parsed.profile) this.profile = { ...DEFAULT_PROFILE, ...parsed.profile };
      if (Array.isArray(parsed.projects)) this.projects = parsed.projects;
      if (Array.isArray(parsed.experiences)) this.experiences = parsed.experiences;
      if (Array.isArray(parsed.organizations)) this.organizations = parsed.organizations;
      if (Array.isArray(parsed.certificates)) this.certificates = parsed.certificates;
      if (Array.isArray(parsed.achievements)) this.achievements = parsed.achievements;
      if (Array.isArray(parsed.articles)) this.articles = parsed.articles;
      if (Array.isArray(parsed.gallery)) this.gallery = parsed.gallery;
      if (Array.isArray(parsed.messages)) this.messages = parsed.messages;
      if (Array.isArray(parsed.auditLogs)) this.auditLogs = parsed.auditLogs;
    } catch (err) {
      console.warn('⚠️ Failed to load local store snapshot:', err);
    }
  }

  persist(): void {
    if (IS_TEST_ENV || firebaseAdmin.db || process.env.VERCEL) return;
    try {
      const dir = path.dirname(LOCAL_STORE_PATH);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      const snapshot: StoreSnapshot = {
        profile: this.profile,
        projects: this.projects,
        experiences: this.experiences,
        organizations: this.organizations,
        certificates: this.certificates,
        achievements: this.achievements,
        articles: this.articles,
        gallery: this.gallery,
        messages: this.messages,
        auditLogs: this.auditLogs,
      };
      fs.writeFileSync(LOCAL_STORE_PATH, JSON.stringify(snapshot, null, 2), 'utf8');
    } catch (err) {
      console.warn('⚠️ Failed to persist local store snapshot:', err);
    }
  }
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
    const current = await this.getProfile();
    const updated: UserProfile = {
      ...current,
      ...data,
      updatedAt: new Date().toISOString(),
    };
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('settings').doc('global_profile').set(updated, { merge: true });
    }
    memoryStore.profile = updated;
    memoryStore.persist();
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
      const snapshot = await query.get();
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Project));
      return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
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
    memoryStore.persist();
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
    memoryStore.persist();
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
      memoryStore.persist();
    }
    await this.recordAuditLog(adminUid, adminEmail, 'DELETE', 'projects', id);
    return true;
  },

  // EXPERIENCES
  async getExperiences(onlyPublished = true): Promise<Experience[]> {
    if (firebaseAdmin.db) {
      let query = firebaseAdmin.db.collection('experiences') as FirebaseFirestore.Query;
      if (onlyPublished) query = query.where('isPublished', '==', true);
      const snapshot = await query.get();
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Experience));
      return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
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
    memoryStore.persist();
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
    memoryStore.persist();
    await this.recordAuditLog(adminUid, adminEmail, 'UPDATE', 'experiences', id, data);
    return memoryStore.experiences[idx];
  },

  async deleteExperience(id: string, adminUid: string, adminEmail: string): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('experiences').doc(id).delete();
    }
    const idx = memoryStore.experiences.findIndex((e) => e.id === id);
    if (idx !== -1) {
      memoryStore.experiences.splice(idx, 1);
      memoryStore.persist();
    }
    await this.recordAuditLog(adminUid, adminEmail, 'DELETE', 'experiences', id);
    return true;
  },

  // ORGANIZATIONS
  async getOrganizations(onlyPublished = true): Promise<Organization[]> {
    if (firebaseAdmin.db) {
      let query = firebaseAdmin.db.collection('organizations') as FirebaseFirestore.Query;
      if (onlyPublished) query = query.where('isPublished', '==', true);
      const snapshot = await query.get();
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Organization));
      return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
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
    memoryStore.persist();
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
    memoryStore.persist();
    await this.recordAuditLog(adminUid, adminEmail, 'UPDATE', 'organizations', id, data);
    return memoryStore.organizations[idx];
  },

  async deleteOrganization(id: string, adminUid: string, adminEmail: string): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('organizations').doc(id).delete();
    }
    const idx = memoryStore.organizations.findIndex((o) => o.id === id);
    if (idx !== -1) {
      memoryStore.organizations.splice(idx, 1);
      memoryStore.persist();
    }
    await this.recordAuditLog(adminUid, adminEmail, 'DELETE', 'organizations', id);
    return true;
  },

  // CERTIFICATES
  async getCertificates(onlyPublished = true): Promise<Certificate[]> {
    if (firebaseAdmin.db) {
      let query = firebaseAdmin.db.collection('certificates') as FirebaseFirestore.Query;
      if (onlyPublished) query = query.where('isPublished', '==', true);
      const snapshot = await query.get();
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Certificate));
      return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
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
    memoryStore.persist();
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
    memoryStore.persist();
    await this.recordAuditLog(adminUid, adminEmail, 'UPDATE', 'certificates', id, data);
    return memoryStore.certificates[idx];
  },

  async deleteCertificate(id: string, adminUid: string, adminEmail: string): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('certificates').doc(id).delete();
    }
    const idx = memoryStore.certificates.findIndex((c) => c.id === id);
    if (idx !== -1) {
      memoryStore.certificates.splice(idx, 1);
      memoryStore.persist();
    }
    await this.recordAuditLog(adminUid, adminEmail, 'DELETE', 'certificates', id);
    return true;
  },

  // ACHIEVEMENTS
  async getAchievements(onlyPublished = true): Promise<Achievement[]> {
    if (firebaseAdmin.db) {
      let query = firebaseAdmin.db.collection('achievements') as FirebaseFirestore.Query;
      if (onlyPublished) query = query.where('isPublished', '==', true);
      const snapshot = await query.get();
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Achievement));
      return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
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
    memoryStore.persist();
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
    memoryStore.persist();
    await this.recordAuditLog(adminUid, adminEmail, 'UPDATE', 'achievements', id, data);
    return memoryStore.achievements[idx];
  },

  async deleteAchievement(id: string, adminUid: string, adminEmail: string): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('achievements').doc(id).delete();
    }
    const idx = memoryStore.achievements.findIndex((a) => a.id === id);
    if (idx !== -1) {
      memoryStore.achievements.splice(idx, 1);
      memoryStore.persist();
    }
    await this.recordAuditLog(adminUid, adminEmail, 'DELETE', 'achievements', id);
    return true;
  },

  // ARTICLES
  async getArticles(onlyPublished = true, category?: string): Promise<Article[]> {
    if (firebaseAdmin.db) {
      let query = firebaseAdmin.db.collection('articles') as FirebaseFirestore.Query;
      if (onlyPublished) query = query.where('isPublished', '==', true);
      if (category && category !== 'All') query = query.where('category', '==', category);
      const snapshot = await query.get();
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Article));
      return items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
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
    memoryStore.persist();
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
    memoryStore.persist();
    await this.recordAuditLog(adminUid, adminEmail, 'UPDATE', 'articles', id, data);
    return memoryStore.articles[idx];
  },

  async deleteArticle(id: string, adminUid: string, adminEmail: string): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('articles').doc(id).delete();
    }
    const idx = memoryStore.articles.findIndex((a) => a.id === id);
    if (idx !== -1) {
      memoryStore.articles.splice(idx, 1);
      memoryStore.persist();
    }
    await this.recordAuditLog(adminUid, adminEmail, 'DELETE', 'articles', id);
    return true;
  },

  // GALLERY
  async getGallery(onlyPublished = true, category?: string): Promise<GalleryItem[]> {
    if (firebaseAdmin.db) {
      let query = firebaseAdmin.db.collection('gallery') as FirebaseFirestore.Query;
      if (onlyPublished) query = query.where('isPublished', '==', true);
      if (category && category !== 'All') query = query.where('category', '==', category);
      const snapshot = await query.get();
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as GalleryItem));
      return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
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
    memoryStore.persist();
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
    memoryStore.persist();
    await this.recordAuditLog(adminUid, adminEmail, 'UPDATE', 'gallery', id, data);
    return memoryStore.gallery[idx];
  },

  async deleteGalleryItem(id: string, adminUid: string, adminEmail: string): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('gallery').doc(id).delete();
    }
    const idx = memoryStore.gallery.findIndex((g) => g.id === id);
    if (idx !== -1) {
      memoryStore.gallery.splice(idx, 1);
      memoryStore.persist();
    }
    await this.recordAuditLog(adminUid, adminEmail, 'DELETE', 'gallery', id);
    return true;
  },

  // MESSAGES
  async getMessages(isArchived = false): Promise<ContactMessage[]> {
    if (firebaseAdmin.db) {
      const snapshot = await firebaseAdmin.db
        .collection('messages')
        .where('isArchived', '==', isArchived)
        .get();
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as ContactMessage));
      return items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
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
    memoryStore.persist();
    return newMsg;
  },

  async markMessageRead(id: string, isRead = true): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('messages').doc(id).update({ isRead });
    }
    const msg = memoryStore.messages.find((m) => m.id === id);
    if (msg) {
      msg.isRead = isRead;
      memoryStore.persist();
    }
    return true;
  },

  async archiveMessage(id: string, isArchived = true): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('messages').doc(id).update({ isArchived });
    }
    const msg = memoryStore.messages.find((m) => m.id === id);
    if (msg) {
      msg.isArchived = isArchived;
      memoryStore.persist();
    }
    return true;
  },

  async deleteMessage(id: string): Promise<boolean> {
    if (firebaseAdmin.db) {
      await firebaseAdmin.db.collection('messages').doc(id).delete();
    }
    const idx = memoryStore.messages.findIndex((m) => m.id === id);
    if (idx !== -1) {
      memoryStore.messages.splice(idx, 1);
      memoryStore.persist();
    }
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
    memoryStore.persist();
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
