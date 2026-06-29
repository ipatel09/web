import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import SEOHead from '../../components/shared/SEOHead';
import { useSiteSettings } from '../../hooks/useSiteSettings';

// ─── Default static file paths (fallback if no uploaded version exists) ─

const DEFAULT_RESOURCES = {
  resourceCompanyProfile: '/resources/company-profile.pdf',
  resourceProductSpecifications: '/resources/product-specifications.pdf',
  resourcePackagingInformation: '/resources/packaging-information.pdf',
  resourceSampleCoa: '/resources/sample-coa.pdf',
  resourceQualityGuide: '/resources/quality-guide.pdf',
  resourceExportGuide: '/resources/export-guide.pdf',
};

const DOWNLOADS = [
  {
    title: 'Company Profile',
    icon: 'building',
    description: 'Overview of MKG International and export capabilities.',
    settingsKey: 'resourceCompanyProfile',
  },
  {
    title: 'Product Specifications',
    icon: 'spreadsheet',
    description: 'Technical specifications for dehydrated onion and garlic products.',
    settingsKey: 'resourceProductSpecifications',
  },
  {
    title: 'Packaging Information',
    icon: 'package',
    description: 'Standard export packaging and customization options.',
    settingsKey: 'resourcePackagingInformation',
  },
  {
    title: 'Sample COA',
    icon: 'badge',
    description: 'Example Certificate of Analysis document.',
    settingsKey: 'resourceSampleCoa',
  },
  {
    title: 'Quality & Documentation Guide',
    icon: 'shield-check',
    description: 'Information about quality procedures and documentation support.',
    settingsKey: 'resourceQualityGuide',
  },
  {
    title: 'Export Documentation Guide',
    icon: 'archive',
    description: 'Invoices, packing lists, COA, origin certificates, and shipping paperwork.',
    settingsKey: 'resourceExportGuide',
  },
];

// ─── Icon SVGs ────────────────────────────────────────────────

function DownloadIcon({ type }) {
  const svgs = {
    building: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    ),
    spreadsheet: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    package: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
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
    archive: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14.25v4.5m0 0l-1.5-1.5m1.5 1.5l1.5-1.5" />
      </svg>
    ),
  };

  return svgs[type] || null;
}

// ─── Animation Variants ───────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

// ─── Page Component ───────────────────────────────────────────

export default function ResourcesPage() {
  const { settings } = useSiteSettings();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  // Use uploaded resource URL from settings if available, otherwise fall back to static file
  const getResourceFile = (settingsKey) => settings?.[settingsKey] || DEFAULT_RESOURCES[settingsKey];

  return (
    <div>
      <SEOHead
        title="Resources & Downloads"
        description="Download technical documents, company profile, product specifications, COA samples, and export guides from MKG International."
        path="/resources"
      />
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-green-950 to-green-800 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold text-amber-400 tracking-widest uppercase mb-3">Resources</p>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white">Resources &amp; Downloads</h1>
          <p className="mt-4 text-green-100/70 max-w-2xl mx-auto text-base">
            Technical documents and company information for buyers and importers.
          </p>
        </div>
      </section>

      {/* Download Cards */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {DOWNLOADS.map((item) => (
              <motion.div
                key={item.title}
                variants={itemVariants}
                className="group bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300 relative flex flex-col"
              >
                {/* Amber Accent Bar */}
                <div className="absolute top-0 left-0 w-1 h-full bg-amber-400/40 rounded-l-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Icon */}
                <div className="w-11 h-11 rounded-full bg-green-50 text-green-700 flex items-center justify-center mb-4">
                  <DownloadIcon type={item.icon} />
                </div>

                {/* Title */}
                <h3 className="text-base font-semibold text-gray-900 mb-2">{item.title}</h3>

                {/* Description */}
                <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-1">{item.description}</p>

                {/* Download Button */}
                <a
                  href={getResourceFile(item.settingsKey)}
                  download
                  className="inline-flex items-center justify-center gap-2 w-full bg-green-50 hover:bg-green-100 text-green-700 font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors border border-green-200 hover:border-green-300 mt-auto"
                  aria-label={`Download ${item.title}`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                  Download PDF
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="relative bg-gradient-to-br from-green-950 to-green-800 rounded-2xl p-8 sm:p-10 text-center overflow-hidden">
              <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 15px 15px, white 1px, transparent 0)', backgroundSize: '30px 30px' }} />
              <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500 rounded-full blur-[100px] opacity-10" />
              <div className="relative">
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Need custom documents?</h2>
                <p className="mt-3 text-sm text-green-100/70 max-w-lg mx-auto leading-relaxed">
                  Contact our team for customized documentation packages and specific compliance requirements.
                </p>
                <Link
                  to="/contact?request=documents"
                  className="mt-8 inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-8 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-amber-500/20 text-base"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Request Documents
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
