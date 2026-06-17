import { useState, useEffect, useCallback } from 'react';
import { useInquiries } from '../../hooks/useInquiries';
import { usePageTitle } from '../../hooks/usePageTitle';
import { inquiriesService } from '../../services/inquiries.service';
import Modal from '../../components/ui/Modal';
import Badge from '../../components/ui/Badge';

// ─── Constants ──────────────────────────────────────────────

const STATUS_OPTIONS = ['new', 'contacted', 'quoted', 'closed'];

const STATUS_BADGE_MAP = {
  new: 'info',
  contacted: 'warning',
  quoted: 'success',
  closed: 'default',
};

const REQUEST_TYPE_LABELS = {
  quote: 'Quote',
  sample: 'Sample',
  documents: 'Documents',
  sales: 'Sales',
};

const REQUEST_TYPE_BADGE_COLORS = {
  quote: 'bg-amber-100 text-amber-800',
  sample: 'bg-blue-100 text-blue-800',
  documents: 'bg-purple-100 text-purple-800',
  sales: 'bg-emerald-100 text-emerald-800',
};

// ─── Helpers ────────────────────────────────────────────────

function formatDate(dateStr) {
  if (!dateStr) return '-';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatDateShort(dateStr) {
  if (!dateStr) return '-';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// ─── Component ──────────────────────────────────────────────

export default function InquiriesPage() {
  usePageTitle('Inquiries', 'Admin');
  const { inquiries, loading, error, refetch } = useInquiries();
  const [successMsg, setSuccessMsg] = useState('');

  // Detail modal state
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState('');

  // Status update state
  const [statusUpdating, setStatusUpdating] = useState(false);

  // Notes edit state
  const [notesValue, setNotesValue] = useState('');
  const [notesSaving, setNotesSaving] = useState(false);
  const [notesDirty, setNotesDirty] = useState(false);

  // ─── Load detail ─────────────────────────────────────────

  const openDetail = useCallback(async (inquiry) => {
    setSelectedInquiry(inquiry);
    setDetailLoading(true);
    setDetailError('');
    setNotesValue(inquiry.notes || '');
    setNotesDirty(false);
    try {
      const fullInquiry = await inquiriesService.getById(inquiry._id);
      setSelectedInquiry(fullInquiry);
      setNotesValue(fullInquiry.notes || '');
    } catch (err) {
      setDetailError(err.response?.data?.error?.message || err.message || 'Failed to load inquiry details');
    } finally {
      setDetailLoading(false);
    }
  }, []);

  const closeDetail = () => {
    setSelectedInquiry(null);
    setDetailError('');
    setNotesValue('');
    setNotesDirty(false);
    setDetailLoading(false);
  };

  // ─── Status update ───────────────────────────────────────

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    if (!selectedInquiry || newStatus === selectedInquiry.status) return;

    setStatusUpdating(true);
    setDetailError('');
    try {
      const updated = await inquiriesService.updateStatus(selectedInquiry._id, newStatus);
      setSelectedInquiry(updated);
      setSuccessMsg(`Status updated to "${updated.status}"`);
      refetch();
    } catch (err) {
      setDetailError(err.response?.data?.error?.message || err.message || 'Failed to update status');
    } finally {
      setStatusUpdating(false);
    }
  };

  // ─── Notes update ────────────────────────────────────────

  const handleNotesSave = async () => {
    if (!selectedInquiry) return;
    setNotesSaving(true);
    setDetailError('');
    try {
      const updated = await inquiriesService.updateNotes(selectedInquiry._id, notesValue);
      setSelectedInquiry(updated);
      setNotesDirty(false);
      setSuccessMsg('Notes updated successfully');
      refetch();
    } catch (err) {
      setDetailError(err.response?.data?.error?.message || err.message || 'Failed to save notes');
    } finally {
      setNotesSaving(false);
    }
  };

  const handleNotesChange = (e) => {
    setNotesValue(e.target.value);
    setNotesDirty(e.target.value !== (selectedInquiry?.notes || ''));
  };

  // ─── Clear success message ───────────────────────────────

  useEffect(() => {
    if (!successMsg) return;
    const timer = setTimeout(() => setSuccessMsg(''), 3000);
    return () => clearTimeout(timer);
  }, [successMsg]);

  // ─── Render: List View ───────────────────────────────────

  const renderList = () => (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Inquiries</h1>
          <p className="text-sm text-gray-500 mt-1">Manage customer inquiries and requests</p>
        </div>
      </div>

      {/* Success Message */}
      {successMsg && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-700">{successMsg}</p>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="bg-white rounded-lg border border-gray-200 p-12">
          <div className="flex flex-col items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
            <p className="mt-3 text-sm text-gray-500">Loading inquiries...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="bg-white rounded-lg border border-gray-200 p-12">
          <div className="text-center">
            <p className="text-sm text-red-600 mb-3">{error}</p>
            <button
              onClick={refetch}
              className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && inquiries.length === 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-12">
          <div className="text-center">
            <div className="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-sm font-medium text-gray-900 mb-1">No inquiries yet</h3>
            <p className="text-sm text-gray-500">Customer inquiries will appear here once submitted.</p>
          </div>
        </div>
      )}

      {/* Inquiries Table */}
      {!loading && !error && inquiries.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Company
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Request Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Country
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Created
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {inquiries.map((inquiry) => (
                  <tr key={inquiry._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{inquiry.contactName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {inquiry.companyName || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${REQUEST_TYPE_BADGE_COLORS[inquiry.requestType] || 'bg-gray-100 text-gray-800'}`}>
                        {REQUEST_TYPE_LABELS[inquiry.requestType] || inquiry.requestType || '-'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {inquiry.country || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {inquiry.product || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      <a href={`mailto:${inquiry.email}`} className="text-blue-600 hover:text-blue-800">
                        {inquiry.email}
                      </a>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={STATUS_BADGE_MAP[inquiry.status] || 'default'}>
                        {inquiry.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDateShort(inquiry.createdAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => openDetail(inquiry)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );

  // ─── Render: Detail Modal ────────────────────────────────

  const renderDetailModal = () => {
    if (!selectedInquiry) return null;

    const inquiry = selectedInquiry;

    return (
      <Modal isOpen={!!selectedInquiry} onClose={closeDetail}>
        <div className="min-w-[540px] max-w-2xl">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-200">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Inquiry Details</h3>
              <p className="text-xs text-gray-500 mt-0.5">ID: {inquiry._id}</p>
            </div>
            <Badge variant={STATUS_BADGE_MAP[inquiry.status] || 'default'}>
              {inquiry.status}
            </Badge>
          </div>

          {/* Loading Detail */}
          {detailLoading && (
            <div className="py-12 flex flex-col items-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
              <p className="mt-3 text-sm text-gray-500">Loading details...</p>
            </div>
          )}

          {/* Detail Error */}
          {detailError && !detailLoading && (
            <div className="py-6">
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-700">{detailError}</p>
              </div>
              <div className="flex justify-end mt-4">
                <button
                  onClick={() => openDetail(inquiry)}
                  className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100"
                >
                  Retry
                </button>
              </div>
            </div>
          )}

          {/* Detail Content */}
          {!detailLoading && (
            <div className="py-4 space-y-6">
              {/* Contact Information */}
              <Section title="Contact Information">
                <Field label="Contact Name" value={inquiry.contactName} />
                <Field label="Company Name" value={inquiry.companyName} />
                <Field label="Country" value={inquiry.country} />
                <Field label="Email" value={inquiry.email} href={`mailto:${inquiry.email}`} />
                <Field label="Phone" value={inquiry.phone} />
              </Section>

              {/* Request Type */}
              <Section title="Request Type">
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${REQUEST_TYPE_BADGE_COLORS[inquiry.requestType] || 'bg-gray-100 text-gray-800'}`}>
                    {REQUEST_TYPE_LABELS[inquiry.requestType] || inquiry.requestType || '-'}
                  </span>
                </div>
              </Section>

              {/* Product Information */}
              <Section title="Product Information">
                <Field label="Product" value={inquiry.product} />
                <Field label="Quantity" value={inquiry.quantity != null ? inquiry.quantity.toString() : '-'} />
              </Section>

              {/* Message */}
              <Section title="Message">
                <div className="text-sm text-gray-700 whitespace-pre-wrap bg-gray-50 rounded-lg p-3 border border-gray-100">
                  {inquiry.message || 'No message provided'}
                </div>
              </Section>

              {/* Status Management */}
              <Section title="Status">
                <div className="flex items-center gap-3">
                  <select
                    value={inquiry.status}
                    onChange={handleStatusChange}
                    disabled={statusUpdating}
                    className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </option>
                    ))}
                  </select>
                  {statusUpdating && (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600" />
                  )}
                </div>
              </Section>

              {/* Notes Management */}
              <Section title="Internal Notes">
                <textarea
                  value={notesValue}
                  onChange={handleNotesChange}
                  disabled={notesSaving}
                  rows={4}
                  placeholder="Add internal notes about this inquiry..."
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 resize-y"
                />
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-gray-400">
                    These notes are only visible to administrators.
                  </p>
                  <button
                    onClick={handleNotesSave}
                    disabled={!notesDirty || notesSaving}
                    className="px-4 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {notesSaving ? 'Saving...' : 'Save Notes'}
                  </button>
                </div>
              </Section>

              {/* Created / Updated timestamps */}
              <div className="pt-2 border-t border-gray-100 flex justify-between text-xs text-gray-400">
                <span>Created: {formatDate(inquiry.createdAt)}</span>
                <span>Updated: {formatDate(inquiry.updatedAt)}</span>
              </div>
            </div>
          )}

          {/* Close Button */}
          <div className="flex justify-end pt-4 border-t border-gray-200">
            <button
              onClick={closeDetail}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Close
            </button>
          </div>
        </div>
      </Modal>
    );
  };

  // ─── Helpers ─────────────────────────────────────────────

  function Section({ title, children }) {
    return (
      <div>
        <h4 className="text-sm font-semibold text-gray-800 mb-2">{title}</h4>
        {children}
      </div>
    );
  }

  function Field({ label, value, href }) {
    return (
      <div className="flex items-start py-1.5">
        <span className="text-sm text-gray-500 w-28 shrink-0">{label}</span>
        <span className="text-sm text-gray-900">
          {href ? (
            <a href={href} className="text-blue-600 hover:text-blue-800">{value || '-'}</a>
          ) : (
            value || '-'
          )}
        </span>
      </div>
    );
  }

  // ─── Render ───────────────────────────────────────────────

  return (
    <>
      {renderList()}
      {renderDetailModal()}
    </>
  );
}
