import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { inquiriesService } from '../../services/inquiries.service';
import { productsService } from '../../services/products.service';
import Breadcrumbs from '../../components/shared/Breadcrumbs';
import SEOHead from '../../components/shared/SEOHead';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Select from '../../components/ui/Select';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import { usePageTitle } from '../../hooks/usePageTitle';
import fallbackProducts from '../../data/products';
import { generateWhatsAppUrl } from '../../utils/helpers';

// ─── Mock Contact Info (Fallback) ────────────────────────────

const MOCK_CONTACT_INFO = {
  address: '123 Trade Street, Business District, Rotterdam, Netherlands',
  phone: '+31 10 555 0199',
  email: 'info@exportercompany.com',
  whatsapp: '+31105550199',
};

// ─── Why Contact Us ──────────────────────────────────────────

const WHY_CONTACT = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Fast Response',
    description: 'We respond to all inquiries within 24 hours with detailed product information and competitive pricing tailored to your requirements.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    title: 'Export Expertise',
    description: 'Deep knowledge of global trade regulations, documentation, and logistics ensures smooth delivery to your destination port.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Quality Products',
    description: 'All products are rigorously tested and certified to meet international food safety and quality standards before shipment.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Reliable Support',
    description: 'Dedicated account managers provide end-to-end support, from initial enquiry through to after-delivery service.',
  },
];

const REQUEST_TYPES = [
  {
    value: 'quote',
    label: 'Request Quote',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    description: 'Receive pricing and packaging details.',
  },
  {
    value: 'sample',
    label: 'Request Sample',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    description: 'Request product samples for evaluation.',
  },
  {
    value: 'documents',
    label: 'Request Documents',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    description: 'Request COA, specifications, and export documents.',
  },
  {
    value: 'sales',
    label: 'Contact Sales',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 15a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h1a2 2 0 012 2v3z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H5a2 2 0 00-2 2v3z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 15v2.82a4 4 0 004 4h2" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 11V6a5 5 0 00-10 0v5" />
      </svg>
    ),
    description: 'Speak with our team regarding requirements.',
  },
];

const DEFAULT_MESSAGES = {
  quote: 'I would like to request pricing and packaging details.',
  sample: 'I would like to request product samples for evaluation.',
  documents: 'Please share specifications, COA, and relevant export documents.',
  sales: 'I would like to discuss my requirements with your sales team.',
};

// ─── ContactPage ─────────────────────────────────────────────

