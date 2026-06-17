import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider } from './contexts/AuthContext';
import { SiteSettingsProvider } from './contexts/SiteSettingsContext';
import AppRouter from './routes/public';

export default function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <SiteSettingsProvider>
          <AppRouter />
        </SiteSettingsProvider>
      </AuthProvider>
    </HelmetProvider>
  );
}
