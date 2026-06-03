import AuthLayout from '../layouts/AuthLayout';
import LoginPage from '../pages/admin/LoginPage';
import AdminLayout from '../layouts/AdminLayout';
import DashboardPage from '../pages/admin/DashboardPage';
import AdminProductsPage from '../pages/admin/AdminProductsPage';
import InquiriesPage from '../pages/admin/InquiriesPage';
import SettingsPage from '../pages/admin/SettingsPage';

export const authRoutes = {
  element: <AuthLayout />,
  children: [
    { path: '/admin/login', element: <LoginPage /> },
  ],
};

export const adminRoutes = {
  element: <AdminLayout />,
  children: [
    { path: '/admin', element: <DashboardPage /> },
    { path: '/admin/dashboard', element: <DashboardPage /> },
    { path: '/admin/products', element: <AdminProductsPage /> },
    { path: '/admin/products/new', element: <AdminProductsPage /> },
    { path: '/admin/products/:id', element: <AdminProductsPage /> },
    { path: '/admin/inquiries', element: <InquiriesPage /> },
    { path: '/admin/settings', element: <SettingsPage /> },
  ],
};
