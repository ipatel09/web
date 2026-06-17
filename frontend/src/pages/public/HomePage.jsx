import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import HeroSection from '../../components/shared/HeroSection';
import SEOHead from '../../components/shared/SEOHead';
import ProductGrid from '../../components/shared/ProductGrid';
import GlobalReachMap from '../../components/shared/GlobalReachMap';
import Card from '../../components/ui/Card';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import { usePageTitle } from '../../hooks/usePageTitle';
import { productsService } from '../../services/products.service';
import { generateWhatsAppUrl } from '../../utils/helpers';

const CATEGORIES = [
  { name: 'Dehydrated Onion', slug: 'dehydrated-onion', icon: '🧅', description: 'Flakes, granules, powder & minced' },
  { name: 'Dehydrated Garlic', slug: 'dehydrated-garlic', icon: '🧄', description: 'Granules, powder & chopped' },
];

const WHY_CHOOSE_US = [
  { title: 'Quality Assurance', description: 'Every shipment undergoes rigorous quality control and lab testing to meet international standards.', icon: '✓' },
  { title: 'Export Expertise', description: 'Years of experience in global trade ensures smooth logistics, documentation, and compliance.', icon: '🌍' },
  { title: 'Reliable Supply', description: 'Consistent year-round supply backed by strong relationships with trusted growers and processors.', icon: '🤝' },
  { title: 'Global Standards', description: 'Certified processes adhering to HACCP, ISO, and international food safety regulations.', icon: '🏅' },
];

const TRUST_STATS = [
  { value: '2', label: 'Export Categories' },
  { value: '10+', label: 'Export Countries' },
  { value: '50+', label: 'Happy Clients' },
  { value: '6', label: 'Product Varieties' },
];

const DOCUMENTS = [
  'Product Specifications',
  'Certificate of Analysis',
  'Country of Origin',
  'Allergen Statement',
  'Non-GMO Statement',
  'Supplier Questionnaire',
];

const WORKFLOW = [
  { step: '01', title: 'Inquiry', description: 'Share product, quantity, destination port, and documentation requirements with our export team.', icon: '📩' },
  { step: '02', title: 'Requirement Review', description: 'We review your specifications, quality parameters, packaging needs, and delivery timeline.', icon: '🔍' },
  { step: '03', title: 'Sample / Specification', description: 'Product samples and detailed specification sheets are prepared and shared for your approval.', icon: '📋' },
  { step: '04', title: 'Quotation', description: 'Competitive pricing, commercial terms, and Incoterms are confirmed in a formal quotation.', icon: '💰' },
  { step: '05', title: 'Order Confirmation', description: 'Sales contract and proforma invoice issued. Payment terms agreed and order confirmed.', icon: '🤝' },
  { step: '06', title: 'Production & Packing', description: 'Order enters production. Products are processed, tested, and packed to your specifications.', icon: '🏭' },
  { step: '07', title: 'Shipment', description: 'Goods are loaded, shipped, and tracked. Real-time updates shared throughout transit.', icon: '🚢' },
  { step: '08', title: 'Documentation', description: 'All export documents provided: Bill of Lading, COA, COO, phytosanitary, and packing list.', icon: '📄' },
];

const INDUSTRIES = [
  { title: 'Food Manufacturers', icon: '🏭', description: 'Bulk dehydrated ingredients for large-scale food production and processing facilities.' },
  { title: 'Seasoning & Spice Blenders', icon: '🌶️', description: 'Consistent-quality onion and garlic powders, granules, and flakes for proprietary blends.' },
  { title: 'Ready Meal Producers', icon: '🍱', description: 'Quick-rehydrating flakes and granules for soups, curries, and instant meal kits.' },
  { title: 'Snack Manufacturers', icon: '🥨', description: 'Flavor-coating powders and seasoning-grade granules for chips, extruded snacks, and nuts.' },
  { title: 'Sauce & Soup Makers', icon: '🥣', description: 'Concentrated dehydrated forms for ketchup, pasta sauce, broth, and cream soup bases.' },
  { title: 'Importers & Distributors', icon: '🌍', description: 'Reliable bulk supply with complete documentation for smooth customs clearance worldwide.' },
  { title: 'Private Label Brands', icon: '🏷️', description: 'Custom packaging, private labeling, and consistent quality for brand owners and retailers.' },
];

