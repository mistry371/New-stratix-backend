import { Router } from 'express';
import { createCrudController } from '../controllers/crudFactory.js';
import { Portfolio } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';
import { idParam, slugParam, paginationQuery } from '../middleware/validate.js';

const ctrl = createCrudController(Portfolio, {
  resourceName: 'Portfolio',
  searchFields: ['title', 'client', 'industryName'],
  populateFields: ['industry'],
});

const router = Router();

router.get('/', paginationQuery, ctrl.getAll);
router.get('/slug/:slug', slugParam, ctrl.getBySlug);
router.get('/:id', idParam, ctrl.getOne);
router.post('/', authenticate, ctrl.create);
router.put('/:id', authenticate, idParam, ctrl.update);
router.delete('/:id', authenticate, idParam, ctrl.remove);
router.patch('/reorder', authenticate, ctrl.reorder);

export default router;
