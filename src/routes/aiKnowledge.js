import { Router } from 'express';
import { AIKnowledge } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';
import { createCrudController } from '../controllers/crudFactory.js';
import { catchAsync } from '../middleware/errorHandler.js';
import { idParam, paginationQuery } from '../middleware/validate.js';

const ctrl = createCrudController(AIKnowledge, {
  resourceName: 'AI Knowledge',
  searchFields: ['question', 'answer', 'context'],
});

const router = Router();

// Admin only
router.get('/', authenticate, paginationQuery, ctrl.getAll);
router.get('/:id', authenticate, idParam, ctrl.getOne);
router.post('/', authenticate, ctrl.create);
router.put('/:id', authenticate, idParam, ctrl.update);
router.delete('/:id', authenticate, idParam, ctrl.remove);

// Admin: bulk import knowledge
router.post('/bulk', authenticate, catchAsync(async (req, res) => {
  const { items } = req.body;
  if (!Array.isArray(items)) return res.status(400).json({ success: false, message: 'Items array required' });
  const docs = await AIKnowledge.insertMany(items, { ordered: false });
  res.status(201).json({ success: true, data: docs, count: docs.length });
}));

export default router;
