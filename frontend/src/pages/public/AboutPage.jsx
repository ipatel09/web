import { Link } from 'react-router-dom';
import Breadcrumbs from '../../components/shared/Breadcrumbs';
import SEOHead from '../../components/shared/SEOHead';
import Card from '../../components/ui/Card';
import GlobalReachMap from '../../components/shared/GlobalReachMap';
import { usePageTitle } from '../../hooks/usePageTitle';

const WHY_CHOOSE = [
  { icon: '✓', title: 'Quality Assurance', description: 'Every shipment undergoes rigorous quality control and lab testing to meet international standards before dispatch.' },
  { icon: '🌍', title: 'Export Expertise', description: 'Years of experience navigating global trade regulations, documentation, and logistics ensure smooth deliveries worldwide.' },
  { icon: '🤝', title: 'Reliable Supply', description: 'Consistent year-round supply backed by strong grower partnerships and robust inventory management.' },
  { icon: '🏅', title: 'Global Standards', description: 'Certified processes adhering to HACCP, ISO, and international food safety regulations across all operations.' },
];

const TIMELINE = [
  { id: 't1', year: '2024', title: 'Founded', description: 'Established with a vision for premium dehydrated agricultural exports to global markets.' },
  { id: 't2', year: '2025', title: 'First Exports', description: 'Completed first international export shipments with positive buyer feedback.' },
  { id: 't3', year: '2025', title: 'Certifications', description: 'Achieved HACCP and food safety certifications for manufacturing excellence.' },
  { id: 't4', year: '2026', title: 'Growing Network', description: 'Expanding global presence with new buyer partnerships across multiple countries.' },
];

const INFRASTRUCTURE = [
  { title: 'Manufacturing', description: 'State-of-the-art processing facilities with modern machinery for consistent quality output.', icon: (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>) },
  { title: 'Processing', description: 'Advanced washing, cutting, drying and grading lines ensure product uniformity and purity.', icon: (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>) },
  { title: 'Packaging', description: 'Flexible packaging options from consumer packs to bulk exports, all meeting food-grade standards.', icon: (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>) },
  { title: 'Export Logistics', description: 'End-to-end logistics management including documentation, customs clearance and freight forwarding.', icon: (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>) },
];

const QUALITY_PILLARS = [
  { icon: '🔬', title: 'HACCP Certified', description: 'Hazard Analysis and Critical Control Points implemented across all processing stages.' },
  { icon: '📋', title: 'ISO Standards', description: 'Certified management systems ensuring consistent quality and continuous improvement.' },
  { icon: '🛡️', title: 'Food Safety', description: 'Strict hygiene protocols, traceability systems and regular third-party audits.' },
  { icon: '✅', title: 'Quality Control', description: 'In-house lab testing for moisture content, purity, color, and microbiological parameters.' },
];

