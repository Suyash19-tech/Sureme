import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { rewriteBulletPoint, analyseResume, removeBackground } from '../controllers/aiController.js';

const router = express.Router();

router.post('/rewrite', protect, rewriteBulletPoint);
router.post('/analyse', protect, analyseResume);
router.post('/remove-bg', protect, removeBackground);

export default router;
