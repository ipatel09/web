import { Link } from 'react-router-dom';
import SEOHead from '../../components/shared/SEOHead';
import { usePageTitle } from '../../hooks/usePageTitle';

export default function NotFoundPage() {
  usePageTitle('404');
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <SEOHead
        title="404 — Page Not Found"
        description="The page you are looking for does not exist or has been moved. Return to MKG International's homepage."
        path="/404"
      />
      <h1 className="text-6xl font-bold text-gray-900">404</h1>
      <p className="mt-4 text-xl text-gray-600">Page not found</p>
      <p className="mt-2 text-gray-500">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block px-6 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
