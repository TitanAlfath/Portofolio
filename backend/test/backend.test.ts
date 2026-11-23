import test, { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { 
  projectSchema, 
  contactMessageSchema, 
  experienceSchema, 
  certificateSchema 
} from '../src/validators/schemas.js';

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
});
