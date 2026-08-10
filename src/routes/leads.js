import { Router } from 'express';
import { Lead } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';
import { createCrudController } from '../controllers/crudFactory.js';
import { catchAsync, NotFoundError } from '../middleware/errorHandler.js';
import { leadValidation, idParam, paginationQuery } from '../middleware/validate.js';
import { body, param } from '../middleware/validate.js';

const ctrl = createCrudController(Lead, {
  resourceName: 'Lead',
  searchFields: ['name', 'email', 'company'],
  populateFields: ['assignedTo'],
});

const router = Router();

// Public: create lead from forms
router.post('/', leadValidation, ctrl.create);

import aiService from '../services/ai.service.js';

// Admin: full management
router.get('/', authenticate, paginationQuery, ctrl.getAll);
router.get('/:id', authenticate, idParam, ctrl.getOne);
router.put('/:id', authenticate, idParam, ctrl.update);
router.delete('/:id', authenticate, idParam, ctrl.remove);

// Admin: bulk upload leads via AI
router.post('/bulk-ai', authenticate, catchAsync(async (req, res) => {
  const { data } = req.body;
  if (!data || typeof data !== 'string') {
    return res.status(400).json({ success: false, message: 'Raw data string required' });
  }
  
  const parsedLeads = await aiService.parseBulkLeads(data);
  const validLeads = [];
  for (const leadData of parsedLeads) {
    if (!leadData.name || (!leadData.email && !leadData.phone)) {
      continue;
    }
    validLeads.push({
      ...leadData,
      source: 'other',
      status: 'new'
    });
  }
  
  let createdLeads = [];
  if (validLeads.length > 0) {
     try {
        createdLeads = await Lead.insertMany(validLeads, { ordered: false });
     } catch (err) {
        // Ignore duplicate key errors and return successfully inserted docs
        if (err.code === 11000 || err.name === 'BulkWriteError') {
           createdLeads = err.insertedDocs || [];
        } else {
           throw err;
        }
     }
  }
  
  res.json({ success: true, count: createdLeads.length, data: createdLeads });
}));

// Admin: add follow-up note
router.post('/:id/followup', authenticate, catchAsync(async (req, res) => {
  const { note, type } = req.body;
  if (!note) return res.status(400).json({ success: false, message: 'Note required' });
  const lead = await Lead.findByIdAndUpdate(
    req.params.id,
    { $push: { followUps: { note, type: type || 'note', by: req.admin?.name || 'Admin' } } },
    { new: true }
  );
  if (!lead) throw new NotFoundError('Lead');
  res.json({ success: true, data: lead });
}));

// Admin: update status
router.patch('/:id/status', authenticate, catchAsync(async (req, res) => {
  const { status } = req.body;
  const lead = await Lead.findByIdAndUpdate(req.params.id, { status }, { new: true, runValidators: true });
  if (!lead) throw new NotFoundError('Lead');
  res.json({ success: true, data: lead });
}));

// Admin: score a lead
router.patch('/:id/score', authenticate, catchAsync(async (req, res) => {
  const { score } = req.body;
  const lead = await Lead.findByIdAndUpdate(req.params.id, { score }, { new: true });
  if (!lead) throw new NotFoundError('Lead');
  res.json({ success: true, data: lead });
}));

export default router;
