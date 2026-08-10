import { Router } from 'express';
import { createCrudController } from '../controllers/crudFactory.js';
import { Service } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';
import { serviceValidation, idParam, slugParam, paginationQuery } from '../middleware/validate.js';

const publicCtrl = createCrudController(Service, {
  resourceName: 'Service',
  searchFields: ['title', 'tagline', 'desc'],
});

const router = Router();

// ── Public routes ──────────────────────────────────────────────
router.get('/', paginationQuery, publicCtrl.getAll);
router.get('/slug/:slug', slugParam, publicCtrl.getBySlug);
router.get('/:id', idParam, publicCtrl.getOne);

// ── Admin-protected routes ─────────────────────────────────────
router.post('/', authenticate, serviceValidation, publicCtrl.create);
router.put('/:id', authenticate, idParam, publicCtrl.update);
router.delete('/:id', authenticate, idParam, publicCtrl.remove);
router.patch('/reorder', authenticate, publicCtrl.reorder);

export default router;
