import ProductCard from './ProductCard';

const MOCK_PRODUCTS = [
  { _id: '1', name: 'Premium Cotton Fabric', slug: 'premium-cotton-fabric', category: 'Textiles' },
  { _id: '2', name: 'Organic Green Tea', slug: 'organic-green-tea', category: 'Beverages' },
  { _id: '3', name: 'Handcrafted Ceramic Vase', slug: 'handcrafted-ceramic-vase', category: 'Home Decor' },
];

export default function ProductGrid({ products }) {
  const items = products?.length ? products : MOCK_PRODUCTS;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
