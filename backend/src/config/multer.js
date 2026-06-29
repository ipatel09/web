import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import AppError from '../utils/AppError.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const UPLOAD_ROOT = path.resolve(__dirname, '../../uploads');

// ─── File type maps ─────────────────────────────────────────

const MIME_TYPES = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'video/mp4': 'mp4',
  'video/webm': 'webm',
  'application/pdf': 'pdf',
};

const ALLOWED_IMAGE_MIMES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const ALLOWED_VIDEO_MIMES = ['video/mp4', 'video/webm'];
const ALLOWED_DOC_MIMES = ['application/pdf'];
const ALLOWED_ALL = [...ALLOWED_IMAGE_MIMES, ...ALLOWED_VIDEO_MIMES, ...ALLOWED_DOC_MIMES];

// ─── Size limits ─────────────────────────────────────────────

const SIZE_LIMITS = {
  image: 5 * 1024 * 1024,   // 5 MB
  video: 50 * 1024 * 1024,  // 50 MB
  document: 20 * 1024 * 1024, // 20 MB
};

// ─── Storage engine ──────────────────────────────────────────

function getStorage(subDir) {
  return multer.diskStorage({
    destination: (req, file, cb) => {
      const dir = path.join(UPLOAD_ROOT, subDir);
      fs.mkdirSync(dir, { recursive: true });
      cb(null, dir);
    },
    filename: (req, file, cb) => {
      const ext = MIME_TYPES[file.mimetype] || path.extname(file.originalname).toLowerCase().replace('.', '');
      const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}.${ext}`;
      cb(null, uniqueName);
    },
  });
}

// ─── File filter ─────────────────────────────────────────────

function fileFilter(allowedMimes) {
  return (req, file, cb) => {
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new AppError(`Unsupported file type: ${file.mimetype}. Allowed: ${allowedMimes.join(', ')}`, 400), false);
    }
  };
}

// ─── Pre-built uploaders ─────────────────────────────────────

export const uploadProductImage = multer({
  storage: getStorage('products'),
  limits: { fileSize: SIZE_LIMITS.image },
  fileFilter: fileFilter(ALLOWED_IMAGE_MIMES),
});

export const uploadSettingImage = multer({
  storage: getStorage('settings'),
  limits: { fileSize: SIZE_LIMITS.image },
  fileFilter: fileFilter(ALLOWED_IMAGE_MIMES),
});

export const uploadVideo = multer({
  storage: getStorage('videos'),
  limits: { fileSize: SIZE_LIMITS.video },
  fileFilter: fileFilter(ALLOWED_VIDEO_MIMES),
});

export const uploadResource = multer({
  storage: getStorage('resources'),
  limits: { fileSize: SIZE_LIMITS.document },
  fileFilter: fileFilter(ALLOWED_DOC_MIMES),
});

// ─── Helper: delete a file by relative path ───────────────────

export function deleteUploadedFile(relativePath) {
  if (!relativePath) return;
  // Only delete files under /uploads/ to prevent path traversal
  const normalized = path.normalize(relativePath).replace(/^\/?uploads\//, '');
  if (!normalized || normalized.includes('..')) return;
  const fullPath = path.join(UPLOAD_ROOT, normalized);
  try {
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
  } catch {
    // Silently ignore — file may already be deleted
  }
}

// ─── Helper: build public URL for an uploaded file ────────────

export function getUploadUrl(subDir, filename) {
  return `/uploads/${subDir}/${filename}`;
}
