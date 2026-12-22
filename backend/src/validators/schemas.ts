import { z } from 'zod';

export const projectSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters'),
  slug: z.string().min(2, 'Slug must be at least 2 characters').regex(/^[a-z0-9-]+$/, 'Slug must be alphanumeric lowercase with dashes'),
  summary: z.string().min(5, 'Summary must be at least 5 characters'),
  problemStatement: z.string().min(10, 'Problem statement must be detailed'),
  solutionOverview: z.string().min(10, 'Solution overview must be detailed'),
  technologies: z.array(z.string()).min(1, 'At least one technology is required'),
  category: z.enum(['Full-Stack', 'Systems & Backend', 'Mobile', 'Cloud & DevOps', 'Research']),
  status: z.enum(['In Development', 'Production', 'Archived']),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  order: z.number().int().default(0),
  thumbnailUrl: z.string().url('Invalid thumbnail URL').or(z.string().min(1)),
  galleryUrls: z.array(z.string()).default([]),
  demoUrl: z.string().url('Invalid demo URL').optional().or(z.literal('')),
  githubUrl: z.string().url('Invalid GitHub URL').optional().or(z.literal('')),
  clientName: z.string().optional().or(z.literal('')),
});

export const experienceSchema = z.object({
  role: z.string().min(2, 'Role must be at least 2 characters'),
  company: z.string().min(2, 'Company must be at least 2 characters'),
  location: z.string().min(2, 'Location is required'),
  startDate: z.string().min(4, 'Valid start date is required'),
  endDate: z.string().optional().or(z.literal('')),
  isCurrent: z.boolean().default(false),
  type: z.enum(['Full-time', 'Contract', 'Internship', 'Part-time']),
  description: z.array(z.string()).min(1, 'At least one description bullet is required'),
  technologies: z.array(z.string()).default([]),
  order: z.number().int().default(0),
  isPublished: z.boolean().default(true),
});

export const organizationSchema = z.object({
  role: z.string().min(2, 'Role must be at least 2 characters'),
  organization: z.string().min(2, 'Organization must be at least 2 characters'),
  period: z.string().min(2, 'Period is required'),
  type: z.enum(['Leadership', 'Committee', 'Volunteering']),
  description: z.array(z.string()).min(1, 'At least one description bullet is required'),
  highlights: z.string().optional().or(z.literal('')),
  order: z.number().int().default(0),
  isPublished: z.boolean().default(true),
});

export const certificateSchema = z.object({
  title: z.string().min(2, 'Certificate title must be at least 2 characters'),
  issuer: z.string().min(2, 'Issuer is required'),
  issueDate: z.string().min(4, 'Issue date is required'),
  expirationDate: z.string().optional().or(z.literal('')),
  credentialId: z.string().optional().or(z.literal('')),
  credentialUrl: z.string().url('Invalid credential URL').optional().or(z.literal('')),
  fileUrl: z.string().optional().or(z.literal('')),
  skills: z.array(z.string()).default([]),
  order: z.number().int().default(0),
  isPublished: z.boolean().default(true),
});

export const achievementSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters'),
  event: z.string().min(2, 'Event is required'),
  issuer: z.string().min(2, 'Issuer is required'),
  date: z.string().min(4, 'Date is required'),
  category: z.enum(['Competition', 'Academic', 'Honor', 'Grant']),
  description: z.string().min(5, 'Description is required'),
  rank: z.string().optional().or(z.literal('')),
  mediaUrl: z.string().optional().or(z.literal('')),
  order: z.number().int().default(0),
  isPublished: z.boolean().default(true),
});

export const articleSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters'),
  slug: z.string().min(2, 'Slug must be at least 2 characters').regex(/^[a-z0-9-]+$/, 'Slug must be alphanumeric lowercase with dashes'),
  summary: z.string().min(10, 'Summary is required'),
  content: z.string().min(20, 'Content must be substantive'),
  category: z.string().min(2, 'Category is required'),
  tags: z.array(z.string()).default([]),
  coverImageUrl: z.string().optional().or(z.literal('')),
  isPublished: z.boolean().default(false),
  readTimeMinutes: z.number().int().min(1).default(5),
  seo: z.object({
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    keywords: z.array(z.string()).optional(),
  }).optional(),
});

export const gallerySchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters'),
  caption: z.string().min(2, 'Caption is required'),
  imageUrl: z.string().min(1, 'Image URL is required'),
  category: z.enum(['Conference', 'Field Work', 'Hackathon', 'Project Demo', 'Leadership']),
  date: z.string().min(4, 'Date is required'),
  location: z.string().optional().or(z.literal('')),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  order: z.number().int().default(0),
});

export const contactMessageSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(3, 'Subject must be at least 3 characters').max(150),
  inquiryType: z.enum(['General', 'Project Collaboration', 'Consultation', 'Speaking']).default('General'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(3000),
});

export const profileSettingsSchema = z.object({
  fullName: z.string().min(2),
  title: z.string().min(2),
  bioHeadline: z.string().min(5),
  heroQuote: z.string().optional().default('Turning ideas into powerful digital experiences.'),
  heroStats: z.object({
    mode: z.enum(['auto', 'manual']).default('auto'),
    yearsExperience: z.string().optional().default(''),
    projectsCompleted: z.string().optional().default(''),
    happyClients: z.string().optional().default(''),
  }).optional(),
  aboutParagraphs: z.array(z.string()).min(1),
  education: z.array(z.object({
    institution: z.string(),
    degree: z.string(),
    major: z.string(),
    startYear: z.string(),
    endYear: z.string(),
    achievements: z.array(z.string()).default([]),
  })),
  technicalSkills: z.object({
    languages: z.array(z.string()),
    frameworks: z.array(z.string()),
    cloudAndDevOps: z.array(z.string()),
    architectureAndDatabases: z.array(z.string()),
    toolsAndMethods: z.array(z.string()),
  }),
  interests: z.array(z.string()),
  avatarUrl: z.string().optional().or(z.literal('')),
  socialLinks: z.object({
    github: z.string().optional(),
    linkedin: z.string().optional(),
    twitter: z.string().optional(),
    email: z.string().optional(),
    resumeUrl: z.string().optional(),
  }),
  maintenanceMode: z.boolean().default(false),
});
