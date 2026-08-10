import { Router } from 'express';
import { handleSingleUpload } from '../services/upload.service.js';
import { authenticate } from '../middleware/auth.js';
import { catchAsync } from '../middleware/errorHandler.js';

const router = Router();

// All upload routes require authentication
router.use(authenticate);

// Single image upload
router.post('/image', handleSingleUpload('image', 'stratix-alliance/images'), catchAsync(async (req, res) => {
  if (!req.uploadedFile) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }
  res.json({ success: true, data: req.uploadedFile });
}));

// Avatar/profile upload
router.post('/avatar', handleSingleUpload('avatar', 'stratix-alliance/avatars'), catchAsync(async (req, res) => {
  if (!req.uploadedFile) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }
  res.json({ success: true, data: req.uploadedFile });
}));

// Document/PDF upload
router.post('/document', handleSingleUpload('document', 'stratix-alliance/documents'), catchAsync(async (req, res) => {
  if (!req.uploadedFile) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }
  res.json({ success: true, data: req.uploadedFile });
}));

export default router;
