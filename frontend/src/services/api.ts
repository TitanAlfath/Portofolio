import { Experience, Project, UserProfile } from '../types/index.js';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

let authToken: string | null = null;

export function setApiAuthToken(token: string | null) {
  authToken = token;
}

export function getApiAuthToken(): string | null {
  return authToken || localStorage.getItem('titan_admin_token');
}

export const DEFAULT_FALLBACK_PROFILE: UserProfile = {
  fullName: "Titan Alfatah",
  title: "Software Architect & Full-Stack Engineer",
  bioHeadline: "Membangun sistem software berskala tinggi, arsitektur cloud terdistribusi, dan aplikasi web modern.",
  heroQuote: "Turning ideas into powerful digital experiences.",
  heroStats: {
    mode: "auto",
    yearsExperience: "",
    projectsCompleted: "",
    happyClients: "",
  },
  aboutParagraphs: [
    "Saya adalah seorang software engineer dan tech enthusiast dengan dedikasi mendalam pada perancangan sistem software yang tangguh, efisien, dan berskala tinggi.",
    "Fokus utama saya terletak pada arsitektur full-stack modern, distributed systems, dan kehandalan infrastruktur cloud."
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
  avatarUrl: "",
  socialLinks: {
    github: "https://github.com/titanalfatah",
    linkedin: "https://linkedin.com/in/titanalfatah",
    email: "contact@titanalfatah.com",
    resumeUrl: "#"
  },
  maintenanceMode: false,
};

async function request<T = any>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getApiAuthToken();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const resData = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMsg = resData?.error?.message || response.statusText || 'Network request failed';
    throw new Error(errorMsg);
  }

  return resData.data !== undefined ? resData.data : resData;
}

