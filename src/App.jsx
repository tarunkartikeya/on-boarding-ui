import { OnboardingProvider } from './contexts/OnboardingContext';
import './components/styles/Onboarding.css';
import Welcome from './components/Onboarding/pages/Welcome';
import RoleSelection from './components/Onboarding/pages/RoleSelection';
import AdminLogin from './components/Onboarding/pages/AdminLogin';
import AdminDashboard from './components/Onboarding/pages/AdminDashboard';
import Step1 from './components/Onboarding/pages/Step1';
import Step2 from './components/Onboarding/pages/Step2';
import Step3 from './components/Onboarding/pages/Step3';
import Success from './components/Onboarding/pages/Success';
import { useOnboarding } from './contexts/OnboardingContext';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';

function AppContent() {
  const { saveUser, handleAdminLogout } = useOnboarding();
  const navigate = useNavigate();

  const handleGoToRoleSelection = () => navigate('/roles');
  const handleGoToUserFlow = () => navigate('/step-1');
  const handleGoToAdminLogin = () => navigate('/admin/login');
  const handleGoToAdminDashboard = () => navigate('/admin/dashboard');
  const handleGoToStep2 = () => navigate('/step-2');
  const handleGoToStep3 = () => navigate('/step-3');
  const handleGoToSuccess = () => navigate('/success');
  const handleGoBack = (path) => navigate(path);
  const handleLogout = () => {
    handleAdminLogout();
    navigate('/');
  };
  const handleRestartFlow = () => {
    navigate('/');
  };
  const handleSubmit = () => {
    saveUser();
    handleGoToSuccess();
  };

  return (
    <Routes>
      <Route path="/" element={<Welcome onBegin={handleGoToRoleSelection} />} />
      <Route
        path="/roles"
        element={(
          <RoleSelection
            onUserSelected={handleGoToUserFlow}
            onAdminSelected={handleGoToAdminLogin}
          />
        )}
      />
      <Route
        path="/admin/login"
        element={(
          <AdminLogin
            onLoginSuccess={handleGoToAdminDashboard}
            onBack={() => handleGoBack('/roles')}
          />
        )}
      />
      <Route
        path="/admin/dashboard"
        element={<AdminDashboard onLogout={handleLogout} />}
      />
      <Route
        path="/step-1"
        element={(
          <Step1
            onNext={handleGoToStep2}
            onBack={() => handleGoBack('/roles')}
          />
        )}
      />
      <Route
        path="/step-2"
        element={(
          <Step2
            onNext={handleGoToStep3}
            onBack={() => handleGoBack('/step-1')}
          />
        )}
      />
      <Route
        path="/step-3"
        element={(
          <Step3
            onSubmit={handleSubmit}
            onBack={() => handleGoBack('/step-2')}
          />
        )}
      />
      <Route
        path="/success"
        element={<Success onRestart={handleRestartFlow} />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <OnboardingProvider>
      <AppContent />
    </OnboardingProvider>
  );
}
