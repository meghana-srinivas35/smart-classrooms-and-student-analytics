import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button, Form, Modal, Alert } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';

const Users = ({ user }) => {
  const location = useLocation();
  const [users, setUsers] = useState([]);
  const [queries, setQueries] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [filterRole, setFilterRole] = useState('all');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [activeTab, setActiveTab] = useState('users');
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState('success');
  
  // Form state for new user
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'student',
    department: '',
    section: '',
    subject: '',
    password: '',
    generatePassword: true
  });
  const [showPassword, setShowPassword] = useState(false);
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    // Fetch users from backend API
    fetchUsers();
    
    // Fetch support queries from backend
    fetchQueries();
    
    // Check if navigation state has filter parameters
    if (location.state) {
      if (location.state.filter === 'students') {
        setFilterRole('student');
      } else if (location.state.filter === 'teachers') {
        setFilterRole('teacher');
      }
      
      if (location.state.department) {
        setFilterDepartment(location.state.department);
      }
    }
  }, [location]);
  
  const fetchUsers = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/users');
      const data = await response.json();
      if (data.users) {
        setUsers(data.users);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };
  
  const fetchQueries = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/support/queries');
      const data = await response.json();
      setQueries(data.queries || []);
    } catch (error) {
      console.error('Error fetching queries:', error);
    }
  };
  
  const handleDeleteQuery = async (queryId) => {
    if (!window.confirm('Are you sure you want to delete this query?')) return;
    
    try {
      const response = await fetch(`http://localhost:5000/api/support/queries/${queryId}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        fetchQueries();
      }
    } catch (error) {
      console.error('Error deleting query:', error);
    }
  };
  
  const handleUpdateStatus = async (queryId, status) => {
    try {
      const response = await fetch(`http://localhost:5000/api/support/queries/${queryId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      
      if (response.ok) {
        fetchQueries();
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleAddUser = async () => {
    // Validate form
    if (!newUser.name.trim() || !newUser.email.trim()) {
      setAlertMessage('Please fill in all required fields');
      setAlertType('danger');
      setShowAlert(true);
      return;
    }

    // Generate password if needed
    let finalPassword = newUser.password;
    if (newUser.generatePassword || !newUser.password.trim()) {
      finalPassword = generateRandomPassword();
      setGeneratedPassword(finalPassword);
    }

    try {
      const response = await fetch('http://localhost:5000/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newUser.name.trim(),
          email: newUser.email.trim().toLowerCase(),
          password: finalPassword,
          role: newUser.role,
          department: newUser.department.trim() || (newUser.role === 'student' ? 'Computer Science' : 'Administration'),
          section: newUser.section.trim() || (newUser.role === 'student' ? 'A' : ''),
          subject: newUser.subject.trim() || '',
          enrollmentNumber: newUser.role === 'student' ? `STU${Date.now()}` : undefined,
          employeeId: newUser.role === 'teacher' ? `EMP${Date.now()}` : undefined
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Refresh users list
        fetchUsers();
        
        // Reset form
        setNewUser({
          name: '',
          email: '',
          role: 'student',
          department: '',
          section: '',
          subject: '',
          password: '',
          generatePassword: true
        });
        
        // Close modal and show success message with password
        setShowModal(false);
        setAlertMessage(
          `User ${data.user.name} added successfully! \n` +
          `Email: ${data.user.email} \n` +
          `Password: ${finalPassword} \n` +
          `Please share these credentials with the user.`
        );
        setAlertType('success');
        setShowAlert(true);
        
        // Hide alert after 10 seconds
        setTimeout(() => setShowAlert(false), 10000);
      } else {
        setAlertMessage(data.error || 'Failed to create user');
        setAlertType('danger');
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 5000);
      }
    } catch (error) {
      console.error('Error creating user:', error);
      setAlertMessage(`Failed to create user: ${error.message}. Make sure backend server is running and database is connected.`);
      setAlertType('danger');
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 8000);
    }
  };

  const generateRandomPassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let password = '';
    for (let i = 0; i < 8; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  };

  const handleGeneratePassword = () => {
    const newPassword = generateRandomPassword();
    setNewUser({...newUser, password: newPassword});
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        const response = await fetch(`http://localhost:5000/api/admin/users/${userId}`, {
          method: 'DELETE'
        });

        if (response.ok) {
          fetchUsers();
          setAlertMessage('User deleted successfully!');
          setAlertType('success');
          setShowAlert(true);
          setTimeout(() => setShowAlert(false), 3000);
        } else {
          const data = await response.json();
          setAlertMessage(data.error || 'Failed to delete user');
          setAlertType('danger');
          setShowAlert(true);
        }
      } catch (error) {
        console.error('Error deleting user:', error);
        setAlertMessage('Failed to delete user');
        setAlertType('danger');
        setShowAlert(true);
      }
    }
  };

  const handleShowPassword = (user) => {
    const password = user.password || 'password123';
    setAlertMessage(
      `Login Credentials for ${user.name}:\n\n` +
      `Email: ${user.email}\n` +
      `Password: ${password}\n\n` +
      `Please share these credentials securely with the user.`
    );
    setAlertType('info');
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 8000);
  };

  const handleEditUser = (user) => {
    setEditingUser({
      ...user,
      subject: user.subject || '', // Ensure subject is initialized
      newPassword: ''
    });
    setShowEditModal(true);
  };

  const handleUpdateUser = async () => {
    if (!editingUser.name.trim() || !editingUser.email.trim()) {
      setAlertMessage('Please fill in all required fields');
      setAlertType('danger');
      setShowAlert(true);
      return;
    }

    try {
      const updateData = {
        name: editingUser.name.trim(),
        email: editingUser.email.trim().toLowerCase(),
        role: editingUser.role,
        department: editingUser.department ? editingUser.department.trim() : '',
        section: editingUser.section ? editingUser.section.trim() : '',
        subject: editingUser.subject ? editingUser.subject.trim() : ''
      };

      if (editingUser.newPassword && editingUser.newPassword.trim()) {
        updateData.password = editingUser.newPassword.trim();
      }

      console.log('Sending update data:', updateData); // Debug log

      const response = await fetch(`http://localhost:5000/api/admin/users/${editingUser.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateData)
      });

      const responseData = await response.json();
      console.log('Response:', responseData); // Debug log

      if (response.ok) {
        fetchUsers();
        setShowEditModal(false);
        setEditingUser(null);
        
        setAlertMessage('User updated successfully!');
        setAlertType('success');
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 3000);
      } else {
        setAlertMessage(responseData.error || 'Failed to update user');
        setAlertType('danger');
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 5000);
      }
    } catch (error) {
      console.error('Error updating user:', error);
      setAlertMessage(`Failed to update user: ${error.message}`);
      setAlertType('danger');
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 5000);
    }
  };

  const getRoleBadge = (role) => {
    const colors = { student: 'primary', teacher: 'success', admin: 'danger' };
    return colors[role] || 'secondary';
  };

  const filteredUsers = users.filter(u => {
    const roleMatch = filterRole === 'all' || u.role === filterRole;
    const deptMatch = filterDepartment === 'all' || u.department === filterDepartment;
    return roleMatch && deptMatch;
  });
  
  const departments = ['all', ...new Set(users.map(u => u.department).filter(Boolean))];

  return (
    <Container className="mt-4">
      {showAlert && (
        <Alert variant={alertType} dismissible onClose={() => setShowAlert(false)} className="mb-4">
          {alertMessage}
        </Alert>
      )}
      
      <Row className="mb-4">
        <Col>
          <h2 className="text-primary" style={{fontWeight: '700'}}>User Management</h2>
          <p className="text-muted">Manage students, teachers, and administrators</p>
        </Col>
      </Row>

      {/* Tab Navigation */}
      <Row className="mb-4">
        <Col>
          <div className="d-flex gap-2">
            <Button 
              variant={activeTab === 'users' ? 'primary' : 'outline-primary'} 
              className="px-4 py-2"
              style={{borderRadius: '12px', fontWeight: '500'}}
              onClick={() => setActiveTab('users')}
            >
              👥 Users ({users.length})
            </Button>
            <Button 
              variant={activeTab === 'queries' ? 'primary' : 'outline-primary'}
              className="px-4 py-2"
              style={{borderRadius: '12px', fontWeight: '500'}}
              onClick={() => setActiveTab('queries')}
            >
              💬 Support Queries ({queries.length})
            </Button>
          </div>
        </Col>
      </Row>

      {activeTab === 'queries' && (
        <Row>
          <Col>
            <Card className="shadow-lg border-0" style={{borderRadius: '20px'}}>
              <Card.Body className="p-4">
                <h5 className="mb-4 text-primary" style={{fontWeight: '600'}}>Support Queries</h5>
                {queries.length === 0 ? (
                  <div className="text-center py-5">
                    <p className="text-muted">No support queries yet.</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <Table hover className="align-middle">
                      <thead style={{background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', color: 'white'}}>
                        <tr>
                          <th style={{borderRadius: '12px 0 0 0', padding: '15px'}}>Name</th>
                          <th style={{padding: '15px'}}>Email</th>
                          <th style={{padding: '15px'}}>Message</th>
                          <th style={{padding: '15px'}}>Date</th>
                          <th style={{padding: '15px'}}>Status</th>
                          <th style={{borderRadius: '0 12px 0 0', padding: '15px'}}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {queries.map(query => (
                          <tr key={query.id} style={{transition: 'all 0.3s ease'}}>
                            <td style={{padding: '15px'}}>{query.name}</td>
                            <td style={{padding: '15px'}}>{query.email}</td>
                            <td style={{padding: '15px'}}>{query.message}</td>
                            <td style={{padding: '15px'}}>{new Date(query.submittedAt).toLocaleDateString()}</td>
                            <td style={{padding: '15px'}}>
                              <Form.Select 
                                size="sm" 
                                value={query.status}
                                onChange={(e) => handleUpdateStatus(query.id, e.target.value)}
                                style={{ width: '120px', borderRadius: '8px' }}
                              >
                                <option value="pending">Pending</option>
                                <option value="resolved">Resolved</option>
                              </Form.Select>
                            </td>
                            <td style={{padding: '15px'}}>
                              <Button 
                                size="sm" 
                                variant="outline-danger"
                                style={{borderRadius: '8px'}}
                                onClick={() => handleDeleteQuery(query.id)}
                              >
                                Delete
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      {activeTab === 'users' && (
        <>
          {/* Filters */}
          <Row className="mb-4">
            <Col md={3}>
              <Form.Select 
                value={filterRole} 
                onChange={(e) => setFilterRole(e.target.value)}
                style={{borderRadius: '12px', padding: '10px'}}
              >
                <option value="all">All Roles</option>
                <option value="student">Students</option>
                <option value="teacher">Teachers</option>
                <option value="admin">Admins</option>
              </Form.Select>
            </Col>
            <Col md={3}>
              <Form.Select 
                value={filterDepartment} 
                onChange={(e) => setFilterDepartment(e.target.value)}
                style={{borderRadius: '12px', padding: '10px'}}
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>
                    {dept === 'all' ? 'All Departments' : dept}
                  </option>
                ))}
              </Form.Select>
            </Col>
            <Col md={3}>
              <Button 
                variant="outline-secondary" 
                style={{borderRadius: '12px', padding: '10px 20px'}}
                onClick={() => {
                  setFilterRole('all');
                  setFilterDepartment('all');
                }}
              >
                🔄 Clear Filters
              </Button>
            </Col>
            <Col md={3} className="text-end">
              <Button 
                variant="primary" 
                style={{borderRadius: '12px', padding: '10px 20px', fontWeight: '500'}}
                onClick={() => setShowModal(true)}
              >
                ➕ Add New User
              </Button>
            </Col>
          </Row>

          {/* Users Table */}
          <Row>
            <Col>
              <Card className="shadow-lg border-0" style={{borderRadius: '20px'}}>
                <Card.Body className="p-4">
                  <h5 className="mb-4 text-primary" style={{fontWeight: '600'}}>Users List ({filteredUsers.length} users)</h5>
                  <div className="table-responsive">
                    <Table hover className="align-middle">
                      <thead style={{background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', color: 'white'}}>
                        <tr>
                          <th style={{borderRadius: '12px 0 0 0', padding: '15px'}}>Name</th>
                          <th style={{padding: '15px'}}>Email</th>
                          <th style={{padding: '15px'}}>Role</th>
                          <th style={{padding: '15px'}}>Department</th>
                          <th style={{padding: '15px'}}>Section</th>
                          <th style={{padding: '15px'}}>Subject</th>
                          <th style={{padding: '15px'}}>Status</th>
                          <th style={{borderRadius: '0 12px 0 0', padding: '15px'}}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredUsers.map(u => (
                          <tr key={u.id} style={{transition: 'all 0.3s ease'}}>
                            <td style={{padding: '15px', fontWeight: '500'}}>{u.name}</td>
                            <td style={{padding: '15px'}}>{u.email}</td>
                            <td style={{padding: '15px'}}>
                              <Badge 
                                bg={getRoleBadge(u.role)}
                                style={{padding: '6px 12px', borderRadius: '8px', fontWeight: '500'}}
                              >
                                {u.role.charAt(0).toUpperCase() + u.role.slice(1)}
                              </Badge>
                            </td>
                            <td style={{padding: '15px'}}>{u.department || '-'}</td>
                            <td style={{padding: '15px'}}>{u.section || '-'}</td>
                            <td style={{padding: '15px'}}>
                              {u.role === 'teacher' && u.subject ? (
                                <Badge bg="info" style={{padding: '4px 8px', borderRadius: '6px'}}>
                                  {u.subject}
                                </Badge>
                              ) : '-'}
                            </td>
                            <td style={{padding: '15px'}}>
                              <Badge 
                                bg={u.status === 'active' ? 'success' : 'secondary'}
                                style={{padding: '6px 12px', borderRadius: '8px', fontWeight: '500'}}
                              >
                                {u.status}
                              </Badge>
                            </td>
                            <td style={{padding: '15px'}}>
                              <div className="d-flex gap-2">
                                <Button 
                                  size="sm" 
                                  variant="outline-info"
                                  style={{borderRadius: '8px', padding: '5px 12px'}}
                                  onClick={() => handleShowPassword(u)}
                                >
                                  Show Password
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline-primary"
                                  style={{borderRadius: '8px', padding: '5px 12px'}}
                                  onClick={() => handleEditUser(u)}
                                >
                                  Edit
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline-danger"
                                  style={{borderRadius: '8px', padding: '5px 12px'}}
                                  onClick={() => handleDeleteUser(u.id)}
                                >
                                  Delete
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Stats Cards */}
          <Row className="mt-4 g-3">
            <Col md={3}>
              <Card className="shadow-sm border-0 h-100" style={{borderRadius: '15px', background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', color: 'white'}}>
                <Card.Body className="text-center p-4">
                  <h2 style={{fontSize: '2.5rem', fontWeight: '700'}}>{users.filter(u => u.role === 'student').length}</h2>
                  <p className="mb-0" style={{fontSize: '1rem', opacity: '0.9'}}>Students</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="shadow-sm border-0 h-100" style={{borderRadius: '15px', background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)', color: 'white'}}>
                <Card.Body className="text-center p-4">
                  <h2 style={{fontSize: '2.5rem', fontWeight: '700'}}>{users.filter(u => u.role === 'teacher').length}</h2>
                  <p className="mb-0" style={{fontSize: '1rem', opacity: '0.9'}}>Teachers</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="shadow-sm border-0 h-100" style={{borderRadius: '15px', background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)', color: 'white'}}>
                <Card.Body className="text-center p-4">
                  <h2 style={{fontSize: '2.5rem', fontWeight: '700'}}>{users.filter(u => u.role === 'admin').length}</h2>
                  <p className="mb-0" style={{fontSize: '1rem', opacity: '0.9'}}>Admins</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="shadow-sm border-0 h-100" style={{borderRadius: '15px', background: 'linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%)', color: 'white'}}>
                <Card.Body className="text-center p-4">
                  <h2 style={{fontSize: '2.5rem', fontWeight: '700'}}>{users.filter(u => u.status === 'active').length}</h2>
                  <p className="mb-0" style={{fontSize: '1rem', opacity: '0.9'}}>Active Users</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </>
      )}

      {/* Add User Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton style={{borderRadius: '20px 20px 0 0', background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', color: 'white', border: 'none'}}>
          <Modal.Title>Add New User</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{padding: '30px'}}>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label style={{fontWeight: '500'}}>Name *</Form.Label>
              <Form.Control 
                type="text" 
                placeholder="Full name" 
                style={{borderRadius: '10px', padding: '10px'}} 
                value={newUser.name}
                onChange={(e) => setNewUser({...newUser, name: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label style={{fontWeight: '500'}}>Email *</Form.Label>
              <Form.Control 
                type="email" 
                placeholder="email@example.com" 
                style={{borderRadius: '10px', padding: '10px'}} 
                value={newUser.email}
                onChange={(e) => setNewUser({...newUser, email: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label style={{fontWeight: '500'}}>Role *</Form.Label>
              <Form.Select 
                style={{borderRadius: '10px', padding: '10px'}}
                value={newUser.role}
                onChange={(e) => setNewUser({...newUser, role: e.target.value})}
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="admin">Admin</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label style={{fontWeight: '500'}}>Department</Form.Label>
              <Form.Control 
                type="text" 
                placeholder="Computer Science" 
                style={{borderRadius: '10px', padding: '10px'}} 
                value={newUser.department}
                onChange={(e) => setNewUser({...newUser, department: e.target.value})}
              />
            </Form.Group>
            {(newUser.role === 'student' || newUser.role === 'teacher') && (
              <Form.Group className="mb-3">
                <Form.Label style={{fontWeight: '500'}}>Section {newUser.role === 'teacher' ? '(Assigned Sections)' : ''}</Form.Label>
                {newUser.role === 'teacher' ? (
                  <>
                    <Form.Control 
                      type="text" 
                      placeholder="A,B,C (comma-separated for multiple sections)" 
                      style={{borderRadius: '10px', padding: '10px'}} 
                      value={newUser.section}
                      onChange={(e) => setNewUser({...newUser, section: e.target.value})}
                    />
                    <Form.Text className="text-muted">
                      Enter sections separated by commas (e.g., A,B,C) for teachers assigned to multiple sections
                    </Form.Text>
                  </>
                ) : (
                  <Form.Control 
                    type="text" 
                    placeholder="A" 
                    style={{borderRadius: '10px', padding: '10px'}} 
                    value={newUser.section}
                    onChange={(e) => setNewUser({...newUser, section: e.target.value})}
                  />
                )}
              </Form.Group>
            )}
            {newUser.role === 'teacher' && (
              <Form.Group className="mb-3">
                <Form.Label style={{fontWeight: '500'}}>Subject (Teaching)</Form.Label>
                <Form.Control 
                  type="text" 
                  placeholder="Mathematics, Physics, Computer Science" 
                  style={{borderRadius: '10px', padding: '10px'}} 
                  value={newUser.subject || ''}
                  onChange={(e) => setNewUser({...newUser, subject: e.target.value})}
                />
                <Form.Text className="text-muted">
                  Primary subject this teacher will teach
                </Form.Text>
              </Form.Group>
            )}
            
            <Form.Group className="mb-3">
              <Form.Label style={{fontWeight: '500'}}>Password Setup</Form.Label>
              <div className="d-flex gap-2 mb-2">
                <Form.Check 
                  type="radio"
                  id="auto-generate"
                  name="passwordOption"
                  label="Auto-generate secure password"
                  checked={newUser.generatePassword}
                  onChange={() => setNewUser({...newUser, generatePassword: true, password: ''})}
                />
              </div>
              <div className="d-flex gap-2 mb-3">
                <Form.Check 
                  type="radio"
                  id="custom-password"
                  name="passwordOption"
                  label="Set custom password"
                  checked={!newUser.generatePassword}
                  onChange={() => setNewUser({...newUser, generatePassword: false})}
                />
              </div>
              
              {!newUser.generatePassword && (
                <div className="d-flex gap-2">
                  <Form.Control 
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter password" 
                    style={{borderRadius: '10px', padding: '10px'}} 
                    value={newUser.password}
                    onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                  />
                  <Button 
                    variant="outline-secondary"
                    style={{borderRadius: '10px'}}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </Button>
                  <Button 
                    variant="outline-primary"
                    style={{borderRadius: '10px'}}
                    onClick={handleGeneratePassword}
                  >
                    Generate
                  </Button>
                </div>
              )}
              
              {newUser.generatePassword && (
                <div className="alert alert-info" style={{borderRadius: '10px', fontSize: '0.9rem'}}>
                  📝 A secure 8-character password will be automatically generated and displayed after user creation.
                </div>
              )}
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer style={{border: 'none', padding: '20px 30px'}}>
          <Button variant="secondary" onClick={() => setShowModal(false)} style={{borderRadius: '10px', padding: '10px 20px'}}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleAddUser} style={{borderRadius: '10px', padding: '10px 20px', fontWeight: '500'}}>
            Create User
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Edit User Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} size="lg">
        <Modal.Header closeButton style={{borderRadius: '20px 20px 0 0', background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', color: 'white', border: 'none'}}>
          <Modal.Title>Edit User - {editingUser?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{padding: '30px'}}>
          {editingUser && (
            <Form>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label style={{fontWeight: '500'}}>Name *</Form.Label>
                    <Form.Control 
                      type="text" 
                      placeholder="Full name" 
                      style={{borderRadius: '10px', padding: '10px'}} 
                      value={editingUser.name}
                      onChange={(e) => setEditingUser({...editingUser, name: e.target.value})}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label style={{fontWeight: '500'}}>Email *</Form.Label>
                    <Form.Control 
                      type="email" 
                      placeholder="email@example.com" 
                      style={{borderRadius: '10px', padding: '10px'}} 
                      value={editingUser.email}
                      onChange={(e) => setEditingUser({...editingUser, email: e.target.value})}
                    />
                  </Form.Group>
                </Col>
              </Row>
              
              <Row>
                <Col md={4}>
                  <Form.Group className="mb-3">
                    <Form.Label style={{fontWeight: '500'}}>Role *</Form.Label>
                    <Form.Select 
                      style={{borderRadius: '10px', padding: '10px'}}
                      value={editingUser.role}
                      onChange={(e) => setEditingUser({...editingUser, role: e.target.value})}
                    >
                      <option value="student">Student</option>
                      <option value="teacher">Teacher</option>
                      <option value="admin">Admin</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group className="mb-3">
                    <Form.Label style={{fontWeight: '500'}}>Department</Form.Label>
                    <Form.Control 
                      type="text" 
                      placeholder="Computer Science" 
                      style={{borderRadius: '10px', padding: '10px'}} 
                      value={editingUser.department || ''}
                      onChange={(e) => setEditingUser({...editingUser, department: e.target.value})}
                    />
                  </Form.Group>
                </Col>
                {(editingUser.role === 'student' || editingUser.role === 'teacher') && (
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label style={{fontWeight: '500'}}>Section {editingUser.role === 'teacher' ? '(Assigned)' : ''}</Form.Label>
                      {editingUser.role === 'teacher' ? (
                        <>
                          <Form.Control 
                            type="text" 
                            placeholder="A,B,C (comma-separated)" 
                            style={{borderRadius: '10px', padding: '10px'}} 
                            value={editingUser.section || ''}
                            onChange={(e) => setEditingUser({...editingUser, section: e.target.value})}
                          />
                          <Form.Text className="text-muted">
                            Multiple sections: A,B,C
                          </Form.Text>
                        </>
                      ) : (
                        <Form.Control 
                          type="text" 
                          placeholder="A" 
                          style={{borderRadius: '10px', padding: '10px'}} 
                          value={editingUser.section || ''}
                          onChange={(e) => setEditingUser({...editingUser, section: e.target.value})}
                        />
                      )}
                    </Form.Group>
                  </Col>
                )}
              </Row>
              
              {editingUser.role === 'teacher' && (
                <Form.Group className="mb-3">
                  <Form.Label style={{fontWeight: '500'}}>Subject (Teaching)</Form.Label>
                  <Form.Control 
                    type="text" 
                    placeholder="Mathematics, Physics, Computer Science" 
                    style={{borderRadius: '10px', padding: '10px'}} 
                    value={editingUser.subject || ''}
                    onChange={(e) => setEditingUser({...editingUser, subject: e.target.value})}
                  />
                  <Form.Text className="text-muted">
                    Primary subject this teacher teaches
                  </Form.Text>
                </Form.Group>
              )}
              
              <Form.Group className="mb-3">
                <Form.Label style={{fontWeight: '500'}}>Change Password (Optional)</Form.Label>
                <div className="d-flex gap-2">
                  <Form.Control 
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Leave blank to keep current password" 
                    style={{borderRadius: '10px', padding: '10px'}} 
                    value={editingUser.newPassword || ''}
                    onChange={(e) => setEditingUser({...editingUser, newPassword: e.target.value})}
                  />
                  <Button 
                    variant="outline-secondary"
                    style={{borderRadius: '10px'}}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </Button>
                  <Button 
                    variant="outline-primary"
                    style={{borderRadius: '10px'}}
                    onClick={() => setEditingUser({...editingUser, newPassword: generateRandomPassword()})}
                  >
                    Generate
                  </Button>
                </div>
                <small className="text-muted">Current password: {editingUser.password || 'password123'}</small>
              </Form.Group>
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer style={{border: 'none', padding: '20px 30px'}}>
          <Button variant="secondary" onClick={() => setShowEditModal(false)} style={{borderRadius: '10px', padding: '10px 20px'}}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleUpdateUser} style={{borderRadius: '10px', padding: '10px 20px', fontWeight: '500'}}>
            Update User
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Users;