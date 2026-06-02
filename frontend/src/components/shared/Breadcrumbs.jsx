import { Link } from 'react-router-dom';

export default function Breadcrumbs({ items }) {
  return (
    <nav className="flex mb-4">
      {items?.map((item, i) => (
        <span key={i} className="text-sm text-gray-500">
          {i > 0 && <span className="mx-2">/</span>}
          {item.href ? <Link to={item.href} className="hover:text-blue-600">{item.label}</Link> : item.label}
        </span>
      ))}
    </nav>
  );
}
