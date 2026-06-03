import ProductCard from './ProductCard';
import products from '../../data/products';

export default function ProductGrid({ products: propProducts }) {
  const items = propProducts?.length ? propProducts : products;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
