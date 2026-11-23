import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { FirestoreService } from '../services/firestore.service.js';
import {
  projectSchema,
  experienceSchema,
  organizationSchema,
  certificateSchema,
  achievementSchema,
  articleSchema,
  gallerySchema,
  profileSettingsSchema,
} from '../validators/schemas.js';

export const AdminController = {
  // Dashboard & Stats
  async getDashboardStats(_req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const stats = await FirestoreService.getDashboardStats();
      res.json({ success: true, data: stats });
    } catch (err) {
      next(err);
    }
  },

  async getAuditLogs(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const logs = await FirestoreService.getAuditLogs(limit);
      res.json({ success: true, data: logs });
    } catch (err) {
      next(err);
    }
  },

  // Profile Settings
  async updateProfile(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const validated = profileSettingsSchema.parse(req.body);
      const updated = await FirestoreService.updateProfile(
        validated,
        req.user!.uid,
        req.user!.email || 'admin'
      );
      res.json({ success: true, data: updated, message: 'Profile updated successfully' });
    } catch (err) {
      next(err);
    }
  },

  // Projects CRUD
  async getAllProjects(_req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const projects = await FirestoreService.getProjects(false);
      res.json({ success: true, data: projects });
    } catch (err) {
      next(err);
    }
  },

  async createProject(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const validated = projectSchema.parse(req.body);
      const created = await FirestoreService.createProject(
        validated,
        req.user!.uid,
        req.user!.email || 'admin'
      );
      res.status(201).json({ success: true, data: created, message: 'Project created' });
    } catch (err) {
      next(err);
    }
  },

  async updateProject(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const validated = projectSchema.partial().parse(req.body);
      const updated = await FirestoreService.updateProject(
        req.params.id,
        validated,
        req.user!.uid,
        req.user!.email || 'admin'
      );
      if (!updated) {
        res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Project not found' } });
        return;
      }
      res.json({ success: true, data: updated, message: 'Project updated' });
    } catch (err) {
      next(err);
    }
  },

  async deleteProject(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      await FirestoreService.deleteProject(req.params.id, req.user!.uid, req.user!.email || 'admin');
      res.json({ success: true, message: 'Project deleted' });
    } catch (err) {
      next(err);
    }
  },

  // Experiences CRUD
  async getAllExperiences(_req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const experiences = await FirestoreService.getExperiences(false);
      res.json({ success: true, data: experiences });
    } catch (err) {
      next(err);
    }
  },

  async createExperience(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const validated = experienceSchema.parse(req.body);
      const created = await FirestoreService.createExperience(
        validated,
        req.user!.uid,
        req.user!.email || 'admin'
      );
      res.status(201).json({ success: true, data: created, message: 'Experience created' });
    } catch (err) {
      next(err);
    }
  },

  async updateExperience(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const validated = experienceSchema.partial().parse(req.body);
      const updated = await FirestoreService.updateExperience(
        req.params.id,
        validated,
        req.user!.uid,
        req.user!.email || 'admin'
      );
      if (!updated) {
        res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Experience not found' } });
        return;
      }
      res.json({ success: true, data: updated, message: 'Experience updated' });
    } catch (err) {
      next(err);
    }
  },

  async deleteExperience(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      await FirestoreService.deleteExperience(req.params.id, req.user!.uid, req.user!.email || 'admin');
      res.json({ success: true, message: 'Experience deleted' });
    } catch (err) {
      next(err);
    }
  },

  // Organizations CRUD
  async getAllOrganizations(_req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const orgs = await FirestoreService.getOrganizations(false);
      res.json({ success: true, data: orgs });
    } catch (err) {
      next(err);
    }
  },

  async createOrganization(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const validated = organizationSchema.parse(req.body);
      const created = await FirestoreService.createOrganization(
        validated,
        req.user!.uid,
        req.user!.email || 'admin'
      );
      res.status(201).json({ success: true, data: created, message: 'Organization created' });
    } catch (err) {
      next(err);
    }
  },

  async updateOrganization(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const validated = organizationSchema.partial().parse(req.body);
      const updated = await FirestoreService.updateOrganization(
        req.params.id,
        validated,
        req.user!.uid,
        req.user!.email || 'admin'
      );
      if (!updated) {
        res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Organization not found' } });
        return;
      }
      res.json({ success: true, data: updated, message: 'Organization updated' });
    } catch (err) {
      next(err);
    }
  },

  async deleteOrganization(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      await FirestoreService.deleteOrganization(req.params.id, req.user!.uid, req.user!.email || 'admin');
      res.json({ success: true, message: 'Organization deleted' });
    } catch (err) {
      next(err);
    }
  },

  // Certificates CRUD
  async getAllCertificates(_req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const certs = await FirestoreService.getCertificates(false);
      res.json({ success: true, data: certs });
    } catch (err) {
      next(err);
    }
  },

  async createCertificate(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const validated = certificateSchema.parse(req.body);
      const created = await FirestoreService.createCertificate(
        validated,
        req.user!.uid,
        req.user!.email || 'admin'
      );
      res.status(201).json({ success: true, data: created, message: 'Certificate created' });
    } catch (err) {
      next(err);
    }
  },

  async updateCertificate(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const validated = certificateSchema.partial().parse(req.body);
      const updated = await FirestoreService.updateCertificate(
        req.params.id,
        validated,
        req.user!.uid,
        req.user!.email || 'admin'
      );
      if (!updated) {
        res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Certificate not found' } });
        return;
      }
      res.json({ success: true, data: updated, message: 'Certificate updated' });
    } catch (err) {
      next(err);
    }
  },

  async deleteCertificate(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      await FirestoreService.deleteCertificate(req.params.id, req.user!.uid, req.user!.email || 'admin');
      res.json({ success: true, message: 'Certificate deleted' });
    } catch (err) {
      next(err);
    }
  },

  // Achievements CRUD
  async getAllAchievements(_req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const achs = await FirestoreService.getAchievements(false);
      res.json({ success: true, data: achs });
    } catch (err) {
      next(err);
    }
  },

  async createAchievement(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const validated = achievementSchema.parse(req.body);
      const created = await FirestoreService.createAchievement(
        validated,
        req.user!.uid,
        req.user!.email || 'admin'
      );
      res.status(201).json({ success: true, data: created, message: 'Achievement created' });
    } catch (err) {
      next(err);
    }
  },

  async updateAchievement(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const validated = achievementSchema.partial().parse(req.body);
      const updated = await FirestoreService.updateAchievement(
        req.params.id,
        validated,
        req.user!.uid,
        req.user!.email || 'admin'
      );
      if (!updated) {
        res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Achievement not found' } });
        return;
      }
      res.json({ success: true, data: updated, message: 'Achievement updated' });
    } catch (err) {
      next(err);
    }
  },

  async deleteAchievement(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      await FirestoreService.deleteAchievement(req.params.id, req.user!.uid, req.user!.email || 'admin');
      res.json({ success: true, message: 'Achievement deleted' });
    } catch (err) {
      next(err);
    }
  },

  // Articles CRUD
  async getAllArticles(_req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const articles = await FirestoreService.getArticles(false);
      res.json({ success: true, data: articles });
    } catch (err) {
      next(err);
    }
  },

  async createArticle(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const validated = articleSchema.parse(req.body);
      const created = await FirestoreService.createArticle(
        validated,
        req.user!.uid,
        req.user!.email || 'admin'
      );
      res.status(201).json({ success: true, data: created, message: 'Article created' });
    } catch (err) {
      next(err);
    }
  },

  async updateArticle(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const validated = articleSchema.partial().parse(req.body);
      const updated = await FirestoreService.updateArticle(
        req.params.id,
        validated,
        req.user!.uid,
        req.user!.email || 'admin'
      );
      if (!updated) {
        res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Article not found' } });
        return;
      }
      res.json({ success: true, data: updated, message: 'Article updated' });
    } catch (err) {
      next(err);
    }
  },

  async deleteArticle(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      await FirestoreService.deleteArticle(req.params.id, req.user!.uid, req.user!.email || 'admin');
      res.json({ success: true, message: 'Article deleted' });
    } catch (err) {
      next(err);
    }
  },

  // Gallery CRUD
  async getAllGallery(_req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const gallery = await FirestoreService.getGallery(false);
      res.json({ success: true, data: gallery });
    } catch (err) {
      next(err);
    }
  },

  async createGalleryItem(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const validated = gallerySchema.parse(req.body);
      const created = await FirestoreService.createGalleryItem(
        validated,
        req.user!.uid,
        req.user!.email || 'admin'
      );
      res.status(201).json({ success: true, data: created, message: 'Gallery item created' });
    } catch (err) {
      next(err);
    }
  },

  async updateGalleryItem(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const validated = gallerySchema.partial().parse(req.body);
      const updated = await FirestoreService.updateGalleryItem(
        req.params.id,
        validated,
        req.user!.uid,
        req.user!.email || 'admin'
      );
      if (!updated) {
        res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Gallery item not found' } });
        return;
      }
      res.json({ success: true, data: updated, message: 'Gallery item updated' });
    } catch (err) {
      next(err);
    }
  },

  async deleteGalleryItem(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      await FirestoreService.deleteGalleryItem(req.params.id, req.user!.uid, req.user!.email || 'admin');
      res.json({ success: true, message: 'Gallery item deleted' });
    } catch (err) {
      next(err);
    }
  },

  // Messages Management
  async getMessages(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const isArchived = req.query.archived === 'true';
      const messages = await FirestoreService.getMessages(isArchived);
      res.json({ success: true, data: messages });
    } catch (err) {
      next(err);
    }
  },

  async markMessageRead(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const isRead = req.body.isRead !== false;
      await FirestoreService.markMessageRead(req.params.id, isRead);
      res.json({ success: true, message: `Message marked as ${isRead ? 'read' : 'unread'}` });
    } catch (err) {
      next(err);
    }
  },

  async archiveMessage(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const isArchived = req.body.isArchived !== false;
      await FirestoreService.archiveMessage(req.params.id, isArchived);
      res.json({ success: true, message: `Message ${isArchived ? 'archived' : 'unarchived'}` });
    } catch (err) {
      next(err);
    }
  },

  async deleteMessage(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      await FirestoreService.deleteMessage(req.params.id);
      res.json({ success: true, message: 'Message deleted' });
    } catch (err) {
      next(err);
    }
  },
};
