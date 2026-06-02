import { AuthProvider } from './contexts/AuthContext';
import { SiteSettingsProvider } from './contexts/SiteSettingsContext';
import AppRouter from './routes/public';

export default function App() {
  return (
    <AuthProvider>
      <SiteSettingsProvider>
        <AppRouter />
      </SiteSettingsProvider>
    </AuthProvider>
  );
}
