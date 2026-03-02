import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button, Form, Modal } from 'react-bootstrap';

const Users = ({ user }) => {
  const [users, setUsers] = useState([]);
  const [queries, setQueries] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [filterRole, setFilterRole] = useState('all');
  const [activeTab, setActiveTab] = useState('users');

  useEffect(() => {
    // Mock users data for admin
    setUsers([
      { id: '1', name: 'John Doe', email: 'john@test.com', role: 'student', section: 'A', status: 'active', lastLogin: '2024-01-15' },
      { id: '2', name: 'Jane Smith', email: 'jane@test.com', role: 'student', section: 'B', status: 'active', lastLogin: '2024-01-14' },
      { id: '3', name: 'Dr. Smith', email: 'smith@test.com', role: 'teacher', department: 'Mathematics', status: 'active', lastLogin: '2024-01-15' },
      { id: '4', name: 'Prof. Johnson', email: 'johnson@test.com', role: 'teacher', department: 'Physics', status: 'active', lastLogin: '2024-01-13' },
      { id: '5', name: 'Admin User', email: 'admin@test.com', role: 'admin', department: 'Administration', status: 'active', lastLogin: '2024-01-15' }
    ]);
    
    // Load queries from localStorage
    const savedQueries = JSON.parse(localStorage.getItem('adminQueries') || '[]');
    setQueries(savedQueries);
  }, []);

  const getRoleBadge = (role) => {
    const colors = { student: 'primary', teacher: 'success', admin: 'danger' };
    return colors[role] || 'secondary';
  };

  const filteredUsers = filterRole === 'all' 
    ? users 
    : users.filter(u => u.role === filterRole);

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <h3>Admin Panel</h3>
          <p className="text-muted">Manage users and support queries</p>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col>
          <Button 
            variant={activeTab === 'users' ? 'primary' : 'outline-primary'} 
            className="me-2"
            onClick={() => setActiveTab('users')}
          >
            Users ({users.length})
          </Button>
          <Button 
            variant={activeTab === 'queries' ? 'primary' : 'outline-primary'}
            onClick={() => setActiveTab('queries')}
          >
            Support Queries ({queries.length})
          </Button>
        </Col>
      </Row>

      {activeTab === 'queries' && (
        <Row>
          <Col>
            <Card>
              <Card.Header>
                <h5>Support Queries</h5>
              </Card.Header>
              <Card.Body>
                {queries.length === 0 ? (
                  <p className="text-muted">No support queries yet.</p>
                ) : (
                  <Table striped bordered hover responsive>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Message</th>
                        <th>Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {queries.map(query => (
                        <tr key={query.id}>
                          <td>Anonymous User</td>
                          <td>-</td>
                          <td>{query.problem ? query.problem.substring(0, 100) : query.message?.substring(0, 100)}...</td>
                          <td>{new Date(query.timestamp).toLocaleDateString()}</td>
                          <td>
                            <Badge bg="warning">{query.status}</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      {activeTab === 'users' && (
        <>
          <Row className="mb-3">
            <Col md={4}>
              <Form.Select 
                value={filterRole} 
                onChange={(e) => setFilterRole(e.target.value)}
              >
                <option value="all">All Roles</option>
                <option value="student">Students</option>
                <option value="teacher">Teachers</option>
                <option value="admin">Admins</option>
              </Form.Select>
            </Col>
            <Col xs="auto">
              <Button variant="primary" onClick={() => setShowModal(true)}>
                Add New User
              </Button>
            </Col>
          </Row>

          <Row>
            <Col>
              <Card>
                <Card.Header>
                  <h5>Users List ({filteredUsers.length} users)</h5>
                </Card.Header>
                <Card.Body>
                  <Table striped bordered hover responsive>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Section/Department</th>
                        <th>Status</th>
                        <th>Last Login</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map(u => (
                        <tr key={u.id}>
                          <td>{u.name}</td>
                          <td>{u.email}</td>
                          <td>
                            <Badge bg={getRoleBadge(u.role)}>
                              {u.role.charAt(0).toUpperCase() + u.role.slice(1)}
                            </Badge>
                          </td>
                          <td>{u.section || u.department}</td>
                          <td>
                            <Badge bg={u.status === 'active' ? 'success' : 'secondary'}>
                              {u.status}
                            </Badge>
                          </td>
                          <td>{u.lastLogin}</td>
                          <td>
                            <Button size="sm" variant="outline-primary" className="me-2">
                              Edit
                            </Button>
                            <Button size="sm" variant="outline-warning" className="me-2">
                              Reset Password
                            </Button>
                            <Button size="sm" variant="outline-danger">
                              Deactivate
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row className="mt-4">
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h4 className="text-primary">{users.filter(u => u.role === 'student').length}</h4>
                  <p>Students</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h4 className="text-success">{users.filter(u => u.role === 'teacher').length}</h4>
                  <p>Teachers</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h4 className="text-danger">{users.filter(u => u.role === 'admin').length}</h4>
                  <p>Admins</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h4 className="text-info">{users.filter(u => u.status === 'active').length}</h4>
                  <p>Active Users</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </>
      )}

      {/* Add User Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New User</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" placeholder="Full name" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="email@example.com" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Role</Form.Label>
              <Form.Select>
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="admin">Admin</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Section/Department</Form.Label>
              <Form.Control type="text" placeholder="A or Computer Science" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => setShowModal(false)}>
            Create User
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Users;