export default function ContactPage() {
  const { settings } = useSiteSettings();
  const [searchParams] = useSearchParams();
  usePageTitle('Contact Us');

  // Contact info from settings or fallback
  const contact = {
    address: settings?.address || MOCK_CONTACT_INFO.address,
    phone: settings?.phone || MOCK_CONTACT_INFO.phone,
    email: settings?.email || MOCK_CONTACT_INFO.email,
    whatsapp: settings?.whatsapp || MOCK_CONTACT_INFO.whatsapp,
  };

  // Derive initial request type from URL params (with backward compat for 'specifications')
  const initialRequestType = (() => {
    const param = searchParams.get('request') || searchParams.get('type');
    if (param === 'specifications') return 'documents';
    if (param && REQUEST_TYPES.some((t) => t.value === param)) return param;
    return 'quote';
  })();

  // Form state
  const [formData, setFormData] = useState({
    contactName: '',
    companyName: '',
    country: '',
    email: '',
    phone: '',
    product: '',
    quantity: '',
    requestType: initialRequestType,
    message: DEFAULT_MESSAGES[initialRequestType] || '',
  });

  // Form errors
  const [errors, setErrors] = useState({});

  // Submit state
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // API product list (live from MongoDB)
  const [apiProducts, setApiProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);

  // Fetch all active products from API on mount
  useEffect(() => {
    let cancelled = false;
    productsService.getPublic()
      .then((data) => { if (!cancelled) setApiProducts(data || []); })
      .catch(() => { if (!cancelled) setApiProducts(fallbackProducts); })
      .finally(() => { if (!cancelled) setProductsLoading(false); });
    return () => { cancelled = true; };
  }, []);

  // Derive the display list — sorted alphabetically by name
  const productOptions = [...(apiProducts.length > 0 ? apiProducts : fallbackProducts)]
    .sort((a, b) => (a.name || '').localeCompare(b.name || ''));

  // Auto-fill default message based on request type
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      message: DEFAULT_MESSAGES[prev.requestType] || prev.message,
    }));
  }, [formData.requestType]);

  // Pre-fill product name from URL query param
  useEffect(() => {
    const productSlug = searchParams.get('product');
    const rawRequestType = searchParams.get('request') || searchParams.get('type');
    // Map legacy 'specifications' param to 'documents'
    const requestType = rawRequestType === 'specifications' ? 'documents' : rawRequestType;

    if (requestType && REQUEST_TYPES.some((type) => type.value === requestType)) {
      setFormData((prev) => ({
        ...prev,
        requestType,
        message: DEFAULT_MESSAGES[requestType] || prev.message,
      }));
    }

    if (productSlug) {
      // Try API first (authoritative source), fall back to local data or slug-derived name
      productsService.getBySlug(productSlug)
        .then((data) => {
          if (data) {
            setFormData((prev) => ({ ...prev, product: data.name }));
          }
        })
        .catch(() => {
          // Fall back to local data
          const local = (apiProducts.length > 0 ? apiProducts : fallbackProducts).find((p) => p.slug === productSlug);
          if (local) {
            setFormData((prev) => ({ ...prev, product: local.name }));
          } else {
            // Derive a readable name from the slug
            const fallback = productSlug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
            setFormData((prev) => ({ ...prev, product: fallback }));
          }
        });
    }
  }, [searchParams]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  // Validate form
  const validate = () => {
    const newErrors = {};
    if (!formData.contactName.trim()) newErrors.contactName = 'Required';
    if (!formData.companyName.trim()) newErrors.companyName = 'Required';
    if (!formData.country.trim()) newErrors.country = 'Required';
    if (!formData.email.trim()) {
      newErrors.email = 'Required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Required';
    if (!formData.product) newErrors.product = 'Required';
    if (!formData.quantity.trim()) newErrors.quantity = 'Required';
    if (!formData.message.trim()) newErrors.message = 'Required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      await inquiriesService.create(formData);
      setSubmitted(true);
      setFormData({
        contactName: '',
        companyName: '',
        country: '',
        email: '',
        phone: '',
        product: '',
        quantity: '',
        requestType: 'quote',
        message: '',
      });
    } catch (err) {
      const msg = err.response?.data?.error?.message || err.message || 'Failed to submit inquiry. Please try again.';
      setSubmitError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <SEOHead
        title="Contact Us"
        description="Get in touch with MKG International's export team for product inquiries, pricing, and bulk order requirements for dehydrated onion and garlic."
        path="/contact"
      />
      {/* ================================================================ */}
      {/* 1. Hero Banner                                                    */}
      {/* ================================================================ */}
      <section className="relative bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, white 1px, transparent 0)', backgroundSize: '50px 50px' }} />
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500 rounded-full blur-[128px] opacity-20 translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500 rounded-full blur-[128px] opacity-10 -translate-x-1/4 translate-y-1/4" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Contact' },
            ]}
            variant="light"
          />
          <div className="mt-4 max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
              Contact Us
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-emerald-50/70 max-w-2xl leading-relaxed">
              Get in touch with our export team for product inquiries, pricing, and bulk order requirements. 
              We are here to help you source the finest agricultural products.
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 2. Contact Information Section                                    */}
      {/* ================================================================ */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Get in Touch</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Reach out to us through any of the channels below. Our team is ready to assist you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Address */}
            <Card className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-6 border border-gray-100 hover:border-green-200">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Address</h3>
              <p className="mt-2 text-gray-600 text-sm leading-relaxed">{contact.address}</p>
            </Card>

            {/* Phone */}
            <Card className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-6 border border-gray-100 hover:border-green-200">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Phone</h3>
              <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                <a href={`tel:${contact.phone}`} className="hover:text-green-700 transition-colors">{contact.phone}</a>
              </p>
            </Card>

            {/* Email */}
            <Card className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-6 border border-gray-100 hover:border-green-200">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Email</h3>
              <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                <a href={`mailto:${contact.email}`} className="hover:text-green-700 transition-colors">{contact.email}</a>
              </p>
            </Card>

            {/* WhatsApp */}
            <Card className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-6 border border-gray-100 hover:border-green-200">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-700" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">WhatsApp</h3>
              <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                <a
                  href={generateWhatsAppUrl(contact.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-700 transition-colors"
                >
                  Chat with us
                </a>
              </p>
            </Card>
          </div>
        </div>
      </section>

  {/* ─── Map & Contact Actions ────────────────────────────── */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:gap-10 lg:items-stretch">
            {/* Map */}
            <div className="lg:w-3/5">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden h-full">
                <iframe
                  title="Company location on Google Maps"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(contact.address)}&output=embed`}
                  className="h-72 sm:h-80 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
            {/* Actions */}
            <div className="lg:w-2/5 mt-6 lg:mt-0 flex flex-col justify-center">
              <h3 className="text-xl font-semibold text-gray-900">Visit or Contact Us</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                {contact.address}
              </p>
              <div className="mt-6 flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-green-950 hover:bg-green-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Get Directions
                </a>
                <a
                  href={`tel:${contact.phone}`}
                  className="inline-flex items-center justify-center gap-2 border border-gray-300 hover:border-green-400 text-gray-800 hover:text-green-700 font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call Us
                </a>
                <a
                  href={generateWhatsAppUrl(contact.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-gray-300 hover:border-green-400 text-gray-800 hover:text-green-700 font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                  </svg>
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 3. Request Quote Form + 4. Map Placeholder                       */}
      {/* ================================================================ */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:gap-12">
            {/* Form Side */}
            <div className="lg:w-3/5">
              <div className="text-center lg:text-left mb-10">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Request a Quote</h2>
                <p className="mt-4 text-lg text-gray-600 max-w-2xl">
                  Fill out the form below and our export team will get back to you with a detailed quote within 24 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Contact Name */}
                  <div>
                    <label htmlFor="contactName" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Contact Name <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="contactName"
                      name="contactName"
                      type="text"
                      value={formData.contactName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 ${
                        errors.contactName ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'
                      }`}
                    />
                    {errors.contactName && (
                      <p className="mt-1 text-xs text-red-500">{errors.contactName}</p>
                    )}
                  </div>

                  {/* Company Name */}
                  <div>
                    <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Company Name <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="companyName"
                      name="companyName"
                      type="text"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="Your company name"
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 ${
                        errors.companyName ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'
                      }`}
                    />
                    {errors.companyName && (
                      <p className="mt-1 text-xs text-red-500">{errors.companyName}</p>
                    )}
                  </div>

                  {/* Country */}
                  <div>
                    <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Country <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="country"
                      name="country"
                      type="text"
                      value={formData.country}
                      onChange={handleChange}
                      placeholder="Your country"
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 ${
                        errors.country ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'
                      }`}
                    />
                    {errors.country && (
                      <p className="mt-1 text-xs text-red-500">{errors.country}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 ${
                        errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Phone <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 555 123 4567"
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 ${
                        errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
                    )}
                  </div>

                  {/* Quantity */}
                  <div>
                    <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Quantity <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="quantity"
                      name="quantity"
                      type="text"
                      value={formData.quantity}
                      onChange={handleChange}
                      placeholder="e.g. 10 MT, 500 kg"
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 ${
                        errors.quantity ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'
                      }`}
                    />
                    {errors.quantity && (
                      <p className="mt-1 text-xs text-red-500">{errors.quantity}</p>
                    )}
                  </div>

                  {/* Product - Full width on tablet+ */}
                  <div className="sm:col-span-2">
                    <label htmlFor="product" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Product of Interest <span className="text-red-500">*</span>
                    </label>
                    {searchParams.get('product') && formData.product ? (
                      /* Pre-filled from product page — show read-only */
                      <div className="flex items-center justify-between w-full px-4 py-2.5 rounded-lg border border-green-200 bg-green-50 text-sm text-green-800 font-medium">
                        <span>{formData.product}</span>
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, product: '' }))}
                          className="text-xs text-green-600 hover:text-green-800 underline ml-4"
                        >
                          Change
                        </button>
                      </div>
                    ) : (
                      <Select
                        id="product"
                        name="product"
                        value={formData.product}
                        onChange={handleChange}
                        className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 ${
                          errors.product ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'
                        }`}
                      >
                        <option value="">
                          {productsLoading ? 'Loading products...' : 'Select a product'}
                        </option>
                        {!productsLoading && productOptions.map((p) => (
                          <option key={p._id || p.id} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                      </Select>
                    )}
                    {errors.product && (
                      <p className="mt-1 text-xs text-red-500">{errors.product}</p>
                    )}
                  </div>

                  {/* Request Type — Premium 4-Card Selector */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      What do you need?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                      {REQUEST_TYPES.map((type) => {
                        const isSelected = formData.requestType === type.value;
                        return (
                          <button
                            key={type.value}
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, requestType: type.value }))}
                            className={`relative text-left w-full rounded-xl border p-4 transition-all duration-200 group ${
                              isSelected
                                ? 'bg-green-700 border-green-700 shadow-md shadow-green-200/50'
                                : 'bg-white border-gray-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-green-300'
                            }`}
                          >
                            {/* Gold accent bar — visible on hover and selected */}
                            <div className={`absolute top-0 left-3 right-3 h-0.5 rounded-full transition-opacity duration-200 ${
                              isSelected ? 'opacity-100 bg-amber-400/60' : 'opacity-0 group-hover:opacity-100 bg-amber-400/40'
                            }`} />

                            <div className="flex items-center gap-3">
                              {/* Icon circle */}
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                                isSelected
                                  ? 'bg-green-600 text-white'
                                  : 'bg-green-50 text-green-700 group-hover:bg-green-100'
                              }`}>
                                {type.icon}
                              </div>
                              <div className="min-w-0">
                                <div className={`text-sm font-bold transition-colors duration-200 ${
                                  isSelected ? 'text-white' : 'text-gray-900'
                                }`}>
                                  {type.label}
                                </div>
                                <div className={`text-xs mt-0.5 leading-relaxed transition-colors duration-200 ${
                                  isSelected ? 'text-green-100' : 'text-gray-500'
                                }`}>
                                  {type.description}
                                </div>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message - Full width */}
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your requirements — product specifications, destination port, packaging preferences, etc."
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 resize-y ${
                        errors.message ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-500">{errors.message}</p>
                    )}
                  </div>
                </div>

                {/* Submit */}
                <div className="pt-4">
                  {/* Success Message */}
                  {submitted && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <p className="text-sm text-green-700">
                          Thank you for your inquiry.
                          Our team will contact you shortly.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Error Message */}
                  {submitError && !submitting && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm text-red-700">{submitError}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || submitted}
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-green-700 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-sm text-base disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </>
                    ) : submitted ? (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Inquiry Sent
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        Submit Inquiry
                      </>
                    )}
                  </button>
                  <p className="mt-3 text-xs text-gray-400">
                    Fields marked with <span className="text-red-500">*</span> are required.
                  </p>
                </div>
              </form>
            </div>

            {/* Map Side — replaced by dedicated map section above */}
            <div className="lg:w-2/5 mt-10 lg:mt-0">
              <div className="sticky top-24">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Quick Contact</h3>
                  <div className="space-y-3 text-sm text-gray-600">
                    <p className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-green-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <a href={`mailto:${contact.email}`} className="hover:text-green-700 transition-colors">{contact.email}</a>
                    </p>
                    <p className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-green-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <a href={`tel:${contact.phone}`} className="hover:text-green-700 transition-colors">{contact.phone}</a>
                    </p>
                    <p className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-green-600 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                      </svg>
                      <a href={generateWhatsAppUrl(contact.whatsapp)} target="_blank" rel="noopener noreferrer" className="hover:text-green-700 transition-colors">Chat on WhatsApp</a>
                    </p>
                  </div>
                  <p className="mt-4 text-xs text-gray-400">Typical response: within 24 hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 5. Why Contact Us                                                 */}
      {/* ================================================================ */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Why Contact Us</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Here is what you can expect when you reach out to our export team
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CONTACT.map((item) => (
              <Card key={item.title} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-6 border border-gray-100 hover:border-green-200">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-700 mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 6. Inquiry CTA                                                    */}
      {/* ================================================================ */}
      <section className="relative bg-gradient-to-r from-green-900 via-emerald-800 to-teal-900 py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, white 1px, transparent 0)', backgroundSize: '50px 50px' }} />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-amber-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-emerald-300 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Need Bulk Product Supply?
          </h2>
          <p className="mt-4 text-lg text-emerald-50/80 leading-relaxed max-w-2xl mx-auto">
            Whether you need regular bulk shipments or a one-time order, our team is ready to provide 
            competitive pricing and reliable supply. Reach out to us today.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={generateWhatsAppUrl(contact.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-base"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
              </svg>
              WhatsApp Us
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto border-2 border-white/20 hover:border-white/40 text-white font-semibold px-8 py-3.5 rounded-lg transition-all duration-200 text-base"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Email Inquiry
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
