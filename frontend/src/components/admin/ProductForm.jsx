import { useState, useEffect } from 'react';

const emptyForm = {
  name: '',
  slug: '',
  category: '',
  shortDescription: '',
  description: '',
  packaging: '',
  applications: [],
  specifications: {},
  images: [],
  isActive: true,
  isFeatured: false,
  metaTitle: '',
  metaDescription: '',
};

function toSlug(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export default function ProductForm({ product, onSubmit, loading, onCancel }) {
  const isEditing = !!product;
  const [form, setForm] = useState(emptyForm);
  const [newApplication, setNewApplication] = useState('');
  const [newSpecKey, setNewSpecKey] = useState('');
  const [newSpecValue, setNewSpecValue] = useState('');
  const [imagesInput, setImagesInput] = useState('');

  // Populate form when editing
  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || '',
        slug: product.slug || '',
        category: product.category || '',
        shortDescription: product.shortDescription || '',
        description: product.description || '',
        packaging: product.packaging || '',
        applications: product.applications || [],
        specifications: product.specifications || {},
        images: product.images || [],
        isActive: product.isActive ?? true,
        isFeatured: product.isFeatured ?? false,
        metaTitle: product.metaTitle || '',
        metaDescription: product.metaDescription || '',
      });
      setImagesInput((product.images || []).join(', '));
    } else {
      setForm(emptyForm);
      setImagesInput('');
      setNewApplication('');
      setNewSpecKey('');
      setNewSpecValue('');
    }
  }, [product]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  // Auto-generate slug from name when creating
  const handleNameChange = (value) => {
    updateField('name', value);
    if (!isEditing) {
      updateField('slug', toSlug(value));
    }
  };

  // Applications
  const addApplication = () => {
    const val = newApplication.trim();
    if (val && !form.applications.includes(val)) {
      updateField('applications', [...form.applications, val]);
    }
    setNewApplication('');
  };

  const removeApplication = (index) => {
    updateField('applications', form.applications.filter((_, i) => i !== index));
  };

  // Specifications
  const addSpecification = () => {
    const key = newSpecKey.trim();
    const val = newSpecValue.trim();
    if (key && val) {
      updateField('specifications', { ...form.specifications, [key]: val });
      setNewSpecKey('');
      setNewSpecValue('');
    }
  };

  const removeSpecification = (key) => {
    const updated = { ...form.specifications };
    delete updated[key];
    updateField('specifications', updated);
  };

  // Images
  const handleImagesBlur = () => {
    const paths = imagesInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    updateField('images', paths);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Parse images before submit
    const paths = imagesInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    onSubmit({ ...form, images: paths });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Basic Info */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => handleNameChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Slug *</label>
            <input
              type="text"
              value={form.slug}
              onChange={(e) => updateField('slug', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
            <input
              type="text"
              value={form.category}
              onChange={(e) => updateField('category', e.target.value)}
              placeholder="e.g. Spices, Herbs, Seeds"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Packaging</label>
            <input
              type="text"
              value={form.packaging}
              onChange={(e) => updateField('packaging', e.target.value)}
              placeholder="e.g. 25kg PP Bag"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Short Description</label>
          <textarea
            value={form.shortDescription}
            onChange={(e) => updateField('shortDescription', e.target.value)}
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Description</label>
          <textarea
            value={form.description}
            onChange={(e) => updateField('description', e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Applications */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Applications</h3>
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={newApplication}
            onChange={(e) => setNewApplication(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addApplication())}
            placeholder="Add application..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="button"
            onClick={addApplication}
            className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200"
          >
            Add
          </button>
        </div>
        {form.applications.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {form.applications.map((app, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full"
              >
                {app}
                <button
                  type="button"
                  onClick={() => removeApplication(i)}
                  className="text-blue-400 hover:text-blue-600"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-400 italic">No applications added yet.</p>
        )}
      </div>

      {/* Specifications */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h3>
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={newSpecKey}
            onChange={(e) => setNewSpecKey(e.target.value)}
            placeholder="Key (e.g. Moisture)"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            value={newSpecValue}
            onChange={(e) => setNewSpecValue(e.target.value)}
            placeholder="Value (e.g. Max 6%)"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="button"
            onClick={addSpecification}
            className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200"
          >
            Add
          </button>
        </div>
        {Object.keys(form.specifications).length > 0 ? (
          <div className="space-y-2">
            {Object.entries(form.specifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-lg">
                <div className="flex gap-4 text-sm">
                  <span className="font-medium text-gray-700">{key}</span>
                  <span className="text-gray-600">{value}</span>
                </div>
                <button
                  type="button"
                  onClick={() => removeSpecification(key)}
                  className="text-red-400 hover:text-red-600 text-sm"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-400 italic">No specifications added yet.</p>
        )}
      </div>

      {/* Images */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Images</h3>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Image Paths (comma-separated)
          </label>
          <input
            type="text"
            value={imagesInput}
            onChange={(e) => setImagesInput(e.target.value)}
            onBlur={handleImagesBlur}
            placeholder="/products/img1.jpg, /products/img2.jpg"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
          />
          {form.images.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {form.images.map((img, i) => (
                <span key={i} className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {img}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Status Toggles */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Status</h3>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => updateField('isActive', e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Active</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) => updateField('isFeatured', e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Featured</span>
          </label>
        </div>
      </div>

      {/* SEO */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">SEO</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Meta Title</label>
            <input
              type="text"
              value={form.metaTitle}
              onChange={(e) => updateField('metaTitle', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
            <textarea
              value={form.metaDescription}
              onChange={(e) => updateField('metaDescription', e.target.value)}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Saving...' : isEditing ? 'Update Product' : 'Create Product'}
        </button>
      </div>
    </form>
  );
}
