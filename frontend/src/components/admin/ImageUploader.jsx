import { useState, useRef, useCallback } from 'react';
import api from '../../services/api';

const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5 MB

/**
 * ImageUploader — Drag-and-drop image upload with preview thumbnails.
 *
 * Props:
 *   images  (string[]) — Current image URLs (from DB or parent state)
 *   onChange (string[]) => void — Called when the images array changes
 *   maxFiles (number) — Max number of files (default 10)
 *   uploadUrl (string) — API endpoint for upload (default '/admin/upload/product-images')
 *   disabled (bool) — Disable uploads
 */
export default function ImageUploader({
  images = [],
  onChange,
  maxFiles = 10,
  uploadUrl = '/admin/upload/product-images',
  disabled = false,
}) {
  const fileInputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  // ─── Upload files to server ───────────────────────────────

  const uploadFiles = useCallback(async (fileList) => {
    const validFiles = Array.from(fileList).filter((f) => {
      if (!ACCEPTED_IMAGE_TYPES.includes(f.type)) {
        setError(`Unsupported file type: ${f.name}`);
        return false;
      }
      if (f.size > MAX_IMAGE_SIZE) {
        setError(`${f.name} exceeds 5 MB limit`);
        return false;
      }
      return true;
    });

    if (validFiles.length === 0) return;

    const available = maxFiles - images.length;
    if (available <= 0) {
      setError(`Maximum ${maxFiles} images allowed`);
      return;
    }

    const toUpload = validFiles.slice(0, available);
    setUploading(true);
    setError('');

    try {
      const formData = new FormData();
      toUpload.forEach((f) => formData.append('files', f));

      const { data } = await api.post(uploadUrl, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (data.data && Array.isArray(data.data)) {
        onChange([...images, ...data.data]);
      }
    } catch (err) {
      const msg = err.response?.data?.error?.message || err.message || 'Upload failed';
      setError(msg);
    } finally {
      setUploading(false);
    }
  }, [images, onChange, maxFiles, uploadUrl]);

  // ─── Drag & drop handlers ─────────────────────────────────

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) setDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
    if (!disabled && e.dataTransfer.files.length > 0) {
      uploadFiles(e.dataTransfer.files);
    }
  };

  // ─── File input ───────────────────────────────────────────

  const handleFileSelect = (e) => {
    if (e.target.files.length > 0) {
      uploadFiles(e.target.files);
    }
    e.target.value = '';
  };

  // ─── Remove image ─────────────────────────────────────────

  const handleRemove = (index) => {
    const updated = images.filter((_, i) => i !== index);
    onChange(updated);
  };

  // ─── Reorder: move image up ───────────────────────────────

  const handleMoveUp = (index) => {
    if (index === 0) return;
    const updated = [...images];
    [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]];
    onChange(updated);
  };

  // ─── Reorder: move image down ─────────────────────────────

  const handleMoveDown = (index) => {
    if (index === images.length - 1) return;
    const updated = [...images];
    [updated[index], updated[index + 1]] = [updated[index + 1], updated[index]];
    onChange(updated);
  };

  // ─── Clean URL for preview ────────────────────────────────

  const previewUrl = (url) => {
    if (url.startsWith('http')) return url;
    const base = import.meta.env.VITE_API_URL?.replace('/api/v1', '') || '';
    return `${base}${url}`;
  };

  return (
    <div className="space-y-3">
      {/* Drop zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !disabled && fileInputRef.current?.click()}
        className={`relative rounded-lg border-2 border-dashed p-6 text-center cursor-pointer transition-colors ${
          dragging
            ? 'border-green-500 bg-green-50'
            : disabled
              ? 'border-gray-200 bg-gray-50 cursor-not-allowed'
              : 'border-gray-300 hover:border-green-400 hover:bg-gray-50'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          multiple
          onChange={handleFileSelect}
          className="hidden"
          disabled={disabled}
        />

        {uploading ? (
          <div className="flex flex-col items-center gap-2">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-700" />
            <p className="text-sm text-gray-500">Uploading...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
            <p className="text-sm font-medium text-gray-600">
              {images.length >= maxFiles
                ? 'Maximum images reached'
                : 'Drag & drop images here, or click to browse'}
            </p>
            <p className="text-xs text-gray-400">
              JPEG, PNG, WebP — max 5 MB each
            </p>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="mt-3 text-xs text-red-600 bg-red-50 rounded-lg px-3 py-2 border border-red-100">
            {error}
          </div>
        )}
      </div>

      {/* Preview thumbnails */}
      {images.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
          {images.map((url, index) => (
            <div key={url} className="group relative rounded-lg border border-gray-200 overflow-hidden bg-gray-50 aspect-square">
              <img
                src={previewUrl(url)}
                alt={`Image ${index + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />

              {/* Overlay actions on hover */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                {/* Move up */}
                {index > 0 && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); handleMoveUp(index); }}
                    className="w-7 h-7 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
                    title="Move left"
                  >
                    <svg className="w-3.5 h-3.5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                )}

                {/* Move down */}
                {index < images.length - 1 && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); handleMoveDown(index); }}
                    className="w-7 h-7 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
                    title="Move right"
                  >
                    <svg className="w-3.5 h-3.5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                )}

                {/* Remove */}
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); handleRemove(index); }}
                  className="w-7 h-7 rounded-full bg-red-500/90 flex items-center justify-center hover:bg-red-600 transition-colors"
                  title="Remove image"
                >
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Index badge */}
              <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded font-medium">
                {index + 1}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* File count */}
      <p className="text-xs text-gray-400 text-right">
        {images.length} / {maxFiles} images
      </p>
    </div>
  );
}
