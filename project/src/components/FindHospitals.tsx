import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, ListGroup } from 'react-bootstrap';
import { MapPin, Phone, Navigation, Clock, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface Hospital {
  id: string;
  name: string;
  address: string;
  phone: string;
  type: 'government' | 'private' | 'clinic';
  specialties: string[];
  rating: number;
  distance?: number;
  coordinates: { lat: number; lng: number };
  workingHours: string;
}

export const FindHospitals: React.FC = () => {
  const { t } = useLanguage();
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [filteredHospitals, setFilteredHospitals] = useState<Hospital[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [hospitalType, setHospitalType] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Mock hospital data (in a real app, this would come from your database)
  const mockHospitals: Hospital[] = [
    {
      id: '1',
      name: 'Government General Hospital',
      address: 'Main Road, Chennai, Tamil Nadu 600001',
      phone: '044-2567-8900',
      type: 'government',
      specialties: ['General Medicine', 'Surgery', 'Pediatrics', 'Emergency'],
      rating: 4.2,
      coordinates: { lat: 13.0827, lng: 80.2707 },
      workingHours: '24/7'
    },
    {
      id: '2',
      name: 'Apollo Hospital',
      address: 'Greams Lane, Chennai, Tamil Nadu 600006',
      phone: '044-2829-3333',
      type: 'private',
      specialties: ['Cardiology', 'Neurology', 'Oncology', 'Orthopedics'],
      rating: 4.8,
      coordinates: { lat: 13.0569, lng: 80.2421 },
      workingHours: '24/7'
    },
    {
      id: '3',
      name: 'Primary Health Centre - Tambaram',
      address: 'GST Road, Tambaram, Chennai, Tamil Nadu 600045',
      phone: '044-2226-7890',
      type: 'government',
      specialties: ['General Medicine', 'Vaccination', 'Maternal Care'],
      rating: 3.8,
      coordinates: { lat: 12.9249, lng: 80.1000 },
      workingHours: '9:00 AM - 5:00 PM'
    },
    {
      id: '4',
      name: 'Dr. Mehta\'s Clinic',
      address: 'Anna Nagar, Chennai, Tamil Nadu 600040',
      phone: '044-2615-4321',
      type: 'clinic',
      specialties: ['General Medicine', 'Diabetes Care'],
      rating: 4.5,
      coordinates: { lat: 13.0850, lng: 80.2101 },
      workingHours: '10:00 AM - 8:00 PM'
    },
    {
      id: '5',
      name: 'Fortis Malar Hospital',
      address: 'Adyar, Chennai, Tamil Nadu 600020',
      phone: '044-4289-2222',
      type: 'private',
      specialties: ['Cardiology', 'Neurosurgery', 'Transplant'],
      rating: 4.7,
      coordinates: { lat: 13.0067, lng: 80.2206 },
      workingHours: '24/7'
    }
  ];

  useEffect(() => {
    setHospitals(mockHospitals);
    setFilteredHospitals(mockHospitals);
    getCurrentLocation();
  }, []);

  useEffect(() => {
    filterHospitals();
  }, [searchTerm, hospitalType, hospitals, userLocation]);

  const getCurrentLocation = () => {
    setLoading(true);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(location);
          calculateDistances(location);
          setLoading(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          setError('Unable to get your location. Showing all hospitals.');
          setLoading(false);
        }
      );
    } else {
      setError('Geolocation is not supported by this browser.');
      setLoading(false);
    }
  };

  const calculateDistances = (userLoc: { lat: number; lng: number }) => {
    const hospitalsWithDistance = hospitals.map(hospital => ({
      ...hospital,
      distance: calculateDistance(userLoc, hospital.coordinates)
    }));
    
    // Sort by distance
    hospitalsWithDistance.sort((a, b) => (a.distance || 0) - (b.distance || 0));
    setHospitals(hospitalsWithDistance);
  };

  const calculateDistance = (pos1: { lat: number; lng: number }, pos2: { lat: number; lng: number }) => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (pos2.lat - pos1.lat) * Math.PI / 180;
    const dLng = (pos2.lng - pos1.lng) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(pos1.lat * Math.PI / 180) * Math.cos(pos2.lat * Math.PI / 180) * 
      Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const filterHospitals = () => {
    let filtered = hospitals.filter(hospital => {
      const matchesSearch = hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          hospital.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          hospital.specialties.some(specialty => 
                            specialty.toLowerCase().includes(searchTerm.toLowerCase())
                          );
      
      const matchesType = hospitalType === 'all' || hospital.type === hospitalType;
      
      return matchesSearch && matchesType;
    });
    
    setFilteredHospitals(filtered);
  };

  const getDirections = (hospital: Hospital) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${hospital.coordinates.lat},${hospital.coordinates.lng}`;
    window.open(url, '_blank');
  };

  const callHospital = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'government': return 'success';
      case 'private': return 'primary';
      case 'clinic': return 'warning';
      default: return 'secondary';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'government': return 'Government';
      case 'private': return 'Private';
      case 'clinic': return 'Clinic';
      default: return 'Hospital';
    }
  };

  return (
    <Container className="py-5">
      <Row>
        <Col lg={12}>
          <div className="text-center mb-5">
            <h2 className="fw-bold">{t('findHospitals')}</h2>
            <p className="text-muted">Find nearby healthcare facilities and get directions</p>
          </div>
        </Col>
      </Row>

      {error && (
        <Alert variant="warning" className="mb-4">
          {error}
        </Alert>
      )}

      {/* Search and Filter */}
      <Row className="mb-4">
        <Col lg={8}>
          <Form.Control
            type="text"
            placeholder="Search hospitals, specialties, or areas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            size="lg"
          />
        </Col>
        <Col lg={4}>
          <Form.Select
            value={hospitalType}
            onChange={(e) => setHospitalType(e.target.value)}
            size="lg"
          >
            <option value="all">All Types</option>
            <option value="government">Government Hospitals</option>
            <option value="private">Private Hospitals</option>
            <option value="clinic">Clinics</option>
          </Form.Select>
        </Col>
      </Row>

      {/* Location Button */}
      <Row className="mb-4">
        <Col lg={12}>
          <Button
            variant="outline-primary"
            onClick={getCurrentLocation}
            disabled={loading}
          >
            <Navigation className="me-2" size={16} />
            {loading ? 'Getting Location...' : 'Use My Location'}
          </Button>
          {userLocation && (
            <small className="text-muted ms-3">
              Showing hospitals sorted by distance from your location
            </small>
          )}
        </Col>
      </Row>

      {/* Emergency Contacts */}
      <Row className="mb-5">
        <Col lg={12}>
          <Card className="border-danger">
            <Card.Header className="bg-danger text-white">
              <h5 className="mb-0">🚨 Emergency Contacts</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={3}>
                  <div className="text-center">
                    <h4 className="text-danger">108</h4>
                    <p className="mb-0">Emergency Ambulance</p>
                  </div>
                </Col>
                <Col md={3}>
                  <div className="text-center">
                    <h4 className="text-danger">102</h4>
                    <p className="mb-0">Free Ambulance Service</p>
                  </div>
                </Col>
                <Col md={3}>
                  <div className="text-center">
                    <h4 className="text-danger">044-108</h4>
                    <p className="mb-0">Chennai Emergency</p>
                  </div>
                </Col>
                <Col md={3}>
                  <div className="text-center">
                    <h4 className="text-danger">100</h4>
                    <p className="mb-0">Police Emergency</p>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Hospitals List */}
      <Row>
        <Col lg={12}>
          {filteredHospitals.length === 0 ? (
            <Card className="text-center py-5">
              <Card.Body>
                <MapPin className="text-muted mb-3" size={48} />
                <h5>No hospitals found</h5>
                <p className="text-muted">Try adjusting your search criteria</p>
              </Card.Body>
            </Card>
          ) : (
            filteredHospitals.map((hospital) => (
              <Card key={hospital.id} className="mb-4 shadow-sm">
                <Card.Body>
                  <Row>
                    <Col lg={8}>
                      <div className="d-flex align-items-start mb-2">
                        <div className="flex-grow-1">
                          <div className="d-flex align-items-center mb-2">
                            <h5 className="mb-0 me-3">{hospital.name}</h5>
                            <span className={`badge bg-${getTypeColor(hospital.type)}`}>
                              {getTypeLabel(hospital.type)}
                            </span>
                          </div>
                          
                          <div className="d-flex align-items-center mb-2">
                            <MapPin className="text-muted me-2" size={16} />
                            <span className="text-muted">{hospital.address}</span>
                            {hospital.distance && (
                              <span className="badge bg-light text-dark ms-2">
                                {hospital.distance.toFixed(1)} km away
                              </span>
                            )}
                          </div>
                          
                          <div className="d-flex align-items-center mb-2">
                            <Phone className="text-muted me-2" size={16} />
                            <span className="text-muted">{hospital.phone}</span>
                          </div>
                          
                          <div className="d-flex align-items-center mb-2">
                            <Clock className="text-muted me-2" size={16} />
                            <span className="text-muted">{hospital.workingHours}</span>
                          </div>
                          
                          <div className="d-flex align-items-center mb-3">
                            <Star className="text-warning me-2" size={16} />
                            <span className="fw-bold">{hospital.rating}</span>
                            <span className="text-muted ms-1">/5</span>
                          </div>
                          
                          <div className="mb-3">
                            <strong>Specialties: </strong>
                            {hospital.specialties.map((specialty, index) => (
                              <span key={index} className="badge bg-light text-dark me-1">
                                {specialty}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Col>
                    
                    <Col lg={4} className="d-flex flex-column justify-content-center">
                      <div className="d-grid gap-2">
                        <Button
                          variant="primary"
                          onClick={() => getDirections(hospital)}
                        >
                          <Navigation className="me-2" size={16} />
                          Get Directions
                        </Button>
                        
                        <Button
                          variant="success"
                          onClick={() => callHospital(hospital.phone)}
                        >
                          <Phone className="me-2" size={16} />
                          Call Now
                        </Button>
                      </div>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            ))
          )}
        </Col>
      </Row>
    </Container>
  );
};