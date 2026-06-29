import FileUploadField from './FileUploadField';

// ─── Helpers ────────────────────────────────────────────────

function Section({ title, description, children }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-gray-900">{title}</h3>
        {description && (
          <p className="text-sm text-gray-500 mt-0.5">{description}</p>
        )}
      </div>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );
}

function Field({ label, name, type = 'text', value, onChange, error, placeholder, disabled, as }) {
  const id = `field-${name}`;
  const sharedClasses =
    'w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-700 disabled:opacity-50 disabled:cursor-not-allowed';

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          rows={4}
          className={`${sharedClasses} resize-y`}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={sharedClasses}
        />
      )}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

// ─── Component ──────────────────────────────────────────────

export default function SettingsForm({ settings, onSubmit, loading }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onSubmit({ ...settings, [name]: value }, true); // true = draft update (no save)
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(settings, false); // false = final save
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Company Information */}
      <Section title="Company Information" description="Basic contact details for your business.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="Company Name *"
            name="companyName"
            value={settings?.companyName || ''}
            onChange={handleChange}
            placeholder="Your company name"
            disabled={loading}
          />
          <Field
            label="Email"
            name="email"
            type="email"
            value={settings?.email || ''}
            onChange={handleChange}
            placeholder="info@example.com"
            disabled={loading}
          />
        </div>
        <Field
          label="Address"
          name="address"
          value={settings?.address || ''}
          onChange={handleChange}
          placeholder="Mahuva, Gujarat, India"
          disabled={loading}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="Phone"
            name="phone"
            value={settings?.phone || ''}
            onChange={handleChange}
            placeholder="+91 1234567890"
            disabled={loading}
          />
          <Field
            label="WhatsApp"
            name="whatsapp"
            value={settings?.whatsapp || ''}
            onChange={handleChange}
            placeholder="+91 1234567890"
            disabled={loading}
          />
        </div>
      </Section>

      {/* Hero Section */}
      <Section title="Hero Section" description="Content displayed on the homepage hero banner.">
        <Field
          label="Hero Title"
          name="heroTitle"
          value={settings?.heroTitle || ''}
          onChange={handleChange}
          placeholder="Premium Agricultural Exports Worldwide"
          disabled={loading}
        />
        <Field
          label="Hero Subtitle"
          name="heroSubtitle"
          as="textarea"
          value={settings?.heroSubtitle || ''}
          onChange={handleChange}
          placeholder="Supplying dehydrated vegetables to global markets."
          disabled={loading}
        />
        <FileUploadField
          label="Hero Background Image"
          value={settings?.heroImage || ''}
          onChange={(url) => handleChange({ target: { name: 'heroImage', value: url } })}
          accept="image/*"
          uploadHint="image"
          maxSizeMB={5}
          disabled={loading}
        />
        <FileUploadField
          label="Hero Background Video (MP4/WebM)"
          value={settings?.heroVideo || ''}
          onChange={(url) => handleChange({ target: { name: 'heroVideo', value: url } })}
          accept="video/mp4,video/webm"
          uploadHint="video"
          maxSizeMB={50}
          disabled={loading}
        />
      </Section>

      {/* SEO */}
      <Section title="SEO" description="Search engine optimization metadata.">
        <Field
          label="Site Title"
          name="siteTitle"
          value={settings?.siteTitle || ''}
          onChange={handleChange}
          placeholder="MKG International Inc. — Premium Agricultural Exports"
          disabled={loading}
        />
        <Field
          label="Meta Description"
          name="metaDescription"
          as="textarea"
          value={settings?.metaDescription || ''}
          onChange={handleChange}
          placeholder="Premium exporter of dehydrated onions, garlic and vegetables."
          disabled={loading}
        />
        <Field
          label="Keywords"
          name="keywords"
          value={settings?.keywords || ''}
          onChange={handleChange}
          placeholder="dehydrated onion, dehydrated garlic, dehydrated vegetables, agricultural products"
          disabled={loading}
        />
      </Section>

      {/* Media */}
      <Section title="Media" description="Company logos and social sharing images.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FileUploadField
            label="Company Logo"
            value={settings?.companyLogo || ''}
            onChange={(url) => handleChange({ target: { name: 'companyLogo', value: url } })}
            accept="image/*"
            uploadHint="image"
            maxSizeMB={5}
            disabled={loading}
          />
          <FileUploadField
            label="Footer Logo"
            value={settings?.footerLogo || ''}
            onChange={(url) => handleChange({ target: { name: 'footerLogo', value: url } })}
            accept="image/*"
            uploadHint="image"
            maxSizeMB={5}
            disabled={loading}
          />
        </div>
        <FileUploadField
          label="OG Image (1200×630 for social sharing)"
          value={settings?.ogImage || ''}
          onChange={(url) => handleChange({ target: { name: 'ogImage', value: url } })}
          accept="image/*"
          uploadHint="image"
          maxSizeMB={5}
          disabled={loading}
        />
      </Section>

      {/* Footer */}
      <Section title="Footer" description="Text displayed in the site footer.">
        <Field
          label="Footer Text"
          name="footerText"
          as="textarea"
          value={settings?.footerText || ''}
          onChange={handleChange}
          placeholder="© 2026 MKG International Inc. All rights reserved."
          disabled={loading}
        />
      </Section>

      {/* Legal */}
      <Section title="Legal" description="Legal documents displayed on your website.">
        <Field
          label="Privacy Policy"
          name="privacyPolicy"
          as="textarea"
          value={settings?.privacyPolicy || ''}
          onChange={handleChange}
          placeholder="Paste or write your privacy policy content here..."
          disabled={loading}
          rows={6}
        />
        <Field
          label="Terms &amp; Conditions"
          name="termsAndConditions"
          as="textarea"
          value={settings?.termsAndConditions || ''}
          onChange={handleChange}
          placeholder="Paste or write your terms and conditions content here..."
          disabled={loading}
          rows={6}
        />
      </Section>

      {/* Submit */}
      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2.5 bg-green-700 text-white text-sm font-medium rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}
