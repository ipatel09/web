import { useState, useRef } from 'react';
import api from '../../services/api';

/**
 * FileUploadField — Single file upload with preview, for settings pages.
 *
 * Props:
 *   label        (string)     — Field label
 *   value        (string)     — Current file URL
 *   onChange     (fn)         — Called with new URL string (or empty string on remove)
 *   accept       (string)     — Accepted MIME types (e.g. "image/*")
 *   uploadHint   (string)     — Upload endpoint hint (e.g. "image" or "video" or "document")
 *   maxSizeMB    (number)     — Max file size in MB
 *   disabled     (bool)       — Disable uploads
 */
export default function FileUploadField({
  label,
  value,
  onChange,
  accept = 'image/*',
  uploadHint = 'image',
  maxSizeMB = 5,
  disabled = false,
}) {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const isImage = uploadHint === 'image';
  const isVideo = uploadHint === 'video';
  const maxSizeBytes = maxSizeMB * 1024 * 1024;

  // Build preview URL
  const previewUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http')) return url;
    const base = import.meta.env.VITE_API_URL?.replace('/api/v1', '') || '';
    return `${base}${url}`;
  };

  const handleFile = async (file) => {
    setError('');
    if (!file) return;

    if (file.size > maxSizeBytes) {
      setError(`File exceeds ${maxSizeMB} MB limit`);
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const headers = { 'Content-Type': 'multipart/form-data' };
      if (isVideo) {
        headers['X-Upload-Type'] = 'video';
      }

      const { data } = await api.post('/admin/upload/settings-file', formData, { headers });

      if (data.data?.url) {
        onChange(data.data.url);
      }
    } catch (err) {
      const msg = err.response?.data?.error?.message || err.message || 'Upload failed';
      setError(msg);
    } finally {
      setUploading(false);
    }
  };

  const handleSelect = (e) => {
    if (e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
    e.target.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleRemove = () => {
    onChange('');
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>

      {/* Current file preview */}
      {value && (
        <div className="mb-2 rounded-lg border border-gray-200 overflow-hidden bg-gray-50">
          <div className="relative">
            {isImage && (
              <img
                src={previewUrl(value)}
                alt={label}
                className="max-h-40 w-full object-contain bg-gray-100"
              />
            )}
            {isVideo && (
              <video
                src={previewUrl(value)}
                className="max-h-40 w-full bg-black"
                controls
                preload="metadata"
              />
            )}
            {!isImage && !isVideo && (
              <div className="flex items-center gap-2 px-4 py-3 text-sm text-gray-600">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
                <span className="truncate">{value.split('/').pop()}</span>
              </div>
            )}
            <button
              type="button"
              onClick={handleRemove}
              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-red-500/90 hover:bg-red-600 flex items-center justify-center transition-colors"
              title={`Remove ${label}`}
            >
              <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="px-3 py-1.5 text-xs text-gray-400 bg-gray-50 border-t border-gray-100">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-green-700 hover:text-green-600 font-medium mr-2"
            >
              Replace
            </button>
            {value.split('/').pop()}
          </div>
        </div>
      )}

      {/* Upload zone */}
      {!value && (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => !disabled && fileInputRef.current?.click()}
          className={`rounded-lg border-2 border-dashed p-5 text-center cursor-pointer transition-colors ${
            disabled
              ? 'border-gray-200 bg-gray-50 cursor-not-allowed'
              : 'border-gray-300 hover:border-green-400 hover:bg-gray-50'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            onChange={handleSelect}
            className="hidden"
            disabled={disabled || uploading}
          />

          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-700" />
              <p className="text-xs text-gray-500">Uploading...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
              </svg>
              <p className="text-xs font-medium text-gray-600">Click or drag to upload</p>
              <p className="text-[10px] text-gray-400">Max {maxSizeMB} MB</p>
            </div>
          )}
        </div>
      )}

      {/* Error */}
      {error && (
        <p className="mt-1 text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}
