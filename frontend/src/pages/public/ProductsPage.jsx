import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Breadcrumbs from '../../components/shared/Breadcrumbs';
import ProductGrid from '../../components/shared/ProductGrid';
import Card from '../../components/ui/Card';
import { usePageTitle } from '../../hooks/usePageTitle';
import { productsService } from '../../services/products.service';

// Map URL-friendly slugs to actual category names
const SLUG_TO_CATEGORY = {
  'dehydrated-onion': 'Dehydrated Onion',
  'dehydrated-garlic': 'Dehydrated Garlic',
  'spices': 'Spices',
  'seeds': 'Seeds',
  'herbs': 'Herbs',
};

const CATEGORY_FILTERS = [
  { label: 'All Products', value: '' },
  { label: 'Dehydrated Onion', value: 'Dehydrated Onion' },
  { label: 'Dehydrated Garlic', value: 'Dehydrated Garlic' },
  { label: 'Spices', value: 'Spices' },
  { label: 'Seeds', value: 'Seeds' },
  { label: 'Herbs', value: 'Herbs' },
];

const FORM_FILTERS = ['All Forms', 'Flakes', 'Granules', 'Powder', 'Minced', 'Kibbled'];

const WHY_PRODUCTS = [
  {
    icon: '⭐',
    title: 'Premium Quality',
    description: 'Every product is carefully sourced and processed to meet the highest quality standards for global buyers.',
  },
  {
    icon: '🌍',
    title: 'Global Export Standards',
    description: 'All products comply with international food safety and quality regulations for hassle-free import.',
  },
  {
    icon: '📦',
    title: 'Reliable Packaging',
    description: 'Packaging options from consumer-ready packs to bulk exports, designed for product integrity during transit.',
  },
  {
    icon: '🔄',
    title: 'Consistent Supply',
    description: 'Year-round availability backed by strong grower relationships and efficient supply chain management.',
  },
];

// ─── ProductsPage ─────────────────────────────────────────────

