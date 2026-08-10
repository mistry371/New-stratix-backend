import { Router } from 'express';
import { createCrudController } from '../controllers/crudFactory.js';
import { Testimonial } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';
import { idParam, paginationQuery } from '../middleware/validate.js';

const ctrl = createCrudController(Testimonial, {
  resourceName: 'Testimonial',
  searchFields: ['name', 'company', 'quote'],
});

const router = Router();

router.get('/', paginationQuery, ctrl.getAll);
router.get('/:id', idParam, ctrl.getOne);
router.post('/', ctrl.create); // Public: visitors can submit testimonials (pending approval)
router.put('/:id', authenticate, idParam, ctrl.update);
router.delete('/:id', authenticate, idParam, ctrl.remove);
router.patch('/reorder', authenticate, ctrl.reorder);

export default router;
