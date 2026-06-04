import { useEffect } from 'react';
import { useSiteSettings } from './useSiteSettings';

/**
 * Dynamically sets the browser tab title.
 *
 * @param {string} title - Page-specific title (left side of "|")
 * @param {string} [suffix] - Optional suffix override. Defaults to companyName
 *                            from SiteSettings, or "MKG International" fallback.
 *
 * @example
 *   usePageTitle('Products');            // "Products | MKG International"
 *   usePageTitle('Dashboard', 'Admin');  // "Dashboard | Admin"
 *   usePageTitle('MKG International', 'Exporter'); // "MKG International | Exporter"
 */
export function usePageTitle(title, suffix) {
  const { settings } = useSiteSettings();

  useEffect(() => {
    const companyName = settings?.companyName || 'MKG International';
    const fullSuffix = suffix || companyName;
    document.title = `${title} | ${fullSuffix}`;
  }, [title, suffix, settings]);
}
