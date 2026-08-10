import { Router } from 'express';
import { createCrudController } from '../controllers/crudFactory.js';
import { Career } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';
import { idParam, slugParam, paginationQuery } from '../middleware/validate.js';

const ctrl = createCrudController(Career, {
  resourceName: 'Career',
  searchFields: ['title', 'department', 'location'],
});

const router = Router();

router.get('/', paginationQuery, ctrl.getAll);
router.get('/slug/:slug', slugParam, ctrl.getBySlug);
router.get('/:id', idParam, ctrl.getOne);
router.post('/', authenticate, ctrl.create);
router.put('/:id', authenticate, idParam, ctrl.update);
router.delete('/:id', authenticate, idParam, ctrl.remove);

export default router;
