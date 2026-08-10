import { Router } from 'express';
import { ContactMessage } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';
import { Lead } from '../models/index.js';
import { createCrudController } from '../controllers/crudFactory.js';
import { catchAsync, NotFoundError } from '../middleware/errorHandler.js';
import { contactValidation, idParam, paginationQuery } from '../middleware/validate.js';
import emailService from '../services/email.service.js';

const ctrl = createCrudController(ContactMessage, {
  resourceName: 'Contact Message',
  searchFields: ['name', 'email', 'message'],
});

const router = Router();

// Public: submit contact form
router.post('/', contactValidation, catchAsync(async (req, res) => {
  const { name, email, phone, company, message, department } = req.body;

  // Save message
  const msg = await ContactMessage.create({ name, email, phone, company, message, department });

  // Also create a lead record
  await Lead.create({ name, email, phone, company, source: 'website', requirements: message }).catch(() => {});

  // Send notification email (non-blocking)
  emailService.sendContactNotification({ name, email, phone, company, message, department }).catch(console.error);

  // Send auto-reply (non-blocking)
  emailService.sendContactAutoReply({ name, email }).catch(console.error);

  res.status(201).json({ success: true, message: 'Message received. We\'ll get back to you shortly.', data: { id: msg._id } });
}));

// Admin: manage messages
router.get('/', authenticate, paginationQuery, ctrl.getAll);
router.get('/:id', authenticate, idParam, ctrl.getOne);
router.put('/:id', authenticate, idParam, ctrl.update);
router.delete('/:id', authenticate, idParam, ctrl.remove);

// Admin: mark as read
router.patch('/:id/read', authenticate, catchAsync(async (req, res) => {
  const msg = await ContactMessage.findByIdAndUpdate(req.params.id, { status: 'read' }, { new: true });
  if (!msg) throw new NotFoundError('Contact Message');
  res.json({ success: true, data: msg });
}));

export default router;
