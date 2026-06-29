import { catchAsync } from '../utils/catchAsync.js';
import { deleteUploadedFile } from '../config/multer.js';

// ─── Upload single product image ─────────────────────────────

export const uploadProductImages = catchAsync(async (req, res) => {
  const files = req.files || [];
  const urls = files.map((f) => `/uploads/products/${f.filename}`);
  res.status(201).json({ success: true, data: urls });
});

// ─── Upload single settings file (image/video) ────────────────

export const uploadSettingsFile = catchAsync(async (req, res) => {
  const file = req.file;
  if (!file) {
    return res.status(400).json({ success: false, error: { message: 'No file uploaded' } });
  }

  // Determine subfolder based on upload type
  let subDir = 'settings';
  if (file.mimetype.startsWith('video/')) {
    subDir = 'videos';
  }

  const url = `/uploads/${subDir}/${file.filename}`;
  res.status(201).json({ success: true, data: { url, filename: file.filename, mimetype: file.mimetype, size: file.size } });
});

// ─── Upload resource PDF ─────────────────────────────────────

export const uploadResource = catchAsync(async (req, res) => {
  const file = req.file;
  if (!file) {
    return res.status(400).json({ success: false, error: { message: 'No file uploaded' } });
  }
  const url = `/uploads/resources/${file.filename}`;
  res.status(201).json({ success: true, data: { url, filename: file.filename, size: file.size } });
});

// ─── Delete an uploaded file ──────────────────────────────────

export const deleteFile = catchAsync(async (req, res) => {
  const { type, filename } = req.params;
  const allowedTypes = ['products', 'settings', 'videos', 'resources'];

  if (!allowedTypes.includes(type)) {
    return res.status(400).json({ success: false, error: { message: 'Invalid upload type' } });
  }

  deleteUploadedFile(`/uploads/${type}/${filename}`);

  res.json({ success: true, message: 'File deleted' });
});

// ─── Delete a file by full URL path ───────────────────────────

export const deleteFileByUrl = catchAsync(async (req, res) => {
  const { url } = req.body;

  if (!url || !url.startsWith('/uploads/')) {
    return res.status(400).json({ success: false, error: { message: 'Invalid file URL' } });
  }

  deleteUploadedFile(url);
  res.json({ success: true, message: 'File deleted' });
});
