// Generate a URL-friendly slug from a string
export function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

// Format a date string for display
export function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// Generate a modern WhatsApp send URL
// Uses /send/ format to avoid redirect loops on desktop
// https://api.whatsapp.com/send/?phone=<PHONE>&text=<MSG>&type=phone_number&app_absent=0
export function generateWhatsAppUrl(phone, message = '') {
  const cleanPhone = phone.replace(/\D/g, '');
  const base = `https://api.whatsapp.com/send/?phone=${cleanPhone}&type=phone_number&app_absent=0`;
  if (message) {
    return `${base}&text=${encodeURIComponent(message)}`;
  }
  return base;
}
