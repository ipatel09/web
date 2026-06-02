import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/admin/dashboard', label: 'Dashboard' },
  { path: '/admin/products', label: 'Products' },
  { path: '/admin/inquiries', label: 'Inquiries' },
  { path: '/admin/settings', label: 'Settings' },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen">
      <div className="p-4">
        <h2 className="text-xl font-bold">Admin</h2>
      </div>
      <nav className="mt-4">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`block px-4 py-3 text-sm hover:bg-gray-700 ${
              location.pathname.startsWith(item.path) ? 'bg-gray-700' : ''
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