export default function ProductsPage() {
  usePageTitle('Products');
  const [searchParams, setSearchParams] = useSearchParams();
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState('');
  const [activeFormFilter, setActiveFormFilter] = useState('All Forms');
  const [searchTerm, setSearchTerm] = useState('');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sortBy, setSortBy] = useState('default');

  // Read initial category from URL query params
  useEffect(() => {
    const categorySlug = searchParams.get('category');
    if (categorySlug && SLUG_TO_CATEGORY[categorySlug]) {
      setActiveFilter(SLUG_TO_CATEGORY[categorySlug]);
    }
  }, []); // Run only on mount    // Fetch products from API
  useEffect(() => {
    let cancelled = false;
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await productsService.getPublic();
        if (!cancelled) setAllProducts(data || []);
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.error?.message || 'Failed to load products');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchProducts();
    return () => { cancelled = true; };
  }, []);

  const filteredProducts = allProducts.filter((product) => {
    const matchesCategory = activeFilter ? product.category === activeFilter : true;
    const text = [
      product.name,
      product.category,
      product.shortDescription,
      product.description,
      product.packaging,
      ...(product.applications || []),
    ].join(' ').toLowerCase();
    const matchesSearch = searchTerm.trim()
      ? text.includes(searchTerm.trim().toLowerCase())
      : true;
    const matchesFeatured = featuredOnly ? product.featured : true;
    const matchesForm = activeFormFilter === 'All Forms'
      ? true
      : text.includes(activeFormFilter.toLowerCase());

    return matchesCategory && matchesSearch && matchesFeatured && matchesForm;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'name-asc': return (a.name || '').localeCompare(b.name || '');
      case 'name-desc': return (b.name || '').localeCompare(a.name || '');
      case 'category': return (a.category || '').localeCompare(b.category || '');
      case 'featured': return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      default: return 0;
    }
  });

  const handleFilterChange = (value) => {
    setActiveFilter(value);
    // Sync URL with filter state
    if (value) {
      // Find the slug for this category
      const slug = Object.keys(SLUG_TO_CATEGORY).find((key) => SLUG_TO_CATEGORY[key] === value);
      if (slug) {
        setSearchParams({ category: slug }, { replace: true });
      }
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <div>
      {/* 1. Hero Banner */}
      <section className="relative bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, white 1px, transparent 0)', backgroundSize: '50px 50px' }} />
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500 rounded-full blur-[128px] opacity-20 translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500 rounded-full blur-[128px] opacity-10 -translate-x-1/4 translate-y-1/4" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Products' },
            ]}
            variant="light"
          />
          <div className="mt-4 max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
              Our Products
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-emerald-50/70 max-w-2xl leading-relaxed">
              Explore our range of premium dehydrated onion and garlic products — 
              carefully sourced and processed for global buyers.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Product Finder + 3. Product Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-4">
              <div>
                <label htmlFor="productSearch" className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">
                  Product Finder
                </label>
                <input
                  id="productSearch"
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search by product, form, packaging or application..."
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition-colors focus:border-green-500 focus:ring-2 focus:ring-green-500/10"
                />
              </div>
              <label className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3 lg:self-end cursor-pointer">
                <input
                  type="checkbox"
                  checked={featuredOnly}
                  onChange={(event) => setFeaturedOnly(event.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-green-700 focus:ring-green-600"
                />
                <span className="text-sm font-semibold text-gray-700">Featured only</span>
              </label>
            </div>
          </div>

          {/* Category Filter */}
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 sm:gap-3 justify-center mb-6">
            {CATEGORY_FILTERS.map((cat) => (
              <button
                key={cat.value}
                onClick={() => handleFilterChange(cat.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeFilter === cat.value
                    ? 'bg-green-700 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Form/Type Filter */}
          <div className="flex flex-wrap gap-2 sm:gap-3 justify-center mb-8">
            {FORM_FILTERS.map((form) => (
              <button
                key={form}
                onClick={() => setActiveFormFilter(form)}
                className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                  activeFormFilter === form
                    ? 'bg-amber-500 border-amber-500 text-gray-900 shadow-sm'
                    : 'bg-white border-gray-200 text-gray-600 hover:border-amber-400 hover:text-amber-700'
                }`}
              >
                {form}
              </button>
            ))}
          </div>

          {/* Loading */}
          {loading && (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-700" />
            </div>
          )}

          {/* Error */}
          {error && !loading && (
            <div className="text-center py-12">
              <p className="text-red-500 text-sm mb-3">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Results count + Sort */}
          {!loading && !error && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
              <p className="text-sm text-gray-500">
                Showing {filteredProducts.length} of {allProducts.length} products
              </p>
              <div className="flex items-center gap-2">
                <label htmlFor="sortBy" className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Sort</label>
                <select
                  id="sortBy"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 outline-none transition-colors focus:border-green-500 focus:ring-2 focus:ring-green-500/10"
                >
                  <option value="default">Default</option>
                  <option value="name-asc">Name (A-Z)</option>
                  <option value="name-desc">Name (Z-A)</option>
                  <option value="category">Category</option>
                  <option value="featured">Featured First</option>
                </select>
              </div>
            </div>
          )}

          {/* Product Grid */}
          {!loading && !error && (
            <ProductGrid products={sortedProducts} />
          )}
        </div>
      </section>

      {/* 4. Why Our Products */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Why Our Products</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              What makes our product range the preferred choice for buyers worldwide
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_PRODUCTS.map((item) => (
              <Card key={item.title} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-6 border border-gray-100 hover:border-green-200">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-xl mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA Section */}
      <section className="relative bg-gradient-to-r from-green-900 via-emerald-800 to-teal-900 py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, white 1px, transparent 0)', backgroundSize: '50px 50px' }} />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-amber-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-emerald-300 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Interested in Our Products?
          </h2>
          <p className="mt-4 text-lg text-emerald-50/80 leading-relaxed max-w-2xl mx-auto">
            Tell us your requirements — product, quantity, and destination — and we will provide 
            a competitive quote with detailed specifications.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-8 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-base"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Request a Quote
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto border-2 border-white/20 hover:border-white/40 text-white font-semibold px-8 py-3.5 rounded-lg transition-all duration-200 text-base"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
