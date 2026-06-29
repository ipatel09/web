import mongoose from 'mongoose';

const siteSettingSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      default: '',
      trim: true,
    },
    address: {
      type: String,
      default: '',
      trim: true,
    },
    phone: {
      type: String,
      default: '',
      trim: true,
    },
    email: {
      type: String,
      default: '',
      trim: true,
      lowercase: true,
    },
    whatsapp: {
      type: String,
      default: '',
      trim: true,
    },
    heroTitle: {
      type: String,
      default: '',
      trim: true,
    },
    heroSubtitle: {
      type: String,
      default: '',
      trim: true,
    },
    heroImage: {
      type: String,
      default: '',
      trim: true,
    },
    heroVideo: {
      type: String,
      default: '',
      trim: true,
    },
    companyLogo: {
      type: String,
      default: '',
      trim: true,
    },
    ogImage: {
      type: String,
      default: '',
      trim: true,
    },
    footerLogo: {
      type: String,
      default: '',
      trim: true,
    },
    // Resource PDF URLs (uploaded via admin Resources Manager)
    resourceCompanyProfile: { type: String, default: '', trim: true },
    resourceProductSpecifications: { type: String, default: '', trim: true },
    resourcePackagingInformation: { type: String, default: '', trim: true },
    resourceSampleCoa: { type: String, default: '', trim: true },
    resourceQualityGuide: { type: String, default: '', trim: true },
    resourceExportGuide: { type: String, default: '', trim: true },
    siteTitle: {
      type: String,
      default: '',
      trim: true,
    },
    metaDescription: {
      type: String,
      default: '',
      trim: true,
    },
    keywords: {
      type: String,
      default: '',
      trim: true,
    },
    footerText: {
      type: String,
      default: '',
      trim: true,
    },
    privacyPolicy: {
      type: String,
      default: '',
    },
    termsAndConditions: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('SiteSetting', siteSettingSchema);
