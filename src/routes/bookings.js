import { Router } from 'express';
import { Booking } from '../models/index.js';
import { Lead } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';
import { createCrudController } from '../controllers/crudFactory.js';
import { catchAsync, NotFoundError } from '../middleware/errorHandler.js';
import { bookingValidation, idParam, paginationQuery } from '../middleware/validate.js';
import emailService from '../services/email.service.js';

const ctrl = createCrudController(Booking, {
  resourceName: 'Booking',
  searchFields: ['name', 'email', 'company'],
});

const router = Router();

// Public: create booking
router.post('/', bookingValidation, catchAsync(async (req, res) => {
  const booking = await Booking.create(req.body);

  // Create lead
  await Lead.create({
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    company: req.body.company,
    industry: req.body.industry,
    budget: req.body.budget,
    source: 'website',
    requirements: req.body.goals,
    score: 80, // High-intent — booked a strategy session
  }).catch(() => {});

  // Send confirmation emails (non-blocking)
  emailService.sendBookingConfirmation(booking).catch(console.error);
  emailService.sendBookingNotification(booking).catch(console.error);

  res.status(201).json({
    success: true,
    message: 'Strategy session booked! Check your email for confirmation.',
    data: { id: booking._id },
  });
}));

// Admin: manage bookings
router.get('/', authenticate, paginationQuery, ctrl.getAll);
router.get('/:id', authenticate, idParam, ctrl.getOne);
router.put('/:id', authenticate, idParam, ctrl.update);
router.delete('/:id', authenticate, idParam, ctrl.remove);

// Admin: update booking status
router.patch('/:id/status', authenticate, catchAsync(async (req, res) => {
  const { status, meetingLink } = req.body;
  const booking = await Booking.findByIdAndUpdate(
    req.params.id,
    { status, meetingLink },
    { new: true, runValidators: true }
  );
  if (!booking) throw new NotFoundError('Booking');

  if (status === 'confirmed' && meetingLink) {
    emailService.sendMeetingLink(booking).catch(console.error);
  }

  res.json({ success: true, data: booking });
}));

export default router;
