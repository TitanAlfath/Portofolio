import { Request, Response, NextFunction } from 'express';
import { FirestoreService } from '../services/firestore.service.js';
import { contactMessageSchema } from '../validators/schemas.js';

export const PublicController = {
  async getOverview(_req: Request, res: Response, next: NextFunction) {
    try {
      const [profile, projects, experiences] = await Promise.all([
        FirestoreService.getProfile(),
        FirestoreService.getProjects(true),
        FirestoreService.getExperiences(true),
      ]);
      res.json({
        success: true,
        data: { profile, projects, experiences },
      });
    } catch (err) {
      next(err);
    }
  },

  async getProfile(_req: Request, res: Response, next: NextFunction) {
    try {
      const profile = await FirestoreService.getProfile();
      res.json({ success: true, data: profile });
    } catch (err) {
      next(err);
    }
  },

  async getProjects(req: Request, res: Response, next: NextFunction) {
    try {
      const category = req.query.category as string | undefined;
      const search = req.query.search as string | undefined;
      let projects = await FirestoreService.getProjects(true, category);

      if (search) {
        const query = search.toLowerCase();
        projects = projects.filter(
          (p) =>
            p.title.toLowerCase().includes(query) ||
            p.summary.toLowerCase().includes(query) ||
            p.technologies.some((t) => t.toLowerCase().includes(query))
        );
      }

      res.json({
        success: true,
        data: projects,
        meta: { total: projects.length },
      });
    } catch (err) {
      next(err);
    }
  },

  async getProjectBySlug(req: Request, res: Response, next: NextFunction) {
    try {
      const project = await FirestoreService.getProjectBySlug(req.params.slug);
      if (!project || !project.isPublished) {
        res.status(404).json({
          success: false,
          error: { code: 'NOT_FOUND', message: 'Project not found' },
        });
        return;
      }
      res.json({ success: true, data: project });
    } catch (err) {
      next(err);
    }
  },

  async getExperiences(_req: Request, res: Response, next: NextFunction) {
    try {
      const experiences = await FirestoreService.getExperiences(true);
      res.json({ success: true, data: experiences });
    } catch (err) {
      next(err);
    }
  },

  async getOrganizations(_req: Request, res: Response, next: NextFunction) {
    try {
      const orgs = await FirestoreService.getOrganizations(true);
      res.json({ success: true, data: orgs });
    } catch (err) {
      next(err);
    }
  },

  async getCertificates(_req: Request, res: Response, next: NextFunction) {
    try {
      const certs = await FirestoreService.getCertificates(true);
      res.json({ success: true, data: certs });
    } catch (err) {
      next(err);
    }
  },

  async getAchievements(_req: Request, res: Response, next: NextFunction) {
    try {
      const achievements = await FirestoreService.getAchievements(true);
      res.json({ success: true, data: achievements });
    } catch (err) {
      next(err);
    }
  },

  async getArticles(req: Request, res: Response, next: NextFunction) {
    try {
      const category = req.query.category as string | undefined;
      const search = req.query.search as string | undefined;
      let articles = await FirestoreService.getArticles(true, category);

      if (search) {
        const query = search.toLowerCase();
        articles = articles.filter(
          (a) =>
            a.title.toLowerCase().includes(query) ||
            a.summary.toLowerCase().includes(query) ||
            a.tags.some((t) => t.toLowerCase().includes(query))
        );
      }

      res.json({
        success: true,
        data: articles,
        meta: { total: articles.length },
      });
    } catch (err) {
      next(err);
    }
  },

  async getArticleBySlug(req: Request, res: Response, next: NextFunction) {
    try {
      const article = await FirestoreService.getArticleBySlug(req.params.slug);
      if (!article || !article.isPublished) {
        res.status(404).json({
          success: false,
          error: { code: 'NOT_FOUND', message: 'Article not found' },
        });
        return;
      }
      res.json({ success: true, data: article });
    } catch (err) {
      next(err);
    }
  },

  async getGallery(req: Request, res: Response, next: NextFunction) {
    try {
      const category = req.query.category as string | undefined;
      const gallery = await FirestoreService.getGallery(true, category);
      res.json({ success: true, data: gallery });
    } catch (err) {
      next(err);
    }
  },

  async submitContact(req: Request, res: Response, next: NextFunction) {
    try {
      const validated = contactMessageSchema.parse(req.body);
      const ipAddress = req.ip || req.socket.remoteAddress || 'unknown';

      const message = await FirestoreService.createMessage({
        ...validated,
        ipAddress,
      });

      res.status(201).json({
        success: true,
        message: 'Thank you for reaching out. Your message has been received.',
        data: { id: message.id },
      });
    } catch (err) {
      next(err);
    }
  },
};
