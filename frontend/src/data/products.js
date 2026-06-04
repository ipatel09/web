const products = [
  // ── Dehydrated Onion ──
  {
    id: 'p1',
    slug: 'dehydrated-onion-flakes',
    name: 'Dehydrated Onion Flakes',
    category: 'Dehydrated Onion',
    shortDescription: 'Premium quality onion flakes ideal for food processing, seasoning blends and ready meals.',
    description: 'Our dehydrated onion flakes are produced from fresh, premium-grade onions through a careful drying process that preserves natural flavor, colour, and nutritional value. The flakes offer consistent quality and reliable shelf life, making them a preferred choice for food manufacturers worldwide.',
    packaging: '25kg PP bags, 10kg carton boxes, or as per buyer requirement',
    applications: ['Food Processing', 'Seasoning Blends', 'Ready Meals', 'Soups & Sauces', 'Snack Seasonings'],
    specifications: { Moisture: 'Max 6%', Color: 'White to Cream', Size: '5–15 mm flakes', Purity: 'Min 98%' },
    images: ['/products/dehydrated-onion-flakes.jpg'],
    featured: true,
    active: true,
  },
  {
    id: 'p2',
    slug: 'dehydrated-onion-granules',
    name: 'Dehydrated Onion Granules',
    category: 'Dehydrated Onion',
    shortDescription: 'Uniform granules with consistent flavor for marinades, soups and spice mixes.',
    description: 'Dehydrated onion granules offer a convenient, free-flowing form of onion with concentrated flavour. Produced from selected onions with precise moisture control, these granules are ideal for industrial applications requiring consistent particle size and rapid rehydration.',
    packaging: '25kg PP bags, 50kg drums',
    applications: ['Marinades', 'Soups', 'Spice Mixes', 'Meat Processing', 'Sauce Manufacturing'],
    specifications: { Moisture: 'Max 5%', Color: 'Light Cream', Size: '0.5–2 mm granules', Purity: 'Min 99%' },
    images: ['/products/dehydrated-onion-granules.jpg'],
    featured: false,
    active: true,
  },
  {
    id: 'p3',
    slug: 'dehydrated-onion-powder',
    name: 'Dehydrated Onion Powder',
    category: 'Dehydrated Onion',
    shortDescription: 'Fine powder with concentrated onion flavor for sauces, dressings and snacks.',
    description: 'Finely milled dehydrated onion powder delivers the pure essence of onion in a convenient powdered form. Ideal for dry mixes, batters, and applications where a smooth texture is required. Our powder is produced under strict quality controls to ensure consistent flavour intensity.',
    packaging: '25kg PP bags, 10kg HDPE drums',
    applications: ['Sauces & Dressings', 'Snack Coatings', 'Dry Mixes', 'Batters', 'Seasoning Blends'],
    specifications: { Moisture: 'Max 5%', Color: 'White to Off-white', Mesh: '80–100 mesh', Purity: 'Min 99%' },
    images: ['/products/dehydrated-onion-powder.jpg'],
    featured: false,
    active: true,
  },

  // ── Dehydrated Garlic ──
  {
    id: 'p4',
    slug: 'dehydrated-garlic-flakes',
    name: 'Dehydrated Garlic Flakes',
    category: 'Dehydrated Garlic',
    shortDescription: 'Natural garlic flakes with robust aroma for culinary and industrial applications.',
    description: 'Premium dehydrated garlic flakes made from fresh, high-quality garlic bulbs. The gentle drying process retains the pungent aroma and flavour that garlic is known for. These flakes are widely used in culinary preparations and industrial food manufacturing.',
    packaging: '25kg PP bags, 10kg carton boxes',
    applications: ['Culinary Preparation', 'Food Processing', 'Seasoning Blends', 'Pasta Sauces', 'Marinades'],
    specifications: { Moisture: 'Max 6%', Color: 'Cream to Light Yellow', Size: '3–10 mm flakes', Purity: 'Min 98%' },
    images: ['/products/dehydrated-garlic-flakes.jpg'],
    featured: false,
    active: true,
  },
  {
    id: 'p5',
    slug: 'dehydrated-garlic-granules',
    name: 'Dehydrated Garlic Granules',
    category: 'Dehydrated Garlic',
    shortDescription: 'Consistent granular garlic with intense flavor and long shelf life.',
    description: 'Our dehydrated garlic granules offer consistent particle size and reliable quality for industrial applications. Each granule delivers the characteristic pungent flavour of fresh garlic, making it a staple ingredient in spice blends, meat processing, and sauce manufacturing.',
    packaging: '25kg PP bags, 50kg drums',
    applications: ['Spice Blends', 'Meat Processing', 'Sauce Manufacturing', 'Soup Mixes', 'Snack Seasonings'],
    specifications: { Moisture: 'Max 5%', Color: 'Light Cream', Size: '0.5–2 mm granules', Purity: 'Min 99%' },
    images: ['/products/dehydrated-garlic-granules.jpg'],
    featured: true,
    active: true,
  },
  {
    id: 'p6',
    slug: 'dehydrated-garlic-powder',
    name: 'Dehydrated Garlic Powder',
    category: 'Dehydrated Garlic',
    shortDescription: 'Finely ground garlic powder for easy incorporation into any recipe.',
    description: 'Finely ground dehydrated garlic powder offers maximum convenience and flavour dispersion. Ideal for dry rubs, batters, and applications requiring a smooth, lump-free ingredient. Our powder is carefully milled to ensure consistent particle size and flavour intensity.',
    packaging: '25kg PP bags, 10kg HDPE drums',
    applications: ['Dry Rubs', 'Batters & Breading', 'Sauce Mixes', 'Seasoning Blends', 'Marinade Powders'],
    specifications: { Moisture: 'Max 5%', Color: 'White to Off-white', Mesh: '80–100 mesh', Purity: 'Min 99%' },
    images: ['/products/dehydrated-garlic-powder.jpg'],
    featured: false,
    active: true,
  },

  // ── Spices (commented out — not currently exported) ──
  /*
  {
    id: 'p7',
    slug: 'turmeric-powder',
    name: 'Turmeric Powder',
    category: 'Spices',
    shortDescription: 'High-curcumin turmeric powder with vibrant color and purity for export.',
    description: 'Our turmeric powder is sourced from select growing regions known for high curcumin content. The rhizomes are carefully dried and ground to produce a vibrant yellow powder with excellent colouring properties and the characteristic warm, earthy flavour.',
    packaging: '25kg PP bags, 50kg drums, 500g consumer packs',
    applications: ['Curry Blends', 'Food Colouring', 'Beverage Industry', 'Nutraceuticals', 'Sauce Manufacturing'],
    specifications: { Moisture: 'Max 9%', Curcumin: 'Min 3%', Color: 'Deep Yellow', Mesh: '60 mesh' },
    images: ['/products/turmeric-powder.jpg'],
    featured: true,
    active: true,
  },
  {
    id: 'p8',
    slug: 'red-chili-powder',
    name: 'Red Chili Powder',
    category: 'Spices',
    shortDescription: 'Premium red chili powder with consistent heat level and rich color.',
    description: 'Made from carefully selected red chili varieties, our chili powder delivers consistent pungency and deep red colour. Suitable for both domestic and industrial applications where reliable heat levels and colour are essential.',
    packaging: '25kg PP bags, 10kg carton boxes',
    applications: ['Curry Manufacturing', 'Snack Seasonings', 'Sauce Production', 'Meat Processing', 'Retail Packing'],
    specifications: { Moisture: 'Max 10%', 'Heat Level': '15,000-25,000 SHU', Color: 'Bright Red', Purity: 'Min 99%' },
    images: ['/products/red-chili-powder.jpg'],
    featured: false,
    active: true,
  },
  {
    id: 'p9',
    slug: 'cumin-seeds',
    name: 'Cumin Seeds',
    category: 'Spices',
    shortDescription: 'Aromatic cumin seeds sourced from the finest growing regions.',
    description: 'Our cumin seeds are sourced from premier growing regions known for producing aromatic, flavourful seeds. They are cleaned, graded, and sorted to ensure uniformity and purity, making them ideal for whole spice use or grinding into powder.',
    packaging: '25kg PP bags, 50kg jute bags',
    applications: ['Whole Spice Export', 'Spice Grinding', 'Curry Blends', 'Seasoning Mixes', 'Retail Packaging'],
    specifications: { Moisture: 'Max 9%', Purity: 'Min 99%', Color: 'Brown', 'Volatile Oil': 'Min 2.5%' },
    images: ['/products/cumin-seeds.jpg'],
    featured: true,
    active: true,
  },
  */

  // ── Seeds (commented out — not currently exported) ──
  /*
  {
    id: 'p10',
    slug: 'sesame-seeds',
    name: 'Sesame Seeds',
    category: 'Seeds',
    shortDescription: 'Premium hulled and natural sesame seeds for bakery and confectionery.',
    description: 'Our sesame seeds are available in both hulled (white) and natural (brown) varieties, sourced from quality farms. They are mechanically cleaned, graded, and sorted to ensure consistent size, colour, and purity for international buyers.',
    packaging: '25kg PP bags, 50kg jute bags',
    applications: ['Bakery Products', 'Confectionery', 'Oil Extraction', 'Salad Dressings', 'Tahini Production'],
    specifications: { Moisture: 'Max 5%', Purity: 'Min 99.5%', 'Oil Content': 'Min 50%', Admixture: 'Max 0.5%' },
    images: ['/products/sesame-seeds.jpg'],
    featured: false,
    active: true,
  },
  {
    id: 'p11',
    slug: 'mustard-seeds',
    name: 'Mustard Seeds',
    category: 'Seeds',
    shortDescription: 'High-quality mustard seeds with strong pungency for oil and spice sectors.',
    description: 'Our mustard seeds are sourced from established growing regions and are available in yellow and brown varieties. Known for their strong pungency and high oil content, they are ideal for oil extraction, spice grinding, and whole-seed exports.',
    packaging: '25kg PP bags, 50kg jute bags',
    applications: ['Oil Extraction', 'Spice Grinding', 'Pickling Industry', 'Mustard Paste', 'Whole Seed Export'],
    specifications: { Moisture: 'Max 8%', Purity: 'Min 99%', 'Oil Content': 'Min 38%', Admixture: 'Max 1%' },
    images: ['/products/mustard-seeds.jpg'],
    featured: false,
    active: true,
  },
  */

  // ── Herbs (commented out — not currently exported) ──
  /*
  {
    id: 'p12',
    slug: 'dried-oregano',
    name: 'Dried Oregano',
    category: 'Herbs',
    shortDescription: 'Wild-grown oregano leaves with rich aroma for pizza, pasta and sauces.',
    description: 'Our dried oregano is harvested from select growing regions where the Mediterranean climate produces leaves with intense aroma and flavour. The leaves are gently dried to preserve essential oils and vibrant green colour.',
    packaging: '10kg carton boxes, 25kg PP bags',
    applications: ['Pizza Manufacturing', 'Pasta Sauces', 'Seasoning Blends', 'Retail Herbs', 'Food Service'],
    specifications: { Moisture: 'Max 10%', Color: 'Green', 'Leaf Content': 'Min 95%', 'Stem Content': 'Max 5%' },
    images: ['/products/dried-oregano.jpg'],
    featured: false,
    active: true,
  },
  {
    id: 'p13',
    slug: 'dried-parsley',
    name: 'Dried Parsley',
    category: 'Herbs',
    shortDescription: 'Bright green dried parsley flakes for garnishing and culinary use.',
    description: 'Our dried parsley flakes are produced from fresh parsley, carefully dried to retain their bright green colour and mild, fresh flavour. Ideal for garnishing, sauce mixes, and dry soup blends where visual appeal matters.',
    packaging: '10kg carton boxes, 25kg PP bags',
    applications: ['Garnishing', 'Soup Mixes', 'Sauce Blends', 'Dry Seasonings', 'Food Service'],
    specifications: { Moisture: 'Max 8%', Color: 'Bright Green', 'Leaf Content': 'Min 90%', Size: '3-8 mm flakes' },
    images: ['/products/dried-parsley.jpg'],
    featured: false,
    active: true,
  },
  */
];

// ─── Helper Functions ─────────────────────────────────────────

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug) || null;
}

export function getProductsByCategory(category) {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}

export default products;
