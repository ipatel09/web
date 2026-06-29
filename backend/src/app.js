import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import rateLimiter from './middleware/rateLimiter.middleware.js';
import errorHandler from './middleware/error.middleware.js';
import { getDbStatus } from './utils/dbStatus.js';
import { auth } from './middleware/auth.middleware.js';
import { validate } from './middleware/validate.middleware.js';
import {
  createInquirySchema,
  updateStatusSchema,
  updateNotesSchema,
} from './validators/inquiry.validator.js';
import {
  createProductSchema,
  updateProductSchema,
} from './validators/product.validator.js';
import { updateSettingsSchema } from './validators/settings.validator.js';
import authRoutes from './routes/auth.routes.js';
import productRoutes from './routes/products.routes.js';
import inquiryRoutes from './routes/inquiries.routes.js';
import settingsRoutes from './routes/settings.routes.js';
import uploadRoutes from './routes/upload.routes.js';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from './controllers/products.controller.js';
import {
  getInquiries,
  getInquiryById,
  updateInquiryStatus,
  updateInquiryNotes,
} from './controllers/inquiries.controller.js';
import {
  getSettings,
  updateSettings,
} from './controllers/settings.controller.js';

const app = express();

// Middleware
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use(rateLimiter);

// Serve uploaded files statically (with backward compatibility for /products/* paths)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Public routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/inquiries', inquiryRoutes);
app.use('/api/v1/settings', settingsRoutes);

// Admin routes — products
app.get('/api/v1/admin/products', auth, getAllProducts);
app.get('/api/v1/admin/products/:id', auth, getProductById);
app.post('/api/v1/admin/products', auth, validate(createProductSchema), createProduct);
app.put('/api/v1/admin/products/:id', auth, validate(updateProductSchema), updateProduct);
app.delete('/api/v1/admin/products/:id', auth, deleteProduct);

// Admin routes — inquiries
app.get('/api/v1/admin/inquiries', auth, getInquiries);
app.get('/api/v1/admin/inquiries/:id', auth, getInquiryById);
app.patch('/api/v1/admin/inquiries/:id/status', auth, validate(updateStatusSchema), updateInquiryStatus);
app.patch('/api/v1/admin/inquiries/:id/notes', auth, validate(updateNotesSchema), updateInquiryNotes);

// Admin routes — settings
app.get('/api/v1/admin/settings', auth, getSettings);
app.put('/api/v1/admin/settings', auth, validate(updateSettingsSchema), updateSettings);

// Upload routes (auth protected)
app.use('/api/v1/admin/upload', uploadRoutes);

// Health check
app.get('/api/v1/health', (req, res) => {
  res.json({
    success: true,
    message: 'API Running',
    database: getDbStatus(),
    timestamp: new Date().toISOString(),
  });
});

// Error handler (must be last)
app.use(errorHandler);

export default app;
