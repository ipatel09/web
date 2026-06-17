import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import Spinner from '../components/ui/Spinner';
import { authRoutes, adminRoutes } from './admin';

const HomePage = lazy(() => import('../pages/public/HomePage'));
const AboutPage = lazy(() => import('../pages/public/AboutPage'));
const ResourcesPage = lazy(() => import('../pages/public/ResourcesPage'));
const ProductsPage = lazy(() => import('../pages/public/ProductsPage'));
const ProductDetailPage = lazy(() => import('../pages/public/ProductDetailPage'));
const ContactPage = lazy(() => import('../pages/public/ContactPage'));
const PrivacyPolicyPage = lazy(() => import('../pages/public/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('../pages/public/TermsPage'));
const NotFoundPage = lazy(() => import('../pages/public/NotFoundPage'));

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <Spinner />
  </div>
);

export const publicRoutes = {
  element: <PublicLayout />,
  children: [
    { path: '/', element: <Suspense fallback={<PageLoader />}><HomePage /></Suspense> },
    { path: '/about', element: <Suspense fallback={<PageLoader />}><AboutPage /></Suspense> },
    { path: '/resources', element: <Suspense fallback={<PageLoader />}><ResourcesPage /></Suspense> },
    { path: '/products', element: <Suspense fallback={<PageLoader />}><ProductsPage /></Suspense> },
    { path: '/products/:slug', element: <Suspense fallback={<PageLoader />}><ProductDetailPage /></Suspense> },
    { path: '/contact', element: <Suspense fallback={<PageLoader />}><ContactPage /></Suspense> },
    { path: '/privacy-policy', element: <Suspense fallback={<PageLoader />}><PrivacyPolicyPage /></Suspense> },
    { path: '/terms', element: <Suspense fallback={<PageLoader />}><TermsPage /></Suspense> },
    { path: '*', element: <Suspense fallback={<PageLoader />}><NotFoundPage /></Suspense> },
  ],
};

const router = createBrowserRouter([publicRoutes, authRoutes, adminRoutes]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
