import { Router } from 'express';
import {
  createInquiry,
} from '../controllers/inquiries.controller.js';

const router = Router();

// Public route (mounted at /api/v1/inquiries)
router.post('/', createInquiry);

export default router;
