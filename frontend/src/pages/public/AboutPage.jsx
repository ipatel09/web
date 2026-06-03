import { Link } from 'react-router-dom';
import Breadcrumbs from '../../components/shared/Breadcrumbs';
import Card from '../../components/ui/Card';

// ─── Mock Data ───────────────────────────────────────────────

const WHY_CHOOSE = [
  {
    icon: '✓',
    title: 'Quality Assurance',
    description: 'Every shipment undergoes rigorous quality control and lab testing to meet international standards before dispatch.',
  },
  {
    icon: '🌍',
    title: 'Export Expertise',
    description: 'Years of experience navigating global trade regulations, documentation, and logistics ensure smooth deliveries worldwide.',
  },
  {
    icon: '🤝',
    title: 'Reliable Supply',
    description: 'Consistent year-round supply backed by strong grower partnerships and robust inventory management.',
  },
  {
    icon: '🏅',
    title: 'Global Standards',
    description: 'Certified processes adhering to HACCP, ISO, and international food safety regulations across all operations.',
  },
];

const INFRASTRUCTURE = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: 'Manufacturing',
    description: 'State-of-the-art processing facilities equipped with modern machinery for consistent quality output.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Processing',
    description: 'Advanced washing, cutting, drying and grading lines ensure product uniformity and purity.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    title: 'Packaging',
    description: 'Flexible packaging options from consumer packs to bulk exports, all meeting food-grade standards.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
    title: 'Export Logistics',
    description: 'End-to-end logistics management including documentation, customs clearance and freight forwarding.',
  },
];

const QUALITY_PILLARS = [
  {
    icon: '🔬',
    title: 'HACCP Certified',
    description: 'Hazard Analysis and Critical Control Points implemented across all processing stages.',
  },
  {
    icon: '📋',
    title: 'ISO Standards',
    description: 'Certified management systems ensuring consistent quality and continuous improvement.',
  },
  {
    icon: '🛡️',
    title: 'Food Safety',
    description: 'Strict hygiene protocols, traceability systems and regular third-party audits.',
  },
  {
    icon: '✅',
    title: 'Quality Control',
    description: 'In-house lab testing for moisture content, purity, color, and microbiological parameters.',
  },
];

// ─── AboutPage ───────────────────────────────────────────────

export default function AboutPage() {
  return (
    <div>
      {/* 1. Hero Banner */}
      <section className="relative bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, white 1px, transparent 0)', backgroundSize: '50px 50px' }} />
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500 rounded-full blur-[128px] opacity-20 translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500 rounded-full blur-[128px] opacity-10 -translate-x-1/4 translate-y-1/4" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'About Us' },
            ]}
            variant="light"
          />
          <div className="mt-4 max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
              About Us
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-emerald-50/70 max-w-2xl leading-relaxed">
              We are a trusted agricultural export company dedicated to delivering premium dehydrated vegetables, 
              spices, seeds and herbs to buyers around the world.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Company Overview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-start lg:gap-16">
            <div className="lg:w-1/2">
              <div className="sticky top-24">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Story</h2>
                <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                  Founded with a vision to bridge the gap between premium agricultural producers and global buyers, 
                  we have grown into a trusted name in the export industry. Our journey began with a simple belief: 
                  that quality products, transparent relationships, and reliable service are the foundation of 
                  successful international trade.
                </p>
              </div>
            </div>
            <div className="lg:w-1/2 mt-8 lg:mt-0 space-y-6">
              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100">
                <h3 className="text-lg font-semibold text-green-800">Who We Are</h3>
                <p className="mt-2 text-gray-700 leading-relaxed">
                  We are a team of experienced export professionals, quality experts, and logistics specialists 
                  working together to deliver excellence. Our deep understanding of both source markets and 
                  international requirements enables us to provide products that meet the highest global standards.
                </p>
              </Card>
              <Card className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-100">
                <h3 className="text-lg font-semibold text-amber-800">Our Export Focus</h3>
                <p className="mt-2 text-gray-700 leading-relaxed">
                  Specializing in dehydrated vegetables, spices, seeds and herbs, we serve food manufacturers, 
                  distributors, wholesalers and importers across 30+ countries. Every product we export is 
                  carefully selected, processed, and packaged to preserve its natural quality and freshness.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Mission &amp; Vision</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-8 border border-gray-100 hover:border-green-200">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-5">
                <svg className="w-7 h-7 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
              <p className="mt-3 text-gray-600 leading-relaxed">
                To be the most reliable bridge between premium agricultural producers and global markets, 
                delivering uncompromising quality, consistent supply, and exceptional service that empowers 
                our customers' success.
              </p>
            </Card>
            <Card className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-8 border border-gray-100 hover:border-amber-200">
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-5">
                <svg className="w-7 h-7 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
              <p className="mt-3 text-gray-600 leading-relaxed">
                To be recognized globally as the most trusted and preferred partner for premium agricultural 
                exports, setting the benchmark for quality, sustainability, and innovation in the industry.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Why Choose Us</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              What makes us a preferred partner for buyers worldwide
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE.map((item) => (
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

      {/* 5. Infrastructure & Operations */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Infrastructure &amp; Operations</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Modern facilities and robust processes ensure consistent quality from farm to port
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INFRASTRUCTURE.map((item) => (
              <Card key={item.title} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-6 border border-gray-100 hover:border-green-200">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-700 mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Quality Commitment */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-center lg:gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Commitment to Quality</h2>
              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                Quality is not just a department — it is embedded in every step of our operations. 
                From raw material selection at the farm to final packaging and loading, our quality 
                management system ensures that every shipment meets or exceeds international standards.
              </p>
              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                We maintain strict traceability across our supply chain, allowing us to track every 
                batch from source to destination.
              </p>
            </div>
            <div className="lg:w-1/2 mt-8 lg:mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {QUALITY_PILLARS.map((item) => (
                  <Card key={item.title} className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-5 border border-gray-100 hover:border-green-200 transition-colors">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl flex-shrink-0">{item.icon}</span>
                      <div>
                        <h3 className="font-semibold text-gray-900 text-sm">{item.title}</h3>
                        <p className="mt-1 text-gray-600 text-xs leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Call To Action */}
      <section className="relative bg-gradient-to-r from-green-900 via-emerald-800 to-teal-900 py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, white 1px, transparent 0)', backgroundSize: '50px 50px' }} />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-amber-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-emerald-300 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Partner with a Trusted Exporter
          </h2>
          <p className="mt-4 text-lg text-emerald-50/80 leading-relaxed max-w-2xl mx-auto">
            Whether you need bulk quantities of dehydrated vegetables, premium spices, seeds or herbs — 
            we are ready to serve your requirements with quality products and reliable delivery.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-8 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-base"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Request a Quote
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto border-2 border-white/20 hover:border-white/40 text-white font-semibold px-8 py-3.5 rounded-lg transition-all duration-200 text-base"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
