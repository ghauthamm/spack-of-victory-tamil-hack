import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { 
  Video, 
  FileText, 
  AlertCircle, 
  BookOpen, 
  MapPin, 
  Shield,
  Heart,
  Users
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const { user } = useAuth();

  const features = [
    {
      icon: <Video className="text-primary" size={48} />,
      title: t('onlineConsultation'),
      description: 'Connect with qualified doctors through video calls from the comfort of your home.',
      action: () => onNavigate('patient-portal')
    },
    {
      icon: <FileText className="text-success" size={48} />,
      title: t('digitalRecords'),
      description: 'Keep track of your medical history and prescriptions digitally.',
      action: () => onNavigate('patient-portal')
    },
    {
      icon: <AlertCircle className="text-danger" size={48} />,
      title: t('emergencyServices'),
      description: 'Quick access to emergency services and nearby hospitals.',
      action: () => onNavigate('emergency')
    },
    {
      icon: <BookOpen className="text-info" size={48} />,
      title: t('healthEducation'),
      description: 'Learn about health awareness in your local language.',
      action: () => onNavigate('health-awareness')
    }
  ];

  const stats = [
    { icon: <Users size={32} />, count: '1000+', label: 'Registered Users' },
    { icon: <Heart size={32} />, count: '500+', label: 'Consultations Completed' },
    { icon: <MapPin size={32} />, count: '50+', label: 'Partner Hospitals' },
    { icon: <Shield size={32} />, count: '24/7', label: 'Emergency Support' }
  ];

  return (
    <div className="min-vh-100">
      {/* Hero Section */}
      <section className="bg-primary text-white py-5">
        <Container>
          <Row className="align-items-center min-vh-50">
            <Col lg={6}>
              <h1 className="display-4 fw-bold mb-4">
                {t('welcomeTitle')}
              </h1>
              <p className="lead mb-4">
                {t('welcomeSubtitle')}
              </p>
              <div className="d-flex gap-3">
                {user ? (
                  <Button 
                    variant="light" 
                    size="lg"
                    onClick={() => onNavigate('patient-portal')}
                  >
                    Go to Portal
                  </Button>
                ) : (
                  <>
                    <Button 
                      variant="light" 
                      size="lg"
                      onClick={() => onNavigate('register')}
                    >
                      {t('getStarted')}
                    </Button>
                    <Button 
                      variant="outline-light" 
                      size="lg"
                      onClick={() => onNavigate('health-awareness')}
                    >
                      {t('learnMore')}
                    </Button>
                  </>
                )}
              </div>
            </Col>
            <Col lg={6}>
              <div className="text-center">
                <img 
                  src="https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Healthcare" 
                  className="img-fluid rounded shadow-lg"
                  style={{ maxHeight: '400px' }}
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <Container>
          <Row>
            <Col lg={12} className="text-center mb-5">
              <h2 className="display-5 fw-bold mb-3">Our Services</h2>
              <p className="lead text-muted">
                Comprehensive healthcare services designed for rural communities
              </p>
            </Col>
          </Row>
          <Row className="g-4">
            {features.map((feature, index) => (
              <Col lg={3} md={6} key={index}>
                <Card 
                  className="h-100 shadow-sm border-0 hover-card"
                  style={{ cursor: 'pointer' }}
                  onClick={feature.action}
                >
                  <Card.Body className="text-center p-4">
                    <div className="mb-3">
                      {feature.icon}
                    </div>
                    <Card.Title className="h5 mb-3">
                      {feature.title}
                    </Card.Title>
                    <Card.Text className="text-muted">
                      {feature.description}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Stats Section */}
      <section className="bg-light py-5">
        <Container>
          <Row>
            {stats.map((stat, index) => (
              <Col lg={3} md={6} key={index} className="text-center mb-4">
                <div className="text-primary mb-2">
                  {stat.icon}
                </div>
                <h3 className="fw-bold text-primary">{stat.count}</h3>
                <p className="text-muted">{stat.label}</p>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Emergency Banner */}
      <section className="bg-danger text-white py-4">
        <Container>
          <Row className="align-items-center">
            <Col lg={8}>
              <h4 className="mb-0">
                <AlertCircle className="me-2" size={24} />
                Medical Emergency? Get immediate help!
              </h4>
            </Col>
            <Col lg={4} className="text-end">
              <Button 
                variant="light" 
                size="lg"
                onClick={() => onNavigate('emergency')}
              >
                Emergency Services
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};