export default function AboutPage() {
  usePageTitle('About Us');
  return (
    <div>
      <SEOHead
        title="About Us"
        description="Learn about MKG International — a trusted agricultural export company delivering premium dehydrated onion and garlic products to global buyers."
        path="/about"
      />
      {/* 1. Hero Banner */}
      <section className="relative bg-green-950 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 0)', backgroundSize: '28px 28px' }} />
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500 rounded-full blur-[140px] opacity-15 translate-x-1/3 -translate-y-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500 rounded-full blur-[140px] opacity-10 -translate-x-1/4 translate-y-1/4 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About Us' }]} variant="light" />
          <div className="mt-4 max-w-3xl">
            <p className="text-xs font-semibold text-amber-400 tracking-widest uppercase mb-3">Our Story</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">About Us</h1>
            <p className="mt-4 text-lg text-green-100/70 max-w-2xl leading-relaxed">
              We are a trusted agricultural export company dedicated to delivering premium dehydrated vegetables,
              dehydrated onion and garlic products to buyers around the world.
            </p>
          </div>
        </div>

        {/* Wave divider */}
        <div className="overflow-hidden leading-none">
          <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
            className="w-full h-8 sm:h-10 fill-white block">
            <path d="M0,20 C360,40 1080,0 1440,20 L1440,40 L0,40 Z" />
          </svg>
        </div>
      </section>

      {/* 2. Company Overview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-start lg:gap-16">
            <div className="lg:w-1/2">
              <div className="sticky top-24">
                <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">Who We Are</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">Our Story</h2>
                <p className="mt-4 text-gray-600 leading-relaxed">
                  Founded with a vision to bridge the gap between premium agricultural producers and global buyers,
                  we have grown into a trusted name in the export industry. Our journey began with a simple belief:
                  that quality products, transparent relationships, and reliable service are the foundation of
                  successful international trade.
                </p>
              </div>
            </div>
            <div className="lg:w-1/2 mt-8 lg:mt-0 space-y-4">
              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100 border-l-4 border-l-green-700">
                <h3 className="font-semibold text-green-900">Who We Are</h3>
                <p className="mt-2 text-gray-700 leading-relaxed text-sm">
                  A team of experienced export professionals, quality experts, and logistics specialists
                  working together to deliver excellence in every shipment.
                </p>
              </Card>
              <Card className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-100 border-l-4 border-l-amber-500">
                <h3 className="font-semibold text-amber-900">Our Export Focus</h3>
                <p className="mt-2 text-gray-700 leading-relaxed text-sm">
                  Specializing in dehydrated onion and garlic — serving food manufacturers,
                  distributors and importers across global markets.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Timeline */}
      <section className="py-16 sm:py-20 bg-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">Milestones</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">Our Journey</h2>
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-green-200 -translate-x-1/2" />
            <div className="space-y-10">
              {TIMELINE.map((item, i) => (
                <div key={item.id} className={`relative flex items-start gap-6 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
                  {/* Dot */}
                  <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-green-700 border-4 border-green-50 z-10 flex-shrink-0 mt-1" />
                  {/* Content */}
                  <div className={`ml-14 sm:ml-0 sm:w-[calc(50%-2rem)] bg-white rounded-xl p-5 shadow-sm border border-green-100 hover:border-green-300 hover:shadow-md transition-all ${i % 2 === 0 ? 'sm:mr-auto' : 'sm:ml-auto'}`}>
                    <span className="inline-block bg-green-950 text-amber-400 font-display font-bold text-sm px-3 py-1 rounded-full mb-2">
                      {item.year}
                    </span>
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="mt-1 text-sm text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Wave */}
      <div className="overflow-hidden leading-none bg-green-50">
        <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
          className="w-full h-8 sm:h-10 fill-white block">
          <path d="M0,20 C360,0 1080,40 1440,20 L1440,40 L0,40 Z" />
        </svg>
      </div>

      {/* 4. Mission & Vision */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">Purpose</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">Mission &amp; Vision</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-8 border border-gray-100 hover:border-green-200 border-t-4 border-t-green-700">
              <div className="w-14 h-14 bg-green-950 rounded-xl flex items-center justify-center mb-5">
                <svg className="w-7 h-7 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-bold text-gray-900">Our Mission</h3>
              <p className="mt-3 text-gray-600 leading-relaxed">
                To be the most reliable bridge between premium agricultural producers and global markets,
                delivering uncompromising quality, consistent supply, and exceptional service.
              </p>
            </Card>
            <Card className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-8 border border-gray-100 hover:border-amber-200 border-t-4 border-t-amber-500">
              <div className="w-14 h-14 bg-amber-500 rounded-xl flex items-center justify-center mb-5">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-bold text-gray-900">Our Vision</h3>
              <p className="mt-3 text-gray-600 leading-relaxed">
                To be recognized globally as the most trusted and preferred partner for premium agricultural
                exports, setting the benchmark for quality, sustainability, and innovation.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="py-16 sm:py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">Our Advantage</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">Why Choose Us</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE.map((item) => (
              <Card key={item.title} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-6 border border-green-100 hover:border-green-300 hover:-translate-y-1 border-l-4 border-l-green-700">
                <div className="w-12 h-12 bg-green-950 rounded-lg flex items-center justify-center text-xl mb-4">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Infrastructure */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">Operations</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">Infrastructure &amp; Operations</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INFRASTRUCTURE.map((item) => (
              <Card key={item.title} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-6 border border-gray-100 hover:border-green-200 hover:-translate-y-1">
                <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center text-green-700 mb-4 border border-green-100">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Global Reach Map */}
      <GlobalReachMap />

      {/* 8. Quality */}
      <section className="py-16 sm:py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-center lg:gap-16">
            <div className="lg:w-1/2">
              <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">Standards</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">Our Commitment to Quality</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Quality is not just a department — it is embedded in every step of our operations.
                From raw material selection to final packaging, our quality management system ensures
                every shipment meets international standards.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                We maintain strict traceability across our supply chain, allowing us to track every
                batch from source to destination.
              </p>
            </div>
            <div className="lg:w-1/2 mt-8 lg:mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {QUALITY_PILLARS.map((item) => (
                  <Card key={item.title} className="bg-white rounded-xl p-5 border border-green-100 hover:border-green-300 hover:shadow-md transition-all">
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

      {/* 8. CTA */}
      <section className="relative bg-green-950 py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05]"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 0)', backgroundSize: '28px 28px' }} />
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500 rounded-full blur-[140px] opacity-10 pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">Partner with a Trusted Exporter</h2>
          <p className="mt-4 text-lg text-green-100/70 leading-relaxed max-w-2xl mx-auto">
            Whether you need bulk dehydrated vegetables, premium spices, seeds or herbs — we are ready to serve with quality and reliability.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-8 py-3.5 rounded-lg transition-all shadow-lg text-base">
              Request a Quote
            </Link>
            <Link to="/contact"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-3.5 rounded-lg transition-all text-base">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
