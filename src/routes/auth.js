import { Router } from 'express';
import { login, getProfile, updateProfile, changePassword, getDashboardStats } from '../controllers/authController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { loginValidation } from '../middleware/validate.js';

const router = Router();

router.post('/login', loginValidation, login);
router.get('/profile', authenticate, getProfile);
router.put('/profile', authenticate, updateProfile);
router.put('/change-password', authenticate, changePassword);
router.get('/dashboard', authenticate, getDashboardStats);

export default router;
