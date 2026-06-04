import { useState, useEffect, useCallback } from 'react';
import { settingsService } from '../../services/settings.service';
import SettingsForm from '../../components/admin/SettingsForm';
import { usePageTitle } from '../../hooks/usePageTitle';

// ─── Component ──────────────────────────────────────────────

export default function SettingsPage() {
  usePageTitle('Settings', 'Admin');
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // ─── Fetch settings ──────────────────────────────────────

  const fetchSettings = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await settingsService.getAll();
      setSettings(data);
    } catch (err) {
      setError(err.response?.data?.error?.message || err.message || 'Failed to load settings');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  // ─── Save settings ───────────────────────────────────────

  const handleSubmit = async (data, isDraft) => {
    if (isDraft) {
      // Draft update: just update local state, don't persist
      setSettings(data);
      return;
    }

    // Final save: persist to backend
    setSaving(true);
    setError('');
    setSuccessMsg('');
    try {
      const updated = await settingsService.update(data);
      setSettings(updated);
      setSuccessMsg('Settings saved successfully');
    } catch (err) {
      setError(err.response?.data?.error?.message || err.message || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  // Clear success message after 3 seconds
  useEffect(() => {
    if (!successMsg) return;
    const timer = setTimeout(() => setSuccessMsg(''), 3000);
    return () => clearTimeout(timer);
  }, [successMsg]);

  // ─── Render ───────────────────────────────────────────────

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Manage site-wide configuration and content</p>
      </div>

      {/* Success Message */}
      {successMsg && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-700">{successMsg}</p>
        </div>
      )}

      {/* Error Message */}
      {error && !loading && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="bg-white rounded-lg border border-gray-200 p-12">
          <div className="flex flex-col items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
            <p className="mt-3 text-sm text-gray-500">Loading settings...</p>
          </div>
        </div>
      )}

      {/* Load Error State */}
      {!loading && error && !successMsg && (
        <div className="bg-white rounded-lg border border-gray-200 p-12">
          <div className="text-center">
            <p className="text-sm text-red-600 mb-3">{error}</p>
            <button
              onClick={fetchSettings}
              className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* Settings Form */}
      {!loading && (
        <SettingsForm
          settings={settings ?? {}}
          onSubmit={handleSubmit}
          loading={saving}
        />
      )}
    </div>
  );
}
