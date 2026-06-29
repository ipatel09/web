import SiteSetting from '../models/SiteSetting.js';

/**
 * Get the singleton settings document.
 * If none exists, return null.
 */
const getDocument = async () => {
  return SiteSetting.findOne();
};

/**
 * Get public-safe settings fields.
 * Excludes: siteTitle, metaDescription, keywords, privacyPolicy, termsAndConditions, timestamps.
 */
export const getPublicSettings = async () => {
  const settings = await getDocument();
  if (!settings) return null;

  return {
    companyName: settings.companyName,
    address: settings.address,
    phone: settings.phone,
    email: settings.email,
    whatsapp: settings.whatsapp,
    heroTitle: settings.heroTitle,
    heroSubtitle: settings.heroSubtitle,
    heroImage: settings.heroImage,
    heroVideo: settings.heroVideo,
    footerText: settings.footerText,
    companyLogo: settings.companyLogo,
    ogImage: settings.ogImage,
    resourceCompanyProfile: settings.resourceCompanyProfile,
    resourceProductSpecifications: settings.resourceProductSpecifications,
    resourcePackagingInformation: settings.resourcePackagingInformation,
    resourceSampleCoa: settings.resourceSampleCoa,
    resourceQualityGuide: settings.resourceQualityGuide,
    resourceExportGuide: settings.resourceExportGuide,
  };
};

/**
 * Get legal content (privacy policy & terms).
 */
export const getLegalSettings = async () => {
  const settings = await getDocument();
  if (!settings) {
    return { privacyPolicy: '', termsAndConditions: '' };
  }

  return {
    privacyPolicy: settings.privacyPolicy,
    termsAndConditions: settings.termsAndConditions,
  };
};

/**
 * Get the full settings document (admin only).
 */
export const getAdminSettings = async () => {
  return getDocument();
};

/**
 * Update settings using singleton pattern.
 * Creates the document if it doesn't exist, updates it if it does.
 */
export const updateSettings = async (data) => {
  const existing = await getDocument();

  if (existing) {
    Object.assign(existing, data);
    return existing.save();
  }

  return SiteSetting.create(data);
};
