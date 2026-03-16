import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { LockIcon, MailIcon, KeyIcon } from '../components/Icons';
import LoginBackgroundFlow from '../components/LoginBackgroundFlow';

const ForgotPassword = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    otp: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleRequestOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await fetch('http://localhost:5000/api/auth/request-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: 'OTP sent to your email! Check your inbox.' });
        setStep(2);
      } else {
        setMessage({ type: 'danger', text: data.error || 'Failed to send OTP' });
      }
    } catch (error) {
      setMessage({ type: 'danger', text: 'Unable to connect to server' });
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    if (formData.newPassword !== formData.confirmPassword) {
      setMessage({ type: 'danger', text: 'Passwords do not match' });
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          otp: formData.otp,
          newPassword: formData.newPassword
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: 'Password reset successfully! Redirecting to login...' });
        setTimeout(() => {
          window.location.href = '/login';
        }, 2000);
      } else {
        setMessage({ type: 'danger', text: data.error || 'Failed to reset password' });
      }
    } catch (error) {
      setMessage({ type: 'danger', text: 'Unable to connect to server' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <LoginBackgroundFlow />
      <Container fluid>
        <Row className="min-vh-100 align-items-center justify-content-center">
          <Col md={5} lg={4}>
            <Card className="login-card border-0 shadow-lg">
              <Card.Header className="text-center py-3 login-card-header border-0">
                <LockIcon size={40} color="#6366f1" className="mb-2" />
                <h4 className="mb-0" style={{color: '#6366f1', fontWeight: '600'}}>Reset Password</h4>
                <p className="text-muted mt-1 mb-0">
                  {step === 1 ? 'Enter your email to receive OTP' : 'Enter OTP and new password'}
                </p>
              </Card.Header>
              <Card.Body className="p-4 login-card-body">
                {message.text && (
                  <Alert variant={message.type} dismissible onClose={() => setMessage({ type: '', text: '' })}>
                    {message.text}
                  </Alert>
                )}

                {step === 1 ? (
                  <Form onSubmit={handleRequestOTP}>
                    <Form.Group className="mb-4">
                      <Form.Label className="d-flex align-items-center fw-semibold">
                        <MailIcon size={16} className="me-2" />
                        Email Address
                      </Form.Label>
                      <Form.Control
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Enter your registered email"
                        className="py-2"
                        required
                      />
                      <Form.Text className="text-muted">
                        We'll send a 6-digit OTP to this email
                      </Form.Text>
                    </Form.Group>

                    <Button 
                      variant="primary" 
                      type="submit" 
                      disabled={loading} 
                      className="w-100 py-2"
                    >
                      {loading ? 'Sending OTP...' : 'Send OTP'}
                    </Button>
                  </Form>
                ) : (
                  <Form onSubmit={handleResetPassword}>
                    <Form.Group className="mb-3">
                      <Form.Label className="d-flex align-items-center fw-semibold">
                        <KeyIcon size={16} className="me-2" />
                        OTP Code
                      </Form.Label>
                      <Form.Control
                        type="text"
                        value={formData.otp}
                        onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                        placeholder="Enter 6-digit OTP"
                        maxLength={6}
                        className="py-2"
                        required
                      />
                      <Form.Text className="text-muted">
                        OTP is valid for 10 minutes
                      </Form.Text>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label className="d-flex align-items-center fw-semibold">
                        <LockIcon size={16} className="me-2" />
                        New Password
                      </Form.Label>
                      <Form.Control
                        type="password"
                        value={formData.newPassword}
                        onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                        placeholder="Enter new password (min 6 characters)"
                        minLength={6}
                        className="py-2"
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label className="d-flex align-items-center fw-semibold">
                        <LockIcon size={16} className="me-2" />
                        Confirm Password
                      </Form.Label>
                      <Form.Control
                        type="password"
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        placeholder="Re-enter new password"
                        minLength={6}
                        className="py-2"
                        required
                      />
                    </Form.Group>

                    <Button 
                      variant="primary" 
                      type="submit" 
                      disabled={loading} 
                      className="w-100 py-2 mb-2"
                    >
                      {loading ? 'Resetting Password...' : 'Reset Password'}
                    </Button>

                    <Button 
                      variant="link" 
                      onClick={() => {
                        setStep(1);
                        setFormData({ ...formData, otp: '', newPassword: '', confirmPassword: '' });
                        setMessage({ type: '', text: '' });
                      }}
                      className="w-100"
                    >
                      Didn't receive OTP? Request again
                    </Button>
                  </Form>
                )}

                <div className="text-center mt-4 pt-3 border-top">
                  <small className="text-muted">
                    Remember your password? <Link to="/login" className="text-decoration-none">Back to Login</Link>
                  </small>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ForgotPassword;
