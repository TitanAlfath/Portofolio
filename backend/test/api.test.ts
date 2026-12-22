import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/server.js';
import http from 'http';

// Helper function to dispatch direct in-process request to Express app
function dispatchRequest(method: string, path: string, body?: any, headers?: Record<string, string>): Promise<{ status: number; body: any }> {
  return new Promise((resolve, reject) => {
    const server = http.createServer(app);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address() as any;
      const port = address.port;
      const reqHeaders = {
        'Content-Type': 'application/json',
        ...headers,
      };

      const req = http.request(
        {
          hostname: '127.0.0.1',
          port,
          path,
          method,
          headers: reqHeaders,
        },
        (res) => {
          let data = '';
          res.on('data', (chunk) => (data += chunk));
          res.on('end', () => {
            server.close();
            try {
              const parsed = JSON.parse(data);
              resolve({ status: res.statusCode || 500, body: parsed });
            } catch {
              resolve({ status: res.statusCode || 500, body: data });
            }
          });
        }
      );

      req.on('error', (err) => {
        server.close();
        reject(err);
      });

      if (body) {
        req.write(JSON.stringify(body));
      }
      req.end();
    });
  });
}

describe('In-Process End-to-End API Test Suite', () => {
  it('GET /api/v1/health should return ok and system status', async () => {
    const res = await dispatchRequest('GET', '/api/v1/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.status, 'ok');
    assert.equal(res.body.service, 'Titan Alfatah Portfolio Platform API');
    assert.ok(res.body.storageMode === 'firestore' || res.body.storageMode === 'local-fallback');
  });

  it('GET /api/v1/profile should return Titan Alfatah profile data', async () => {
    const res = await dispatchRequest('GET', '/api/v1/profile');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.fullName, 'Titan Alfatah');
    assert.ok(res.body.data.technicalSkills.languages.includes('TypeScript'));
  });

  it('GET /api/v1/overview should return profile, projects, and experiences', async () => {
    const res = await dispatchRequest('GET', '/api/v1/overview');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.profile.fullName, 'Titan Alfatah');
    assert.ok(Array.isArray(res.body.data.projects));
    assert.ok(Array.isArray(res.body.data.experiences));
  });

  it('Admin CRUD + Public GET /api/v1/projects + overview integration flow works end-to-end', async () => {
    const created = await dispatchRequest(
      'POST',
      '/api/v1/admin/projects',
      {
        title: 'Integrated Cloud Mesh',
        slug: 'integrated-cloud-mesh',
        summary: 'End-to-end verified cloud architecture project.',
        problemStatement: 'Cross-service latency and fragmented telemetry across clusters.',
        solutionOverview: 'Unified control plane with deterministic routing and observability.',
        technologies: ['TypeScript', 'Node.js', 'React'],
        category: 'Cloud & DevOps',
        status: 'Production',
        isFeatured: true,
        isPublished: true,
        order: 1,
        thumbnailUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31',
        galleryUrls: [],
        clientName: 'Acme Corp',
      },
      { 'Authorization': 'Bearer dev-admin-bypass-token' }
    );
    assert.equal(created.status, 201);
    assert.equal(created.body.success, true);
    const createdId = created.body.data.id;
    assert.ok(createdId);

    const res = await dispatchRequest('GET', '/api/v1/projects');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.ok(Array.isArray(res.body.data));
    assert.ok(res.body.data.some((p: any) => p.id === createdId && p.clientName === 'Acme Corp'));

    const stats = await dispatchRequest(
      'GET',
      '/api/v1/admin/dashboard/stats',
      undefined,
      { 'Authorization': 'Bearer dev-admin-bypass-token' }
    );
    assert.equal(stats.status, 200);
    assert.equal(stats.body.success, true);
    assert.ok(stats.body.data.totalProjects >= 1);

    const deleted = await dispatchRequest(
      'DELETE',
      `/api/v1/admin/projects/${createdId}`,
      undefined,
      { 'Authorization': 'Bearer dev-admin-bypass-token' }
    );
    assert.equal(deleted.status, 200);
  });

  it('POST /api/v1/contact should validate and store valid inquiry', async () => {
    const payload = {
      name: 'Dr. Michael Chen',
      email: 'mchen@mit.edu',
      subject: 'Distributed Systems Advisory Inquiry',
      inquiryType: 'Consultation',
      message: 'We are organizing an international workshop on cloud resiliency and would like to invite you.',
    };

    const res = await dispatchRequest('POST', '/api/v1/contact', payload);
    assert.equal(res.status, 201);
    assert.equal(res.body.success, true);
    assert.ok(res.body.data.id);
  });

  it('Admin endpoint /api/v1/admin/dashboard/stats should reject unauthenticated requests (401)', async () => {
    const res = await dispatchRequest('GET', '/api/v1/admin/dashboard/stats');
    assert.equal(res.status, 401);
    assert.equal(res.body.success, false);
    assert.equal(res.body.error.code, 'UNAUTHORIZED');
  });

  it('Admin endpoint with dev bypass token should authorize and return stats', async () => {
    const res = await dispatchRequest(
      'GET', 
      '/api/v1/admin/dashboard/stats', 
      undefined, 
      { 'Authorization': 'Bearer dev-admin-bypass-token' }
    );
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(typeof res.body.data.totalProjects, 'number');
  });
});
