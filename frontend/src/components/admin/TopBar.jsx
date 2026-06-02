import { useAuth } from '../../hooks/useAuth';

export default function TopBar() {
  const { admin, logout } = useAuth();

  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
      <div className="flex items-center space-x-4">
        <span className="text-sm text-gray-600">{admin?.name || 'Admin'}</span>
        <button onClick={logout} className="text-sm text-red-600 hover:text-red-800">
          Logout
        </button>
      </div>
    </header>
  );
}
