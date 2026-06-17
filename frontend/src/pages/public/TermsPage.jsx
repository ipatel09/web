import { Link } from 'react-router-dom';
import Breadcrumbs from '../../components/shared/Breadcrumbs';
import SEOHead from '../../components/shared/SEOHead';
import Card from '../../components/ui/Card';
import { usePageTitle } from '../../hooks/usePageTitle';

// ─── Terms & Conditions Sections ─────────────────────────────
// Structured for future migration to SiteSettings API:
// Replace this constant with settings?.termsSections
// fetched from GET /settings/legal or similar endpoint.

const TERMS_SECTIONS = [
  {
    id: 'acceptance-of-terms',
    title: '1. Acceptance of Terms',
    content: [
      'By accessing and using this website, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, you should not use our website or services. These terms apply to all visitors, users, and customers of our platform.',
      'We reserve the right to update or modify these terms at any time without prior notice. Your continued use of the website following any changes constitutes acceptance of the updated terms. We encourage you to review this page periodically.',
      'This website is intended for business-to-business (B2B) transactions and is not directed at consumers for personal use. By using this website, you represent that you are acting on behalf of a business entity.',
    ],
  },
  {
    id: 'products-information',
    title: '2. Products Information',
    content: [
      'We make every effort to ensure that product descriptions, specifications, and images on our website are accurate and up to date. However, product specifications, appearance, and availability may vary due to seasonal factors, crop variations, and processing methods.',
      'All product information, including but not limited to moisture content, purity levels, particle size, and packaging details, is provided as general guidance. Final specifications for each shipment are confirmed in the quotation and sales contract.',
      'We reserve the right to discontinue or modify any product at any time without prior notice. Product images are for illustrative purposes and may not accurately represent the actual product.',
    ],
  },
  {
    id: 'pricing-quotations',
    title: '3. Pricing & Quotations',
    content: [
      'All prices provided in quotations are valid for the period stated in the quotation document, typically 15 days from the date of issue, unless otherwise specified. Prices are subject to change based on market fluctuations, currency exchange rates, and raw material availability.',
      'Quotations are provided based on the information supplied by the buyer regarding quantity, specifications, packaging, and destination. Any changes to these requirements may result in revised pricing.',
      'All prices are quoted on a FOB (Free On Board), CIF (Cost, Insurance & Freight), or CFR (Cost & Freight) basis as specified in the quotation. Incoterms used are in accordance with the latest ICC Incoterms rules.',
      'Prices do not include import duties, taxes, customs clearance, or any other charges applicable in the buyer\'s country unless explicitly stated in the quotation.',
    ],
  },
  {
    id: 'export-orders',
    title: '4. Export Orders',
    content: [
      'All orders are subject to acceptance by our company and are confirmed only upon issuance of a formal Sales Contract or Proforma Invoice. We reserve the right to decline any order at our discretion.',
      'The buyer is responsible for providing accurate and complete information required for export documentation, including but not limited to shipping details, customs classification, and regulatory requirements of the destination country.',
      'Minimum order quantities may apply and will be communicated during the quotation process. Orders are processed in accordance with our standard lead times, which are confirmed at the time of order acceptance.',
      'Any special requirements, certifications, or documentation requested by the buyer must be specified at the time of inquiry and may incur additional charges.',
    ],
  },
  {
    id: 'shipping-delivery',
    title: '5. Shipping & Delivery',
    content: [
      'Delivery dates provided are estimates based on production schedules and shipping lead times. We make reasonable efforts to meet agreed delivery dates but shall not be liable for delays caused by circumstances beyond our control, including but not limited to port congestion, weather conditions, customs delays, or force majeure events.',
      'Risk of loss or damage to products passes to the buyer in accordance with the agreed Incoterms. We recommend that buyers obtain appropriate marine cargo insurance for all shipments.',
      'Shipping documentation, including Bill of Lading, Certificate of Origin, Phytosanitary Certificate, and any other requested documents, will be provided as per the terms of the Sales Contract.',
      'The buyer is responsible for arranging and bearing the cost of any import permits, licenses, or approvals required for the importation of goods into the destination country.',
    ],
  },
  {
    id: 'limitation-of-liability',
    title: '6. Limitation of Liability',
    content: [
      'To the maximum extent permitted by applicable law, our company shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or relating to the use of our products or services, including but not limited to loss of profits, business interruption, or loss of business opportunities.',
      'Our total liability for any claim arising from the sale of products shall not exceed the purchase price paid for the specific products giving rise to the claim.',
      'We do not warrant that the quality of any products, services, or information obtained through our website will meet your expectations, or that any errors in our website will be corrected.',
      'Buyers are encouraged to conduct their own quality assessments and laboratory testing upon receipt of goods. Any claims regarding product quality must be reported within the timeframe specified in the Sales Contract.',
    ],
  },
  {
    id: 'intellectual-property',
    title: '7. Intellectual Property',
    content: [
      'All content on this website, including text, graphics, logos, images, product descriptions, and data compilations, is the property of our company and is protected by applicable intellectual property laws. You may not reproduce, distribute, modify, or republish any content without our prior written consent.',
      'The company name, logo, and related trade names are our trademarks. You may not use these trademarks without our prior written authorization.',
      'You may view, download, and print pages from our website for your internal business purposes, provided that you do not remove any copyright or proprietary notices.',
    ],
  },
  {
    id: 'governing-law',
    title: '8. Governing Law',
    content: [
      'These Terms & Conditions shall be governed by and construed in accordance with the laws of the Netherlands, without regard to its conflict of law provisions.',
      'Any disputes arising out of or relating to these terms, or the use of our website or services, shall be resolved through good-faith negotiations between the parties. If the dispute cannot be resolved through negotiation, it shall be submitted to arbitration in accordance with the rules of the Netherlands Arbitration Institute.',
      'The United Nations Convention on Contracts for the International Sale of Goods (CISG) shall apply to all international sales transactions unless expressly excluded in the Sales Contract.',
    ],
  },
  {
    id: 'contact-information',
    title: '9. Contact Information',
    content: [
      'If you have any questions about these Terms & Conditions, please contact us through the following channels:',
      'Email: info@exportercompany.com\nPhone: +31 10 555 0199\nAddress: 123 Trade Street, Business District, Rotterdam, Netherlands',
      'We aim to respond to all inquiries within 24 business hours. For urgent matters related to existing orders, please contact your assigned account manager directly.',
    ],
  },
];

// ─── TermsPage ───────────────────────────────────────────────

export default function TermsPage() {
  usePageTitle('Terms & Conditions');
  return (
    <div>
      <SEOHead
        title="Terms & Conditions"
        description="MKG International's terms and conditions for website use and export trade relationships."
        path="/terms"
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
              { label: 'Terms & Conditions' },
            ]}
            variant="light"
          />
          <div className="mt-4 max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
              Terms &amp; Conditions
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-emerald-50/70 max-w-2xl leading-relaxed">
              Please read these terms carefully before using our website or engaging in business 
              transactions with us. These terms govern your use of our services and all export 
              trade relationships.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Terms Content */}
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
            {TERMS_SECTIONS.map((section) => (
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
          <Card className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 sm:p-8 border border-amber-100">
            <h3 className="text-lg font-semibold text-amber-800 mb-3">
              Questions About Our Terms?
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              If you have any questions about these Terms & Conditions or would like further 
              clarification, please do not hesitate to get in touch with our team.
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
