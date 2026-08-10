import { Router } from 'express';
import { Setting } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';
import { catchAsync } from '../middleware/errorHandler.js';

const router = Router();

// Public: get all settings (for frontend config)
router.get('/', catchAsync(async (req, res) => {
  const settings = await Setting.find().lean();
  // Convert array to key-value object
  const map = settings.reduce((acc, s) => ({ ...acc, [s.key]: s.value }), {});
  res.json({ success: true, data: map });
}));

// Public: get single setting by key
router.get('/:key', catchAsync(async (req, res) => {
  const setting = await Setting.findOne({ key: req.params.key });
  res.json({ success: true, data: setting });
}));

// Admin: upsert setting
router.put('/:key', authenticate, catchAsync(async (req, res) => {
  const { value, type, label, group } = req.body;
  const setting = await Setting.findOneAndUpdate(
    { key: req.params.key },
    { key: req.params.key, value, type, label, group },
    { new: true, upsert: true, runValidators: true }
  );
  res.json({ success: true, data: setting });
}));

// Admin: bulk update settings
router.put('/', authenticate, catchAsync(async (req, res) => {
  const { settings } = req.body;
  if (!Array.isArray(settings)) return res.status(400).json({ success: false, message: 'Settings array required' });
  
  await Promise.all(
    settings.map(({ key, value, type, label, group }) =>
      Setting.findOneAndUpdate({ key }, { key, value, type, label, group }, { upsert: true })
    )
  );
  res.json({ success: true, message: 'Settings updated' });
}));

export default router;
