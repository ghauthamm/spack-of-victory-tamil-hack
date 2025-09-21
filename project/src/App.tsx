import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { LoginForm } from './components/auth/LoginForm';
import { RegisterForm } from './components/auth/RegisterForm';
import { PatientPortal } from './components/PatientPortal';
import { DoctorPortal } from './components/DoctorPortal';
import { FindHospitals } from './components/FindHospitals';
import { HealthAwareness } from './components/HealthAwareness';
import { Emergency } from './components/Emergency';

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted">Loading healthcare platform...</p>
        </div>
      </div>
    );
  }

  const renderPage = () => {
    // Redirect to login if trying to access protected pages without auth
    if (!user && ['patient-portal', 'doctor-portal'].includes(currentPage)) {
      return <LoginForm onNavigate={setCurrentPage} />;
    }

    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'login':
        return <LoginForm onNavigate={setCurrentPage} />;
      case 'register':
        return <RegisterForm onNavigate={setCurrentPage} />;
      case 'patient-portal':
        return <PatientPortal />;
      case 'doctor-portal':
        return <DoctorPortal />;
      case 'find-hospitals':
        return <FindHospitals />;
      case 'health-awareness':
        return <HealthAwareness />;
      case 'emergency':
        return <Emergency />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-vh-100">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;