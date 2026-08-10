import { Router } from 'express';
import { createCrudController } from '../controllers/crudFactory.js';
import { FAQ } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';
import { idParam, paginationQuery } from '../middleware/validate.js';

const ctrl = createCrudController(FAQ, {
  resourceName: 'FAQ',
  searchFields: ['question', 'answer'],
});

const router = Router();

router.get('/', paginationQuery, ctrl.getAll);
router.get('/:id', idParam, ctrl.getOne);
router.post('/', authenticate, ctrl.create);
router.put('/:id', authenticate, idParam, ctrl.update);
router.delete('/:id', authenticate, idParam, ctrl.remove);
router.patch('/reorder', authenticate, ctrl.reorder);

export default router;
