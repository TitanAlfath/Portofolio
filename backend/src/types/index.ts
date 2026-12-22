export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
}

export interface HeroStatsConfig {
  mode: 'auto' | 'manual';
  yearsExperience?: string;
  projectsCompleted?: string;
  happyClients?: string;
}

export interface UserProfile {
  fullName: string;
  title: string;
  bioHeadline: string;
  heroQuote?: string;
  heroStats?: HeroStatsConfig;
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
  avatarUrl?: string;
  socialLinks: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    email?: string;
    resumeUrl?: string;
  };
  maintenanceMode: boolean;
  updatedAt?: string;
}

export interface Project {
  id?: string;
  title: string;
  slug: string;
  summary: string;
  problemStatement: string;
  solutionOverview: string;
  technologies: string[];
  category: 'Full-Stack' | 'Systems & Backend' | 'Mobile' | 'Cloud & DevOps' | 'Research';
  status: 'In Development' | 'Production' | 'Archived';
  isFeatured: boolean;
  isPublished: boolean;
  order: number;
  thumbnailUrl: string;
  galleryUrls: string[];
  demoUrl?: string;
  githubUrl?: string;
  clientName?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Experience {
  id?: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  type: 'Full-time' | 'Contract' | 'Internship' | 'Part-time';
  description: string[];
  technologies: string[];
  order: number;
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Organization {
  id?: string;
  role: string;
  organization: string;
  period: string;
  type: 'Leadership' | 'Committee' | 'Volunteering';
  description: string[];
  highlights?: string;
  order: number;
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Certificate {
  id?: string;
  title: string;
  issuer: string;
  issueDate: string;
  expirationDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  fileUrl?: string;
  skills: string[];
  order: number;
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Achievement {
  id?: string;
  title: string;
  event: string;
  issuer: string;
  date: string;
  category: 'Competition' | 'Academic' | 'Honor' | 'Grant';
  description: string;
  rank?: string;
  mediaUrl?: string;
  order: number;
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Article {
  id?: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  tags: string[];
  coverImageUrl?: string;
  publishedAt?: string;
  isPublished: boolean;
  readTimeMinutes: number;
  viewsCount?: number;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
  };
  createdAt?: string;
  updatedAt?: string;
}

export interface GalleryItem {
  id?: string;
  title: string;
  caption: string;
  imageUrl: string;
  category: 'Conference' | 'Field Work' | 'Hackathon' | 'Project Demo' | 'Leadership';
  date: string;
  location?: string;
  isFeatured: boolean;
  isPublished: boolean;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  subject: string;
  inquiryType: 'General' | 'Project Collaboration' | 'Consultation' | 'Speaking';
  message: string;
  ipAddress?: string;
  isRead: boolean;
  isArchived: boolean;
  createdAt?: string;
}

export interface AuditLog {
  id?: string;
  adminUid: string;
  adminEmail: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'SETTINGS_UPDATE';
  collection: string;
  documentId: string;
  details?: Record<string, any>;
  timestamp?: string;
}
