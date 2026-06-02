import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="h-48 bg-gray-200" />
      <div className="p-4">
        <h3 className="font-semibold text-gray-900">{product?.name || 'Product Name'}</h3>
        <p className="mt-1 text-sm text-gray-600">{product?.category || 'Category'}</p>
        <Link to={`/products/${product?.slug || '#'}`} className="mt-3 inline-block text-blue-600 hover:text-blue-800 text-sm font-medium">
          View Details →
        </Link>
      </div>
    </div>
  );
}
