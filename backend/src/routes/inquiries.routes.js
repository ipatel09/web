import { Router } from 'express';
import {
  createInquiry,
} from '../controllers/inquiries.controller.js';
import { validate } from '../middleware/validate.middleware.js';
import { createInquirySchema } from '../validators/inquiry.validator.js';

const router = Router();

// Public route (mounted at /api/v1/inquiries)
router.post('/', validate(createInquirySchema), createInquiry);

export default router;
