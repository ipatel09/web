import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../../components/shared/HeroSection';
import ProductGrid from '../../components/shared/ProductGrid';
import Card from '../../components/ui/Card';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import { productsService } from '../../services/products.service';

// ─── Mock Data ───────────────────────────────────────────────

const CATEGORIES = [
  { name: 'Dehydrated Onion', slug: 'dehydrated-onion', icon: '🧅', description: 'Flakes, granules, powder & minced' },
  { name: 'Dehydrated Garlic', slug: 'dehydrated-garlic', icon: '🧄', description: 'Granules, powder & chopped' },
  { name: 'Spices', slug: 'spices', icon: '🌶️', description: 'Cumin, coriander, turmeric & more' },
  { name: 'Seeds', slug: 'seeds', icon: '🌱', description: 'Sesame, mustard, flax & fenugreek' },
  { name: 'Herbs', slug: 'herbs', icon: '🌿', description: 'Oregano, mint, basil & parsley' },
];

const WHY_CHOOSE_US = [
  {
    title: 'Quality Assurance',
    description: 'Every shipment undergoes rigorous quality control and lab testing to meet international standards.',
    icon: '✓',
  },
  {
    title: 'Export Expertise',
    description: 'Years of experience in global trade ensures smooth logistics, documentation, and compliance.',
    icon: '🌍',
  },
  {
    title: 'Reliable Supply',
    description: 'Consistent year-round supply backed by strong relationships with trusted growers and processors.',
    icon: '🤝',
  },
  {
    title: 'Global Standards',
    description: 'Certified processes adhering to HACCP, ISO, and international food safety regulations.',
    icon: '🏅',
  },
];

const TRUST_STATS = [
  { value: '15+', label: 'Years Experience' },
  { value: '30+', label: 'Export Countries' },
  { value: '200+', label: 'Happy Clients' },
  { value: '50+', label: 'Product Varieties' },
];

// ─── HomePage ─────────────────────────────────────────────────

export default function HomePage() {
  const { settings } = useSiteSettings();
  const whatsapp = settings?.whatsapp || '+919999999999';

  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [featuredLoading, setFeaturedLoading] = useState(true);
  const [featuredError, setFeaturedError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const fetchFeatured = async () => {
      try {
        const data = await productsService.getFeatured();
        if (!cancelled) setFeaturedProducts(data || []);
      } catch (err) {
        if (!cancelled) {
          setFeaturedError(err.response?.data?.error?.message || 'Failed to load featured products');
        }
      } finally {
        if (!cancelled) setFeaturedLoading(false);
      }
    };
    fetchFeatured();
    return () => { cancelled = true; };
  }, []);

  return (
    <div>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. About Company Preview — Trust & Experience */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-center lg:gap-16">
            {/* Trust stats visual */}
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 p-6 text-center">
                  <div className="text-3xl font-bold text-green-700">{TRUST_STATS[0].value}</div>
                  <div className="text-sm text-gray-600 mt-1">{TRUST_STATS[0].label}</div>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 p-6 text-center">
                  <div className="text-3xl font-bold text-amber-700">{TRUST_STATS[1].value}</div>
                  <div className="text-sm text-gray-600 mt-1">{TRUST_STATS[1].label}</div>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 p-6 text-center">
                  <div className="text-3xl font-bold text-blue-700">{TRUST_STATS[2].value}</div>
                  <div className="text-sm text-gray-600 mt-1">{TRUST_STATS[2].label}</div>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100 p-6 text-center">
                  <div className="text-3xl font-bold text-purple-700">{TRUST_STATS[3].value}</div>
                  <div className="text-sm text-gray-600 mt-1">{TRUST_STATS[3].label}</div>
                </div>
              </div>
            </div>
            {/* Content */}
            <div className="lg:w-1/2 mt-10 lg:mt-0">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Built on Trust, Driven by Quality</h2>
              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                With over 15 years of expertise in the agricultural export industry, we have built lasting 
                partnerships with buyers across 30+ countries. Our commitment to quality, consistency, and 
                on-time delivery has made us a preferred supplier for food manufacturers, distributors, 
                and importers worldwide.
              </p>
              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                From farm to port, every step of our supply chain is carefully managed to ensure that 
                our dehydrated vegetables, spices, seeds and herbs meet the highest international standards.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center w-full sm:w-auto bg-green-700 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors gap-2"
                >
                  Learn More About Us
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center w-full sm:w-auto border-2 border-gray-200 hover:border-green-300 text-gray-700 font-semibold px-6 py-3 rounded-lg transition-colors"
                >
                  Browse Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Product Categories */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Product Categories</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              We offer a wide range of premium agricultural products sourced from the finest farms
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {CATEGORIES.map((cat) => (
              <Link key={cat.slug} to={`/products?category=${cat.slug}`}>
                <Card className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-6 text-center border border-gray-100 hover:border-green-200 h-full">
                  <span className="text-4xl block mb-3">{cat.icon}</span>
                  <h3 className="text-base font-semibold text-gray-900 group-hover:text-green-700 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">{cat.description}</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Products */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Featured Products</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our selection of premium products trusted by buyers worldwide
            </p>
          </div>
          <div className="mt-12">
            {featuredLoading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
              </div>
            ) : featuredError ? (
              <p className="text-center text-red-500 text-sm">{featuredError}</p>
            ) : (
              <ProductGrid products={featuredProducts} />
            )}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              View All Products
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Why Choose Us</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              What sets us apart in the global export market
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item) => (
              <Card key={item.title} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-6 border border-gray-100 hover:border-green-200">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-xl mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact CTA — Inquiry Generation */}
      <section className="relative bg-gradient-to-r from-green-900 via-emerald-800 to-teal-900 py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, white 1px, transparent 0)', backgroundSize: '50px 50px' }} />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-amber-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-emerald-300 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
            <span className="text-xs font-medium text-emerald-100 tracking-wide uppercase">Start Your Inquiry</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Ready to Source Premium Products?
          </h2>
          <p className="mt-4 text-lg text-emerald-50/80 leading-relaxed">
            Tell us your requirements — quantity, specifications, destination — and we will respond 
            with a competitive quote within 24 hours. No obligation, just expert guidance.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-8 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-base"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Send Inquiry
            </Link>
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-base"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
              </svg>
              WhatsApp Us
            </a>
          </div>
          <p className="mt-6 text-sm text-emerald-50/50">
            Typical response time: within 24 hours
          </p>
        </div>
      </section>
    </div>
  );
}
