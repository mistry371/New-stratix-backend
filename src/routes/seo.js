import { Router } from 'express';
import { SEO } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';
import { catchAsync } from '../middleware/errorHandler.js';

const router = Router();

// Public: get SEO for a specific page
router.get('/:page', catchAsync(async (req, res) => {
  const seo = await SEO.findOne({ page: req.params.page }).lean();
  res.json({ success: true, data: seo || {} });
}));

// Admin: get all
router.get('/', authenticate, catchAsync(async (req, res) => {
  const seoList = await SEO.find().sort('page').lean();
  res.json({ success: true, data: seoList });
}));

// Admin: upsert SEO for a page
router.put('/:page', authenticate, catchAsync(async (req, res) => {
  const seo = await SEO.findOneAndUpdate(
    { page: req.params.page },
    { ...req.body, page: req.params.page },
    { new: true, upsert: true, runValidators: true }
  );
  res.json({ success: true, data: seo });
}));

// Admin: delete
router.delete('/:page', authenticate, catchAsync(async (req, res) => {
  await SEO.findOneAndDelete({ page: req.params.page });
  res.json({ success: true, message: 'SEO record deleted' });
}));

export default router;
