import { useState, memo } from 'react';
import { Link } from 'react-router-dom';

// Extract product form from name (e.g. "Dehydrated Onion Flakes" → "Flakes")
const FORM_REGEX = /(Flakes|Granules|Powder|Minced|Kibbled)\b/i;

const CATEGORY_EMOJIS = {
  'Dehydrated Onion': '🧅',
  'Dehydrated Garlic': '🧄',
};

export default memo(function ProductCard({ product }) {
  const [imgError, setImgError] = useState(false);
  const emoji = CATEGORY_EMOJIS[product?.category] || '📦';
  const isFeatured = product?.featured;

  // Extract form from name
  const formMatch = product?.name?.match(FORM_REGEX);
  const productForm = formMatch ? formMatch[1] : null;

  // First product image or fallback to a generic path
  const imgSrc = product?.images?.[0];

  return (
    <div className="group relative block bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5">
      {/* Featured badge */}
      {isFeatured && (
        <div className="absolute top-3 right-3 z-10 bg-amber-500 text-gray-900 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
          Featured
        </div>
      )}

      {/* Image area */}
      <Link to={`/products/${product?.slug || '#'}`} className="block">
        <div className="relative h-52 bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center overflow-hidden">
          {imgSrc && !imgError ? (
            <img
              src={imgSrc}
              alt={product?.name || ''}
              className="h-full w-full object-cover"
              onError={() => setImgError(true)}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <span className="text-6xl group-hover:scale-110 transition-transform duration-500">{emoji}</span>
          )}

          {/* Category pill */}
          <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-950/80 text-green-100 backdrop-blur-sm">
            {product?.category || 'Category'}
          </span>

          {/* Form badge */}
          {productForm && (
            <span className="absolute bottom-3 left-3 inline-flex items-center px-2.5 py-0.5 rounded-md text-[10px] font-semibold bg-amber-500/90 text-gray-900 backdrop-blur-sm">
              {productForm}
            </span>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="p-5">
        <Link to={`/products/${product?.slug || '#'}`}>
          <h3 className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors line-clamp-1">
            {product?.name || 'Product Name'}
          </h3>
          {product?.shortDescription && (
            <p className="mt-1.5 text-sm text-gray-500 line-clamp-2 leading-relaxed">
              {product.shortDescription}
            </p>
          )}
        </Link>

        {/* Packaging info */}
        {product?.packaging && (
          <p className="mt-3 text-[11px] text-gray-400 line-clamp-1">
            📦 {product.packaging.split(',').map(s => s.trim()).slice(0, 2).join(', ')}
            {product.packaging.split(',').length > 2 && '…'}
          </p>
        )}

        {/* Quick actions */}
        <div className="mt-4 flex items-center gap-2">
          <Link
            to={`/contact?product=${product?.slug}&request=quote`}
            onClick={(e) => e.stopPropagation()}
            className="flex-1 inline-flex items-center justify-center gap-1 bg-green-950 hover:bg-green-800 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Quote
          </Link>
          <Link
            to={`/contact?product=${product?.slug}&request=specifications`}
            onClick={(e) => e.stopPropagation()}
            className="flex-1 inline-flex items-center justify-center gap-1 border border-gray-200 hover:border-green-400 text-gray-700 hover:text-green-700 text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Specs
          </Link>
          <Link
            to={`/products/${product?.slug || '#'}`}
            onClick={(e) => e.stopPropagation()}
            className="flex-1 inline-flex items-center justify-center gap-1 border border-gray-200 hover:border-amber-400 text-gray-700 hover:text-amber-700 text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Details
          </Link>
        </div>
      </div>
    </div>
  );
});
