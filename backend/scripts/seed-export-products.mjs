// Seed 16 dehydrated onion and garlic export products
// Run: node backend/scripts/seed-export-products.mjs

const BASE = 'http://localhost:5000/api/v1';

const products = [
  // ════════════════════════════════════════════════════════════
  // ONION PRODUCTS
  // ════════════════════════════════════════════════════════════
  {
    name: 'Onion Granules',
    slug: 'onion-granules',
    category: 'Dehydrated Onion',
    packaging: '25kg PP Bag, 20kg Kraft Bag, Custom Packaging Available',
    shortDescription: 'Premium dehydrated onion granules offering consistent flavor and color for industrial food processing.',
    description: 'Our dehydrated onion granules are produced from carefully selected mature onions using advanced dehydration technology. The onions are washed, peeled, chopped into uniform granules, and dried under controlled conditions to preserve the natural flavor, aroma, and nutritional properties. With excellent rehydration characteristics and a long shelf life, these granules are ideal for large-scale food manufacturing where consistent quality and batch-to-batch uniformity are critical. The granules flow freely and blend seamlessly into dry mixes, seasonings, and formulations.',
    applications: ['Food Processing', 'Seasoning Blends', 'Snack Manufacturing', 'Instant Foods', 'Soup Production', 'Sauce Manufacturing', 'Spice Mixes'],
    specifications: {
      'Moisture': 'Max 5%',
      'Color': 'Cream to Light Yellow',
      'Flavor': 'Characteristic Onion, Pungent',
      'Odor': 'Typical Onion Aroma',
      'Granule Size': '0.5 – 2.0 mm (95% min)',
      'Purity': 'Min 99.5%',
      'Foreign Matter': 'Max 0.1%',
      'Shelf Life': '24 months from production',
      'Storage': 'Cool & Dry Place (below 25°C)'
    },
    images: ['/products/onion-granules-1.jpg', '/products/onion-granules-2.jpg', '/products/onion-granules-3.jpg'],
    featured: true,
    active: true,
    metaTitle: 'Premium Dehydrated Onion Granules for Export | Industrial Grade',
    metaDescription: 'Export-quality dehydrated onion granules for food processing, seasoning blends, and snack manufacturing. Consistent granule size, high purity. Bulk export orders welcome.',
  },
  {
    name: 'Onion Flakes',
    slug: 'onion-flakes',
    category: 'Dehydrated Onion',
    packaging: '25kg PP Bag, 20kg Carton Box, Custom Packaging Available',
    shortDescription: 'Dehydrated onion flakes with natural color and texture, perfect for soups, stews, and ready-to-eat meals.',
    description: 'Our dehydrated onion flakes are crafted from premium onion varieties and processed to retain the authentic texture and visual appeal of natural onion pieces. Each flake is carefully dried using a continuous belt dryer system that ensures uniform moisture content and preserves the essential oils responsible for flavor and aroma. The flakes rehydrate quickly in hot or cold liquids, making them a versatile ingredient for soups, broths, sauces, and ready meals. They maintain excellent structural integrity during storage and shipping, minimizing breakage.',
    applications: ['Soup Production', 'Ready-to-Eat Meals', 'Sauce Manufacturing', 'Catering Industry', 'Instant Foods', 'Food Processing', 'Seasoning Blends'],
    specifications: {
      'Moisture': 'Max 6%',
      'Color': 'Cream to Pale Yellow',
      'Flavor': 'Natural Onion, Mild Pungency',
      'Odor': 'Characteristic Onion',
      'Flake Size': '5 – 15 mm',
      'Purity': 'Min 99%',
      'Foreign Matter': 'Max 0.2%',
      'Shelf Life': '24 months from production',
      'Storage': 'Cool & Dry Place (below 25°C)'
    },
    images: ['/products/onion-flakes-1.jpg', '/products/onion-flakes-2.jpg', '/products/onion-flakes-3.jpg'],
    featured: false,
    active: true,
    metaTitle: 'Dehydrated Onion Flakes for Export | Soup & Meal Grade',
    metaDescription: 'Premium dehydrated onion flakes for soups, ready meals, and catering. Quick rehydration, natural color, bulk export supply from trusted manufacturer.',
  },
  {
    name: 'Onion Powder',
    slug: 'onion-powder',
    category: 'Dehydrated Onion',
    packaging: '25kg Kraft Bag, 20kg HDPE Drum, Custom Packaging Available',
    shortDescription: 'Fine dehydrated onion powder delivering intense flavor concentration for seasoning and spice blends.',
    description: 'Our dehydrated onion powder is produced by grinding premium-quality dehydrated onion granules to a fine, uniform powder. The process is carefully controlled to prevent heat buildup that could degrade flavor oils, resulting in a product with maximum flavor retention and excellent flow characteristics. The powder dissolves readily in both hot and cold applications, making it ideal for dry rubs, seasoning mixes, marinades, batters, and coatings. It delivers consistent pungency and color across every batch.',
    applications: ['Seasoning Blends', 'Spice Mixes', 'Snack Manufacturing', 'Food Processing', 'Batter & Coating Mixes', 'Sauce Manufacturing', 'Instant Foods'],
    specifications: {
      'Moisture': 'Max 5%',
      'Color': 'Off White to Cream',
      'Flavor': 'Strong Onion, Pungent',
      'Odor': 'Intense Onion Aroma',
      'Particle Size': 'Passing 80 Mesh (90% min)',
      'Purity': 'Min 99.5%',
      'Foreign Matter': 'Max 0.1%',
      'Shelf Life': '24 months from production',
      'Storage': 'Cool & Dry Place (below 25°C)'
    },
    images: ['/products/onion-powder-1.jpg', '/products/onion-powder-2.jpg', '/products/onion-powder-3.jpg'],
    featured: false,
    active: true,
    metaTitle: 'Dehydrated Onion Powder for Export | Fine Mesh 80',
    metaDescription: 'Industrial-grade dehydrated onion powder for seasoning blends, snack coatings, and spice mixes. Fine 80-mesh, intense flavor. Bulk export available worldwide.',
  },
  {
    name: 'White Onion Granules',
    slug: 'white-onion-granules',
    category: 'Dehydrated Onion',
    packaging: '25kg PP Bag, 20kg Carton Box, Custom Packaging Available',
    shortDescription: 'Premium white onion granules with mild flavor, ideal for light-colored sauces and gourmet applications.',
    description: 'Our white onion granules are sourced from select white onion varieties known for their mild, sweet flavor profile and lighter color. The granules are processed using gentle dehydration methods that preserve the delicate flavor compounds while achieving the required moisture reduction. The resulting product has a clean, bright appearance with minimal discoloration, making it particularly suitable for light-colored sauces, cream-based soups, white gravies, and gourmet applications where visual appeal matters. The mild flavor profile allows other ingredients to shine while providing a subtle onion undertone.',
    applications: ['Gourmet Cooking', 'White Sauces', 'Cream Soups', 'Food Processing', 'Seasoning Blends', 'Catering Industry', 'Instant Foods'],
    specifications: {
      'Moisture': 'Max 5%',
      'Color': 'White to Light Cream',
      'Flavor': 'Mild, Sweet Onion',
      'Odor': 'Delicate Onion Aroma',
      'Granule Size': '0.5 – 2.0 mm (95% min)',
      'Purity': 'Min 99.5%',
      'Foreign Matter': 'Max 0.1%',
      'Shelf Life': '24 months from production',
      'Storage': 'Cool & Dry Place (below 25°C)'
    },
    images: ['/products/white-onion-granules-1.jpg', '/products/white-onion-granules-2.jpg', '/products/white-onion-granules-3.jpg'],
    featured: false,
    active: true,
    metaTitle: 'White Onion Granules for Export | Mild Flavor Dehydrated Onion',
    metaDescription: 'Light-colored white onion granules with mild sweet flavor for gourmet sauces, cream soups, and premium food applications. Bulk export from trusted supplier.',
  },
  {
    name: 'White Onion Powder',
    slug: 'white-onion-powder',
    category: 'Dehydrated Onion',
    packaging: '25kg Kraft Bag, 20kg HDPE Drum, Custom Packaging Available',
    shortDescription: 'Fine white onion powder with mild, sweet flavor profile for light-colored culinary preparations.',
    description: 'Our white onion powder is finely ground from premium dehydrated white onion granules, delivering a consistent light color and mild onion character. The powder is ideal for applications where a subtle onion flavor is desired without altering the visual appearance of the finished product. It is widely used in white sauces, cream-based seasonings, gourmet spice blends, and light-colored food preparations. The fine mesh ensures rapid dissolution and even distribution throughout the product matrix.',
    applications: ['Seasoning Blends', 'White Sauces', 'Gourmet Foods', 'Snack Manufacturing', 'Batter & Coating Mixes', 'Food Processing', 'Catering Industry'],
    specifications: {
      'Moisture': 'Max 5%',
      'Color': 'White to Off White',
      'Flavor': 'Mild, Sweet Onion',
      'Odor': 'Light Onion Aroma',
      'Particle Size': 'Passing 80 Mesh (90% min)',
      'Purity': 'Min 99.5%',
      'Foreign Matter': 'Max 0.1%',
      'Shelf Life': '24 months from production',
      'Storage': 'Cool & Dry Place (below 25°C)'
    },
    images: ['/products/white-onion-powder-1.jpg', '/products/white-onion-powder-2.jpg', '/products/white-onion-powder-3.jpg'],
    featured: false,
    active: true,
    metaTitle: 'White Onion Powder for Export | Light Color Dehydrated Onion',
    metaDescription: 'Premium white onion powder with mild flavor and light color for gourmet spice blends, white sauces, and premium food manufacturing. Export bulk supply.',
  },
  {
    name: 'White Onion Flakes',
    slug: 'white-onion-flakes',
    category: 'Dehydrated Onion',
    packaging: '25kg PP Bag, 20kg Carton Box, Custom Packaging Available',
    shortDescription: 'Light-colored white onion flakes with mild flavor for premium soup and meal applications.',
    description: 'Our white onion flakes are produced from carefully selected white onion bulbs, sliced into uniform flakes and dehydrated using gentle processing to preserve their light color and delicate flavor. The flakes have an attractive appearance with minimal dark edges or discoloration, making them ideal for premium soup mixes, gourmet instant meals, and culinary applications where visual presentation matters. They rehydrate quickly and maintain a pleasant texture in finished dishes.',
    applications: ['Soup Production', 'Gourmet Meals', 'Ready-to-Eat Meals', 'Catering Industry', 'Instant Foods', 'Food Processing', 'Seasoning Blends'],
    specifications: {
      'Moisture': 'Max 6%',
      'Color': 'White to Light Cream',
      'Flavor': 'Mild, Sweet Onion',
      'Odor': 'Delicate Onion Aroma',
      'Flake Size': '5 – 15 mm',
      'Purity': 'Min 99%',
      'Foreign Matter': 'Max 0.2%',
      'Shelf Life': '24 months from production',
      'Storage': 'Cool & Dry Place (below 25°C)'
    },
    images: ['/products/white-onion-flakes-1.jpg', '/products/white-onion-flakes-2.jpg', '/products/white-onion-flakes-3.jpg'],
    featured: false,
    active: true,
    metaTitle: 'White Onion Flakes for Export | Premium Dehydrated Onion',
    metaDescription: 'Light-colored dehydrated white onion flakes with mild sweet flavor for premium soups, gourmet meals, and international cuisine. Bulk export orders.',
  },
  {
    name: 'Red Onion Granules',
    slug: 'red-onion-granules',
    category: 'Dehydrated Onion',
    packaging: '25kg PP Bag, 20kg Kraft Bag, Custom Packaging Available',
    shortDescription: 'Dehydrated red onion granules with distinctive color and robust flavor for specialty applications.',
    description: 'Our red onion granules are sourced from premium red onion varieties recognized for their vibrant purple-red color and robust, slightly sharp flavor profile. The dehydration process is carefully optimized to retain the characteristic color pigments and flavor compounds that make red onions distinctive. These granules are particularly valued in specialty food manufacturing, gourmet spice blends, and applications where visual impact and authentic red onion character are desired. The granules offer excellent rehydration and color retention in finished products.',
    applications: ['Specialty Foods', 'Gourmet Seasonings', 'Salad Dressings', 'Food Processing', 'Spice Mixes', 'Snack Manufacturing', 'Catering Industry'],
    specifications: {
      'Moisture': 'Max 5%',
      'Color': 'Purple-Red to Deep Red',
      'Flavor': 'Robust, Slightly Sharp',
      'Odor': 'Strong Red Onion Aroma',
      'Granule Size': '0.5 – 2.0 mm (95% min)',
      'Purity': 'Min 99.5%',
      'Foreign Matter': 'Max 0.1%',
      'Shelf Life': '24 months from production',
      'Storage': 'Cool & Dry Place (below 25°C)'
    },
    images: ['/products/red-onion-granules-1.jpg', '/products/red-onion-granules-2.jpg', '/products/red-onion-granules-3.jpg'],
    featured: false,
    active: true,
    metaTitle: 'Red Onion Granules for Export | Dehydrated Specialty Onion',
    metaDescription: 'Specialty dehydrated red onion granules with distinctive purple-red color and robust flavor for gourmet seasonings and food manufacturing. Bulk export supply.',
  },
  {
    name: 'Red Onion Powder',
    slug: 'red-onion-powder',
    category: 'Dehydrated Onion',
    packaging: '25kg Kraft Bag, 20kg HDPE Drum, Custom Packaging Available',
    shortDescription: 'Fine red onion powder with distinctive color for visually impactful seasoning blends and rubs.',
    description: 'Our red onion powder delivers the distinctive color and robust flavor character of red onions in a convenient powdered form. Ground from premium dehydrated red onion granules, the powder retains the characteristic purple-red hue that makes it visually distinctive in dry seasoning blends, rubs, and coatings. The flavor profile is more robust and complex than standard white or yellow onion powder, adding depth to spice formulations. It is particularly popular in specialty food manufacturing and gourmet applications.',
    applications: ['Seasoning Blends', 'Dry Rubs', 'Specialty Foods', 'Snack Manufacturing', 'Spice Mixes', 'Food Processing', 'Batter & Coating Mixes'],
    specifications: {
      'Moisture': 'Max 5%',
      'Color': 'Purple-Red to Deep Red',
      'Flavor': 'Robust, Characteristic Red Onion',
      'Odor': 'Strong Red Onion Aroma',
      'Particle Size': 'Passing 80 Mesh (90% min)',
      'Purity': 'Min 99.5%',
      'Foreign Matter': 'Max 0.1%',
      'Shelf Life': '24 months from production',
      'Storage': 'Cool & Dry Place (below 25°C)'
    },
    images: ['/products/red-onion-powder-1.jpg', '/products/red-onion-powder-2.jpg', '/products/red-onion-powder-3.jpg'],
    featured: false,
    active: true,
    metaTitle: 'Red Onion Powder for Export | Specialty Dehydrated Onion',
    metaDescription: 'Specialty red onion powder with purple-red color for gourmet dry rubs, seasoning blends, and specialty snack coatings. Export quality bulk supply.',
  },
  {
    name: 'Red Onion Flakes',
    slug: 'red-onion-flakes',
    category: 'Dehydrated Onion',
    packaging: '25kg PP Bag, 20kg Carton Box, Custom Packaging Available',
    shortDescription: 'Dehydrated red onion flakes with vibrant color for premium culinary and specialty food applications.',
    description: 'Our red onion flakes are produced from premium red onion varieties, sliced into visually appealing flakes and gently dehydrated to preserve the distinctive purple-red color and robust flavor. These flakes are prized in the specialty food industry for their ability to add both visual appeal and authentic red onion flavor to soups, salads, gourmet ready meals, and artisanal products. The dehydration process is carefully controlled to maintain color stability throughout the shelf life of the product.',
    applications: ['Specialty Foods', 'Premium Soups', 'Gourmet Meals', 'Salad Mixes', 'Catering Industry', 'Ready-to-Eat Meals', 'Artisanal Products'],
    specifications: {
      'Moisture': 'Max 6%',
      'Color': 'Purple-Red to Deep Red',
      'Flavor': 'Robust Red Onion',
      'Odor': 'Characteristic Red Onion Aroma',
      'Flake Size': '5 – 15 mm',
      'Purity': 'Min 99%',
      'Foreign Matter': 'Max 0.2%',
      'Shelf Life': '24 months from production',
      'Storage': 'Cool & Dry Place (below 25°C)'
    },
    images: ['/products/red-onion-flakes-1.jpg', '/products/red-onion-flakes-2.jpg', '/products/red-onion-flakes-3.jpg'],
    featured: false,
    active: true,
    metaTitle: 'Red Onion Flakes for Export | Dehydrated Specialty Product',
    metaDescription: 'Premium dehydrated red onion flakes with vibrant purple-red color for gourmet soups, specialty foods, and culinary applications. Bulk export available.',
  },
  {
    name: 'Toasted Onion Flakes',
    slug: 'toasted-onion-flakes',
    category: 'Dehydrated Onion',
    packaging: '20kg Carton Box, 25kg Kraft Bag, Custom Packaging Available',
    shortDescription: 'Specially toasted onion flakes with rich roasted flavor for premium seasoning blends and sauces.',
    description: 'Our toasted onion flakes are a specialty product made by gently toasting dehydrated onion flakes under controlled conditions to develop a rich, savory roasted flavor with caramelized notes. The toasting process enhances the natural sweetness of the onions while adding depth and complexity that raw dehydrated onions cannot provide. These flakes are highly valued in premium seasoning blends, gourmet sauces, barbecue rubs, and savory snack coatings where a roasted onion profile is desired. The product has an appealing golden-brown color and intense, aromatic character.',
    applications: ['Premium Seasonings', 'Barbecue Rubs', 'Gourmet Sauces', 'Snack Manufacturing', 'Specialty Foods', 'Spice Blends', 'Catering Industry'],
    specifications: {
      'Moisture': 'Max 4%',
      'Color': 'Golden Brown',
      'Flavor': 'Rich Roasted Onion, Caramelized',
      'Odor': 'Intense Toasted Aroma',
      'Flake Size': '5 – 12 mm',
      'Purity': 'Min 99%',
      'Foreign Matter': 'Max 0.2%',
      'Shelf Life': '18 months from production',
      'Storage': 'Cool & Dry Place (below 25°C)'
    },
    images: ['/products/toasted-onion-flakes-1.jpg', '/products/toasted-onion-flakes-2.jpg', '/products/toasted-onion-flakes-3.jpg'],
    featured: false,
    active: true,
    metaTitle: 'Toasted Onion Flakes for Export | Roasted Dehydrated Onion',
    metaDescription: 'Specialty toasted onion flakes with rich roasted caramelized flavor for premium seasoning blends, barbecue rubs, and gourmet sauces. Bulk export.',
  },

  // ════════════════════════════════════════════════════════════
  // GARLIC PRODUCTS
  // ════════════════════════════════════════════════════════════
  {
    name: 'Garlic Granules',
    slug: 'garlic-granules',
    category: 'Dehydrated Garlic',
    packaging: '25kg PP Bag, 20kg Kraft Bag, Custom Packaging Available',
    shortDescription: 'Premium dehydrated garlic granules with intense flavor for industrial food manufacturing.',
    description: 'Our dehydrated garlic granules are produced from premium garlic varieties sourced from established growing regions. Fresh garlic bulbs are carefully sorted, peeled, chopped into uniform granules, and dehydrated using advanced low-temperature technology that preserves the natural allicin content and essential oils responsible for garlic\'s characteristic pungent flavor and aroma. The granules offer consistent quality, excellent flow properties, and rapid rehydration. They are a staple ingredient in industrial food processing, delivering reliable garlic flavor in every batch.',
    applications: ['Food Processing', 'Seasoning Blends', 'Sauce Manufacturing', 'Snack Manufacturing', 'Spice Mixes', 'Instant Foods', 'Soup Production'],
    specifications: {
      'Moisture': 'Max 5%',
      'Color': 'Cream to Light Yellow',
      'Flavor': 'Strong Garlic, Pungent',
      'Odor': 'Characteristic Garlic Aroma',
      'Granule Size': '0.5 – 2.0 mm (95% min)',
      'Purity': 'Min 99.5%',
      'Foreign Matter': 'Max 0.1%',
      'Shelf Life': '24 months from production',
      'Storage': 'Cool & Dry Place (below 25°C)'
    },
    images: ['/products/garlic-granules-1.jpg', '/products/garlic-granules-2.jpg', '/products/garlic-granules-3.jpg'],
    featured: true,
    active: true,
    metaTitle: 'Premium Dehydrated Garlic Granules for Export | Industrial Grade',
    metaDescription: 'Export-quality dehydrated garlic granules for food processing, seasoning blends, and sauce manufacturing. High allicin content, bulk supply worldwide.',
  },
  {
    name: 'Garlic Flakes',
    slug: 'garlic-flakes',
    category: 'Dehydrated Garlic',
    packaging: '25kg PP Bag, 20kg Carton Box, Custom Packaging Available',
    shortDescription: 'Dehydrated garlic flakes with natural texture for soups, stews, and ready-to-eat meal applications.',
    description: 'Our dehydrated garlic flakes are produced from fresh garlic bulbs, carefully peeled and sliced into uniform flakes before undergoing controlled dehydration. The process preserves the natural garlic flavor and aroma while achieving the ideal moisture content for long-term storage stability. These flakes are widely used in soup manufacturing, ready-to-eat meals, and catering applications where visible garlic pieces are desired. They rehydrate well and release their distinctive flavor gradually during cooking, providing a more subtle and integrated garlic note than powder or granules.',
    applications: ['Soup Production', 'Ready-to-Eat Meals', 'Catering Industry', 'Sauce Manufacturing', 'Food Processing', 'Instant Foods', 'Seasoning Blends'],
    specifications: {
      'Moisture': 'Max 6%',
      'Color': 'Cream to Pale Yellow',
      'Flavor': 'Characteristic Garlic, Pungent',
      'Odor': 'Natural Garlic Aroma',
      'Flake Size': '3 – 10 mm',
      'Purity': 'Min 99%',
      'Foreign Matter': 'Max 0.2%',
      'Shelf Life': '24 months from production',
      'Storage': 'Cool & Dry Place (below 25°C)'
    },
    images: ['/products/garlic-flakes-1.jpg', '/products/garlic-flakes-2.jpg', '/products/garlic-flakes-3.jpg'],
    featured: false,
    active: true,
    metaTitle: 'Dehydrated Garlic Flakes for Export | Soup & Meal Grade',
    metaDescription: 'Premium dehydrated garlic flakes for soup manufacturing, ready meals, and catering. Natural texture and flavor, bulk export supply from trusted processor.',
  },
  {
    name: 'Garlic Powder',
    slug: 'garlic-powder',
    category: 'Dehydrated Garlic',
    packaging: '25kg Kraft Bag, 20kg HDPE Drum, Custom Packaging Available',
    shortDescription: 'Fine dehydrated garlic powder delivering concentrated garlic flavor for all applications.',
    description: 'Our dehydrated garlic powder is finely milled from premium garlic granules to create a uniform, free-flowing powder with maximum flavor concentration. The grinding process is carefully controlled to prevent excessive heat generation that could degrade the volatile flavor compounds. The resulting powder has intense garlic character that disperses evenly throughout any formulation. It is an essential ingredient in dry seasoning blends, marinades, batters, breadings, and snack coatings. The fine mesh ensures rapid dissolution and consistent flavor distribution in both dry and wet applications.',
    applications: ['Seasoning Blends', 'Spice Mixes', 'Snack Manufacturing', 'Food Processing', 'Batter & Coating Mixes', 'Sauce Manufacturing', 'Marinades'],
    specifications: {
      'Moisture': 'Max 5%',
      'Color': 'Off White to Cream',
      'Flavor': 'Strong Garlic, Highly Pungent',
      'Odor': 'Intense Garlic Aroma',
      'Particle Size': 'Passing 80 Mesh (90% min)',
      'Purity': 'Min 99.5%',
      'Foreign Matter': 'Max 0.1%',
      'Shelf Life': '24 months from production',
      'Storage': 'Cool & Dry Place (below 25°C)'
    },
    images: ['/products/garlic-powder-1.jpg', '/products/garlic-powder-2.jpg', '/products/garlic-powder-3.jpg'],
    featured: false,
    active: true,
    metaTitle: 'Dehydrated Garlic Powder for Export | Fine 80 Mesh Industrial',
    metaDescription: 'Industrial-grade dehydrated garlic powder for seasoning blends, snack coatings, and marinades. Fine 80-mesh, high allicin content. Bulk export worldwide.',
  },
  {
    name: 'Minced Garlic',
    slug: 'minced-garlic',
    category: 'Dehydrated Garlic',
    packaging: '25kg PP Bag, 20kg Carton Box, Custom Packaging Available',
    shortDescription: 'Dehydrated minced garlic with authentic texture for culinary and food service applications.',
    description: 'Our dehydrated minced garlic consists of small, uniformly cut garlic pieces that closely resemble fresh minced garlic in both appearance and functionality. The mincing process uses precise cutting equipment to achieve consistent particle size, followed by gentle dehydration that preserves the natural flavor profile and rehydration characteristics. This product is particularly popular in food service, catering, and institutional kitchens where the visual identity of garlic pieces is desired without the labor and waste of fresh garlic preparation. It rehydrates quickly and performs exceptionally well in both hot and cold preparations.',
    applications: ['Food Service', 'Catering Industry', 'Sauce Manufacturing', 'Food Processing', 'Ready-to-Eat Meals', 'Instant Foods', 'Seasoning Blends'],
    specifications: {
      'Moisture': 'Max 5%',
      'Color': 'Cream to Light Yellow',
      'Flavor': 'Strong Fresh Garlic Character',
      'Odor': 'Natural Garlic Aroma',
      'Particle Size': '1 – 3 mm (90% min)',
      'Purity': 'Min 99.5%',
      'Foreign Matter': 'Max 0.1%',
      'Shelf Life': '24 months from production',
      'Storage': 'Cool & Dry Place (below 25°C)'
    },
    images: ['/products/minced-garlic-1.jpg', '/products/minced-garlic-2.jpg', '/products/minced-garlic-3.jpg'],
    featured: false,
    active: true,
    metaTitle: 'Dehydrated Minced Garlic for Export | Food Service Grade',
    metaDescription: 'Premium dehydrated minced garlic for food service and catering. Fresh garlic texture and flavor, quick rehydration. Bulk export supply available globally.',
  },
  {
    name: 'Chopped Garlic',
    slug: 'chopped-garlic',
    category: 'Dehydrated Garlic',
    packaging: '25kg PP Bag, 20kg Carton Box, Custom Packaging Available',
    shortDescription: 'Coarse dehydrated chopped garlic for robust visual presence in soups, sauces, and specialty products.',
    description: 'Our dehydrated chopped garlic features larger, coarser pieces of garlic that provide substantial visual presence and robust flavor release in finished dishes. The chopping process yields irregular, natural-looking pieces that resemble hand-chopped fresh garlic. These larger pieces are ideal for applications where visible garlic chunks are desired, such as chunky sauces, specialty soups, pasta preparations, and gourmet convenience foods. The slow dehydration process ensures that the pieces maintain their structure while achieving the low moisture content required for long-term stability.',
    applications: ['Specialty Soups', 'Chunky Sauces', 'Pasta Preparations', 'Gourmet Foods', 'Food Processing', 'Ready-to-Eat Meals', 'Catering Industry'],
    specifications: {
      'Moisture': 'Max 6%',
      'Color': 'Cream to Light Yellow',
      'Flavor': 'Robust Garlic Character',
      'Odor': 'Strong Garlic Aroma',
      'Particle Size': '3 – 8 mm',
      'Purity': 'Min 99%',
      'Foreign Matter': 'Max 0.2%',
      'Shelf Life': '24 months from production',
      'Storage': 'Cool & Dry Place (below 25°C)'
    },
    images: ['/products/chopped-garlic-1.jpg', '/products/chopped-garlic-2.jpg', '/products/chopped-garlic-3.jpg'],
    featured: false,
    active: true,
    metaTitle: 'Dehydrated Chopped Garlic for Export | Coarse Cut Bulk',
    metaDescription: 'Coarse dehydrated chopped garlic for chunky sauces, specialty soups, and gourmet ready meals. Robust visual presence, bulk export from trusted manufacturer.',
  },
  {
    name: 'Garlic Kibbled',
    slug: 'garlic-kibbled',
    category: 'Dehydrated Garlic',
    packaging: '25kg PP Bag, 20kg Kraft Bag, Custom Packaging Available',
    shortDescription: 'Kibbled garlic with medium-coarse texture for dry rubs, seasonings, and spice blends.',
    description: 'Our garlic kibbled is a medium-coarse garlic product that falls between granules and chopped garlic in particle size. It is produced by crushing dehydrated garlic to create irregular, angular pieces with a distinctive texture that provides excellent visual appeal in dry seasoning blends, rubs, and sprinkle-on applications. The kibbled form offers a unique combination of rapid flavor release (due to the increased surface area from the crushing process) and visible piece identity in the finished product. It is particularly popular in barbecue rubs, dry marinades, and seasoning sachets.',
    applications: ['Dry Rubs', 'Barbecue Seasonings', 'Spice Blends', 'Seasoning Sachets', 'Snack Manufacturing', 'Food Processing', 'Specialty Foods'],
    specifications: {
      'Moisture': 'Max 5%',
      'Color': 'Cream to Light Yellow',
      'Flavor': 'Strong Garlic, Pungent',
      'Odor': 'Intense Garlic Aroma',
      'Particle Size': '2 – 5 mm (85% min)',
      'Purity': 'Min 99.5%',
      'Foreign Matter': 'Max 0.1%',
      'Shelf Life': '24 months from production',
      'Storage': 'Cool & Dry Place (below 25°C)'
    },
    images: ['/products/garlic-kibbled-1.jpg', '/products/garlic-kibbled-2.jpg', '/products/garlic-kibbled-3.jpg'],
    featured: false,
    active: true,
    metaTitle: 'Garlic Kibbled for Export | Medium-Coarse Dehydrated Garlic',
    metaDescription: 'Premium kibbled garlic for dry rubs, barbecue seasonings, and spice blends. Medium-coarse texture, strong flavor. Bulk export supply available worldwide.',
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
  let errors = [];
  const featuredList = [];

  for (const product of products) {
    process.stdout.write(`📦 Creating "${product.name}"... `);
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
      console.log(`✓ (${data.data.slug})`);
      created++;
      if (product.featured) featuredList.push(product.name);
    } else {
      const err = await res.json();
      const msg = err.error?.message || err.message || 'Unknown error';
      console.log(`✖ ${msg}`);
      errors.push(`${product.name}: ${msg}`);
    }
  }

  // 3. Summary
  const categories = [...new Set(products.map((p) => p.category))];
  console.log(`\n════════════════════════════════════════`);
  console.log(`✅ ${created}/${products.length} products created\n`);
  console.log(`📂 Categories: ${categories.join(', ')}`);
  console.log(`⭐ Featured (${featuredList.length}): ${featuredList.join(', ') || 'None'}`);
  if (errors.length > 0) {
    console.log(`\n⚠️  Errors (${errors.length}):`);
    errors.forEach((e) => console.log(`   ${e}`));
  }
  console.log(`\n📋 Verification:`);
  console.log(`   curl http://localhost:5000/api/v1/products | jq '.data | length'`);
  console.log(`   curl http://localhost:5000/api/v1/products/featured | jq '.data | length'`);
}

main().catch((err) => {
  console.error('✖ Seed script error:', err.message);
  process.exit(1);
});
