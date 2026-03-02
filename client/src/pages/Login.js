import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { GraduationCapIcon, UserIcon, UsersIcon, MailIcon, LockIcon, TrendingUpIcon } from '../components/Icons';
import LoginBackgroundFlow from '../components/LoginBackgroundFlow';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({ email: '', password: '', role: 'student' });
  const [loading, setLoading] = useState(false);

  const mockUsers = {
    'student@test.com': { id: '1', name: 'John Doe', email: 'student@test.com', role: 'student', section: 'A', semester: 6 },
    'teacher@test.com': { id: '2', name: 'Dr. Smith', email: 'teacher@test.com', role: 'teacher', department: 'CS' },
    'admin@test.com': { id: '3', name: 'Admin User', email: 'admin@test.com', role: 'admin', department: 'Administration' }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      const user = mockUsers[formData.email] || {
        id: Date.now().toString(),
        name: 'Demo User',
        email: formData.email,
        role: formData.role
      };
      
      onLogin(user, 'mock-token-' + user.role);
      setLoading(false);
    }, 1000);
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
                  
                  <div className="text-center mt-4 pt-3 border-top">
                    <small className="text-muted">
                      Need help? <Link to="/contact" className="text-decoration-none">Contact Administrator</Link>
                    </small>
                  </div>
                </Card.Body>
              </Card>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login;