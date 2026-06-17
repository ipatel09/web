import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/shared/Navbar';
import Footer from '../components/shared/Footer';
import FloatingCTA from '../components/shared/FloatingCta';
import ScrollToTop from '../components/shared/ScrollToTop';
import SEOHead from '../components/shared/SEOHead';

// ─── Organization Schema (global) ─────────────────────────────

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'MKG International',
  url: 'https://mkginternationalinc.com',
  logo: 'https://mkginternationalinc.com/og-image.jpg',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mahuva',
    addressRegion: 'Gujarat',
    addressCountry: 'India',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-9427748736',
    contactType: 'sales',
    email: 'info@mkginternationalinc.com',
  },
  sameAs: [
    'https://www.linkedin.com/company/mkginternationalinc',
    'https://mkginternationalinc.com',
  ],
};

export default function PublicLayout() {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <SEOHead
        title=""
        path={pathname}
        jsonLd={[organizationSchema]}
      />
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <FloatingCTA />
      <Footer />
    </div>
  );
}
