import { Link } from 'react-router-dom';

const CATEGORY_EMOJIS = {
  'Dehydrated Onion': '🧅',
  'Dehydrated Garlic': '🧄',
  // 'Spices': '🌶️',
  // 'Seeds': '🌱',
  // 'Herbs': '🌿',
};

export default function ProductCard({ product }) {
  const emoji = CATEGORY_EMOJIS[product?.category] || '📦';
  const isFeatured = product?.featured;

  return (
    <Link
      to={`/products/${product?.slug || '#'}`}
      className="group relative block bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5"
    >
      {/* Featured badge */}
      {isFeatured && (
        <div className="absolute top-3 right-3 z-10 bg-amber-500 text-gray-900 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
          Featured
        </div>
      )}

      {/* Image area */}
      <div className="relative h-52 bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center overflow-hidden">
        <span className="text-6xl group-hover:scale-110 transition-transform duration-500">{emoji}</span>

        {/* Category pill */}
        <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-950/80 text-green-100 backdrop-blur-sm">
          {product?.category || 'Category'}
        </span>

        {/* Hover overlay CTA */}
        <div className="absolute inset-0 bg-green-950/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="flex items-center gap-2 bg-amber-500 text-gray-900 font-bold text-sm px-5 py-2.5 rounded-lg shadow-lg">
            Request Quote
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors line-clamp-1">
          {product?.name || 'Product Name'}
        </h3>
        {product?.shortDescription && (
          <p className="mt-1.5 text-sm text-gray-500 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        )}
        <div className="mt-4 flex items-center text-sm font-medium text-green-700 group-hover:text-green-800 transition-colors">
          View Details
          <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
