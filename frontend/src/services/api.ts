const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

let authToken: string | null = null;

export function setApiAuthToken(token: string | null) {
  authToken = token;
}

export function getApiAuthToken(): string | null {
  return authToken || localStorage.getItem('titan_admin_token');
}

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
  // Public
  getProfile: () => request('/profile'),
  getProjects: (category?: string, search?: string) => {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.append('category', category);
    if (search) params.append('search', search);
    return request(`/projects?${params.toString()}`);
  },
  getProjectBySlug: (slug: string) => request(`/projects/${slug}`),
  getExperiences: () => request('/experiences'),
  getOrganizations: () => request('/organizations'),
  getCertificates: () => request('/certificates'),
  getAchievements: () => request('/achievements'),
  getArticles: (category?: string, search?: string) => {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.append('category', category);
    if (search) params.append('search', search);
    return request(`/articles?${params.toString()}`);
  },
  getArticleBySlug: (slug: string) => request(`/articles/${slug}`),
  getGallery: (category?: string) => {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.append('category', category);
    return request(`/gallery?${params.toString()}`);
  },
  submitContact: (data: any) => request('/contact', { method: 'POST', body: JSON.stringify(data) }),

  // Admin
  getDashboardStats: () => request('/admin/dashboard/stats'),
  getAuditLogs: () => request('/admin/audit-logs'),
  updateProfile: (data: any) => request('/admin/profile', { method: 'PUT', body: JSON.stringify(data) }),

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

  // Admin Messages
  getAdminMessages: (archived = false) => request(`/admin/messages?archived=${archived}`),
  markMessageRead: (id: string, isRead: boolean) => request(`/admin/messages/${id}/read`, { method: 'PATCH', body: JSON.stringify({ isRead }) }),
  archiveMessage: (id: string, isArchived: boolean) => request(`/admin/messages/${id}/archive`, { method: 'PATCH', body: JSON.stringify({ isArchived }) }),
  deleteMessage: (id: string) => request(`/admin/messages/${id}`, { method: 'DELETE' }),
};
