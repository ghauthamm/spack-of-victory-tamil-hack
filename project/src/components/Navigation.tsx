import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Sun, Moon, Globe, User, LogOut } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { logoutUser } from '../services/authService';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentPage, onNavigate }) => {
  const { isDark, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();
  const { user, userProfile } = useAuth();

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <Navbar 
      expand="lg" 
      className={`shadow-sm ${isDark ? 'navbar-dark bg-dark' : 'navbar-light bg-light'}`}
    >
      <Container>
        <Navbar.Brand 
          href="#" 
          onClick={() => onNavigate('home')}
          className="fw-bold text-primary"
        >
          🏥 {t('welcomeTitle')}
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link 
              href="#" 
              onClick={() => onNavigate('home')}
              className={currentPage === 'home' ? 'active' : ''}
            >
              {t('home')}
            </Nav.Link>
            
            {user && (
              <>
                <Nav.Link 
                  href="#" 
                  onClick={() => onNavigate('patient-portal')}
                  className={currentPage === 'patient-portal' ? 'active' : ''}
                >
                  {t('patientPortal')}
                </Nav.Link>
                
                {userProfile?.role === 'doctor' && (
                  <Nav.Link 
                    href="#" 
                    onClick={() => onNavigate('doctor-portal')}
                    className={currentPage === 'doctor-portal' ? 'active' : ''}
                  >
                    {t('doctorPortal')}
                  </Nav.Link>
                )}
              </>
            )}
            
            <Nav.Link 
              href="#" 
              onClick={() => onNavigate('find-hospitals')}
              className={currentPage === 'find-hospitals' ? 'active' : ''}
            >
              {t('findHospitals')}
            </Nav.Link>
            
            <Nav.Link 
              href="#" 
              onClick={() => onNavigate('health-awareness')}
              className={currentPage === 'health-awareness' ? 'active' : ''}
            >
              {t('healthAwareness')}
            </Nav.Link>
            
            <Nav.Link 
              href="#" 
              onClick={() => onNavigate('emergency')}
              className={`${currentPage === 'emergency' ? 'active' : ''} text-danger fw-bold`}
            >
              🚨 {t('emergency')}
            </Nav.Link>
          </Nav>
          
          <Nav className="align-items-center">
            <Button
              variant="outline-secondary"
              size="sm"
              onClick={toggleTheme}
              className="me-2"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </Button>
            
            <Button
              variant="outline-primary"
              size="sm"
              onClick={toggleLanguage}
              className="me-3"
            >
              <Globe size={16} className="me-1" />
              {language === 'en' ? 'தமிழ்' : 'ENG'}
            </Button>
            
            {user ? (
              <div className="d-flex align-items-center">
                <span className="me-2">
                  <User size={16} className="me-1" />
                  {userProfile?.name}
                </span>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={handleLogout}
                >
                  <LogOut size={16} />
                </Button>
              </div>
            ) : (
              <div>
                <Button
                  variant="outline-primary"
                  size="sm"
                  className="me-2"
                  onClick={() => onNavigate('login')}
                >
                  {t('login')}
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => onNavigate('register')}
                >
                  {t('register')}
                </Button>
              </div>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};