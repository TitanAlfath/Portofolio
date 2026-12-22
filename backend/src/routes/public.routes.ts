import { Router } from 'express';
import { PublicController } from '../controllers/public.controller.js';
import { contactFormLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.get('/overview', PublicController.getOverview);
router.get('/profile', PublicController.getProfile);
router.get('/projects', PublicController.getProjects);
router.get('/projects/:slug', PublicController.getProjectBySlug);
router.get('/experiences', PublicController.getExperiences);
router.get('/organizations', PublicController.getOrganizations);
router.get('/certificates', PublicController.getCertificates);
router.get('/achievements', PublicController.getAchievements);
router.get('/articles', PublicController.getArticles);
router.get('/articles/:slug', PublicController.getArticleBySlug);
router.get('/gallery', PublicController.getGallery);
router.post('/contact', contactFormLimiter, PublicController.submitContact);

export default router;
