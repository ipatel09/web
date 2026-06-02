import { useEffect } from 'react';

export default function SEOHead({ title, description }) {
  useEffect(() => {
    document.title = title || 'Exporter Website';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = description || '';
  }, [title, description]);

  return null;
}
