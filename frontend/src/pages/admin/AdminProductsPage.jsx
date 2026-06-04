import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../../hooks/useProducts';
import { usePageTitle } from '../../hooks/usePageTitle';
import { productsService } from '../../services/products.service';
import ProductForm from '../../components/admin/ProductForm';
import Modal from '../../components/ui/Modal';
import Badge from '../../components/ui/Badge';

// ─── Helpers ────────────────────────────────────────────────

function formatDate(dateStr) {
  if (!dateStr) return '-';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// ─── Component ──────────────────────────────────────────────

export default function AdminProductsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, loading: listLoading, error: listError, refetch } = useProducts();
  usePageTitle('Products', 'Admin');

  const [pageMode, setPageMode] = useState('list'); // 'list' | 'create' | 'edit'
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Delete state
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const loadProduct = useCallback(async (productId) => {
    // Clear previous product to avoid flash
    setSelectedProduct(null);
    setFormLoading(true);
    setFormError('');
    try {
      const product = await productsService.getById(productId);
      setSelectedProduct(product);
    } catch (err) {
      setFormError(err.response?.data?.error?.message || 'Failed to load product');
    } finally {
      setFormLoading(false);
    }
  }, []);

  // Determine page mode from URL params
  useEffect(() => {
    if (!id) {
      setPageMode('list');
      setSelectedProduct(null);
    } else if (id === 'new') {
      setPageMode('create');
      setSelectedProduct(null);
    } else {
      setPageMode('edit');
      loadProduct(id);
    }
  }, [id, loadProduct]);

  // ─── Submit Handlers ─────────────────────────────────────

  const handleCreate = async (data) => {
    setFormLoading(true);
    setFormError('');
    try {
      await productsService.create(data);
      setSuccessMsg('Product created successfully');
      navigate('/admin/products', { replace: true });
      refetch();
    } catch (err) {
      setFormError(err.response?.data?.error?.message || err.message || 'Failed to create product');
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdate = async (data) => {
    if (!id || id === 'new') return;
    setFormLoading(true);
    setFormError('');
    try {
      await productsService.update(id, data);
      setSuccessMsg('Product updated successfully');
      navigate('/admin/products', { replace: true });
      refetch();
    } catch (err) {
      setFormError(err.response?.data?.error?.message || err.message || 'Failed to update product');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await productsService.remove(deleteTarget._id);
      setSuccessMsg('Product deleted successfully');
      setDeleteTarget(null);
      refetch();
    } catch (err) {
      const msg = err.response?.data?.error?.message || err.message || 'Failed to delete product';
      setFormError(msg);
      setDeleteLoading(false);
      // Keep modal open on error so user can retry
      return;
    }
    setDeleteLoading(false);
  };

  // Clear success message after 3 seconds
  useEffect(() => {
    if (!successMsg) return;
    const timer = setTimeout(() => setSuccessMsg(''), 3000);
    return () => clearTimeout(timer);
  }, [successMsg]);

  // ─── Render: List Mode ───────────────────────────────────

  const renderList = () => (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your product catalog</p>
        </div>
        <button
          onClick={() => navigate('/admin/products/new')}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Add Product
        </button>
      </div>

      {/* Success Message */}
      {successMsg && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-700">{successMsg}</p>
        </div>
      )}

      {/* Loading State */}
      {listLoading && (
        <div className="bg-white rounded-lg border border-gray-200 p-12">
          <div className="flex flex-col items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
            <p className="mt-3 text-sm text-gray-500">Loading products...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {listError && !listLoading && (
        <div className="bg-white rounded-lg border border-gray-200 p-12">
          <div className="text-center">
            <p className="text-sm text-red-600 mb-3">{listError}</p>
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
      {!listLoading && !listError && products.length === 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-12">
          <div className="text-center">
            <div className="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 className="text-sm font-medium text-gray-900 mb-1">No products yet</h3>
            <p className="text-sm text-gray-500 mb-4">Get started by adding your first product.</p>
            <button
              onClick={() => navigate('/admin/products/new')}
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700"
            >
              + Add Product
            </button>
          </div>
        </div>
      )}

      {/* Products Table */}
      {!listLoading && !listError && products.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Featured
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Active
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
                {products.map((product) => (
                  <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{product.name}</div>
                      <div className="text-xs text-gray-500">{product.slug}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-600">{product.category}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Badge variant={product.featured ? 'warning' : 'default'}>
                        {product.featured ? 'Featured' : 'Standard'}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Badge variant={product.active ? 'success' : 'danger'}>
                        {product.active ? 'Active' : 'Inactive'}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(product.createdAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => navigate(`/admin/products/${product._id}`)}
                        className="text-blue-600 hover:text-blue-800 mr-4"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => setDeleteTarget(product)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Modal isOpen={!!deleteTarget} onClose={() => !deleteLoading && setDeleteTarget(null)}>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Product</h3>
          <p className="text-sm text-gray-600 mb-6">
            Are you sure you want to delete <strong>{deleteTarget?.name}</strong>? This action performs a soft delete — the product will be marked as inactive but not permanently removed.
          </p>
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setDeleteTarget(null)}
              disabled={deleteLoading}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleDelete}
              disabled={deleteLoading}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 disabled:opacity-50"
            >
              {deleteLoading ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );

  // ─── Render: Create / Edit Mode ───────────────────────────

  const renderForm = () => {
    const isEdit = pageMode === 'edit';

    return (
      <>
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/admin/products')}
            className="text-sm text-blue-600 hover:text-blue-800 mb-2 inline-block"
          >
            &larr; Back to Products
          </button>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit ? 'Edit Product' : 'Add Product'}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {isEdit ? 'Update the product details below.' : 'Fill in the details to create a new product.'}
          </p>
        </div>

        {/* Loading Product for Edit */}
        {isEdit && formLoading && !selectedProduct && (
          <div className="bg-white rounded-lg border border-gray-200 p-12">
            <div className="flex flex-col items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
              <p className="mt-3 text-sm text-gray-500">Loading product...</p>
            </div>
          </div>
        )}

        {/* Error Loading Product */}
        {isEdit && !formLoading && !selectedProduct && formError && (
          <div className="bg-white rounded-lg border border-gray-200 p-12">
            <div className="text-center">
              <p className="text-sm text-red-600 mb-3">{formError}</p>
              <button
                onClick={() => loadProduct(id)}
                className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Form Error */}
        {formError && (isEdit ? selectedProduct : true) && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-700">{formError}</p>
          </div>
        )}

        {/* Product Form */}
        {(!isEdit || selectedProduct) && (
          <ProductForm
            product={isEdit ? selectedProduct : null}
            onSubmit={isEdit ? handleUpdate : handleCreate}
            onCancel={() => navigate('/admin/products')}
            loading={formLoading}
          />
        )}
      </>
    );
  };

  // ─── Render ───────────────────────────────────────────────

  if (pageMode === 'list') return renderList();
  return renderForm();
}
