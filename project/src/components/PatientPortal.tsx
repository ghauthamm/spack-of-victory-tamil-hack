import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Modal, Alert, Badge } from 'react-bootstrap';
import { 
  Calendar, 
  FileText, 
  Video, 
  Upload, 
  Clock,
  User,
  Stethoscope
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { bookAppointment, getPatientAppointments, type Appointment } from '../services/appointmentService';
import { ref, get } from 'firebase/database';
import { database } from '../config/firebase';

export const PatientPortal: React.FC = () => {
  const { t } = useLanguage();
  const { userProfile } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [bookingForm, setBookingForm] = useState({
    doctorId: '',
    symptoms: '',
    preferredTime: '',
  });

  useEffect(() => {
    if (userProfile) {
      loadAppointments();
      loadDoctors();
    }
  }, [userProfile]);

  const loadAppointments = async () => {
    if (!userProfile) return;
    
    try {
      const userAppointments = await getPatientAppointments(userProfile.uid);
      setAppointments(userAppointments);
    } catch (error) {
      console.error('Error loading appointments:', error);
    }
  };

  const loadDoctors = async () => {
    try {
      const usersRef = ref(database, 'users');
      const snapshot = await get(usersRef);
      
      if (snapshot.exists()) {
        const users = snapshot.val();
        const doctorsList = Object.values(users).filter((user: any) => user.role === 'doctor');
        setDoctors(doctorsList);
      }
    } catch (error) {
      console.error('Error loading doctors:', error);
    }
  };

  const handleBookAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userProfile) return;

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const selectedDoctor = doctors.find(doc => doc.uid === bookingForm.doctorId);
      
      const appointmentData = {
        patientId: userProfile.uid,
        doctorId: bookingForm.doctorId,
        patientName: userProfile.name,
        doctorName: selectedDoctor?.name || 'Unknown Doctor',
        symptoms: bookingForm.symptoms,
        preferredTime: bookingForm.preferredTime,
        status: 'pending' as const,
      };

      await bookAppointment(appointmentData);
      
      setSuccess(t('appointmentBooked'));
      setShowBookingModal(false);
      setBookingForm({ doctorId: '', symptoms: '', preferredTime: '' });
      loadAppointments();
    } catch (error: any) {
      setError(error.message || 'Failed to book appointment');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'warning';
      case 'confirmed': return 'info';
      case 'completed': return 'success';
      case 'cancelled': return 'danger';
      default: return 'secondary';
    }
  };

  const startVideoCall = (meetingLink: string) => {
    if (meetingLink) {
      window.open(meetingLink, '_blank');
    } else {
      alert('Meeting link not available yet. Please wait for doctor confirmation.');
    }
  };

  return (
    <Container className="py-5">
      <Row>
        <Col lg={12}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold">{t('patientPortal')}</h2>
              <p className="text-muted">Welcome back, {userProfile?.name}</p>
            </div>
            <Button 
              variant="primary" 
              size="lg"
              onClick={() => setShowBookingModal(true)}
            >
              <Calendar className="me-2" size={20} />
              {t('bookAppointment')}
            </Button>
          </div>
        </Col>
      </Row>

      {error && (
        <Alert variant="danger" className="mb-4">
          {error}
        </Alert>
      )}

      {success && (
        <Alert variant="success" className="mb-4">
          {success}
        </Alert>
      )}

      <Row className="g-4">
        {/* Quick Actions */}
        <Col lg={3} md={6}>
          <Card className="h-100 text-center border-primary">
            <Card.Body>
              <Calendar className="text-primary mb-3" size={48} />
              <Card.Title>{t('bookAppointment')}</Card.Title>
              <Card.Text>Schedule a consultation with available doctors</Card.Text>
              <Button 
                variant="primary" 
                onClick={() => setShowBookingModal(true)}
              >
                Book Now
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={3} md={6}>
          <Card className="h-100 text-center border-success">
            <Card.Body>
              <FileText className="text-success mb-3" size={48} />
              <Card.Title>{t('medicalRecords')}</Card.Title>
              <Card.Text>View and manage your medical history</Card.Text>
              <Button variant="success">View Records</Button>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={3} md={6}>
          <Card className="h-100 text-center border-info">
            <Card.Body>
              <Upload className="text-info mb-3" size={48} />
              <Card.Title>{t('uploadRecords')}</Card.Title>
              <Card.Text>Upload test reports and medical documents</Card.Text>
              <Button variant="info">Upload Files</Button>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={3} md={6}>
          <Card className="h-100 text-center border-warning">
            <Card.Body>
              <FileText className="text-warning mb-3" size={48} />
              <Card.Title>{t('prescriptions')}</Card.Title>
              <Card.Text>Access your prescription history</Card.Text>
              <Button variant="warning">View Prescriptions</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Appointments List */}
      <Row className="mt-5">
        <Col lg={12}>
          <Card>
            <Card.Header>
              <h4 className="mb-0">{t('myAppointments')}</h4>
            </Card.Header>
            <Card.Body>
              {appointments.length === 0 ? (
                <div className="text-center py-4">
                  <Calendar className="text-muted mb-3" size={48} />
                  <p className="text-muted">No appointments scheduled yet.</p>
                  <Button 
                    variant="primary"
                    onClick={() => setShowBookingModal(true)}
                  >
                    {t('bookAppointment')}
                  </Button>
                </div>
              ) : (
                appointments.map((appointment, index) => (
                  <Card key={index} className="mb-3 border-start border-primary border-4">
                    <Card.Body>
                      <Row className="align-items-center">
                        <Col md={8}>
                          <div className="d-flex align-items-center mb-2">
                            <User className="me-2 text-primary" size={20} />
                            <h6 className="mb-0">Dr. {appointment.doctorName}</h6>
                            <Badge 
                              bg={getStatusColor(appointment.status)} 
                              className="ms-2"
                            >
                              {appointment.status}
                            </Badge>
                          </div>
                          <div className="d-flex align-items-center mb-2">
                            <Clock className="me-2 text-muted" size={16} />
                            <span className="text-muted">{appointment.preferredTime}</span>
                          </div>
                          <p className="mb-0 text-muted">
                            <strong>Symptoms:</strong> {appointment.symptoms}
                          </p>
                        </Col>
                        <Col md={4} className="text-end">
                          {appointment.status === 'confirmed' && (
                            <Button
                              variant="success"
                              onClick={() => startVideoCall(appointment.meetingLink || '')}
                            >
                              <Video className="me-2" size={16} />
                              Join Call
                            </Button>
                          )}
                        </Col>
                      </Row>
                    </Card.Body>
                  </Card>
                ))
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Booking Modal */}
      <Modal show={showBookingModal} onHide={() => setShowBookingModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{t('bookAppointment')}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleBookAppointment}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>
                <Stethoscope className="me-2" size={16} />
                Select Doctor
              </Form.Label>
              <Form.Select
                value={bookingForm.doctorId}
                onChange={(e) => setBookingForm({ ...bookingForm, doctorId: e.target.value })}
                required
              >
                <option value="">Choose a doctor...</option>
                {doctors.map((doctor) => (
                  <option key={doctor.uid} value={doctor.uid}>
                    Dr. {doctor.name} - {doctor.specialization}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>
                <FileText className="me-2" size={16} />
                {t('symptoms')}
              </Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={bookingForm.symptoms}
                onChange={(e) => setBookingForm({ ...bookingForm, symptoms: e.target.value })}
                placeholder="Describe your symptoms and concerns..."
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>
                <Clock className="me-2" size={16} />
                Preferred Time
              </Form.Label>
              <Form.Control
                type="datetime-local"
                value={bookingForm.preferredTime}
                onChange={(e) => setBookingForm({ ...bookingForm, preferredTime: e.target.value })}
                required
                min={new Date().toISOString().slice(0, 16)}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button 
              variant="secondary" 
              onClick={() => setShowBookingModal(false)}
            >
              {t('cancel')}
            </Button>
            <Button 
              variant="primary" 
              type="submit"
              disabled={loading}
            >
              {loading ? 'Booking...' : t('submit')}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};