export const api = {
  // System
  getHealth: () => request<{ status: string; service: string; version: string }>('/health'),

  // Public
  getOverview: async (): Promise<{ profile: UserProfile; projects: Project[]; experiences: Experience[] }> => {
    try {
      const data = await request<{ profile: UserProfile; projects: Project[]; experiences: Experience[] }>('/overview');
      if (data && typeof data === 'object') {
        if (data.profile) localStorage.setItem('titan_profile_cache', JSON.stringify(data.profile));
        if (Array.isArray(data.projects)) localStorage.setItem('titan_projects_cache', JSON.stringify(data.projects));
        if (Array.isArray(data.experiences)) localStorage.setItem('titan_experiences_cache', JSON.stringify(data.experiences));
        return {
          profile: data.profile || DEFAULT_FALLBACK_PROFILE,
          projects: Array.isArray(data.projects) ? data.projects : [],
          experiences: Array.isArray(data.experiences) ? data.experiences : [],
        };
      }
    } catch {
      console.warn('API /overview failed, falling back to individual endpoints/cache');
    }

    const [profile, projects, experiences] = await Promise.all([
      api.getProfile(),
      api.getProjects(),
      api.getExperiences(),
    ]);
    return {
      profile,
      projects: Array.isArray(projects) ? projects : [],
      experiences: Array.isArray(experiences) ? experiences : [],
    };
  },

  getProfile: async (): Promise<UserProfile> => {
    const cached = localStorage.getItem('titan_profile_cache');
    let cachedProfile: UserProfile | null = null;
    if (cached) {
      try {
        cachedProfile = JSON.parse(cached);
      } catch {}
    }

    try {
      const data = await request('/profile');
      if (data && typeof data === 'object') {
        if (!data.avatarUrl && cachedProfile?.avatarUrl) {
          data.avatarUrl = cachedProfile.avatarUrl;
        }
        localStorage.setItem('titan_profile_cache', JSON.stringify(data));
        return data;
      }
    } catch (err) {
      console.warn('API /profile failed, falling back to local cache or defaults');
    }

    return cachedProfile || DEFAULT_FALLBACK_PROFILE;
  },

  getProjects: async (category?: string, search?: string) => {
    try {
      const params = new URLSearchParams();
      if (category && category !== 'All') params.append('category', category);
      if (search) params.append('search', search);
      const res = await request(`/projects?${params.toString()}`);
      if (Array.isArray(res)) {
        if (!category && !search) {
          localStorage.setItem('titan_projects_cache', JSON.stringify(res));
        }
        return res;
      }
    } catch {
      console.warn('API /projects failed, checking local cache');
    }

    const cached = localStorage.getItem('titan_projects_cache');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {}
    }
    return [];
  },

  getProjectBySlug: (slug: string) => request(`/projects/${slug}`).catch(() => null),
  getExperiences: async () => {
    try {
      const res = await request('/experiences');
      if (Array.isArray(res)) {
        localStorage.setItem('titan_experiences_cache', JSON.stringify(res));
        return res;
      }
    } catch {
      console.warn('API /experiences failed, checking local cache');
    }

    const cached = localStorage.getItem('titan_experiences_cache');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {}
    }
    return [];
  },
  getOrganizations: () => request('/organizations').catch(() => []),
  getCertificates: () => request('/certificates').catch(() => []),
  getAchievements: () => request('/achievements').catch(() => []),
  getArticles: (category?: string, search?: string) => {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.append('category', category);
    if (search) params.append('search', search);
    return request(`/articles?${params.toString()}`).catch(() => []);
  },
  getArticleBySlug: (slug: string) => request(`/articles/${slug}`).catch(() => null),
  getGallery: (category?: string) => {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.append('category', category);
    return request(`/gallery?${params.toString()}`).catch(() => []);
  },
  submitContact: (data: any) => request('/contact', { method: 'POST', body: JSON.stringify(data) }),

  // Admin
  getDashboardStats: () => request('/admin/dashboard/stats').catch(() => ({
    totalProjects: 0,
    publishedProjects: 0,
    totalExperiences: 0,
    totalOrganizations: 0,
    totalCertificates: 0,
    totalAchievements: 0,
    totalArticles: 0,
    publishedArticles: 0,
    totalGallery: 0,
    unreadMessages: 0,
    totalMessages: 0,
  })),
  getAuditLogs: () => request('/admin/audit-logs').catch(() => []),

  updateProfile: async (data: UserProfile): Promise<UserProfile> => {
    const updated = await request<UserProfile>('/admin/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    localStorage.setItem('titan_profile_cache', JSON.stringify(updated || data));
    return updated || data;
  },

  // Admin CRUD - Projects
  getAdminProjects: () => request('/admin/projects'),
  createProject: (data: any) => request('/admin/projects', { method: 'POST', body: JSON.stringify(data) }),
  updateProject: (id: string, data: any) => request(`/admin/projects/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProject: (id: string) => request(`/admin/projects/${id}`, { method: 'DELETE' }),

  // Admin CRUD - Experiences
  getAdminExperiences: () => request('/admin/experiences'),
  createExperience: (data: any) => request('/admin/experiences', { method: 'POST', body: JSON.stringify(data) }),
  updateExperience: (id: string, data: any) => request(`/admin/experiences/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteExperience: (id: string) => request(`/admin/experiences/${id}`, { method: 'DELETE' }),

  // Admin CRUD - Organizations
  getAdminOrganizations: () => request('/admin/organizations'),
  createOrganization: (data: any) => request('/admin/organizations', { method: 'POST', body: JSON.stringify(data) }),
  updateOrganization: (id: string, data: any) => request(`/admin/organizations/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteOrganization: (id: string) => request(`/admin/organizations/${id}`, { method: 'DELETE' }),

  // Admin CRUD - Certificates
  getAdminCertificates: () => request('/admin/certificates'),
  createCertificate: (data: any) => request('/admin/certificates', { method: 'POST', body: JSON.stringify(data) }),
  updateCertificate: (id: string, data: any) => request(`/admin/certificates/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteCertificate: (id: string) => request(`/admin/certificates/${id}`, { method: 'DELETE' }),

  // Admin CRUD - Achievements
  getAdminAchievements: () => request('/admin/achievements'),
  createAchievement: (data: any) => request('/admin/achievements', { method: 'POST', body: JSON.stringify(data) }),
  updateAchievement: (id: string, data: any) => request(`/admin/achievements/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteAchievement: (id: string) => request(`/admin/achievements/${id}`, { method: 'DELETE' }),

  // Admin CRUD - Articles
  getAdminArticles: () => request('/admin/articles'),
  createArticle: (data: any) => request('/admin/articles', { method: 'POST', body: JSON.stringify(data) }),
  updateArticle: (id: string, data: any) => request(`/admin/articles/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteArticle: (id: string) => request(`/admin/articles/${id}`, { method: 'DELETE' }),

  // Admin CRUD - Gallery
  getAdminGallery: () => request('/admin/gallery'),
  createGalleryItem: (data: any) => request('/admin/gallery', { method: 'POST', body: JSON.stringify(data) }),
  updateGalleryItem: (id: string, data: any) => request(`/admin/gallery/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteGalleryItem: (id: string) => request(`/admin/gallery/${id}`, { method: 'DELETE' }),

  // Admin - Messages
  getAdminMessages: (archived?: boolean) => {
    const params = new URLSearchParams();
    if (archived !== undefined) params.append('archived', String(archived));
    return request(`/admin/messages?${params.toString()}`);
  },
  markMessageRead: (id: string, isRead?: boolean) => request(`/admin/messages/${id}/read`, { method: 'PATCH', body: JSON.stringify({ isRead }) }),
  archiveMessage: (id: string, isArchived?: boolean) => request(`/admin/messages/${id}/archive`, { method: 'PATCH', body: JSON.stringify({ isArchived }) }),
  deleteMessage: (id: string) => request(`/admin/messages/${id}`, { method: 'DELETE' }),
};
