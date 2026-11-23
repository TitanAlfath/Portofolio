import { Router } from 'express';
import { AdminController } from '../controllers/admin.controller.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

// Apply Authentication and Role-Based Authorization Guard to all admin routes
router.use(requireAuth, requireAdmin);

// Dashboard & Stats
router.get('/dashboard/stats', AdminController.getDashboardStats);
router.get('/audit-logs', AdminController.getAuditLogs);

// Profile
router.put('/profile', AdminController.updateProfile);

// Projects
router.get('/projects', AdminController.getAllProjects);
router.post('/projects', AdminController.createProject);
router.put('/projects/:id', AdminController.updateProject);
router.delete('/projects/:id', AdminController.deleteProject);

// Experiences
router.get('/experiences', AdminController.getAllExperiences);
router.post('/experiences', AdminController.createExperience);
router.put('/experiences/:id', AdminController.updateExperience);
router.delete('/experiences/:id', AdminController.deleteExperience);

// Organizations
router.get('/organizations', AdminController.getAllOrganizations);
router.post('/organizations', AdminController.createOrganization);
router.put('/organizations/:id', AdminController.updateOrganization);
router.delete('/organizations/:id', AdminController.deleteOrganization);

// Certificates
router.get('/certificates', AdminController.getAllCertificates);
router.post('/certificates', AdminController.createCertificate);
router.put('/certificates/:id', AdminController.updateCertificate);
router.delete('/certificates/:id', AdminController.deleteCertificate);

// Achievements
router.get('/achievements', AdminController.getAllAchievements);
router.post('/achievements', AdminController.createAchievement);
router.put('/achievements/:id', AdminController.updateAchievement);
router.delete('/achievements/:id', AdminController.deleteAchievement);

// Articles
router.get('/articles', AdminController.getAllArticles);
router.post('/articles', AdminController.createArticle);
router.put('/articles/:id', AdminController.updateArticle);
router.delete('/articles/:id', AdminController.deleteArticle);

// Gallery
router.get('/gallery', AdminController.getAllGallery);
router.post('/gallery', AdminController.createGalleryItem);
router.put('/gallery/:id', AdminController.updateGalleryItem);
router.delete('/gallery/:id', AdminController.deleteGalleryItem);

// Messages
router.get('/messages', AdminController.getMessages);
router.patch('/messages/:id/read', AdminController.markMessageRead);
router.patch('/messages/:id/archive', AdminController.archiveMessage);
router.delete('/messages/:id', AdminController.deleteMessage);

export default router;
