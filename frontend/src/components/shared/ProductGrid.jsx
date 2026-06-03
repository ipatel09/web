import ProductCard from './ProductCard';

const MOCK_PRODUCTS = [
  { _id: '1', name: 'Dehydrated Onion Flakes', slug: 'dehydrated-onion-flakes', category: 'Dehydrated Onion', shortDescription: 'Premium onion flakes for food processing and seasoning blends.' },
  { _id: '2', name: 'Dehydrated Garlic Granules', slug: 'dehydrated-garlic-granules', category: 'Dehydrated Garlic', shortDescription: 'Pure garlic granules with consistent quality and strong flavor.' },
  { _id: '3', name: 'Cumin Seeds', slug: 'cumin-seeds', category: 'Spices', shortDescription: 'Aromatic cumin seeds sourced from premium farms.' },
];

export default function ProductGrid({ products }) {
  const items = products?.length ? products : MOCK_PRODUCTS;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
