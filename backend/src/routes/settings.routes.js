import { Router } from 'express';
import {
  getPublicSettings,
  getLegalContent,
} from '../controllers/settings.controller.js';

const router = Router();

// Public routes (mounted at /api/v1/settings)
router.get('/public', getPublicSettings);
router.get('/legal', getLegalContent);

export default router;
