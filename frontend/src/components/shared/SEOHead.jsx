import { Helmet } from 'react-helmet-async';

const SITE_URL = 'https://mkginternationalinc.com';
const DEFAULT_TITLE = 'MKG International Inc. | Premium Dehydrated Onion & Garlic Exporter';
const DEFAULT_DESC = 'Reliable export partner from India supplying dehydrated onion and garlic products worldwide. HACCP & ISO 22000 certified.';
// TODO: Replace og-image.jpg with a real branded 1200×630 image before deployment.
const DEFAULT_OG_IMAGE = '/og-image.jpg';

/**
 * SEOHead — Renders <Helmet> with full meta tags for each page.
 *
 * Features:
 * - title + meta description
 * - Open Graph (og:) tags
 * - Twitter Card (summary_large_image)
 * - canonical URL
 * - optional JSON-LD schema injection via `jsonLd` prop
 *
 * @param {Object} props
 * @param {string}  [props.title]       — Page-specific title (appended after " | MKG International")
 * @param {string}  [props.description] — Meta description
 * @param {string}  [props.path]        — Path for canonical URL (e.g., "/products")
 * @param {string}  [props.image]       — OG image path (default /og-image.jpg)
 * @param {Object[]}[props.jsonLd]      — Array of JSON-LD schema objects (will be serialised)
 */
export default function SEOHead({
  title,
  description = DEFAULT_DESC,
  path = '',
  image = DEFAULT_OG_IMAGE,
  jsonLd,
}) {
  const fullTitle = title ? `${title} | MKG International` : DEFAULT_TITLE;
  const canonical = `${SITE_URL}${path}`;
  const ogImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  return (
    <Helmet>
      {/* Title */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />

      {/* Canonical */}
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="MKG International Inc." />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* JSON-LD */}
      {jsonLd && jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
