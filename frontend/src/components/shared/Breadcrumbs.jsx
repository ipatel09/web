import { Link } from 'react-router-dom';

export default function Breadcrumbs({ items, variant = 'default' }) {
  const textColor = variant === 'light' ? 'text-white/60' : 'text-gray-500';
  const linkHover = variant === 'light' ? 'hover:text-white' : 'hover:text-blue-600';

  return (
    <nav className="flex mb-4">
      {items?.map((item, i) => (
        <span key={i} className={`text-sm ${textColor}`}>
          {i > 0 && <span className="mx-2">/</span>}
          {item.href ? (
            <Link to={item.href} className={`transition-colors ${linkHover}`}>{item.label}</Link>
          ) : (
            item.label
          )}
        </span>
      ))}
    </nav>
  );
}
