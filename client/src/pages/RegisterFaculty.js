import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Table, Badge, Alert } from 'react-bootstrap';
import { UserIcon, TrashIcon } from '../components/Icons';

const RegisterFaculty = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    department: '',
    employeeId: '',
    phone: '',
    specialization: '',
    joiningDate: ''
  });
  const [faculty, setFaculty] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchFaculty();
  }, []);

  const fetchFaculty = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/faculty');
      const data = await response.json();
      setFaculty(data.faculty || []);
    } catch (error) {
      console.error('Error fetching faculty:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await fetch('http://localhost:5000/api/admin/faculty/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        const emailStatus = data.emailSent 
          ? '✅ Credentials sent to email successfully!' 
          : '⚠️ Faculty registered but email sending failed';
        setMessage({ 
          type: data.emailSent ? 'success' : 'warning', 
          text: `${data.message}. ${emailStatus}` 
        });
        setFormData({
          name: '',
          email: '',
          password: '',
          department: '',
          employeeId: '',
          phone: '',
          specialization: '',
          joiningDate: ''
        });
        fetchFaculty();
      } else {
        setMessage({ type: 'danger', text: data.error || 'Registration failed' });
      }
    } catch (error) {
      setMessage({ type: 'danger', text: 'Error connecting to server' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (facultyId) => {
    if (!window.confirm('Are you sure you want to delete this faculty member?')) return;

    try {
      const response = await fetch(`http://localhost:5000/api/admin/faculty/${facultyId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'Faculty deleted successfully' });
        fetchFaculty();
      } else {
        setMessage({ type: 'danger', text: 'Failed to delete faculty' });
      }
    } catch (error) {
      setMessage({ type: 'danger', text: 'Error connecting to server' });
    }
  };

  return (
    <Container fluid className="py-4">
      <Row className="mb-4">
        <Col>
          <h2 className="text-primary" style={{fontWeight: '700'}}>Faculty Registration</h2>
          <p className="text-muted">Register and manage faculty accounts</p>
        </Col>
      </Row>

      {message.text && (
        <Alert 
          variant={message.type} 
          onClose={() => setMessage({ type: '', text: '' })} 
          dismissible
          style={{borderRadius: '12px', border: 'none'}}
        >
          {message.text}
        </Alert>
      )}

      <Row>
        <Col lg={5}>
          <Card className="shadow-lg border-0 mb-4" style={{borderRadius: '20px'}}>
            <Card.Body className="p-4">
              <div className="d-flex align-items-center mb-4 pb-3 border-bottom">
                <div style={{
                  width: '45px',
                  height: '45px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '15px'
                }}>
                  <UserIcon size={22} color="white" />
                </div>
                <h5 className="mb-0 text-primary" style={{fontSize: '1.3rem', fontWeight: '600'}}>Register New Faculty</h5>
              </div>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label style={{fontWeight: '500'}}>Full Name *</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Dr. John Smith"
                    style={{borderRadius: '10px', padding: '12px'}}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label style={{fontWeight: '500'}}>Email *</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john.smith@university.edu"
                    style={{borderRadius: '10px', padding: '12px'}}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label style={{fontWeight: '500'}}>Password *</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="Minimum 6 characters"
                    minLength={6}
                    style={{borderRadius: '10px', padding: '12px'}}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label style={{fontWeight: '500'}}>Department *</Form.Label>
                  <Form.Select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                    style={{borderRadius: '10px', padding: '12px'}}
                  >
                    <option value="">Select Department</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Information Technology">Information Technology</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Mechanical">Mechanical</option>
                    <option value="Civil">Civil</option>
                    <option value="Electrical">Electrical</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label style={{fontWeight: '500'}}>Employee ID *</Form.Label>
                  <Form.Control
                    type="text"
                    name="employeeId"
                    value={formData.employeeId}
                    onChange={handleChange}
                    required
                    placeholder="EMP001"
                    style={{borderRadius: '10px', padding: '12px'}}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label style={{fontWeight: '500'}}>Phone</Form.Label>
                  <Form.Control
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 234 567 8900"
                    style={{borderRadius: '10px', padding: '12px'}}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label style={{fontWeight: '500'}}>Specialization</Form.Label>
                  <Form.Control
                    type="text"
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    placeholder="Machine Learning, Data Science"
                    style={{borderRadius: '10px', padding: '12px'}}
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label style={{fontWeight: '500'}}>Joining Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="joiningDate"
                    value={formData.joiningDate}
                    onChange={handleChange}
                    style={{borderRadius: '10px', padding: '12px'}}
                  />
                </Form.Group>

                <Button 
                  variant="primary" 
                  type="submit" 
                  disabled={loading} 
                  className="w-100"
                  style={{
                    borderRadius: '12px', 
                    padding: '12px', 
                    fontWeight: '600',
                    background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                    border: 'none'
                  }}
                >
                  {loading ? '⏳ Registering...' : '✅ Register Faculty'}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={7}>
          <Card className="shadow-lg border-0" style={{borderRadius: '20px'}}>
            <Card.Body className="p-4">
              <h5 className="mb-4 text-primary" style={{fontWeight: '600'}}>Registered Faculty ({faculty.length})</h5>
              <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                <Table hover className="align-middle">
                  <thead style={{background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', color: 'white', position: 'sticky', top: 0, zIndex: 1}}>
                    <tr>
                      <th style={{borderRadius: '12px 0 0 0', padding: '15px'}}>Name</th>
                      <th style={{padding: '15px'}}>Email</th>
                      <th style={{padding: '15px'}}>Department</th>
                      <th style={{padding: '15px'}}>Employee ID</th>
                      <th style={{padding: '15px'}}>Status</th>
                      <th style={{borderRadius: '0 12px 0 0', padding: '15px'}}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {faculty.length > 0 ? (
                      faculty.map((f) => (
                        <tr key={f.id} style={{transition: 'all 0.3s ease'}}>
                          <td style={{padding: '15px', fontWeight: '500'}}>{f.name}</td>
                          <td style={{padding: '15px'}}>{f.email}</td>
                          <td style={{padding: '15px'}}>{f.department}</td>
                          <td style={{padding: '15px'}}>
                            <Badge bg="secondary" style={{padding: '6px 12px', borderRadius: '8px', fontWeight: '500'}}>
                              {f.employeeId}
                            </Badge>
                          </td>
                          <td style={{padding: '15px'}}>
                            <Badge bg="success" style={{padding: '6px 12px', borderRadius: '8px', fontWeight: '500'}}>
                              Active
                            </Badge>
                          </td>
                          <td style={{padding: '15px'}}>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => handleDelete(f.id)}
                              style={{borderRadius: '8px', padding: '6px 12px'}}
                            >
                              <TrashIcon size={14} /> Delete
                            </Button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center text-muted py-5">
                          <div style={{fontSize: '3rem', marginBottom: '10px'}}>👥</div>
                          <div>No faculty registered yet</div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default RegisterFaculty;
