import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert, Modal } from 'react-bootstrap';
import { 
  Phone, 
  MapPin, 
  Ambulance, 
  Heart, 
  AlertTriangle,
  Clock,
  Navigation,
  Shield
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface EmergencyContact {
  id: string;
  name: {
    en: string;
    ta: string;
  };
  number: string;
  type: 'ambulance' | 'police' | 'fire' | 'hospital' | 'poison';
  available: '24/7' | 'business-hours';
}

interface NearbyHospital {
  id: string;
  name: string;
  address: string;
  phone: string;
  distance: number;
  hasEmergency: boolean;
  coordinates: { lat: number; lng: number };
}

export const Emergency: React.FC = () => {
  const { language, t } = useLanguage();
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [nearbyHospitals, setNearbyHospitals] = useState<NearbyHospital[]>([]);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [emergencyType, setEmergencyType] = useState<string | null>(null);

  const emergencyContacts: EmergencyContact[] = [
    {
      id: '1',
      name: { en: 'Emergency Ambulance', ta: 'அவசர ஆம்புலன்ஸ்' },
      number: '108',
      type: 'ambulance',
      available: '24/7'
    },
    {
      id: '2',
      name: { en: 'Free Ambulance Service', ta: 'இலவச ஆம்புலன்ஸ் சேவை' },
      number: '102',
      type: 'ambulance',
      available: '24/7'
    },
    {
      id: '3',
      name: { en: 'Police Emergency', ta: 'காவல்துறை அவசரம்' },
      number: '100',
      type: 'police',
      available: '24/7'
    },
    {
      id: '4',
      name: { en: 'Fire Emergency', ta: 'தீயணைப்பு அவசரம்' },
      number: '101',
      type: 'fire',
      available: '24/7'
    },
    {
      id: '5',
      name: { en: 'Poison Control', ta: 'விஷ கட்டுப்பாடு' },
      number: '1066',
      type: 'poison',
      available: '24/7'
    }
  ];

  const mockNearbyHospitals: NearbyHospital[] = [
    {
      id: '1',
      name: 'Government General Hospital',
      address: 'Park Town, Chennai',
      phone: '044-2567-8900',
      distance: 2.5,
      hasEmergency: true,
      coordinates: { lat: 13.0827, lng: 80.2707 }
    },
    {
      id: '2',
      name: 'Apollo Hospital',
      address: 'Greams Lane, Chennai',
      phone: '044-2829-3333',
      distance: 3.2,
      hasEmergency: true,
      coordinates: { lat: 13.0569, lng: 80.2421 }
    },
    {
      id: '3',
      name: 'Stanley Medical College Hospital',
      address: 'Old Jail Road, Chennai',
      phone: '044-2835-0721',
      distance: 4.1,
      hasEmergency: true,
      coordinates: { lat: 13.0732, lng: 80.2609 }
    }
  ];

  useEffect(() => {
    getCurrentLocation();
    setNearbyHospitals(mockNearbyHospitals);
  }, []);

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          setShowLocationModal(true);
        }
      );
    } else {
      setShowLocationModal(true);
    }
  };

  const makeEmergencyCall = (number: string) => {
    window.location.href = `tel:${number}`;
  };

  const getDirectionsToHospital = (hospital: NearbyHospital) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${hospital.coordinates.lat},${hospital.coordinates.lng}`;
    window.open(url, '_blank');
  };

  const handleEmergencyAction = (type: string) => {
    setEmergencyType(type);
    
    switch (type) {
      case 'heart-attack':
        makeEmergencyCall('108');
        break;
      case 'accident':
        makeEmergencyCall('108');
        break;
      case 'fire':
        makeEmergencyCall('101');
        break;
      case 'crime':
        makeEmergencyCall('100');
        break;
      default:
        makeEmergencyCall('108');
    }
  };

  const getEmergencyTypeIcon = (type: string) => {
    switch (type) {
      case 'ambulance': return <Ambulance className="text-danger" size={24} />;
      case 'police': return <Shield className="text-primary" size={24} />;
      case 'fire': return <AlertTriangle className="text-warning" size={24} />;
      case 'poison': return <Heart className="text-success" size={24} />;
      default: return <Phone className="text-info" size={24} />;
    }
  };

  return (
    <Container className="py-5">
      {/* Emergency Alert Banner */}
      <Row className="mb-4">
        <Col lg={12}>
          <Alert variant="danger" className="border-0 shadow-sm">
            <div className="d-flex align-items-center">
              <AlertTriangle className="me-3" size={32} />
              <div className="flex-grow-1">
                <h4 className="alert-heading mb-2">
                  {language === 'en' ? 'Emergency Services' : 'அவசர சேவைகள்'}
                </h4>
                <p className="mb-0">
                  {language === 'en' 
                    ? 'In case of medical emergency, call 108 immediately. For other emergencies, use the contacts below.'
                    : 'மருத்துவ அவசரம் ஏற்பட்டால், உடனடியாக 108 ஐ அழைக்கவும். பிற அவசரங்களுக்கு, கீழே உள்ள தொடர்புகளைப் பயன்படுத்தவும்.'
                  }
                </p>
              </div>
            </div>
          </Alert>
        </Col>
      </Row>

      {/* Quick Emergency Actions */}
      <Row className="mb-5">
        <Col lg={12}>
          <h3 className="mb-4">
            {language === 'en' ? 'Quick Emergency Actions' : 'விரைவு அவசர நடவடிக்கைகள்'}
          </h3>
        </Col>
        
        <Col lg={3} md={6} className="mb-3">
          <Card 
            className="h-100 text-center border-danger hover-card"
            style={{ cursor: 'pointer' }}
            onClick={() => handleEmergencyAction('heart-attack')}
          >
            <Card.Body>
              <Heart className="text-danger mb-3" size={48} />
              <Card.Title className="h5">
                {language === 'en' ? 'Heart Attack' : 'மாரடைப்பு'}
              </Card.Title>
              <Card.Text className="text-muted">
                {language === 'en' ? 'Call ambulance immediately' : 'உடனடியாக ஆம்புலன்ஸை அழைக்கவும்'}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={3} md={6} className="mb-3">
          <Card 
            className="h-100 text-center border-warning hover-card"
            style={{ cursor: 'pointer' }}
            onClick={() => handleEmergencyAction('accident')}
          >
            <Card.Body>
              <Ambulance className="text-warning mb-3" size={48} />
              <Card.Title className="h5">
                {language === 'en' ? 'Accident' : 'விபத்து'}
              </Card.Title>
              <Card.Text className="text-muted">
                {language === 'en' ? 'Emergency medical help' : 'அவசர மருத்துவ உதவி'}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={3} md={6} className="mb-3">
          <Card 
            className="h-100 text-center border-primary hover-card"
            style={{ cursor: 'pointer' }}
            onClick={() => handleEmergencyAction('fire')}
          >
            <Card.Body>
              <AlertTriangle className="text-primary mb-3" size={48} />
              <Card.Title className="h5">
                {language === 'en' ? 'Fire Emergency' : 'தீ அவசரம்'}
              </Card.Title>
              <Card.Text className="text-muted">
                {language === 'en' ? 'Fire department help' : 'தீயணைப்பு உதவி'}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={3} md={6} className="mb-3">
          <Card 
            className="h-100 text-center border-info hover-card"
            style={{ cursor: 'pointer' }}
            onClick={() => handleEmergencyAction('crime')}
          >
            <Card.Body>
              <Shield className="text-info mb-3" size={48} />
              <Card.Title className="h5">
                {language === 'en' ? 'Crime/Violence' : 'குற்றம்/வன்முறை'}
              </Card.Title>
              <Card.Text className="text-muted">
                {language === 'en' ? 'Police assistance' : 'காவல்துறை உதவி'}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        {/* Emergency Contacts */}
        <Col lg={6} className="mb-4">
          <Card>
            <Card.Header>
              <h4 className="mb-0">
                <Phone className="me-2" size={20} />
                {t('emergencyContacts')}
              </h4>
            </Card.Header>
            <Card.Body>
              {emergencyContacts.map((contact) => (
                <Card key={contact.id} className="mb-3 border-start border-4 border-danger">
                  <Card.Body>
                    <Row className="align-items-center">
                      <Col xs={2}>
                        {getEmergencyTypeIcon(contact.type)}
                      </Col>
                      <Col xs={6}>
                        <h6 className="mb-1">{contact.name[language]}</h6>
                        <div className="d-flex align-items-center">
                          <Clock className="me-1" size={14} />
                          <small className="text-muted">{contact.available}</small>
                        </div>
                      </Col>
                      <Col xs={4} className="text-end">
                        <Button
                          variant="danger"
                          size="lg"
                          className="fw-bold"
                          onClick={() => makeEmergencyCall(contact.number)}
                        >
                          {contact.number}
                        </Button>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              ))}
            </Card.Body>
          </Card>
        </Col>

        {/* Nearby Hospitals */}
        <Col lg={6} className="mb-4">
          <Card>
            <Card.Header>
              <h4 className="mb-0">
                <MapPin className="me-2" size={20} />
                {t('nearbyHospitals')}
              </h4>
            </Card.Header>
            <Card.Body>
              {nearbyHospitals.map((hospital) => (
                <Card key={hospital.id} className="mb-3 border-start border-4 border-primary">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div className="flex-grow-1">
                        <h6 className="mb-1">{hospital.name}</h6>
                        <p className="text-muted mb-1 small">{hospital.address}</p>
                        <div className="d-flex align-items-center mb-2">
                          <MapPin className="me-1" size={14} />
                          <small className="text-muted">{hospital.distance} km away</small>
                          {hospital.hasEmergency && (
                            <span className="badge bg-success ms-2 small">24/7 Emergency</span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="d-flex gap-2">
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => makeEmergencyCall(hospital.phone)}
                      >
                        <Phone size={14} className="me-1" />
                        Call
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => getDirectionsToHospital(hospital)}
                      >
                        <Navigation size={14} className="me-1" />
                        Directions
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              ))}
              
              {!userLocation && (
                <div className="text-center py-3">
                  <Button
                    variant="outline-primary"
                    onClick={getCurrentLocation}
                  >
                    <Navigation className="me-2" size={16} />
                    Enable Location for Nearby Hospitals
                  </Button>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* First Aid Instructions */}
      <Row className="mt-4">
        <Col lg={12}>
          <Card className="bg-light">
            <Card.Header>
              <h4 className="mb-0">
                {language === 'en' ? 'Basic First Aid Instructions' : 'அடிப்படை முதலுதவி வழிமுறைகள்'}
              </h4>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={4}>
                  <div className="text-center mb-3">
                    <Heart className="text-danger mb-2" size={32} />
                    <h6>{language === 'en' ? 'Heart Attack' : 'மாரடைப்பு'}</h6>
                    <ul className="text-start small">
                      <li>{language === 'en' ? 'Call 108 immediately' : 'உடனடியாக 108 அழைக்கவும்'}</li>
                      <li>{language === 'en' ? 'Keep patient calm' : 'நோயாளியை அமைதியாக வைக்கவும்'}</li>
                      <li>{language === 'en' ? 'Loosen tight clothing' : 'இறுக்கமான ஆடைகளை தளர்த்தவும்'}</li>
                    </ul>
                  </div>
                </Col>
                
                <Col md={4}>
                  <div className="text-center mb-3">
                    <AlertTriangle className="text-warning mb-2" size={32} />
                    <h6>{language === 'en' ? 'Bleeding' : 'இரத்தப்போக்கு'}</h6>
                    <ul className="text-start small">
                      <li>{language === 'en' ? 'Apply direct pressure' : 'நேரடி அழுத்தம் கொடுங்கள்'}</li>
                      <li>{language === 'en' ? 'Elevate the wound' : 'காயத்தை உயர்த்தவும்'}</li>
                      <li>{language === 'en' ? 'Use clean cloth' : 'சுத்தமான துணியைப் பயன்படுத்தவும்'}</li>
                    </ul>
                  </div>
                </Col>
                
                <Col md={4}>
                  <div className="text-center mb-3">
                    <Shield className="text-success mb-2" size={32} />
                    <h6>{language === 'en' ? 'Unconscious Person' : 'மயக்கமடைந்த நபர்'}</h6>
                    <ul className="text-start small">
                      <li>{language === 'en' ? 'Check breathing' : 'சுவாசத்தை பரிசோதிக்கவும்'}</li>
                      <li>{language === 'en' ? 'Place in recovery position' : 'மீட்க நிலையில் வைக்கவும்'}</li>
                      <li>{language === 'en' ? 'Call emergency services' : 'அவசர சேவையை அழைக்கவும்'}</li>
                    </ul>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Location Permission Modal */}
      <Modal show={showLocationModal} onHide={() => setShowLocationModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Location Access</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="text-center">
            <MapPin className="text-muted mb-3" size={48} />
            <p>
              {language === 'en' 
                ? 'To show nearby hospitals and emergency services, we need access to your location. This information is used only for finding the closest medical facilities.'
                : 'அருகிலுள்ள மருத்துவமனைகள் மற்றும் அவசர சேவைகளைக் காண்பிக்க, உங்கள் இருப்பிடத்திற்கான அணுகல் தேவை. இந்த தகவல் அருகிலுள்ள மருத்துவ வசதிகளைக் கண்டறிய மட்டுமே பயன்படுத்தப்படுகிறது.'
              }
            </p>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowLocationModal(false)}>
            {language === 'en' ? 'Skip' : 'தவிர்'}
          </Button>
          <Button variant="primary" onClick={() => {
            getCurrentLocation();
            setShowLocationModal(false);
          }}>
            {language === 'en' ? 'Enable Location' : 'இருப்பிடத்தை இயக்கு'}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};