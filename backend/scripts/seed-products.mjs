// Seed 3 sample products via the admin API
// Run: node backend/scripts/seed-products.mjs

const BASE = 'http://localhost:5000/api/v1';

const products = [
  {
    name: 'Premium Cinnamon',
    slug: 'premium-cinnamon',
    category: 'Spices',
    shortDescription: 'High-quality Ceylon cinnamon sourced directly from Sri Lankan growers.',
    description: 'Our premium cinnamon is harvested from the inner bark of Cinnamomum verum trees grown in the central highlands of Sri Lanka. Known for its delicate sweetness and warm aroma, it is the finest grade of cinnamon available in the global market.',
    packaging: '25kg PP Bags',
    applications: ['Bakery', 'Beverages', 'Confectionery', 'Traditional Medicine'],
    specifications: { 'Moisture': 'Max 12%', 'Purity': '99.5%', 'Color': 'Light Brown', 'Coumarin': '< 0.1%' },
    images: ['/products/cinnamon.jpg'],
    featured: true,
    active: true,
  },
  {
    name: 'Organic Turmeric Powder',
    slug: 'organic-turmeric-powder',
    category: 'Spices',
    shortDescription: 'Premium organic turmeric with high curcumin content from India.',
    description: 'Our organic turmeric powder is grown without synthetic pesticides or fertilizers in the fertile soils of Andhra Pradesh. Each batch is tested for curcumin content, ensuring the highest quality for culinary and nutraceutical applications.',
    packaging: '20kg HDPE Drums',
    applications: ['Food Coloring', 'Nutraceuticals', 'Cosmetics', 'Culinary'],
    specifications: { 'Curcumin': 'Min 3.5%', 'Moisture': 'Max 10%', 'Ash': 'Max 7%', 'Heavy Metals': 'Compliant' },
    images: ['/products/turmeric.jpg'],
    featured: true,
    active: true,
  },
  {
    name: 'Dried Ginger Slices',
    slug: 'dried-ginger-slices',
    category: 'Herbs',
    shortDescription: 'Sun-dried ginger slices with intense flavor, perfect for tea and extracts.',
    description: 'Our dried ginger slices are made from fresh rhizomes harvested in the highlands of Kerala, India. The ginger is carefully washed, peeled, sliced, and sun-dried to preserve its natural pungency and aromatic essential oils.',
    packaging: '30kg Carton Boxes',
    applications: ['Tea Blends', 'Herbal Extracts', 'Pharmaceuticals', 'Culinary'],
    specifications: { 'Moisture': 'Max 8%', 'Essential Oil': 'Min 1.5%', 'Fiber': 'Max 4%', 'Size': '3-5 cm slices' },
    images: ['/products/ginger.jpg'],
    featured: false,
    active: true,
  },
];

async function main() {
  // 1. Login to get token
  console.log('🔐 Logging in as admin...');
  const loginRes = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'meet', password: 'meet123' }),
  });

  if (!loginRes.ok) {
    const err = await loginRes.text();
    console.error('✖ Login failed:', err);
    process.exit(1);
  }

  const loginData = await loginRes.json();
  const token = loginData.token;
  console.log('✓ Login successful');

  // 2. Create each product
  let created = 0;
  for (const product of products) {
    console.log(`\n📦 Creating "${product.name}"...`);
    const res = await fetch(`${BASE}/admin/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(product),
    });

    if (res.ok) {
      const data = await res.json();
      console.log(`  ✓ Created: ${data.data.name} (${data.data.slug})`);
      created++;
    } else {
      const err = await res.json();
      console.error(`  ✖ Failed: ${err.error?.message || err.message || 'Unknown error'}`);
    }
  }

  // 3. Summary
  console.log(`\n══════════════════════════════`);
  console.log(`✅ ${created}/${products.length} products created`);
  if (created > 0) {
    console.log(`   Featured: ${products.filter((p) => p.featured).length}`);
    console.log(`   Active: ${products.filter((p) => p.active).length}`);
  }
}

main().catch((err) => {
  console.error('✖ Seed script error:', err.message);
  process.exit(1);
});
