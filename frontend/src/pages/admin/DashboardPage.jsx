import { useState, useEffect, useCallback } from 'react';
import { productsService } from '../../services/products.service';
import { inquiriesService } from '../../services/inquiries.service';
import StatCard from '../../components/admin/StatCard';
import RecentInquiriesTable from '../../components/admin/RecentInquiriesTable';
import { usePageTitle } from '../../hooks/usePageTitle';

// ─── Constants ──────────────────────────────────────────────

const STATUS_LABELS = ['new', 'contacted', 'quoted', 'closed'];

// ─── Component ──────────────────────────────────────────────

export default function DashboardPage() {
  usePageTitle('Dashboard', 'Admin');
  const [products, setProducts] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // ─── Fetch data ──────────────────────────────────────────

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [productsData, inquiriesData] = await Promise.all([
        productsService.getAll(),
        inquiriesService.getAll(),
      ]);
      setProducts(productsData);
      setInquiries(inquiriesData);
    } catch (err) {
      setError(err.response?.data?.error?.message || err.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ─── Derived metrics ─────────────────────────────────────

  const totalProducts = products.length;
  const activeProducts = products.filter((p) => p.active !== false).length;
  const totalInquiries = inquiries.length;
  const newInquiries = inquiries.filter((i) => i.status === 'new').length;

  const statusCounts = STATUS_LABELS.reduce((acc, status) => {
    acc[status] = inquiries.filter((i) => i.status === status).length;
    return acc;
  }, {});

  const recentInquiries = [...inquiries]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  // ─── Render ───────────────────────────────────────────────

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Overview of your store activity</p>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="bg-white rounded-lg border border-gray-200 p-12">
          <div className="flex flex-col items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
            <p className="mt-3 text-sm text-gray-500">Loading dashboard...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="bg-white rounded-lg border border-gray-200 p-12">
          <div className="text-center">
            <p className="text-sm text-red-600 mb-3">{error}</p>
            <button
              onClick={fetchData}
              className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* Dashboard Content */}
      {!loading && (
        <div className="space-y-6">
          {/* Stat Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Total Products" value={totalProducts} />
            <StatCard title="Active Products" value={activeProducts} />
            <StatCard title="Total Inquiries" value={totalInquiries} />
            <StatCard title="New Inquiries" value={newInquiries} />
          </div>

          {/* Status Breakdown */}
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-4">Inquiry Status Breakdown</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {STATUS_LABELS.map((status) => (
                <StatCard
                  key={status}
                  title={status.charAt(0).toUpperCase() + status.slice(1)}
                  value={statusCounts[status]}
                />
              ))}
            </div>
          </div>

          {/* Recent Inquiries */}
          <RecentInquiriesTable inquiries={recentInquiries} />
        </div>
      )}
    </div>
  );
}
