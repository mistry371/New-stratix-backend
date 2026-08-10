import { Router } from 'express';
import { createCrudController } from '../controllers/crudFactory.js';
import { Blog } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';
import { blogValidation, idParam, slugParam, paginationQuery } from '../middleware/validate.js';
import { catchAsync } from '../middleware/errorHandler.js';

const ctrl = createCrudController(Blog, {
  resourceName: 'Blog',
  searchFields: ['title', 'excerpt', 'tags'],
  populateFields: ['category'],
});

const router = Router();

// Public: only published posts
router.get('/', paginationQuery, catchAsync(async (req, res) => {
  // Force isPublished=true for public routes unless admin token present
  if (!req.headers.authorization) req.query.isPublished = 'true';
  return ctrl.getAll(req, res);
}));
router.get('/slug/:slug', slugParam, ctrl.getBySlug);
router.get('/:id', idParam, ctrl.getOne);

// Admin: full CRUD
router.post('/', authenticate, blogValidation, ctrl.create);
router.put('/:id', authenticate, idParam, ctrl.update);
router.delete('/:id', authenticate, idParam, ctrl.remove);

export default router;
