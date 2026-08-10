import express from 'express';
import { getInstagramFeed, getGoogleReviews } from '../controllers/socialController.js';

const router = express.Router();

router.get('/instagram', getInstagramFeed);
router.get('/reviews', getGoogleReviews);

export default router;
