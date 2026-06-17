import { Link } from 'react-router-dom';
import Breadcrumbs from '../../components/shared/Breadcrumbs';
import SEOHead from '../../components/shared/SEOHead';
import Card from '../../components/ui/Card';
import { usePageTitle } from '../../hooks/usePageTitle';

// ─── Privacy Policy Sections ─────────────────────────────────
// Structured for future migration to SiteSettings API:
// Replace this constant with settings?.privacyPolicySections
// fetched from GET /settings/legal or similar endpoint.

const PRIVACY_SECTIONS = [
  {
    id: 'information-we-collect',
    title: '1. Information We Collect',
    content: [
      'We collect information that you voluntarily provide to us when you use our website, fill out inquiry forms, or communicate with us. This includes your name, company name, email address, phone number, country, and any other details you choose to share in your messages.',
      'We also automatically collect certain technical information when you visit our website, including your IP address, browser type, operating system, referring URLs, and pages viewed. This data helps us improve our website experience and understand how visitors interact with our content.',
      'For business inquiries, we may collect additional information relevant to your export requirements, such as product preferences, quantity needs, destination ports, and packaging specifications.',
    ],
  },
  {
    id: 'how-we-use-information',
    title: '2. How We Use Information',
    content: [
      'We use the information we collect to respond to your inquiries, provide product quotations, and facilitate business transactions between your company and ours. This includes communicating with you about product availability, pricing, shipping logistics, and order status.',
      'Your contact information may be used to send you relevant updates about our products, industry news, and market insights that we believe may be of interest to your business. You may opt out of marketing communications at any time by contacting us directly.',
      'We analyze website usage data to improve our online presence, optimize product listings, and ensure our website meets the needs of international buyers. This data is aggregated and does not personally identify you.',
      'We do not sell, rent, or trade your personal information to third parties for their marketing purposes.',
    ],
  },
  {
    id: 'inquiry-forms',
    title: '3. Inquiry Forms',
    content: [
      'When you submit an inquiry form on our website, the information you provide is used solely for the purpose of evaluating and responding to your business request. This includes sharing relevant details with our export team to prepare accurate quotations and product recommendations.',
      'Inquiry submissions are stored securely in our system for record-keeping and follow-up purposes. We retain inquiry data for the duration of our business relationship and for a reasonable period thereafter to address any follow-up questions or future requirements.',
      'By submitting an inquiry form, you consent to us using your contact information to communicate with you regarding your request and related business matters.',
    ],
  },
  {
    id: 'cookies',
    title: '4. Cookies',
    content: [
      'Our website uses cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, and understand where our visitors come from. Cookies are small text files stored on your device that help us remember your preferences and improve site functionality.',
      'We use both session cookies (which expire when you close your browser) and persistent cookies (which remain on your device for a set period or until you delete them). These cookies do not contain personally identifiable information.',
      'You can control cookie preferences through your browser settings. Most browsers allow you to block or delete cookies, though please note that disabling cookies may affect certain features of our website.',
      'We do not use cookies for targeted advertising or tracking across third-party websites.',
    ],
  },
  {
    id: 'data-security',
    title: '5. Data Security',
    content: [
      'We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include SSL encryption, secure servers, access controls, and regular security assessments.',
      'Our staff are trained on data protection practices and are bound by confidentiality agreements. Access to personal information is restricted to employees who need it to perform their job functions.',
      'While we take reasonable precautions to safeguard your data, no method of electronic storage or transmission is 100% secure. We cannot guarantee absolute security but are committed to maintaining robust protection practices.',
    ],
  },
  {
    id: 'third-party-services',
    title: '6. Third Party Services',
    content: [
      'We may use trusted third-party service providers to assist with our business operations, including email communication services, customer relationship management systems, and website analytics. These providers are carefully vetted and contractually bound to protect your data and use it only for the services they provide.',
      'Our website may contain links to third-party websites for your convenience, such as social media platforms or industry resources. We are not responsible for the privacy practices or content of these external sites. We encourage you to review their privacy policies before providing any personal information.',
      'In the event of a business transfer, merger, or acquisition, your information may be transferred to the new entity as part of the transaction. We will notify you of any such change in ownership or control of your personal information.',
    ],
  },
  {
    id: 'contact-information',
    title: '7. Contact Information',
    content: [
      'If you have any questions, concerns, or requests regarding this Privacy Policy or how we handle your personal information, please contact us through any of the following channels:',
      'Email: info@exportercompany.com\nPhone: +31 10 555 0199\nAddress: 123 Trade Street, Business District, Rotterdam, Netherlands',
      'You have the right to request access to the personal information we hold about you, request corrections to inaccurate data, request deletion of your data where applicable, and withdraw consent for marketing communications at any time.',
    ],
  },
  {
    id: 'policy-updates',
    title: '8. Policy Updates',
    content: [
      'We may update this Privacy Policy from time to time to reflect changes in our practices, legal requirements, or industry standards. When we make material changes, we will update the "Last Updated" date at the top of this page and may notify you through prominent notice on our website.',
      'We encourage you to review this Privacy Policy periodically to stay informed about how we are protecting your information. Your continued use of our website after any changes constitutes acceptance of the updated policy.',
      'This policy was last updated on June 3, 2026.',
    ],
  },
];

// ─── PrivacyPolicyPage ───────────────────────────────────────

export default function PrivacyPolicyPage() {
  usePageTitle('Privacy Policy');
  return (
    <div>
      <SEOHead
        title="Privacy Policy"
        description="MKG International's privacy policy — how we collect, use, and protect your personal information."
        path="/privacy-policy"
      />
      {/* 1. Hero Banner */}
      <section className="relative bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, white 1px, transparent 0)', backgroundSize: '50px 50px' }} />
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500 rounded-full blur-[128px] opacity-20 translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500 rounded-full blur-[128px] opacity-10 -translate-x-1/4 translate-y-1/4" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Privacy Policy' },
            ]}
            variant="light"
          />
          <div className="mt-4 max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
              Privacy Policy
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-emerald-50/70 max-w-2xl leading-relaxed">
              We are committed to protecting your privacy and handling your personal information 
              with transparency and care. This policy explains how we collect, use, and safeguard 
              your data.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Privacy Content */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Last updated */}
          <div className="mb-12">
            <p className="text-sm text-gray-500">
              Last Updated: <span className="font-medium text-gray-700">June 3, 2026</span>
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-10">
            {PRIVACY_SECTIONS.map((section) => (
              <div key={section.id} id={section.id}>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                  {section.title}
                </h2>
                <div className="space-y-4">
                  {section.content.map((paragraph, i) => (
                    <p key={i} className="text-lg text-gray-600 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Divider */}
          <hr className="my-12 border-gray-100" />

          {/* Contact Card */}
          <Card className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 sm:p-8 border border-green-100">
            <h3 className="text-lg font-semibold text-green-800 mb-3">
              Questions About Our Privacy Policy?
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              If you have any questions about this Privacy Policy or how we handle your data, 
              please do not hesitate to reach out to our team.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-green-700 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Contact Us
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
}
