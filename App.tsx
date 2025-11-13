
import React, { Suspense } from 'react';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { ErrorBoundary } from './components/ErrorBoundary';

const LoginPage = React.lazy(() => import('./pages/LoginPage'));
const DashboardPage = React.lazy(() => import('./pages/DashboardPage'));

const AppContent: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background font-sans">
      <Suspense fallback={<LoadingScreen />}>
        {user ? <DashboardPage /> : <LoginPage />}
      </Suspense>
    </div>
  );
};

const LoadingScreen: React.FC = () => (
  <div className="min-h-screen bg-background text-text-primary flex items-center justify-center">
    <div className="text-center">
      <div className="text-4xl font-bold text-primary mb-4">SmartAttend</div>
      <p className="text-text-secondary">Loading...</p>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ErrorBoundary>
  );
};

export default App;
