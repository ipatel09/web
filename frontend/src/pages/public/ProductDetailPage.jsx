import { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import Breadcrumbs from '../../components/shared/Breadcrumbs';
import SEOHead from '../../components/shared/SEOHead';
import ProductCard from '../../components/shared/ProductCard';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import { usePageTitle } from '../../hooks/usePageTitle';
import { productsService } from '../../services/products.service';
import { generateWhatsAppUrl } from '../../utils/helpers';

const CATEGORY_EMOJIS = {
  'Dehydrated Onion': '🧅',
  'Dehydrated Garlic': '🧄',
  'Spices': '🌶️',
  'Seeds': '🌱',
  'Herbs': '🌿',
};

// ─── ProductDetailPage ───────────────────────────────────────

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { settings } = useSiteSettings();
  const whatsappNumber = settings?.whatsapp || '+919999999999';

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  usePageTitle(product ? product.name : 'Product');

  useEffect(() => {
    let cancelled = false;
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await productsService.getBySlug(slug);
        if (!cancelled) {
          setProduct(data);
          // Fetch related products by category
          const allProducts = await productsService.getPublic({ category: data.category });
          if (!cancelled) {
            const related = (allProducts || [])
              .filter((p) => p._id !== data._id)
              .slice(0, 4);
            setRelatedProducts(related);
          }
        }
      } catch (err) {
        if (!cancelled) {
          if (err.response?.status === 404) {
            setProduct(null); // Will trigger Navigate
          } else {
            setError(err.response?.data?.error?.message || 'Failed to load product');
          }
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchProduct();
    return () => { cancelled = true; };
  }, [slug]);

  // Not found or error — redirect to home
  if (!loading && !error && product === null) {
    return <Navigate to="/" replace />;
  }

  const emoji = product ? (CATEGORY_EMOJIS[product.category] || '📦') : '📦';
  const specEntries = product ? Object.entries(product.specifications || {}) : [];
  const packagingOptions = product?.packaging
    ? product.packaging.split(',').map((option) => option.trim()).filter(Boolean)
    : [];

  // Loading state
  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-700" />
          <p className="mt-3 text-sm text-gray-500">Loading product...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-sm text-red-600 mb-3">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Product content (product is guaranteed non-null here)
  if (!product) return null;

  // ── Product Schema + Breadcrumb Schema ──
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription || product.description,
    category: product.category,
    image: product.images?.[0] ? `https://mkginternationalinc.com${product.images[0]}` : 'https://mkginternationalinc.com/og-image.jpg',
    brand: {
      '@type': 'Brand',
      name: 'MKG International',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mkginternationalinc.com/' },
      { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://mkginternationalinc.com/products' },
      { '@type': 'ListItem', position: 3, name: product.name },
    ],
  };

  return (
    <div>
      <SEOHead
        title={product.name}
        description={product.shortDescription || `${product.name} — premium quality dehydrated product from MKG International.`}
        path={`/products/${product.slug}`}
        jsonLd={[productSchema, breadcrumbSchema]}
      />

      {/* 1. Breadcrumb */}
      <section className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Products', href: '/products' },
              { label: product.name },
            ]}
            variant="default"
          />
        </div>
      </section>

      {/* 2. Product Hero Section */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-start lg:gap-12">
            {/* Left — Image Gallery */}
            <div className="lg:w-1/2">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-100 flex items-center justify-center overflow-hidden">
                <span className="text-8xl">{emoji}</span>
              </div>
              {product.images?.length > 1 && (
                <div className="flex gap-3 mt-4">
                  {product.images.map((img, i) => (
                    <div
                      key={i}
                      className={`w-20 h-20 rounded-xl border-2 flex items-center justify-center text-2xl cursor-pointer transition-colors ${
                        i === 0 ? 'border-green-500 bg-green-50' : 'border-gray-100 bg-gray-50 hover:border-gray-300'
                      }`}
                    >
                      {emoji}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right — Product Info */}
            <div className="lg:w-1/2 mt-8 lg:mt-0">
              {/* Category badge */}
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                {product.category}
              </span>

              <h1 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                {product.name}
              </h1>

              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                {product.shortDescription}
              </p>

              {/* Action buttons */}
              <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
                <Link
                  to={`/contact?product=${product.slug}&request=quote`}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-8 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-base"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Request a Quote
                </Link>
                <Link
                  to={`/contact?product=${product.slug}&request=sample`}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto border border-gray-300 hover:border-green-400 text-gray-800 hover:text-green-700 font-semibold px-8 py-3.5 rounded-lg transition-all duration-200 text-base"
                >
                  Request Sample
                </Link>
                <Link
                  to={`/contact?product=${product.slug}&request=documents`}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto border border-gray-300 hover:border-amber-400 text-gray-800 hover:text-amber-700 font-semibold px-8 py-3.5 rounded-lg transition-all duration-200 text-base"
                >
                  Request Specifications
                </Link>
                <a
                  href={generateWhatsAppUrl(whatsappNumber, `I'm interested in: ${product.name} (${window.location.href})`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-base"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                  </svg>
                  WhatsApp Inquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Product Description */}
      <section className="py-14 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Description</h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Specifications Section */}
      {specEntries.length > 0 && (
        <section className="py-14 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Specifications</h2>
            <div className="max-w-2xl">
              <Table>
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Parameter</th>
                    <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {specEntries.map(([key, value]) => (
                    <tr key={key} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3 text-sm font-medium text-gray-900">{key}</td>
                      <td className="px-5 py-3 text-sm text-gray-600">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </div>
        </section>
      )}

      {/* 5. Documentation Section */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">Quality Documents</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Documentation available on request</h2>
            <p className="mt-3 text-gray-600 leading-relaxed">
              Share your destination market and required standards. Our team can support product specifications,
              COA, origin statements and other buyer documents where applicable.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {['Product Specifications', 'COA Support', 'Country of Origin', 'Allergen Statement'].map((doc) => (
              <div key={doc} className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700">
                {doc}
              </div>
            ))}
          </div>
          <Link
            to={`/contact?product=${product.slug}&request=documents`}
            className="mt-8 inline-flex items-center gap-2 bg-green-950 hover:bg-green-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Request Specifications
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* 5. Packaging Section */}
      {(packagingOptions.length > 0 || product.packaging) && (
      <section className="py-14 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Packaging</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-3xl">
            {packagingOptions.map((option, i) => (
              <Card key={i} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-6 border border-gray-100 hover:border-green-200">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h3 className="text-base font-semibold text-gray-900">{option.trim()}</h3>
              </Card>
            ))}
            <Card className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-6 border border-gray-100 hover:border-green-200">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900">Custom Packaging Available</h3>
            </Card>
          </div>
        </div>
      </section>
      )}

      {/* 6. Applications Section */}
      {product.applications?.length > 0 && (
        <section className="py-14 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Applications</h2>
            <div className="flex flex-wrap gap-3">
              {product.applications.map((app) => (
                <span
                  key={app}
                  className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-green-50 text-green-800 border border-green-100"
                >
                  {app}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-14 sm:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rp) => (
                <ProductCard key={rp._id || rp.id} product={rp} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Inquiry CTA Section */}
      <section className="relative bg-gradient-to-r from-green-900 via-emerald-800 to-teal-900 py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, white 1px, transparent 0)', backgroundSize: '50px 50px' }} />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-amber-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-emerald-300 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Interested in {product.name}?
          </h2>
          <p className="mt-4 text-lg text-emerald-50/80 leading-relaxed max-w-2xl mx-auto">
            Contact our team for pricing, specifications, and lead times. We respond to all inquiries within 24 hours.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to={`/contact?product=${product.slug}&request=quote`}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-8 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-base"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Request a Quote
            </Link>
            <Link
              to={`/contact?product=${product.slug}&request=sample`}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto border-2 border-white/20 hover:border-white/40 text-white font-semibold px-8 py-3.5 rounded-lg transition-all duration-200 text-base"
            >
              Request Sample
            </Link>
            <Link
              to={`/contact?product=${product.slug}&request=documents`}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto border-2 border-white/20 hover:border-white/40 text-white font-semibold px-8 py-3.5 rounded-lg transition-all duration-200 text-base"
            >
              Request Specifications
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
