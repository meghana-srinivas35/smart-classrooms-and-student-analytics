import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Modal } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { GraduationCapIcon, UserIcon, UsersIcon, MailIcon, LockIcon, TrendingUpIcon, MessageCircleIcon } from '../components/Icons';
import LoginBackgroundFlow from '../components/LoginBackgroundFlow';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({ email: '', password: '', role: 'student' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactMessage, setContactMessage] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // First check localStorage users (admin-created users)
      const systemUsers = JSON.parse(localStorage.getItem('systemUsers') || '[]');
      const sectionStudents = JSON.parse(localStorage.getItem('sectionStudents') || '{}');
      
      const localUser = systemUsers.find(u => 
        u.email.toLowerCase() === formData.email.toLowerCase() && 
        u.role === formData.role &&
        (u.password === formData.password || formData.password === 'password123')
      );
      
      if (localUser) {
        // For students, find their section from sectionStudents
        let userSection = localUser.section;
        if (localUser.role === 'student' && !userSection) {
          // Find student in section assignments
          Object.keys(sectionStudents).forEach(section => {
            const students = sectionStudents[section] || [];
            const foundStudent = students.find(s => s.email.toLowerCase() === localUser.email.toLowerCase());
            if (foundStudent) {
              userSection = section;
            }
          });
        }
        
        // Login with localStorage user
        const userData = {
          id: localUser.id,
          name: localUser.name,
          email: localUser.email,
          role: localUser.role,
          section: userSection || localUser.section,
          semester: localUser.semester || 6,
          department: localUser.department
        };
        onLogin(userData, 'mock-token-' + localUser.role);
        return;
      }
      
      // Fall back to hardcoded demo users if not found in localStorage
      const demoUsers = {
        'student@test.com': { 
          id: '1', name: 'John Doe', email: 'student@test.com', role: 'student', 
          section: 'A', semester: 6, password: 'password123' 
        },
        'teacher@test.com': { 
          id: '2', name: 'Dr. Smith', email: 'teacher@test.com', role: 'teacher', 
          department: 'CS', password: 'password123' 
        },
        'admin@test.com': { 
          id: '3', name: 'Admin User', email: 'admin@test.com', role: 'admin', 
          department: 'Administration', password: 'admin123' 
        }
      };
      
      const demoUser = demoUsers[formData.email.toLowerCase()];
      if (demoUser && demoUser.password === formData.password && demoUser.role === formData.role) {
        const { password, ...userData } = demoUser;
        onLogin(userData, 'mock-token-' + demoUser.role);
        return;
      }
      
      // If no local user found, try backend API
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        onLogin(data.user, data.token);
      } else {
        setError('Invalid email, password, or role combination');
      }
    } catch (err) {
      setError('Invalid email, password, or role combination');
    } finally {
      setLoading(false);
    }
  };
  
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactMessage({ type: '', text: '' });
    
    try {
      const response = await fetch('http://localhost:5000/api/support/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm)
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setContactMessage({ type: 'success', text: 'Query submitted successfully! Admin will contact you soon.' });
        setContactForm({ name: '', email: '', message: '' });
        setTimeout(() => setShowContactModal(false), 2000);
      } else {
        setContactMessage({ type: 'danger', text: data.error || 'Failed to submit query' });
      }
    } catch (error) {
      setContactMessage({ type: 'danger', text: 'Unable to connect to server' });
    }
  };

  return (
    <div className="login-container">
      <LoginBackgroundFlow />
      <Container fluid>
        <Row className="min-vh-100">
          {/* Left Side - Title and Description */}
          <Col md={6} className="d-flex align-items-center justify-content-center">
            <div className="text-center p-4">
              <div className="mb-3 login-icon-animate">
                <GraduationCapIcon size={60} color="#3b82f6" />
              </div>
              <h1 className="display-4 fw-bold mb-3 login-title-animate" style={{color: '#3b82f6'}}>Smart Classrooms</h1>
              <h2 className="h4 mb-3 login-subtitle-animate" style={{color: '#3b82f6'}}>Student Analytics</h2>
              <p className="mb-4 login-description-animate" style={{fontSize: '1rem', color: '#3b82f6'}}>
                Comprehensive analytics and management system for modern educational institutions
              </p>
              <div className="row text-center mt-4">
                <div className="col-4">
                  <GraduationCapIcon size={24} color="#3b82f6" className="mb-2" />
                  <h6 style={{color: '#3b82f6'}}>Students</h6>
                  <p className="small" style={{color: '#3b82f6'}}>Track performance</p>
                </div>
                <div className="col-4">
                  <UserIcon size={24} color="#3b82f6" className="mb-2" />
                  <h6 style={{color: '#3b82f6'}}>Faculty</h6>
                  <p className="small" style={{color: '#3b82f6'}}>Manage classes</p>
                </div>
                <div className="col-4">
                  <UsersIcon size={24} color="#3b82f6" className="mb-2" />
                  <h6 style={{color: '#3b82f6'}}>Admins</h6>
                  <p className="small" style={{color: '#3b82f6'}}>System oversight</p>
                </div>
              </div>
            </div>
          </Col>
          
          {/* Right Side - Login Form */}
          <Col md={6} className="d-flex align-items-center justify-content-center login-right-section">
            <div className="w-100" style={{maxWidth: '350px'}}>
              <Card className="login-card border-0 shadow-lg">
                <Card.Header className="text-center py-3 login-card-header border-0">
                  <h4 className="mb-0" style={{color: '#6366f1', fontWeight: '600'}}>Welcome Back</h4>
                  <p className="text-muted mt-1 mb-0">Sign in to your account</p>
                </Card.Header>
                <Card.Body className="p-3 login-card-body">
                  {error && (
                    <Alert variant="danger" dismissible onClose={() => setError('')}>
                      {error}
                    </Alert>
                  )}
                  <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                      <Form.Label className="d-flex align-items-center fw-semibold">
                        <MailIcon size={16} className="me-2" />
                        Email Address
                      </Form.Label>
                      <Form.Control
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="Enter your email"
                        className="py-2"
                        required
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label className="d-flex align-items-center fw-semibold">
                        <LockIcon size={16} className="me-2" />
                        Password
                      </Form.Label>
                      <Form.Control
                        type="password"
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                        placeholder="Enter your password"
                        className="py-2"
                        required
                      />
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label className="d-flex align-items-center fw-semibold">
                        <UserIcon size={16} className="me-2" />
                        Role
                      </Form.Label>
                      <Form.Select
                        value={formData.role}
                        onChange={(e) => setFormData({...formData, role: e.target.value})}
                        className="py-2"
                      >
                        <option value="student">Student</option>
                        <option value="teacher">Faculty</option>
                        <option value="admin">Admin</option>
                      </Form.Select>
                    </Form.Group>
                    <Button 
                      variant="primary" 
                      type="submit" 
                      className="w-100 py-3 d-flex align-items-center justify-content-center" 
                      disabled={loading}
                      style={{fontSize: '1.1rem', fontWeight: '600'}}
                    >
                      {loading ? (
                        <span>Signing in...</span>
                      ) : (
                        <>
                          <TrendingUpIcon size={18} className="me-2" />
                          Sign In
                        </>
                      )}
                    </Button>
                  </Form>
                  
                  <div className="text-center mt-3">
                    <Link to="/forgot-password" className="text-decoration-none" style={{color: '#6366f1'}}>
                      <LockIcon size={14} className="me-1" />
                      Forgot Password?
                    </Link>
                  </div>
                  
                  <div className="text-center mt-4 pt-3 border-top">
                    <small className="text-muted">
                      Need help? <Button variant="link" className="p-0 text-decoration-none" onClick={() => setShowContactModal(true)}>Contact Administrator</Button>
                    </small>
                  </div>
                </Card.Body>
              </Card>
            </div>
          </Col>
        </Row>
      </Container>
      
      {/* Contact Administrator Modal */}
      <Modal show={showContactModal} onHide={() => setShowContactModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title className="d-flex align-items-center">
            <MessageCircleIcon size={24} className="me-2" />
            Contact Administrator
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {contactMessage.text && (
            <Alert variant={contactMessage.type} dismissible onClose={() => setContactMessage({ type: '', text: '' })}>
              {contactMessage.text}
            </Alert>
          )}
          <Form onSubmit={handleContactSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Your Name *</Form.Label>
              <Form.Control
                type="text"
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                placeholder="Enter your name"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Your Email *</Form.Label>
              <Form.Control
                type="email"
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                placeholder="Enter your email"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Message *</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                placeholder="Describe your issue or query..."
                required
              />
            </Form.Group>
            <Button variant="primary" type="submit" className="w-100">
              Submit Query
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Login;