const CAPABILITIES = [
  { title: 'Bulk Supply', description: 'Planned supply for repeat orders and container-level purchasing with consistent quality across batches.', icon: '📦' },
  { title: 'Export Documentation', description: 'Complete export paperwork including Bill of Lading, packing list, invoices, and certificates of origin.', icon: '📋' },
  { title: 'Custom Packaging', description: 'Flexible packaging in PP bags, HDPE drums, carton boxes, or customer-branded packaging as required.', icon: '📐' },
  { title: 'Private Label Support', description: 'Custom labeling and private brand packaging for distributors, importers, and retail-ready programs.', icon: '🏷️' },
  { title: 'Consistent Specifications', description: 'Batch-to-batch uniformity in color, particle size, moisture content, and flavor profile across all shipments.', icon: '✅' },
  { title: 'Repeat Order Planning', description: 'Scheduled supply programs with fixed pricing windows and priority production allocation for regular buyers.', icon: '🔄' },
];

const WAREHOUSE_LOGISTICS = [
  { title: 'Export Packaging', description: 'Food-grade packaging materials selected for product integrity during ocean freight and long-distance transit.', icon: '📦' },
  { title: 'Container Loading', description: 'Optimized container loading plans to maximize volume utilization while ensuring product safety during transport.', icon: '🚢' },
  { title: 'FOB Shipments', description: 'Free On Board shipments from major Indian ports — Mundra, Pipavav, and Nhava Sheva for global connectivity.', icon: '⚓' },
  { title: 'CIF Shipments', description: 'Cost, Insurance & Freight delivery to destination ports worldwide with full cargo insurance coverage.', icon: '🌍' },
  { title: 'Documentation Support', description: 'Complete shipping documentation: Bill of Lading, packing list, commercial invoice, and certificate of origin.', icon: '📄' },
  { title: 'Custom Packaging', description: 'Tailored packaging solutions for specific buyer requirements — from retail-ready packs to bulk container loads.', icon: '🎯' },
];  // ─── FAQ Item Component ─────────────────────────────────────

