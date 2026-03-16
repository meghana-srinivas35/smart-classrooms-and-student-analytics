import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button, Modal, Form } from 'react-bootstrap';
import { FileTextIcon, ClockIcon, CheckCircleIcon, CalendarIcon } from '../components/Icons';

const TeacherAssignments = ({ user }) => {
  const [assignments, setAssignments] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newAssignment, setNewAssignment] = useState({
    title: '',
    subject: '',
    description: '',
    dueDate: '',
    marks: '',
    section: ''
  });

  useEffect(() => {
    // Load assignments created by this teacher from database
    const loadAssignments = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/assignments');
        const data = await response.json();
        
        if (data.success) {
          const teacherAssignments = data.data.filter(a => a.createdBy === user.email);
          setAssignments(teacherAssignments);
        }
      } catch (error) {
        console.error('Error loading assignments:', error);
      }
    };
    
    loadAssignments();
  }, [user.email]);

  const handleCreateAssignment = async () => {
    if (newAssignment.title && newAssignment.subject && newAssignment.dueDate && newAssignment.marks && newAssignment.section) {
      try {
        const response = await fetch('http://localhost:5000/api/assignments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: newAssignment.title,
            description: newAssignment.description,
            subject: newAssignment.subject,
            section: newAssignment.section,
            due_date: newAssignment.dueDate,
            total_marks: parseInt(newAssignment.marks),
            created_by: user.email
          })
        });
        
        if (response.ok) {
          const data = await response.json();
          setAssignments([...assignments, data.data]);
          setShowCreateModal(false);
          setNewAssignment({
            title: '',
            subject: '',
            description: '',
            dueDate: '',
            marks: '',
            section: ''
          });
        }
      } catch (error) {
        console.error('Error creating assignment:', error);
      }
    }
  };

  const handleDeleteAssignment = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/assignments/${id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        setAssignments(assignments.filter(a => a.id !== id));
      }
    } catch (error) {
      console.error('Error deleting assignment:', error);
    }
  };

  const getAssignedSections = () => {
    const sectionFaculty = JSON.parse(localStorage.getItem('sectionFaculty') || '{}');
    const sections = [];
    Object.keys(sectionFaculty).forEach(section => {
      const faculty = sectionFaculty[section]?.find(f => f.email === user.email);
      if (faculty) {
        sections.push(section);
      }
    });
    return sections;
  };

  const assignedSections = getAssignedSections();

  return (
    <Container fluid className="mt-4">
      <Row className="mb-4 align-items-center">
        <Col>
          <h2 className="text-primary mb-0">Manage Assignments</h2>
          <p className="text-muted">Create and manage assignments for your sections</p>
        </Col>
        <Col className="text-end">
          <Button variant="primary" size="lg" onClick={() => setShowCreateModal(true)}>
            + Create New Assignment
          </Button>
        </Col>
      </Row>

      {/* Stats */}
      <Row className="mb-4 g-3">
        <Col md={4}>
          <Card className="shadow-sm border-0" style={{borderRadius: '15px', borderLeft: '4px solid #3b82f6'}}>
            <Card.Body className="p-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <small className="text-muted">Total Assignments</small>
                  <h3 className="mb-0 mt-1" style={{color: '#3b82f6'}}>{assignments.length}</h3>
                </div>
                <div style={{width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <FileTextIcon size={24} color="#3b82f6" />
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-sm border-0" style={{borderRadius: '15px', borderLeft: '4px solid #10b981'}}>
            <Card.Body className="p-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <small className="text-muted">My Sections</small>
                  <h3 className="mb-0 mt-1" style={{color: '#10b981'}}>{assignedSections.length}</h3>
                </div>
                <div style={{width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <CheckCircleIcon size={24} color="#10b981" />
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-sm border-0" style={{borderRadius: '15px', borderLeft: '4px solid #f59e0b'}}>
            <Card.Body className="p-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <small className="text-muted">Active Assignments</small>
                  <h3 className="mb-0 mt-1" style={{color: '#f59e0b'}}>{assignments.filter(a => a.status === 'active').length}</h3>
                </div>
                <div style={{width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <ClockIcon size={24} color="#f59e0b" />
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Assignments List */}
      <Row>
        {assignments.length > 0 ? (
          assignments.map((assignment) => (
            <Col md={12} key={assignment.id} className="mb-3">
              <Card className="shadow-sm border-0" style={{borderRadius: '15px', borderLeft: '5px solid #3b82f6'}}>
                <Card.Body className="p-4">
                  <Row>
                    <Col md={8}>
                      <div className="d-flex align-items-start mb-3">
                        <div style={{
                          width: '50px',
                          height: '50px',
                          borderRadius: '12px',
                          background: 'linear-gradient(135deg, #3b82f622 0%, #3b82f644 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginRight: '15px',
                          flexShrink: 0
                        }}>
                          <FileTextIcon size={24} color="#3b82f6" />
                        </div>
                        <div className="flex-grow-1">
                          <h5 className="mb-2">{assignment.title}</h5>
                          <div className="d-flex align-items-center mb-2">
                            <Badge bg="secondary" className="me-2">{assignment.subject}</Badge>
                            <Badge bg="info" className="me-2">Section {assignment.section}</Badge>
                            <Badge bg="light" text="dark">{assignment.marks} marks</Badge>
                          </div>
                          <p className="text-muted mb-0" style={{fontSize: '0.9rem'}}>{assignment.description}</p>
                        </div>
                      </div>
                    </Col>
                    <Col md={4}>
                      <div className="text-end">
                        <div className="mb-3">
                          <div className="d-flex align-items-center justify-content-end mb-2">
                            <CalendarIcon size={16} className="me-2" color="#6b7280" />
                            <small className="text-muted">Due Date</small>
                          </div>
                          <h6 className="mb-0">{new Date(assignment.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</h6>
                        </div>
                        <Button 
                          variant="danger" 
                          size="sm"
                          onClick={() => handleDeleteAssignment(assignment.id)}
                        >
                          Delete Assignment
                        </Button>
                      </div>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col>
            <Card className="shadow-sm border-0" style={{borderRadius: '15px'}}>
              <Card.Body className="p-5 text-center">
                <FileTextIcon size={48} color="#cbd5e1" className="mb-3" />
                <h5 className="text-muted">No Assignments Created</h5>
                <p className="text-muted">Click "Create New Assignment" to get started</p>
              </Card.Body>
            </Card>
          </Col>
        )}
      </Row>

      {/* Create Assignment Modal */}
      <Modal show={showCreateModal} onHide={() => setShowCreateModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Create New Assignment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Assignment Title *</Form.Label>
                  <Form.Control
                    type="text"
                    value={newAssignment.title}
                    onChange={(e) => setNewAssignment({...newAssignment, title: e.target.value})}
                    placeholder="Enter assignment title"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Subject *</Form.Label>
                  <Form.Control
                    type="text"
                    value={newAssignment.subject}
                    onChange={(e) => setNewAssignment({...newAssignment, subject: e.target.value})}
                    placeholder="Enter subject"
                  />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>Description *</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={newAssignment.description}
                onChange={(e) => setNewAssignment({...newAssignment, description: e.target.value})}
                placeholder="Enter assignment description"
              />
            </Form.Group>
            <Row>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Section *</Form.Label>
                  <Form.Select
                    value={newAssignment.section}
                    onChange={(e) => setNewAssignment({...newAssignment, section: e.target.value})}
                  >
                    <option value="">Select Section</option>
                    {assignedSections.map(section => (
                      <option key={section} value={section}>Section {section}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Due Date *</Form.Label>
                  <Form.Control
                    type="date"
                    value={newAssignment.dueDate}
                    onChange={(e) => setNewAssignment({...newAssignment, dueDate: e.target.value})}
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Total Marks *</Form.Label>
                  <Form.Control
                    type="number"
                    value={newAssignment.marks}
                    onChange={(e) => setNewAssignment({...newAssignment, marks: e.target.value})}
                    placeholder="Enter marks"
                  />
                </Form.Group>
              </Col>
            </Row>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleCreateAssignment}>
            Create Assignment
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default TeacherAssignments;
