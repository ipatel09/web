import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import HomePage from '../pages/public/HomePage';
import AboutPage from '../pages/public/AboutPage';
import ProductsPage from '../pages/public/ProductsPage';
import ProductDetailPage from '../pages/public/ProductDetailPage';
import ContactPage from '../pages/public/ContactPage';
import PrivacyPolicyPage from '../pages/public/PrivacyPolicyPage';
import TermsPage from '../pages/public/TermsPage';
import NotFoundPage from '../pages/public/NotFoundPage';
import { authRoutes, adminRoutes } from './admin';

export const publicRoutes = {
  element: <PublicLayout />,
  children: [
    { path: '/', element: <HomePage /> },
    { path: '/about', element: <AboutPage /> },
    { path: '/products', element: <ProductsPage /> },
    { path: '/products/:slug', element: <ProductDetailPage /> },
    { path: '/contact', element: <ContactPage /> },
    { path: '/privacy-policy', element: <PrivacyPolicyPage /> },
    { path: '/terms', element: <TermsPage /> },
    { path: '*', element: <NotFoundPage /> },
  ],
};

const router = createBrowserRouter([publicRoutes, authRoutes, adminRoutes]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