function FaqItem({ faq, isOpen, onToggle }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-gray-50/50"
      >
        <span className="text-sm font-semibold text-gray-900 leading-snug pr-2">{faq.q}</span>
        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
          isOpen ? 'bg-green-700 text-white' : 'bg-green-50 text-green-700'
        }`}>
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d={isOpen ? 'M18 12H6' : 'M12 6v6m0 0v6m0-6h6m-6 0H6'} />
          </svg>
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-4 pt-0 text-sm text-gray-600 leading-relaxed border-t border-gray-100 mt-0">
              <div className="pt-3">
                {faq.a}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── FAQ Data ───────────────────────────────────────────────

const FAQ_QUESTIONS = [
  {
    q: 'What is your MOQ?',
    a: 'MOQ depends on the product and packaging requirements. Please contact our team for details.',
  },
  {
    q: 'What packaging options are available?',
    a: 'Standard export packaging is available, and customized packaging solutions can also be provided.',
  },
  {
    q: 'Do you provide samples?',
    a: 'Yes. Samples can be arranged for evaluation and quality approval.',
  },
  {
    q: 'What is the shelf life?',
    a: 'Most products have a shelf life of up to 24 months when stored properly.',
  },
  {
    q: 'Do you provide COA and export documents?',
    a: 'Yes. We support COA, specifications, origin documents, and other export documentation.',
  },
  {
    q: 'What payment terms do you support?',
    a: 'Payment terms are discussed based on order requirements and mutual agreement.',
  },
  {
    q: 'How long does shipment take?',
    a: 'Lead times vary depending on quantity, destination, and packaging requirements.',
  },
  {
    q: 'Which countries do you supply?',
    a: 'We serve importers and food manufacturers across multiple international markets.',
  },
];

// ─── Testimonials Data ────────────────────────────────────────

const TESTIMONIALS = [
  {
    quote: 'Consistent quality and reliable support throughout the order process.',
    author: 'Food Manufacturer',
    role: 'Production Manager',
  },
  {
    quote: 'Professional communication and documentation support for international shipments.',
    author: 'Importer & Distributor',
    role: 'Supply Chain Director',
  },
  {
    quote: 'Flexible packaging and dependable repeat-order planning.',
    author: 'Private Label Brand',
    role: 'Procurement Specialist',
  },
  {
    quote: 'Excellent product consistency and timely responses.',
    author: 'Seasoning Manufacturer',
    role: 'Operations Lead',
  },
];

// ─── Customer Types ───────────────────────────────────────────

const CUSTOMER_TYPES = [
  'Food Manufacturers',
  'Importers & Distributors',
  'Seasoning Companies',
  'Private Label Brands',
  'Ready Meal Producers',
  'Snack Manufacturers',
];

// ─── Framer Motion Variants ───────────────────────────────────

const testimonialContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const testimonialItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

const badgeContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.3 },
  },
};

const badgeItemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
};

// ─── Certifications Data ─────────────────────────────────────

const CERTIFICATIONS = [
  {
    title: 'ISO Standards',
    icon: 'badge',
    description: 'Quality management and process consistency support.',
    status: 'Available Upon Request',
    statusType: 'amber',
  },
  {
    title: 'HACCP',
    icon: 'shield-check',
    description: 'Food safety practices and hazard control procedures.',
    status: 'Available Upon Request',
    statusType: 'amber',
  },
  {
    title: 'Halal Support',
    icon: 'shield',
    description: 'Documentation support for halal requirements.',
    status: 'Available Upon Request',
    statusType: 'amber',
  },
  {
    title: 'Kosher Support',
    icon: 'circle-check',
    description: 'Assistance regarding kosher documentation requirements.',
    status: 'Available Upon Request',
    statusType: 'amber',
  },
  {
    title: 'Non-GMO Documentation',
    icon: 'leaf',
    description: 'Support for non-GMO documentation requests.',
    status: 'Available Upon Request',
    statusType: 'amber',
  },
  {
    title: 'Export Compliance',
    icon: 'file-check',
    description: 'Support for invoices, packing lists, COA, origin certificates, and shipping paperwork.',
    status: 'Documentation Ready',
    statusType: 'green',
  },
];

// ─── Cert Icons (inline SVGs matching Lucide shapes) ─────────

function CertIcon({ type }) {
  const svgs = {
    badge: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
    'shield-check': (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    shield: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    'circle-check': (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    leaf: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19.5v-15m0 0l-3 3m3-3l3 3m-3 5.25c-1.5 0-2.25.75-2.25 2.25 0 1.5 1.5 2.25 3 2.25s3-.75 3-2.25c0-1.5-.75-2.25-2.25-2.25" />
      </svg>
    ),
    'file-check': (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  };

  return svgs[type] || null;
}

const certContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const certItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

// ─── Trust Metrics Data ──────────────────────────────────────

const TRUST_METRICS = [
  { value: '2', suffix: '+', label: 'Product Categories', icon: 'package', countUp: true },
  { value: '6', suffix: '+', label: 'Export Markets', icon: 'globe', countUp: true },
  { value: '100', suffix: '%', label: 'Quality Checked', icon: 'shield-check', countUp: true },
  { text: 'Bulk', label: 'Packaging Support', icon: 'boxes', countUp: false },
  { text: 'Documentation', label: 'Ready Supply', icon: 'file-check', countUp: false },
  { text: 'Reliable', label: 'Long-Term Partner', icon: 'handshake', countUp: false },
];

// ─── CountUp Component ───────────────────────────────────────

function CountUp({ target, suffix, duration = 1.5 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;
    let startTime = null;
    let rafId;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * Number(target)));
      if (progress < 1) rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// ─── Metric Icons (inline SVGs) ──────────────────────────────

function MetricIcon({ type }) {
  const svgs = {
    package: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
    globe: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    'shield-check': (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    boxes: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
    'file-check': (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    handshake: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
  };

  return svgs[type] || null;
}

const metricContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const metricItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

// ─── FAQ Schema ───────────────────────────────────────────────

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_QUESTIONS.map((q) => ({
    '@type': 'Question',
    name: q.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: q.a,
    },
  })),
};

export default function HomePage() {
  const { settings } = useSiteSettings();
  usePageTitle('MKG International Inc.', 'Exporter');

  const homeJsonLd = [faqSchema];
  const whatsapp = settings?.whatsapp || '+911234567890';

  const [openFaq, setOpenFaq] = useState(null);

  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [featuredLoading, setFeaturedLoading] = useState(true);
  const [featuredError, setFeaturedError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    productsService.getFeatured()
      .then(data => { if (!cancelled) setFeaturedProducts(data || []); })
      .catch(err => { if (!cancelled) setFeaturedError(err.response?.data?.error?.message || 'Failed to load featured products'); })
      .finally(() => { if (!cancelled) setFeaturedLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return (
    <div>
      <SEOHead
        title="MKG International Inc."
        description="Premium dehydrated onion and garlic exporter from India. HACCP & ISO 22000 certified supplier serving global food manufacturers."
        path="/"
        jsonLd={homeJsonLd}
      />

      {/* 1. Hero */}
      <HeroSection />

      {/* 2. About — Trust & Experience */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-center lg:gap-16">
            {/* Unified green stats grid */}
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                {TRUST_STATS.map((stat, i) => (
                  <div key={stat.label}
                    className={`rounded-2xl p-6 text-center border ${
                      i % 2 === 0
                        ? 'bg-green-950 border-green-900'
                        : 'bg-green-800 border-green-700'
                    }`}>
                    <div className="font-display text-3xl font-bold text-amber-400">{stat.value}</div>
                    <div className="text-sm text-green-100/70 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Content */}
            <div className="lg:w-1/2 mt-10 lg:mt-0">
              <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">About Us</p>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">Quality You Can Trust, Every Shipment</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                We are a dedicated agricultural export company committed to delivering premium dehydrated
                onion and garlic products that meet the highest international standards. Our focus is
                simple — exceptional quality, reliable supply, and a partnership you can count on.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                From sourcing to shipment, every step is carefully managed to ensure our products
                arrive fresh, pure, and exactly as specified — every single time.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link to="/about"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-green-950 hover:bg-green-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                  Learn More About Us
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link to="/products"
                  className="inline-flex items-center justify-center w-full sm:w-auto border-2 border-gray-200 hover:border-green-300 text-gray-700 font-semibold px-6 py-3 rounded-lg transition-colors">
                  Browse Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wave divider */}
      <div className="overflow-hidden leading-none bg-white">
        <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
          className="w-full h-8 sm:h-10 fill-green-50 block">
          <path d="M0,20 C360,40 1080,0 1440,20 L1440,40 L0,40 Z" />
        </svg>
      </div>

      {/* 3. Categories */}
      <section className="py-16 sm:py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">What We Export</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">Our Product Categories</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Premium agricultural products sourced from the finest farms
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl mx-auto">
            {CATEGORIES.map((cat) => (
              <Link key={cat.slug} to={`/products?category=${cat.slug}`}>
                <Card className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-6 text-center border border-green-100 hover:border-green-300 hover:-translate-y-1 h-full">
                  <span className="text-4xl block mb-3">{cat.icon}</span>
                  <h3 className="text-base font-semibold text-gray-900 group-hover:text-green-700 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">{cat.description}</p>
                  <div className="mt-3 text-xs font-medium text-green-600 group-hover:text-green-700 flex items-center justify-center gap-1">
                    View Products <svg className="w-3 h-3 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Wave divider */}
      <div className="overflow-hidden leading-none bg-green-50">
        <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
          className="w-full h-8 sm:h-10 fill-white block">
          <path d="M0,20 C360,0 1080,40 1440,20 L1440,40 L0,40 Z" />
        </svg>
      </div>

      {/* 4. Featured Products */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">Top Picks</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">Featured Products</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Trusted by buyers worldwide — consistent quality, every shipment
            </p>
          </div>
          <div className="mt-12">
            {featuredLoading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-700" />
              </div>
            ) : featuredError ? (
              <p className="text-center text-red-500 text-sm">{featuredError}</p>
            ) : (
              <ProductGrid products={featuredProducts} />
            )}
          </div>
          <div className="mt-10 text-center">
            <Link to="/products"
              className="inline-flex items-center gap-2 bg-green-950 hover:bg-green-800 text-white font-semibold px-8 py-3 rounded-lg transition-colors">
              View All Products
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Global Reach */}
      <GlobalReachMap />

      {/* 6. Quality & Documentation */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">Quality &amp; Documentation</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">Documentation-Ready for Importers</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Every shipment comes with the documentation your compliance and logistics teams need for smooth customs clearance.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {DOCUMENTS.map((doc) => (
              <div key={doc} className="rounded-xl border border-gray-200 bg-white p-5 hover:shadow-md hover:border-green-300 transition-all duration-200">
                <div className="w-10 h-10 rounded-lg bg-green-100 text-green-800 flex items-center justify-center mb-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900">{doc}</h3>
                <p className="mt-1 text-xs text-gray-500 leading-relaxed">
                  {doc === 'Product Specifications' && 'Detailed product specs including grade, origin, and processing methods for buyer approval.'}
                  {doc === 'Certificate of Analysis' && 'Lab-tested quality parameters including moisture, purity, particle size, and microbiological data.'}
                  {doc === 'Country of Origin' && 'Official certificate confirming product origin for customs and duty assessment purposes.'}
                  {doc === 'Allergen Statement' && 'Documentation confirming allergen-free processing and compliance with international labeling requirements.'}
                  {doc === 'Non-GMO Statement' && 'Declaration of non-GMO status with supporting documentation for regulated markets.'}
                  {doc === 'Supplier Questionnaire' && 'Completed supplier assessment form covering quality systems, traceability, and food safety protocols.'}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/contact?request=documents"
              className="inline-flex items-center gap-2 bg-green-950 hover:bg-green-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Request Documentation Package
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Wave divider */}
      <div className="overflow-hidden leading-none bg-white">
        <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
          className="w-full h-8 sm:h-10 fill-green-50 block">
          <path d="M0,20 C240,40 480,0 720,20 C960,40 1200,0 1440,20 L1440,40 L0,40 Z" />
        </svg>
      </div>

      {/* 7. How We Work */}
      <section className="py-16 sm:py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">How We Work</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">From inquiry to delivery</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              A clear, structured process that helps importers plan specifications, pricing, samples, and delivery timelines.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORKFLOW.map((item) => (
              <div key={item.step} className="bg-white rounded-xl border border-green-100 p-6 shadow-sm hover:shadow-md hover:border-green-300 transition-all duration-200">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full">{item.step}</span>
                  {item.icon && <span className="text-xl">{item.icon}</span>}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Industries Served */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">Industries Served</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">Built for B2B buyers</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Our dehydrated onion and garlic products serve a wide range of food manufacturing and processing industries.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {INDUSTRIES.map((ind) => (
              <div key={ind.title} className="rounded-xl border border-gray-200 bg-gray-50 p-5 hover:shadow-md hover:border-green-300 transition-all duration-200">
                <div className="w-10 h-10 rounded-lg bg-green-100 text-green-800 flex items-center justify-center mb-3">
                  <span className="text-lg">{ind.icon}</span>
                </div>
                <h3 className="font-semibold text-gray-900">{ind.title}</h3>
                <p className="mt-1 text-xs text-gray-500 leading-relaxed">{ind.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Capabilities */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">Capabilities</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">Export Capabilities</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              From bulk supply to private label — we support every stage of your import program.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAPABILITIES.map((item) => (
              <div key={item.title} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-green-300 transition-all duration-200">
                <div className="w-10 h-10 rounded-lg bg-green-100 text-green-800 flex items-center justify-center mb-3 text-lg">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-1 text-xs text-gray-500 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Warehouse & Logistics */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-amber-600 tracking-widest uppercase mb-3">Logistics</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">Warehouse &amp; Logistics</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              End-to-end logistics management from warehouse to destination port — we handle the details so you don't have to.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WAREHOUSE_LOGISTICS.map((item) => (
              <div key={item.title} className="rounded-xl border border-gray-200 bg-gray-50 p-5 hover:shadow-md hover:border-amber-300 transition-all duration-200">
                <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center mb-3 text-lg">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-1 text-xs text-gray-500 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Trade Shows & Events */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">Meet Us</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">Trade Shows &amp; Events</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Connect with our export team at upcoming industry events worldwide.
            </p>
          </div>
          <div className="mt-10 max-w-lg mx-auto text-center">
            <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-10">
              <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Meetings Available by Appointment</h3>
              <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                Our team attends major food industry trade shows throughout the year.
                Contact us to schedule a meeting and discuss your requirements in person.
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 bg-green-950 hover:bg-green-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                Book a Meeting
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Export Markets */}
      <section className="py-16 sm:py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">Global Presence</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">Export Markets</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Our products reach buyers across key regions worldwide, supported by reliable logistics and trade expertise.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { region: 'Middle East', icon: '🕌', countries: 'UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain', desc: 'Strong demand for bulk dehydrated ingredients in food processing and seasoning sectors.' },
              { region: 'Europe', icon: '🏛️', countries: 'Germany, Netherlands, UK, Poland, Italy, Spain', desc: 'Stringent quality standards — our documentation and certifications meet EU import requirements.' },
              { region: 'North America', icon: '🗽', countries: 'USA, Canada, Mexico', desc: 'Established trade routes with full compliance for FDA and CFIA regulated markets.' },
              { region: 'Asia-Pacific', icon: '🌏', countries: 'Australia, Japan, Malaysia, Vietnam, China, South Korea', desc: 'Growing demand for premium dehydrated products across food manufacturing hubs.' },
            ].map((market) => (
              <div key={market.region} className="bg-white rounded-xl border border-green-100 p-6 shadow-sm hover:shadow-md hover:border-green-300 transition-all duration-200">
                <span className="text-3xl block mb-3">{market.icon}</span>
                <h3 className="text-lg font-semibold text-gray-900">{market.region}</h3>
                <p className="mt-1 text-xs font-medium text-green-700">{market.countries}</p>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{market.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Trust Statistics */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">By the Numbers</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">Trusted Export Partner</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '16+', label: 'Product Varieties', desc: 'Across onion & garlic forms' },
              { value: 'Export', label: 'Quality Products', desc: 'HACCP & ISO 22000 compliant' },
              { value: 'Full', label: 'Documentation Support', desc: 'COA, COO, specs & more' },
              { value: 'Bulk', label: 'Packaging Available', desc: 'PP bags, drums, custom packs' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-gradient-to-br from-green-950 to-green-800 p-6 text-center border border-green-700">
                <div className="font-display text-3xl font-bold text-amber-400">{stat.value}</div>
                <div className="text-sm text-green-100/90 font-medium mt-1">{stat.label}</div>
                <div className="text-xs text-green-200/60 mt-1">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Why Choose Us */}
      <section className="py-16 sm:py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">Our Advantage</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">Why Choose Us</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">What sets us apart in the global export market</p>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item) => (
              <Card key={item.title}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-6 border border-green-100 hover:border-green-300 hover:-translate-y-1 border-l-4 border-l-green-700">
                <div className="w-12 h-12 bg-green-950 rounded-lg flex items-center justify-center text-xl mb-4">
                  <span>{item.icon}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 15. FAQ */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">Frequently Asked Questions</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Answers to common questions regarding products, packaging, documentation, and exports.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4">
            {FAQ_QUESTIONS.map((question, index) => (
              <FaqItem
                key={index}
                faq={question}
                isOpen={openFaq === index}
                onToggle={() => setOpenFaq(openFaq === index ? null : index)}
              />
            ))}
          </div>

          {/* Bottom Banner */}
          <div className="mt-12 max-w-3xl mx-auto">
            <div className="relative bg-gradient-to-br from-green-950 to-green-800 rounded-2xl p-8 sm:p-10 text-center overflow-hidden">
              <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 15px 15px, white 1px, transparent 0)', backgroundSize: '30px 30px' }} />
              <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500 rounded-full blur-[100px] opacity-10" />
              <div className="relative">
                <h3 className="text-2xl sm:text-3xl font-bold text-white">Still have questions?</h3>
                <p className="mt-3 text-sm text-green-100/70 max-w-lg mx-auto leading-relaxed">
                  Our export team is ready to help with product specifications, pricing, documentation, and any other inquiries.
                </p>
                <Link
                  to="/contact"
                  className="mt-8 inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-8 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-amber-500/20 text-base"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Contact Our Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 16. Testimonials */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">Testimonials</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">Trusted by Buyers Worldwide</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Supporting manufacturers, distributors, and private-label brands with reliable products and documentation-ready supply.
            </p>
          </div>

          {/* Testimonial Cards */}
          <motion.div
            variants={testimonialContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                variants={testimonialItemVariants}
                className="group bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300 relative"
              >
                {/* Quote Icon */}
                <div className="w-10 h-10 rounded-full bg-green-50 text-green-700 flex items-center justify-center mb-4">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                  </svg>
                </div>

                {/* Green Accent Line */}
                <div className="absolute top-0 left-0 w-1 h-full bg-amber-400/40 rounded-l-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Quote Text */}
                <blockquote className="text-sm text-gray-600 leading-relaxed mb-4">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div>
                  <div className="text-sm font-semibold text-gray-900">{t.author}</div>
                  <div className="text-xs text-gray-400">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Customer Type Badges */}
          <motion.div
            variants={badgeContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="mt-10 flex flex-wrap justify-center gap-3"
          >
            {CUSTOMER_TYPES.map((type) => (
              <motion.div
                key={type}
                variants={badgeItemVariants}
                className="px-4 py-2 rounded-full bg-green-50 border border-green-200 text-xs font-medium text-green-700 shadow-sm hover:bg-green-100 hover:border-green-300 hover:shadow-md transition-all duration-200"
              >
                <span className="mr-1.5 text-green-500">✓</span>
                {type}
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom Banner */}
          <div className="mt-12 max-w-3xl mx-auto">
            <div className="relative bg-gradient-to-br from-green-950 to-green-800 rounded-2xl p-8 sm:p-10 text-center overflow-hidden">
              <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 15px 15px, white 1px, transparent 0)', backgroundSize: '30px 30px' }} />
              <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500 rounded-full blur-[100px] opacity-10" />
              <div className="relative">
                <h3 className="text-2xl sm:text-3xl font-bold text-white">Need a reliable supply partner?</h3>
                <p className="mt-3 text-sm text-green-100/70 max-w-lg mx-auto leading-relaxed">
                  Get in touch with our export team for competitive pricing, product samples, and complete documentation support.
                </p>
                <Link
                  to="/contact?request=quote"
                  className="mt-8 inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-8 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-amber-500/20 text-base"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Request Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 17. Certifications & Compliance */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-green-600 tracking-widest uppercase mb-3">Certifications</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">Certifications &amp; Compliance</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Supporting global buyers with quality standards, food safety practices, and documentation assistance.
            </p>
          </div>

          <motion.div
            variants={certContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto"
          >
            {CERTIFICATIONS.map((cert) => (
              <motion.div
                key={cert.title}
                variants={certItemVariants}
                className="group bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300 relative"
              >
                {/* Amber Accent Bar */}
                <div className="absolute top-0 left-0 w-1 h-full bg-amber-400/40 rounded-l-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Icon */}
                <div className="w-11 h-11 rounded-full bg-green-50 text-green-700 flex items-center justify-center mb-4">
                  <CertIcon type={cert.icon} />
                </div>

                {/* Title */}
                <h3 className="text-base font-semibold text-gray-900 mb-2">{cert.title}</h3>

                {/* Description */}
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{cert.description}</p>

                {/* Status Badge */}
                <span className={`inline-block text-[10px] font-semibold px-2.5 py-1 rounded-full tracking-wide uppercase ${
                  cert.statusType === 'green'
                    ? 'bg-green-50 text-green-700 border border-green-200'
                    : 'bg-amber-50 text-amber-700 border border-amber-200'
                }`}>
                  {cert.status}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom Banner */}
          <div className="mt-12 max-w-3xl mx-auto">
            <div className="relative bg-gradient-to-br from-green-950 to-green-800 rounded-2xl p-8 sm:p-10 text-center overflow-hidden">
              <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 15px 15px, white 1px, transparent 0)', backgroundSize: '30px 30px' }} />
              <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500 rounded-full blur-[100px] opacity-10" />
              <div className="relative">
                <h3 className="text-2xl sm:text-3xl font-bold text-white">Need specific compliance documents?</h3>
                <p className="mt-3 text-sm text-green-100/70 max-w-lg mx-auto leading-relaxed">
                  Our team can assist with documentation requests, certification details, and compliance support for your import requirements.
                </p>
                <Link
                  to="/contact?request=documents"
                  className="mt-8 inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-8 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-amber-500/20 text-base"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Request Documents
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 18. Trust Metrics */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-amber-600 tracking-widest uppercase mb-3">Trust Indicators</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">Reliable Supply. Global Reach.</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Supporting buyers with quality products, documentation, and long-term supply partnerships.
            </p>
          </div>

          <motion.div
            variants={metricContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4 max-w-6xl mx-auto"
          >
            {TRUST_METRICS.map((m) => (
              <motion.div
                key={m.label}
                variants={metricItemVariants}
                className="group bg-white rounded-xl border border-gray-200 shadow-sm p-5 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300 relative"
              >
                {/* Gold Accent Line */}
                <div className="absolute top-0 left-0 w-full h-0.5 bg-amber-400/40 rounded-t-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Icon */}
                <div className="w-10 h-10 mx-auto rounded-full bg-green-50 text-green-700 flex items-center justify-center mb-3">
                  <MetricIcon type={m.icon} />
                </div>

                {/* Value */}
                <div className="text-2xl sm:text-3xl font-bold text-gray-900">
                  {m.countUp ? (
                    <CountUp target={m.value} suffix={m.suffix} />
                  ) : (
                    <span>{m.text}</span>
                  )}
                </div>

                {/* Label */}
                <div className="text-[11px] text-gray-500 mt-1 leading-tight">{m.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom Banner */}
          <div className="mt-12 max-w-3xl mx-auto">
            <div className="relative bg-gradient-to-br from-green-950 to-green-800 rounded-2xl p-8 sm:p-10 text-center overflow-hidden">
              <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 15px 15px, white 1px, transparent 0)', backgroundSize: '30px 30px' }} />
              <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500 rounded-full blur-[100px] opacity-10" />
              <div className="relative">
                <h3 className="text-2xl sm:text-3xl font-bold text-white">Looking for a reliable export partner?</h3>
                <p className="mt-3 text-sm text-green-100/70 max-w-lg mx-auto leading-relaxed">
                  Our team is ready to discuss your supply requirements, provide product samples, and share documentation.
                </p>
                <Link
                  to="/contact?request=sales"
                  className="mt-8 inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-8 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-amber-500/20 text-base"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Contact Sales
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 19. CTA */}
      <section className="relative bg-green-950 py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05]"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 0)', backgroundSize: '28px 28px' }} />
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500 rounded-full blur-[140px] opacity-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500 rounded-full blur-[140px] opacity-10 pointer-events-none" />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold text-amber-400 tracking-widest uppercase mb-4">Start Your Inquiry</p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
            Ready to Source Premium Products?
          </h2>
          <p className="mt-4 text-lg text-green-100/70 leading-relaxed">
            Tell us your requirements — quantity, specifications, destination — and we will respond
            with a competitive quote within 24 hours.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-8 py-3.5 rounded-lg transition-all shadow-lg hover:shadow-amber-500/30 text-base">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Send Inquiry
            </Link>
            <a href={generateWhatsAppUrl(whatsapp)} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-green-700 hover:bg-green-600 text-white font-bold px-8 py-3.5 rounded-lg transition-all text-base">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
              </svg>
              WhatsApp Us
            </a>
          </div>
          <p className="mt-6 text-xs text-green-100/40">Typical response time: within 24 hours</p>
        </div>
      </section>
    </div>
  );
}
