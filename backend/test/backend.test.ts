import test, { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { 
  projectSchema, 
  contactMessageSchema, 
  experienceSchema, 
  certificateSchema,
  profileSettingsSchema 
} from '../src/validators/schemas.js';
import { computeHeroStats } from '../../frontend/src/utils/portfolioStats.js';

describe('Backend Zod Validation Schemas', () => {
  it('should validate valid project payload successfully', () => {
    const validProject = {
      title: 'Aura Job Orchestrator',
      slug: 'aura-job-orchestrator',
      summary: 'High performance task engine',
      problemStatement: 'Heavy background loads causing lag and memory bloat in production systems.',
      solutionOverview: 'Architected distributed queue using Redis and Go worker pools.',
      technologies: ['Node.js', 'Redis', 'Docker'],
      category: 'Systems & Backend',
      status: 'Production',
      thumbnailUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31',
      galleryUrls: [],
    };

    const parsed = projectSchema.parse(validProject);
    assert.equal(parsed.title, 'Aura Job Orchestrator');
    assert.equal(parsed.isPublished, true); // default applied
  });

  it('should reject invalid project with illegal slug format', () => {
    const invalidProject = {
      title: 'Invalid Slug Project',
      slug: 'Invalid Slug With Spaces!',
      summary: 'Test summary',
      problemStatement: 'Problem statement text that is long enough.',
      solutionOverview: 'Solution overview text that is long enough.',
      technologies: ['Node.js'],
      category: 'Full-Stack',
      status: 'In Development',
      thumbnailUrl: 'https://example.com/img.jpg',
    };

    assert.throws(() => {
      projectSchema.parse(invalidProject);
    }, /Slug must be alphanumeric lowercase with dashes/);
  });

  it('should validate contact message and reject invalid email', () => {
    const invalidEmail = {
      name: 'John Doe',
      email: 'not-an-email',
      subject: 'Inquiry',
      message: 'Hello, this is a test collaboration message.',
    };

    assert.throws(() => {
      contactMessageSchema.parse(invalidEmail);
    }, /Invalid email address/);

    const validMessage = {
      name: 'Jane Doe',
      email: 'jane@example.com',
      subject: 'Speaking Inquiry',
      message: 'We would love to invite you to speak at our engineering summit.',
    };

    const parsed = contactMessageSchema.parse(validMessage);
    assert.equal(parsed.email, 'jane@example.com');
  });

  it('should validate experience schema requirements', () => {
    const validExp = {
      role: 'Staff Engineer',
      company: 'Tech Corp',
      location: 'Remote',
      startDate: '2023-01',
      type: 'Full-time',
      description: ['Led engineering excellence initiatives', 'Architected multi-region failover'],
      technologies: ['TypeScript', 'Kubernetes'],
    };

    const parsed = experienceSchema.parse(validExp);
    assert.equal(parsed.role, 'Staff Engineer');
    assert.equal(parsed.isCurrent, false);
  });

  it('should validate profileSettingsSchema with heroQuote and heroStats', () => {
    const payload = {
      fullName: 'Titan Alfatah',
      title: 'Software Architect',
      bioHeadline: 'Building scalable distributed cloud systems.',
      heroQuote: 'Crafted with precision.',
      heroStats: {
        mode: 'auto',
        yearsExperience: '3+',
        projectsCompleted: '40+',
        happyClients: '20+',
      },
      aboutParagraphs: ['Engineering scalable solutions.'],
      education: [],
      technicalSkills: {
        languages: ['TypeScript'],
        frameworks: ['React'],
        cloudAndDevOps: ['GCP'],
        architectureAndDatabases: ['PostgreSQL'],
        toolsAndMethods: ['Git'],
      },
      interests: ['Cloud'],
      socialLinks: {},
      maintenanceMode: false,
    };

    const parsed = profileSettingsSchema.parse(payload);
    assert.equal(parsed.heroQuote, 'Crafted with precision.');
    assert.equal(parsed.heroStats?.mode, 'auto');
    assert.equal(parsed.heroStats?.happyClients, '20+');
  });
});

describe('Hero Stats Auto-Calculation', () => {
  const baseProfile = {
    fullName: 'Titan Alfatah',
    title: 'Software Architect',
    bioHeadline: 'Bio',
    aboutParagraphs: ['About'],
    education: [],
    technicalSkills: {
      languages: [],
      frameworks: [],
      cloudAndDevOps: [],
      architectureAndDatabases: [],
      toolsAndMethods: [],
    },
    interests: [],
    socialLinks: {},
    maintenanceMode: false,
    heroStats: {
      mode: 'auto' as const,
      yearsExperience: '',
      projectsCompleted: '',
      happyClients: '10+',
    },
  };

  it('computes years experience (merging overlaps), completed projects, and unique clients automatically', () => {
    const now = new Date('2026-12-15T00:00:00Z');
    const experiences: any[] = [
      { startDate: '2023-01', endDate: '2025-01', isCurrent: false, isPublished: true },
      { startDate: '2024-06', endDate: '', isCurrent: true, isPublished: true },
    ];
    const projects: any[] = [
      { status: 'Production', isPublished: true, clientName: 'Acme Corp' },
      { status: 'Archived', isPublished: true, clientName: 'Beta Ltd' },
      { status: 'Production', isPublished: true, clientName: 'acme corp' },
      { status: 'In Development', isPublished: true, clientName: 'Gamma Inc' },
      { status: 'Production', isPublished: false, clientName: 'Hidden Client' },
    ];

    const stats = computeHeroStats(baseProfile, projects, experiences, now);
    // 2023-01..2026-12 inclusive = 48 months = 4+ years
    assert.equal(stats.rawExperienceMonths, 48);
    assert.equal(stats.yearsExperience, '4+');
    // 3 published projects not In Development
    assert.equal(stats.projectsCompleted, '3+');
    // Unique clients across published projects: Acme Corp, Beta Ltd, Gamma Inc -> 3
    assert.equal(stats.happyClients, '3+');
  });

  it('respects manual mode overrides when configured', () => {
    const profileManual = {
      ...baseProfile,
      heroStats: {
        mode: 'manual' as const,
        yearsExperience: '5+',
        projectsCompleted: '50+',
        happyClients: '25+',
      },
    };
    const stats = computeHeroStats(profileManual, [], []);
    assert.equal(stats.yearsExperience, '5+');
    assert.equal(stats.projectsCompleted, '50+');
    assert.equal(stats.happyClients, '25+');
  });
});
