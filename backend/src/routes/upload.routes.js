import { Router } from 'express';
import { auth } from '../middleware/auth.middleware.js';
import {
  uploadProductImage,
  uploadSettingImage,
  uploadVideo,
  uploadResource,
} from '../config/multer.js';
import {
  uploadProductImages,
  uploadSettingsFile,
  uploadResource as uploadResourceCtrl,
  deleteFile,
  deleteFileByUrl,
} from '../controllers/upload.controller.js';

const router = Router();

// ─── Product images (multiple) ────────────────────────────────

router.post(
  '/product-images',
  auth,
  uploadProductImage.array('files', 10),
  uploadProductImages
);

// ─── Settings files (single — image or video) ─────────────────

router.post(
  '/settings-file',
  auth,
  (req, res, next) => {
    // Determine which uploader to use based on content-type hint
    const upload = req.headers['x-upload-type'] === 'video' ? uploadVideo : uploadSettingImage;
    upload.single('file')(req, res, next);
  },
  uploadSettingsFile
);

// ─── Resource PDF (single) ────────────────────────────────────

router.post(
  '/resource',
  auth,
  uploadResource.single('file'),
  uploadResourceCtrl
);

// ─── Delete file by type+filename ─────────────────────────────

router.delete('/:type/:filename', auth, deleteFile);

// ─── Delete file by URL (body) ────────────────────────────────

router.post('/delete-by-url', auth, deleteFileByUrl);

export default router;
