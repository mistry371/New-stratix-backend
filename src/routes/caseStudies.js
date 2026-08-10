import { Router } from 'express';
import { createCrudController } from '../controllers/crudFactory.js';
import { CaseStudy } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';
import { idParam, slugParam, paginationQuery } from '../middleware/validate.js';

const ctrl = createCrudController(CaseStudy, {
  resourceName: 'Case Study',
  searchFields: ['title', 'client', 'industry'],
  populateFields: ['relatedServices'],
});

const router = Router();

router.get('/', paginationQuery, ctrl.getAll);
router.get('/slug/:slug', slugParam, ctrl.getBySlug);
router.get('/:id', idParam, ctrl.getOne);
router.post('/', authenticate, ctrl.create);
router.put('/:id', authenticate, idParam, ctrl.update);
router.delete('/:id', authenticate, idParam, ctrl.remove);

export default router;
