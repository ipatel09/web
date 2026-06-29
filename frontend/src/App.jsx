import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider } from './contexts/AuthContext';
import { SiteSettingsProvider } from './contexts/SiteSettingsContext';
import ErrorBoundary from './components/shared/ErrorBoundary';
import AppRouter from './routes/public';

export default function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <SiteSettingsProvider>
          <ErrorBoundary>
            <AppRouter />
          </ErrorBoundary>
        </SiteSettingsProvider>
      </AuthProvider>
    </HelmetProvider>
  );
}
