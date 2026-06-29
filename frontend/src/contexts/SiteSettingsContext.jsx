import { createContext, useState, useEffect } from 'react';
import { settingsService } from '../services/settings.service';

const MOCK_SETTINGS = {
  companyName: 'MKG International Inc.',
  address: 'Mahuva, Gujarat, India',
  phone: '+91 9427748736',
  email: 'info@mkginternationalinc.com',
  whatsapp: '+919427748736',
  heroTitle: 'Premium Agricultural Exports Worldwide',
  heroSubtitle: 'Supplying premium dehydrated onion and garlic products to global markets.',
  heroImage: '',
  siteTitle: 'MKG International Inc. — Premium Agricultural Exports',
  metaDescription: 'Premium exporter of dehydrated onion and garlic products.',
  keywords: 'dehydrated onion, dehydrated garlic, spice export, agricultural products',
  footerText: '© 2026 MKG International Inc. All rights reserved.',
};

export const SiteSettingsContext = createContext(null);

export function SiteSettingsProvider({ children }) {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const fetchSettings = async () => {
      try {
        const data = await settingsService.getPublic();
        if (!cancelled) {
          setSettings(data);
        }
      } catch {
        // Backend unavailable — use local mock settings
        if (!cancelled) {
          setSettings(MOCK_SETTINGS);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchSettings();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <SiteSettingsContext.Provider value={{ settings, loading, setSettings }}>
      {children}
    </SiteSettingsContext.Provider>
  );
}
