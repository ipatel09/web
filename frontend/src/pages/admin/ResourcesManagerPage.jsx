import { useState, useEffect } from 'react';
import { settingsService } from '../../services/settings.service';
import api from '../../services/api';

const RESOURCES = [
  { key: 'resourceCompanyProfile', label: 'Company Profile', defaultFile: '/resources/company-profile.pdf' },
  { key: 'resourceProductSpecifications', label: 'Product Specifications', defaultFile: '/resources/product-specifications.pdf' },
  { key: 'resourcePackagingInformation', label: 'Packaging Information', defaultFile: '/resources/packaging-information.pdf' },
  { key: 'resourceSampleCoa', label: 'Sample COA', defaultFile: '/resources/sample-coa.pdf' },
  { key: 'resourceQualityGuide', label: 'Quality & Documentation Guide', defaultFile: '/resources/quality-guide.pdf' },
  { key: 'resourceExportGuide', label: 'Export Documentation Guide', defaultFile: '/resources/export-guide.pdf' },
];

export default function ResourcesManagerPage() {
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [uploadingKey, setUploadingKey] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    settingsService.getAll()
      .then((data) => setSettings(data || {}))
      .catch(() => setError('Failed to load settings'))
      .finally(() => setLoading(false));
  }, []);

  const handleUpload = async (key, file) => {
    if (!file) return;

    setUploadingKey(key);
    setSuccessMsg('');
    setError('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const { data } = await api.post('/admin/upload/resource', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const newUrl = data.data.url;

      // Save the URL to site settings
      const updated = await settingsService.update({ ...settings, [key]: newUrl });
      setSettings(updated);

      setSuccessMsg(`${RESOURCES.find((r) => r.key === key)?.label} uploaded successfully`);
    } catch (err) {
      const msg = err.response?.data?.error?.message || err.message || 'Upload failed';
      setError(msg);
    } finally {
      setUploadingKey(null);
    }
  };

  const getFileUrl = (resource) => {
    return settings[resource.key] || resource.defaultFile;
  };

  // ─── Render ───────────────────────────────────────────────

  if (loading) {
    return (
      <div className="py-12 flex justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-700" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Resources</h1>
        <p className="text-sm text-gray-500 mt-1">Upload and manage downloadable PDF resources</p>
      </div>

      {successMsg && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-700">{successMsg}</p>
        </div>
      )}

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {RESOURCES.map((resource) => {
          const isUploading = uploadingKey === resource.key;
          const fileUrl = getFileUrl(resource);
          const isUploaded = !!settings[resource.key];

          return (
            <div key={resource.key} className="bg-white rounded-lg border border-gray-200 p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{resource.label}</h3>
              <p className="text-xs text-gray-400 mb-4">
                {isUploaded
                  ? `Uploaded: ${settings[resource.key].split('/').pop()}`
                  : 'Using default file'}
              </p>

              <div className="flex items-center gap-3">
                <label className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg border-2 border-dashed text-sm font-medium cursor-pointer transition-colors ${
                  isUploading
                    ? 'border-gray-200 bg-gray-50 cursor-wait'
                    : 'border-gray-300 hover:border-green-400 hover:bg-green-50 text-gray-600 hover:text-green-700'
                }`}>
                  <input
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    disabled={isUploading}
                    onChange={(e) => {
                      if (e.target.files[0]) handleUpload(resource.key, e.target.files[0]);
                      e.target.value = '';
                    }}
                  />
                  {isUploading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-green-700" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                      </svg>
                      {isUploaded ? 'Replace PDF' : 'Upload PDF'}
                    </>
                  )}
                </label>

                <a
                  href={fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 text-xs font-medium text-green-700 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                >
                  Preview
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
