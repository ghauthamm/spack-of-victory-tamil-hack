import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal, Form, Alert } from 'react-bootstrap';
import { 
  Calendar, 
  Users, 
  FileText, 
  Video, 
  CheckCircle,
  XCircle,
  Clock,
  MessageSquare
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { getDoctorAppointments, updateAppointmentStatus, type Appointment } from '../services/appointmentService';

export const DoctorPortal: React.FC = () => {
  const { t } = useLanguage();
  const { userProfile } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (userProfile) {
      loadAppointments();
    }
  }, [userProfile]);

  const loadAppointments = async () => {
    if (!userProfile) return;
    
    try {
      const doctorAppointments = await getDoctorAppointments(userProfile.uid);
      // Sort appointments by date
      const sortedAppointments = doctorAppointments.sort((a, b) => 
        new Date(a.preferredTime).getTime() - new Date(b.preferredTime).getTime()
      );
      setAppointments(sortedAppointments);
    } catch (error) {
      console.error('Error loading appointments:', error);
    }
  };

  const handleStatusUpdate = async (appointmentId: string, status: Appointment['status']) => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      let meetingLink = '';
      if (status === 'confirmed') {
        // Generate Jitsi meeting link
        meetingLink = `https://meet.jit.si/healthcare-${appointmentId}-${Date.now()}`;
      }
      
      await updateAppointmentStatus(appointmentId, status, meetingLink);
      setSuccess(`Appointment ${status} successfully!`);
      loadAppointments();
      
      if (showDetailsModal) {
        setShowDetailsModal(false);
      }
    } catch (error: any) {
      setError(error.message || 'Failed to update appointment');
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

  const getAppointmentStats = () => {
    return {
      total: appointments.length,
      pending: appointments.filter(apt => apt.status === 'pending').length,
      confirmed: appointments.filter(apt => apt.status === 'confirmed').length,
      completed: appointments.filter(apt => apt.status === 'completed').length,
    };
  };

  const stats = getAppointmentStats();

  const formatDateTime = (dateTime: string) => {
    return new Date(dateTime).toLocaleString();
  };

  const startVideoCall = (meetingLink: string) => {
    if (meetingLink) {
      window.open(meetingLink, '_blank');
    }
  };

  return (
    <Container className="py-5">
      <Row>
        <Col lg={12}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold">{t('doctorPortal')}</h2>
              <p className="text-muted">Welcome, Dr. {userProfile?.name}</p>
              {userProfile?.specialization && (
                <p className="text-muted mb-0">
                  Specialization: {userProfile.specialization} • 
                  {userProfile.experience} years experience
                </p>
              )}
            </div>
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

      {/* Stats Cards */}
      <Row className="g-4 mb-5">
        <Col lg={3} md={6}>
          <Card className="border-primary">
            <Card.Body className="text-center">
              <Calendar className="text-primary mb-2" size={32} />
              <h4 className="fw-bold text-primary">{stats.total}</h4>
              <p className="mb-0 text-muted">Total Appointments</p>
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={3} md={6}>
          <Card className="border-warning">
            <Card.Body className="text-center">
              <Clock className="text-warning mb-2" size={32} />
              <h4 className="fw-bold text-warning">{stats.pending}</h4>
              <p className="mb-0 text-muted">Pending Approval</p>
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={3} md={6}>
          <Card className="border-info">
            <Card.Body className="text-center">
              <Video className="text-info mb-2" size={32} />
              <h4 className="fw-bold text-info">{stats.confirmed}</h4>
              <p className="mb-0 text-muted">Confirmed</p>
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={3} md={6}>
          <Card className="border-success">
            <Card.Body className="text-center">
              <CheckCircle className="text-success mb-2" size={32} />
              <h4 className="fw-bold text-success">{stats.completed}</h4>
              <p className="mb-0 text-muted">Completed</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Appointments List */}
      <Row>
        <Col lg={12}>
          <Card>
            <Card.Header>
              <h4 className="mb-0">{t('viewAppointments')}</h4>
            </Card.Header>
            <Card.Body>
              {appointments.length === 0 ? (
                <div className="text-center py-4">
                  <Users className="text-muted mb-3" size={48} />
                  <p className="text-muted">No appointments scheduled yet.</p>
                </div>
              ) : (
                appointments.map((appointment, index) => (
                  <Card key={index} className="mb-3 border-start border-4 border-primary">
                    <Card.Body>
                      <Row className="align-items-center">
                        <Col md={6}>
                          <div className="d-flex align-items-center mb-2">
                            <Users className="me-2 text-primary" size={20} />
                            <h6 className="mb-0">{appointment.patientName}</h6>
                            <Badge 
                              bg={getStatusColor(appointment.status)} 
                              className="ms-2"
                            >
                              {appointment.status}
                            </Badge>
                          </div>
                          <div className="d-flex align-items-center mb-2">
                            <Clock className="me-2 text-muted" size={16} />
                            <span className="text-muted">{formatDateTime(appointment.preferredTime)}</span>
                          </div>
                          <p className="mb-0 text-muted">
                            <strong>Symptoms:</strong> {appointment.symptoms.substring(0, 50)}
                            {appointment.symptoms.length > 50 ? '...' : ''}
                          </p>
                        </Col>
                        
                        <Col md={6} className="text-end">
                          <div className="d-flex justify-content-end gap-2 flex-wrap">
                            <Button
                              variant="outline-primary"
                              size="sm"
                              onClick={() => {
                                setSelectedAppointment(appointment);
                                setShowDetailsModal(true);
                              }}
                            >
                              <FileText size={14} className="me-1" />
                              Details
                            </Button>
                            
                            {appointment.status === 'pending' && (
                              <>
                                <Button
                                  variant="success"
                                  size="sm"
                                  onClick={() => handleStatusUpdate(appointment.id, 'confirmed')}
                                  disabled={loading}
                                >
                                  <CheckCircle size={14} className="me-1" />
                                  Confirm
                                </Button>
                                <Button
                                  variant="danger"
                                  size="sm"
                                  onClick={() => handleStatusUpdate(appointment.id, 'cancelled')}
                                  disabled={loading}
                                >
                                  <XCircle size={14} className="me-1" />
                                  Cancel
                                </Button>
                              </>
                            )}
                            
                            {appointment.status === 'confirmed' && (
                              <>
                                <Button
                                  variant="info"
                                  size="sm"
                                  onClick={() => startVideoCall(appointment.meetingLink || '')}
                                >
                                  <Video size={14} className="me-1" />
                                  Join Call
                                </Button>
                                <Button
                                  variant="success"
                                  size="sm"
                                  onClick={() => handleStatusUpdate(appointment.id, 'completed')}
                                  disabled={loading}
                                >
                                  Complete
                                </Button>
                              </>
                            )}
                          </div>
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

      {/* Appointment Details Modal */}
      <Modal show={showDetailsModal} onHide={() => setShowDetailsModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Appointment Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedAppointment && (
            <div>
              <Row className="mb-3">
                <Col sm={4}><strong>Patient Name:</strong></Col>
                <Col sm={8}>{selectedAppointment.patientName}</Col>
              </Row>
              
              <Row className="mb-3">
                <Col sm={4}><strong>Appointment Time:</strong></Col>
                <Col sm={8}>{formatDateTime(selectedAppointment.preferredTime)}</Col>
              </Row>
              
              <Row className="mb-3">
                <Col sm={4}><strong>Status:</strong></Col>
                <Col sm={8}>
                  <Badge bg={getStatusColor(selectedAppointment.status)}>
                    {selectedAppointment.status}
                  </Badge>
                </Col>
              </Row>
              
              <Row className="mb-3">
                <Col sm={4}><strong>Symptoms:</strong></Col>
                <Col sm={8}>{selectedAppointment.symptoms}</Col>
              </Row>
              
              {selectedAppointment.meetingLink && (
                <Row className="mb-3">
                  <Col sm={4}><strong>Meeting Link:</strong></Col>
                  <Col sm={8}>
                    <Button
                      variant="info"
                      size="sm"
                      onClick={() => startVideoCall(selectedAppointment.meetingLink!)}
                    >
                      Join Video Call
                    </Button>
                  </Col>
                </Row>
              )}
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDetailsModal(false)}>
            Close
          </Button>
          
          {selectedAppointment?.status === 'pending' && (
            <>
              <Button
                variant="success"
                onClick={() => handleStatusUpdate(selectedAppointment.id, 'confirmed')}
                disabled={loading}
              >
                Confirm Appointment
              </Button>
              <Button
                variant="danger"
                onClick={() => handleStatusUpdate(selectedAppointment.id, 'cancelled')}
                disabled={loading}
              >
                Cancel Appointment
              </Button>
            </>
          )}
        </Modal.Footer>
      </Modal>
    </Container>
  );
};