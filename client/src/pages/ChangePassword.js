import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Tabs, Tab } from 'react-bootstrap';
import { LockIcon, MailIcon, KeyIcon } from '../components/Icons';

const ChangePassword = ({ user }) => {
  const [activeTab, setActiveTab] = useState('oldPassword');
  
  // Old Password Method
  const [oldPasswordData, setOldPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [oldPasswordMessage, setOldPasswordMessage] = useState({ type: '', text: '' });
  const [oldPasswordLoading, setOldPasswordLoading] = useState(false);
  
  // OTP Method
  const [otpData, setOtpData] = useState({
    email: user?.email || '',
    otp: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [otpMessage, setOtpMessage] = useState({ type: '', text: '' });
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  // Handle Old Password Method
  const handleOldPasswordSubmit = async (e) => {
    e.preventDefault();
    setOldPasswordLoading(true);
    setOldPasswordMessage({ type: '', text: '' });

    if (oldPasswordData.newPassword !== oldPasswordData.confirmPassword) {
      setOldPasswordMessage({ type: 'danger', text: 'New passwords do not match' });
      setOldPasswordLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          oldPassword: oldPasswordData.oldPassword,
          newPassword: oldPasswordData.newPassword
        })
      });

      const data = await response.json();

      if (response.ok) {
        setOldPasswordMessage({ type: 'success', text: 'Password changed successfully!' });
        setOldPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' });
      } else {
        setOldPasswordMessage({ type: 'danger', text: data.error || 'Failed to change password' });
      }
    } catch (error) {
      setOldPasswordMessage({ type: 'danger', text: 'Error connecting to server' });
    } finally {
      setOldPasswordLoading(false);
    }
  };

  // Request OTP
  const handleRequestOTP = async () => {
    setOtpLoading(true);
    setOtpMessage({ type: '', text: '' });

    try {
      const response = await fetch('http://localhost:5000/api/auth/request-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: otpData.email })
      });

      const data = await response.json();

      if (response.ok) {
        setOtpMessage({ type: 'success', text: '✅ OTP sent to your email! Check your inbox.' });
        setOtpSent(true);
      } else {
        setOtpMessage({ type: 'danger', text: data.error || 'Failed to send OTP' });
      }
    } catch (error) {
      setOtpMessage({ type: 'danger', text: 'Error connecting to server' });
    } finally {
      setOtpLoading(false);
    }
  };

  // Reset Password with OTP
  const handleOTPSubmit = async (e) => {
    e.preventDefault();
    setOtpLoading(true);
    setOtpMessage({ type: '', text: '' });

    if (otpData.newPassword !== otpData.confirmPassword) {
      setOtpMessage({ type: 'danger', text: 'New passwords do not match' });
      setOtpLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: otpData.email,
          otp: otpData.otp,
          newPassword: otpData.newPassword
        })
      });

      const data = await response.json();

      if (response.ok) {
        setOtpMessage({ type: 'success', text: 'Password reset successfully!' });
        setOtpData({ email: user?.email || '', otp: '', newPassword: '', confirmPassword: '' });
        setOtpSent(false);
      } else {
        setOtpMessage({ type: 'danger', text: data.error || 'Failed to reset password' });
      }
    } catch (error) {
      setOtpMessage({ type: 'danger', text: 'Error connecting to server' });
    } finally {
      setOtpLoading(false);
    }
  };

  return (
    <Container fluid className="py-4">
      <Row className="mb-4">
        <Col>
          <h2 className="d-flex align-items-center">
            <LockIcon size={32} className="me-2" />
            Change Password
          </h2>
          <p className="text-muted">Update your account password securely</p>
        </Col>
      </Row>

      <Row className="justify-content-center">
        <Col lg={8}>
          <Card className="shadow-sm">
            <Card.Body className="p-4">
              <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k)} className="mb-4">
                
                {/* Old Password Method */}
                <Tab eventKey="oldPassword" title="Using Old Password">
                  <div className="mt-4">
                    {oldPasswordMessage.text && (
                      <Alert variant={oldPasswordMessage.type} dismissible onClose={() => setOldPasswordMessage({ type: '', text: '' })}>
                        {oldPasswordMessage.text}
                      </Alert>
                    )}

                    <Form onSubmit={handleOldPasswordSubmit}>
                      <Form.Group className="mb-3">
                        <Form.Label className="d-flex align-items-center">
                          <LockIcon size={16} className="me-2" />
                          Old Password
                        </Form.Label>
                        <Form.Control
                          type="password"
                          value={oldPasswordData.oldPassword}
                          onChange={(e) => setOldPasswordData({ ...oldPasswordData, oldPassword: e.target.value })}
                          placeholder="Enter your current password"
                          required
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label className="d-flex align-items-center">
                          <KeyIcon size={16} className="me-2" />
                          New Password
                        </Form.Label>
                        <Form.Control
                          type="password"
                          value={oldPasswordData.newPassword}
                          onChange={(e) => setOldPasswordData({ ...oldPasswordData, newPassword: e.target.value })}
                          placeholder="Enter new password (min 6 characters)"
                          minLength={6}
                          required
                        />
                      </Form.Group>

                      <Form.Group className="mb-4">
                        <Form.Label className="d-flex align-items-center">
                          <KeyIcon size={16} className="me-2" />
                          Confirm New Password
                        </Form.Label>
                        <Form.Control
                          type="password"
                          value={oldPasswordData.confirmPassword}
                          onChange={(e) => setOldPasswordData({ ...oldPasswordData, confirmPassword: e.target.value })}
                          placeholder="Re-enter new password"
                          minLength={6}
                          required
                        />
                      </Form.Group>

                      <Button variant="primary" type="submit" disabled={oldPasswordLoading} className="w-100">
                        {oldPasswordLoading ? 'Changing Password...' : 'Change Password'}
                      </Button>
                    </Form>
                  </div>
                </Tab>

                {/* OTP Method */}
                <Tab eventKey="otp" title="Using OTP (Email)">
                  <div className="mt-4">
                    {otpMessage.text && (
                      <Alert variant={otpMessage.type} dismissible onClose={() => setOtpMessage({ type: '', text: '' })}>
                        {otpMessage.text}
                      </Alert>
                    )}

                    <Form onSubmit={handleOTPSubmit}>
                      <Form.Group className="mb-3">
                        <Form.Label className="d-flex align-items-center">
                          <MailIcon size={16} className="me-2" />
                          Email Address
                        </Form.Label>
                        <div className="d-flex gap-2">
                          <Form.Control
                            type="email"
                            value={otpData.email}
                            onChange={(e) => setOtpData({ ...otpData, email: e.target.value })}
                            placeholder="Enter your registered email"
                            required
                            disabled={otpSent}
                          />
                          <Button 
                            variant="outline-primary" 
                            onClick={handleRequestOTP}
                            disabled={otpLoading || otpSent}
                            style={{ minWidth: '120px' }}
                          >
                            {otpSent ? '✓ OTP Sent' : 'Send OTP'}
                          </Button>
                        </div>
                        <Form.Text className="text-muted">
                          Click "Send OTP" to receive a 6-digit code via email
                        </Form.Text>
                      </Form.Group>

                      {otpSent && (
                        <>
                          <Form.Group className="mb-3">
                            <Form.Label className="d-flex align-items-center">
                              <KeyIcon size={16} className="me-2" />
                              OTP Code
                            </Form.Label>
                            <Form.Control
                              type="text"
                              value={otpData.otp}
                              onChange={(e) => setOtpData({ ...otpData, otp: e.target.value })}
                              placeholder="Enter 6-digit OTP"
                              maxLength={6}
                              required
                            />
                            <Form.Text className="text-muted">
                              OTP is valid for 10 minutes
                            </Form.Text>
                          </Form.Group>

                          <Form.Group className="mb-3">
                            <Form.Label className="d-flex align-items-center">
                              <LockIcon size={16} className="me-2" />
                              New Password
                            </Form.Label>
                            <Form.Control
                              type="password"
                              value={otpData.newPassword}
                              onChange={(e) => setOtpData({ ...otpData, newPassword: e.target.value })}
                              placeholder="Enter new password (min 6 characters)"
                              minLength={6}
                              required
                            />
                          </Form.Group>

                          <Form.Group className="mb-4">
                            <Form.Label className="d-flex align-items-center">
                              <LockIcon size={16} className="me-2" />
                              Confirm New Password
                            </Form.Label>
                            <Form.Control
                              type="password"
                              value={otpData.confirmPassword}
                              onChange={(e) => setOtpData({ ...otpData, confirmPassword: e.target.value })}
                              placeholder="Re-enter new password"
                              minLength={6}
                              required
                            />
                          </Form.Group>

                          <Button variant="primary" type="submit" disabled={otpLoading} className="w-100">
                            {otpLoading ? 'Resetting Password...' : 'Reset Password'}
                          </Button>
                        </>
                      )}
                    </Form>

                    {otpSent && (
                      <div className="text-center mt-3">
                        <Button 
                          variant="link" 
                          onClick={() => {
                            setOtpSent(false);
                            setOtpData({ ...otpData, otp: '', newPassword: '', confirmPassword: '' });
                          }}
                        >
                          Didn't receive OTP? Request again
                        </Button>
                      </div>
                    )}
                  </div>
                </Tab>
              </Tabs>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ChangePassword;
