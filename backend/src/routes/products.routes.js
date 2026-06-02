import { Router } from 'express';
import {
  getProducts,
  getProductBySlug,
  getFeaturedProducts,
} from '../controllers/products.controller.js';

const router = Router();

// Public routes (mounted at /api/v1/products)
router.get('/', getProducts);
router.get('/featured', getFeaturedProducts);
router.get('/:slug', getProductBySlug);

export default router;
