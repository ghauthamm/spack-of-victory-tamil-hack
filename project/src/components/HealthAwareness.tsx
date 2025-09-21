import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Modal, Badge } from 'react-bootstrap';
import { BookOpen, Play, Heart, AlertTriangle, Shield, Baby } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface HealthArticle {
  id: string;
  title: {
    en: string;
    ta: string;
  };
  content: {
    en: string;
    ta: string;
  };
  category: string;
  icon: JSX.Element;
  image: string;
  tips: {
    en: string[];
    ta: string[];
  };
}

export const HealthAwareness: React.FC = () => {
  const { language, t } = useLanguage();
  const [selectedArticle, setSelectedArticle] = useState<HealthArticle | null>(null);
  const [showModal, setShowModal] = useState(false);

  const healthArticles: HealthArticle[] = [
    {
      id: '1',
      title: {
        en: 'Diabetes Prevention and Management',
        ta: 'நீரிழிவு தடுப்பு மற்றும் மேலாண்மை'
      },
      content: {
        en: 'Diabetes is a chronic condition that affects how your body processes blood sugar. Early detection and proper management can prevent complications. Regular exercise, a balanced diet, and monitoring blood sugar levels are essential for managing diabetes.',
        ta: 'நீரிழிவு என்பது உங்கள் உடல் இரத்த சர்க்கரையை எவ்வாறு செயலாக்குகிறது என்பதை பாதிக்கும் ஒரு நாள்பட்ட நிலை. முந்தைய கண்டறிதல் மற்றும் சரியான மேலாண்மை சிக்கல்களைத் தடுக்கும். வழக்கமான உடற்பயிற்சி, சமநிலையான உணவு மற்றும் இரத்த சர்க்கரை அளவைக் கண்காணிப்பது நீரிழிவை நிர்வகிப்பதற்கு அவசியம்.'
      },
      category: 'chronic-disease',
      icon: <Heart className="text-danger" size={48} />,
      image: 'https://images.pexels.com/photos/7659564/pexels-photo-7659564.jpeg?auto=compress&cs=tinysrgb&w=800',
      tips: {
        en: [
          'Monitor blood sugar regularly',
          'Eat a balanced diet with low sugar',
          'Exercise for at least 30 minutes daily',
          'Take medications as prescribed',
          'Regular health check-ups'
        ],
        ta: [
          'இரத்த சர்க்கரையை தொடர்ந்து கண்காணிக்கவும்',
          'குறைந்த சர்க்கரையுடன் சமநிலையான உணவை உண்ணுங்கள்',
          'தினமும் குறைந்தது 30 நிமிடங்கள் உடற்பயிற்சி செய்யுங்கள்',
          'மருந்துகளை பரிந்துரைக்கப்பட்ட படி எடுத்துக் கொள்ளுங்கள்',
          'வழக்கமான சுகாதார பரிசோதனைகள்'
        ]
      }
    },
    {
      id: '2',
      title: {
        en: 'Hypertension: The Silent Killer',
        ta: 'உயர் இரத்த அழுத்தம்: மௌனமான கொலையாளி'
      },
      content: {
        en: 'High blood pressure often has no symptoms but can lead to serious health problems. It\'s important to monitor blood pressure regularly and maintain a healthy lifestyle to prevent complications like heart disease and stroke.',
        ta: 'உயர் இரத்த அழுத்தத்திற்கு பெரும்பாலும் எந்த அறிகுறிகளும் இல்லை ஆனால் அது கடுமையான உடல்நலப் பிரச்சினைகளுக்கு வழிவகுக்கும். இரத்த அழுத்தத்தை தொடர்ந்து கண்காணிப்பது மற்றும் இதய நோய் மற்றும் பக்கவாதம் போன்ற சிக்கல்களைத் தடுக்க ஆரோக்கியமான வாழ்க்கை முறையை பராமரிப்பது முக்கியம்.'
      },
      category: 'chronic-disease',
      icon: <AlertTriangle className="text-warning" size={48} />,
      image: 'https://images.pexels.com/photos/7659737/pexels-photo-7659737.jpeg?auto=compress&cs=tinysrgb&w=800',
      tips: {
        en: [
          'Reduce salt intake',
          'Exercise regularly',
          'Maintain healthy weight',
          'Limit alcohol consumption',
          'Manage stress effectively'
        ],
        ta: [
          'உப்பு உட்கொள்ளலை குறைக்கவும்',
          'தொடர்ந்து உடற்பயிற்சி செய்யுங்கள்',
          'ஆரோக்கியமான எடையை பராமரிக்கவும்',
          'மது அருந்துவதை கட்டுப்படுத்தவும்',
          'மன அழுத்தத்தை திறம்பட நிர்வகிக்கவும்'
        ]
      }
    },
    {
      id: '3',
      title: {
        en: 'Maternal and Child Health',
        ta: 'தாய் மற்றும் குழந்தை சுகாதாரம்'
      },
      content: {
        en: 'Proper prenatal care, nutrition during pregnancy, and timely vaccinations are crucial for both mother and child health. Regular check-ups help prevent complications and ensure healthy development.',
        ta: 'சரியான பிரசவ முன் பராமரிப்பு, கர்ப்ப காலத்தில் ஊட்டச்சத்து மற்றும் சரியான நேரத்தில் தடுப்பூசிகள் தாய் மற்றும் குழந்தை இருவருக்கும் முக்கியம். வழக்கமான பரிசோதனைகள் சிக்கல்களைத் தடுக்க மற்றும் ஆரோக்கியமான வளர்ச்சியை உறுதிப்படுத்த உதவுகின்றன.'
      },
      category: 'maternal-health',
      icon: <Baby className="text-info" size={48} />,
      image: 'https://images.pexels.com/photos/1796944/pexels-photo-1796944.jpeg?auto=compress&cs=tinysrgb&w=800',
      tips: {
        en: [
          'Regular prenatal check-ups',
          'Take folic acid supplements',
          'Eat nutritious foods',
          'Avoid smoking and alcohol',
          'Get vaccinated as recommended'
        ],
        ta: [
          'வழக்கமான பிரசவ முன் பரிசோதனைகள்',
          'ஃபோலிக் அமில சப்ளிமெண்ட்ஸ் எடுத்துக் கொள்ளுங்கள்',
          'ஊட்டச்சத்து உணவுகளை உண்ணுங்கள்',
          'புகைப்பிடித்தல் மற்றும் மது அருந்துவதைத் தவிர்க்கவும்',
          'பரிந்துரைக்கப்பட்ட படி தடுப்பூசி போட்டுக் கொள்ளுங்கள்'
        ]
      }
    },
    {
      id: '4',
      title: {
        en: 'Dengue Fever Prevention',
        ta: 'டெங்கு காய்ச்சல் தடுப்பு'
      },
      content: {
        en: 'Dengue fever is a mosquito-borne disease that can be prevented by eliminating mosquito breeding sites. Symptoms include high fever, severe headache, and body aches. Seek medical attention immediately if symptoms occur.',
        ta: 'டெங்கு காய்ச்சல் என்பது கொசு மூலம் பரவும் நோய் ஆகும், இது கொசு இனப்பெருக்க தளங்களை அகற்றுவதன் மூலம் தடுக்கப்படலாம். அறிகுறிகளில் அதிக காய்ச்சல், கடுமையான தலைவலி மற்றும் உடல் வலிகள் அடங்கும். அறிகுறிகள் ஏற்பட்டால் உடனடியாக மருத்துவ உதவியை நாடவும்.'
      },
      category: 'infectious-disease',
      icon: <Shield className="text-success" size={48} />,
      image: 'https://images.pexels.com/photos/8460157/pexels-photo-8460157.jpeg?auto=compress&cs=tinysrgb&w=800',
      tips: {
        en: [
          'Remove standing water from containers',
          'Use mosquito nets while sleeping',
          'Wear long sleeves and pants',
          'Use mosquito repellent',
          'Keep surroundings clean'
        ],
        ta: [
          'கொள்கலன்களில் இருந்து தேங்கி நிற்கும் தண்ணீரை அகற்றவும்',
          'தூங்கும் போது கொசு வலைகளைப் பயன்படுத்தவும்',
          'நீண்ட கை மற்றும் கால்சட்டை அணியவும்',
          'கொசு விரட்டியைப் பயன்படுத்தவும்',
          'சுற்றுப்புறங்களை சுத்தமாக வைத்திருங்கள்'
        ]
      }
    }
  ];

  const handleViewArticle = (article: HealthArticle) => {
    setSelectedArticle(article);
    setShowModal(true);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'chronic-disease': return 'danger';
      case 'maternal-health': return 'info';
      case 'infectious-disease': return 'warning';
      default: return 'primary';
    }
  };

  const getCategoryName = (category: string) => {
    const names = {
      'chronic-disease': { en: 'Chronic Disease', ta: 'நாள்பட்ட நோய்' },
      'maternal-health': { en: 'Maternal Health', ta: 'தாய்மை சுகாதாரம்' },
      'infectious-disease': { en: 'Infectious Disease', ta: 'தொற்று நோய்' }
    };
    return names[category as keyof typeof names]?.[language] || category;
  };

  return (
    <Container className="py-5">
      <Row>
        <Col lg={12}>
          <div className="text-center mb-5">
            <h2 className="fw-bold">{t('healthAwareness')}</h2>
            <p className="text-muted">
              {language === 'en' 
                ? 'Learn about important health topics in your preferred language' 
                : 'உங்களுக்கு விருப்பமான மொழியில் முக்கியமான சுகாதார தலைப்புகளைப் பற்றி அறிந்து கொள்ளுங்கள்'
              }
            </p>
          </div>
        </Col>
      </Row>

      {/* Health Tips Banner */}
      <Row className="mb-5">
        <Col lg={12}>
          <Card className="bg-primary text-white">
            <Card.Body className="p-4">
              <Row className="align-items-center">
                <Col md={8}>
                  <h4 className="mb-2">
                    {language === 'en' ? 'Daily Health Tip' : 'தினசரி சுகாதார குறிப்பு'}
                  </h4>
                  <p className="mb-0">
                    {language === 'en' 
                      ? 'Drink at least 8 glasses of water daily to stay hydrated and maintain good health.' 
                      : 'நீரேற்றம் மற்றும் நல்ல உடல்நலத்தை பராமரிக்க தினமும் குறைந்தது 8 கிளாஸ் தண்ணீர் குடிக்கவும்.'
                    }
                  </p>
                </Col>
                <Col md={4} className="text-center">
                  <div className="display-1">💧</div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Video Resources */}
      <Row className="mb-5">
        <Col lg={12}>
          <Card>
            <Card.Header>
              <h4 className="mb-0">
                <Play className="me-2" size={20} />
                {language === 'en' ? 'Health Education Videos' : 'சுகாதார கல்வி வீடியோக்கள்'}
              </h4>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={4} className="mb-3">
                  <Card className="border">
                    <div className="position-relative">
                      <img 
                        src="https://images.pexels.com/photos/7659564/pexels-photo-7659564.jpeg?auto=compress&cs=tinysrgb&w=300&h=200" 
                        alt="Diabetes Care" 
                        className="card-img-top" 
                        style={{ height: '150px', objectFit: 'cover' }}
                      />
                      <div className="position-absolute top-50 start-50 translate-middle">
                        <Button variant="light" className="rounded-circle">
                          <Play size={20} />
                        </Button>
                      </div>
                    </div>
                    <Card.Body className="text-center">
                      <Card.Title className="h6">
                        {language === 'en' ? 'Diabetes Management' : 'நீரிழிவு மேலாண்மை'}
                      </Card.Title>
                    </Card.Body>
                  </Card>
                </Col>
                
                <Col md={4} className="mb-3">
                  <Card className="border">
                    <div className="position-relative">
                      <img 
                        src="https://images.pexels.com/photos/1796944/pexels-photo-1796944.jpeg?auto=compress&cs=tinysrgb&w=300&h=200" 
                        alt="Maternal Care" 
                        className="card-img-top" 
                        style={{ height: '150px', objectFit: 'cover' }}
                      />
                      <div className="position-absolute top-50 start-50 translate-middle">
                        <Button variant="light" className="rounded-circle">
                          <Play size={20} />
                        </Button>
                      </div>
                    </div>
                    <Card.Body className="text-center">
                      <Card.Title className="h6">
                        {language === 'en' ? 'Prenatal Care' : 'பிரசவ முன் பராமரிப்பு'}
                      </Card.Title>
                    </Card.Body>
                  </Card>
                </Col>
                
                <Col md={4} className="mb-3">
                  <Card className="border">
                    <div className="position-relative">
                      <img 
                        src="https://images.pexels.com/photos/8460157/pexels-photo-8460157.jpeg?auto=compress&cs=tinysrgb&w=300&h=200" 
                        alt="Disease Prevention" 
                        className="card-img-top" 
                        style={{ height: '150px', objectFit: 'cover' }}
                      />
                      <div className="position-absolute top-50 start-50 translate-middle">
                        <Button variant="light" className="rounded-circle">
                          <Play size={20} />
                        </Button>
                      </div>
                    </div>
                    <Card.Body className="text-center">
                      <Card.Title className="h6">
                        {language === 'en' ? 'Disease Prevention' : 'நோய் தடுப்பு'}
                      </Card.Title>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Health Articles */}
      <Row className="g-4">
        {healthArticles.map((article) => (
          <Col lg={6} key={article.id}>
            <Card className="h-100 shadow-sm hover-card" style={{ cursor: 'pointer' }}>
              <div className="position-relative">
                <img 
                  src={article.image} 
                  alt={article.title[language]} 
                  className="card-img-top" 
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="position-absolute top-0 end-0 m-2">
                  <Badge bg={getCategoryColor(article.category)}>
                    {getCategoryName(article.category)}
                  </Badge>
                </div>
              </div>
              
              <Card.Body className="d-flex flex-column">
                <div className="text-center mb-3">
                  {article.icon}
                </div>
                
                <Card.Title className="h5 text-center mb-3">
                  {article.title[language]}
                </Card.Title>
                
                <Card.Text className="text-muted flex-grow-1">
                  {article.content[language].substring(0, 150)}...
                </Card.Text>
                
                <div className="text-center">
                  <Button 
                    variant="primary" 
                    onClick={() => handleViewArticle(article)}
                  >
                    <BookOpen className="me-2" size={16} />
                    {language === 'en' ? 'Read More' : 'மேலும் படிக்க'}
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Article Detail Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{selectedArticle?.title[language]}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedArticle && (
            <div>
              <img 
                src={selectedArticle.image} 
                alt={selectedArticle.title[language]} 
                className="img-fluid rounded mb-4" 
              />
              
              <div className="mb-4">
                <Badge bg={getCategoryColor(selectedArticle.category)} className="mb-3">
                  {getCategoryName(selectedArticle.category)}
                </Badge>
                <p className="lead">{selectedArticle.content[language]}</p>
              </div>
              
              <Card className="bg-light">
                <Card.Header>
                  <h5 className="mb-0">
                    {language === 'en' ? 'Prevention Tips' : 'தடுப்பு குறிப்புகள்'}
                  </h5>
                </Card.Header>
                <Card.Body>
                  <ul className="list-unstyled">
                    {selectedArticle.tips[language].map((tip, index) => (
                      <li key={index} className="mb-2">
                        <span className="text-success me-2">✓</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </Card.Body>
              </Card>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            {language === 'en' ? 'Close' : 'மூடு'}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};