import { Link } from 'react-router-dom';

const CATEGORY_COLORS = {
  'Dehydrated Onion': 'bg-amber-100 text-amber-800',
  'Dehydrated Garlic': 'bg-orange-100 text-orange-800',
  'Spices': 'bg-red-100 text-red-800',
  'Seeds': 'bg-green-100 text-green-800',
  'Herbs': 'bg-emerald-100 text-emerald-800',
};

const CATEGORY_IMAGES = {
  'Dehydrated Onion': '🧅',
  'Dehydrated Garlic': '🧄',
  'Spices': '🌶️',
  'Seeds': '🌱',
  'Herbs': '🌿',
};

export default function ProductCard({ product }) {
  const catKey = product?.category;
  const badgeColor = CATEGORY_COLORS[catKey] || 'bg-gray-100 text-gray-800';
  const emoji = CATEGORY_IMAGES[catKey] || '📦';

  return (
    <Link
      to={`/products/${product?.slug || '#'}`}
      className="group block bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image area */}
      <div className="relative h-52 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden">
        <span className="text-6xl group-hover:scale-110 transition-transform duration-500">
          {emoji}
        </span>
        <span className={`absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${badgeColor}`}>
          {product?.category || 'Category'}
        </span>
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
        <div className="mt-4 flex items-center text-sm font-medium text-green-600 group-hover:text-green-700 transition-colors">
          View Details
          <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
