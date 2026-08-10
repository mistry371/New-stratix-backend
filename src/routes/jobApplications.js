import { Router } from 'express';
import { JobApplication } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';
import { createCrudController } from '../controllers/crudFactory.js';
import { catchAsync, NotFoundError } from '../middleware/errorHandler.js';
import { idParam, paginationQuery } from '../middleware/validate.js';
import { upload, uploadToCloudinary } from '../services/upload.service.js';

const ctrl = createCrudController(JobApplication, {
  resourceName: 'Job Application',
  searchFields: ['name', 'email', 'jobTitle', 'status'],
});

const router = Router();

// Public: submit job application with resume upload
router.post('/', upload.single('resume'), catchAsync(async (req, res) => {
  const { name, email, phone, coverLetter, jobId, jobTitle } = req.body;

  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Resume file is required' });
  }

  // Upload to cloudinary
  const result = await uploadToCloudinary(req.file.buffer, 'stratix-alliance/resumes');
  
  const resume = {
    url: result.secure_url,
    publicId: result.public_id,
  };

  const validJobId = (jobId && jobId !== 'undefined' && jobId !== 'null') ? jobId : null;

  const application = await JobApplication.create({
    name, email, phone, coverLetter, jobId: validJobId, jobTitle, resume
  });

  res.status(201).json({ success: true, message: 'Application submitted successfully.', data: application });
}));

// Admin: manage applications
router.get('/', authenticate, paginationQuery, ctrl.getAll);
router.get('/:id', authenticate, idParam, ctrl.getOne);
router.delete('/:id', authenticate, idParam, ctrl.remove);

// Admin: update status
router.patch('/:id/status', authenticate, catchAsync(async (req, res) => {
  const { status } = req.body;
  const app = await JobApplication.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!app) throw new NotFoundError('Job Application');
  res.json({ success: true, data: app });
}));

export default router;
