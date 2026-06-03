import { createContext, useState, useEffect } from 'react';
import { settingsService } from '../services/settings.service';

const MOCK_SETTINGS = {
  companyName: 'Exporter Company',
  address: '123 Trade Street, Business District',
  phone: '+91 9999999999',
  email: 'info@example.com',
  whatsapp: '+919999999999',
  heroTitle: 'Premium Agricultural Exports Worldwide',
  heroSubtitle: 'Supplying dehydrated vegetables, spices, seeds and herbs to global markets.',
  heroImage: '',
  siteTitle: 'Exporter Company — Premium Agricultural Exports',
  metaDescription: 'Premium exporter of dehydrated onions, garlic, spices, seeds and herbs.',
  keywords: 'dehydrated onion, dehydrated garlic, spice export, agricultural products',
  footerText: '© 2026 Exporter Company. All rights reserved.',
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
