import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button, ProgressBar, Modal, Form, Alert } from 'react-bootstrap';
import { FileTextIcon, ClockIcon, CheckCircleIcon, AlertTriangleIcon, CalendarIcon, UploadIcon } from '../components/Icons';

const Assignments = ({ user }) => {
  const [assignments, setAssignments] = useState([]);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [submissionFile, setSubmissionFile] = useState(null);

  useEffect(() => {
    // Load assignments for students from database
    const loadAssignments = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/assignments');
        const data = await response.json();
        
        if (data.success) {
          const studentSection = user.section || 'A';
          
          // Filter assignments for student's section
          const sectionAssignments = data.data
            .filter(a => a.section === studentSection && a.status === 'active')
            .map(a => {
              // Calculate days remaining
              const today = new Date();
              const due = new Date(a.dueDate);
              const diffTime = due - today;
              const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
              
              return {
                id: a.id,
                title: a.title,
                subject: a.subject,
                dueDate: a.dueDate,
                assignedDate: a.created_at,
                status: diffDays < 0 ? 'overdue' : 'pending',
                priority: diffDays <= 2 ? 'high' : (diffDays <= 5 ? 'medium' : 'low'),
                marks: a.totalMarks,
                description: a.description,
                createdBy: a.createdBy
              };
            });
          
          setAssignments(sectionAssignments);
        }
      } catch (error) {
        console.error('Error loading assignments:', error);
      }
    };
    
    loadAssignments();
  }, [user.section, user.email]);

  const handleViewDetails = (assignment) => {
    setSelectedAssignment(assignment);
    setShowDetailModal(true);
  };

  const handleSubmit = (assignment) => {
    setSelectedAssignment(assignment);
    setShowSubmitModal(true);
  };

  const handleFileChange = (e) => {
    setSubmissionFile(e.target.files[0]);
  };

  const handleSubmitAssignment = async () => {
    if (submissionFile) {
      try {
        const response = await fetch('http://localhost:5000/api/assignments/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            assignment_id: selectedAssignment.id,
            student_id: user.id,
            submission_text: `File: ${submissionFile.name}`,
            file_url: submissionFile.name
          })
        });
        
        if (response.ok) {
          // Update assignment status
          const updatedAssignments = assignments.map(a => 
            a.id === selectedAssignment.id 
              ? { ...a, status: 'submitted', submittedDate: new Date().toISOString().split('T')[0] }
              : a
          );
          setAssignments(updatedAssignments);
          
          setShowSubmitModal(false);
          setSubmissionFile(null);
          setSelectedAssignment(null);
        }
      } catch (error) {
        console.error('Error submitting assignment:', error);
      }
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      'pending': { bg: 'warning', text: 'Pending', icon: <ClockIcon size={14} /> },
      'submitted': { bg: 'success', text: 'Submitted', icon: <CheckCircleIcon size={14} /> },
      'in-progress': { bg: 'info', text: 'In Progress', icon: <FileTextIcon size={14} /> },
      'overdue': { bg: 'danger', text: 'Overdue', icon: <AlertTriangleIcon size={14} /> }
    };
    return badges[status] || badges['pending'];
  };

  const getPriorityColor = (priority) => {
    return priority === 'high' ? '#ef4444' : priority === 'medium' ? '#f59e0b' : '#10b981';
  };

  const getDaysRemaining = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const stats = {
    total: assignments.length,
    pending: assignments.filter(a => a.status === 'pending').length,
    submitted: assignments.filter(a => a.status === 'submitted').length,
    overdue: assignments.filter(a => a.status === 'overdue').length
  };

  return (
    <Container fluid className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2 className="text-primary mb-0">My Assignments</h2>
          <p className="text-muted">Track and submit your assignments</p>
        </Col>
      </Row>

      {/* Stats Cards */}
      <Row className="mb-4 g-3">
        <Col md={3}>
          <Card className="shadow-sm border-0" style={{borderRadius: '15px', borderLeft: '4px solid #3b82f6'}}>
            <Card.Body className="p-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <small className="text-muted">Total Assignments</small>
                  <h3 className="mb-0 mt-1" style={{color: '#3b82f6'}}>{stats.total}</h3>
                </div>
                <div style={{width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <FileTextIcon size={24} color="#3b82f6" />
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="shadow-sm border-0" style={{borderRadius: '15px', borderLeft: '4px solid #f59e0b'}}>
            <Card.Body className="p-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <small className="text-muted">Pending</small>
                  <h3 className="mb-0 mt-1" style={{color: '#f59e0b'}}>{stats.pending}</h3>
                </div>
                <div style={{width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <ClockIcon size={24} color="#f59e0b" />
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="shadow-sm border-0" style={{borderRadius: '15px', borderLeft: '4px solid #10b981'}}>
            <Card.Body className="p-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <small className="text-muted">Submitted</small>
                  <h3 className="mb-0 mt-1" style={{color: '#10b981'}}>{stats.submitted}</h3>
                </div>
                <div style={{width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <CheckCircleIcon size={24} color="#10b981" />
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="shadow-sm border-0" style={{borderRadius: '15px', borderLeft: '4px solid #ef4444'}}>
            <Card.Body className="p-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <small className="text-muted">Overdue</small>
                  <h3 className="mb-0 mt-1" style={{color: '#ef4444'}}>{stats.overdue}</h3>
                </div>
                <div style={{width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <AlertTriangleIcon size={24} color="#ef4444" />
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Assignments List */}
      <Row>
        {assignments.map((assignment) => {
          const statusBadge = getStatusBadge(assignment.status);
          const daysRemaining = getDaysRemaining(assignment.dueDate);
          
          return (
            <Col md={12} key={assignment.id} className="mb-3">
              <Card 
                className="shadow-sm border-0" 
                style={{
                  borderRadius: '15px',
                  borderLeft: `5px solid ${getPriorityColor(assignment.priority)}`,
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '';
                }}
              >
                <Card.Body className="p-4">
                  <Row>
                    <Col md={8}>
                      <div className="d-flex align-items-start mb-3">
                        <div 
                          style={{
                            width: '50px',
                            height: '50px',
                            borderRadius: '12px',
                            background: `linear-gradient(135deg, ${getPriorityColor(assignment.priority)}22 0%, ${getPriorityColor(assignment.priority)}44 100%)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: '15px',
                            flexShrink: 0,
                            cursor: 'pointer'
                          }}
                          onClick={() => handleViewDetails(assignment)}
                        >
                          <FileTextIcon size={24} color={getPriorityColor(assignment.priority)} />
                        </div>
                        <div className="flex-grow-1">
                          <div className="d-flex align-items-center mb-2">
                            <h5 
                              className="mb-0 me-3" 
                              style={{cursor: 'pointer'}} 
                              onClick={() => handleViewDetails(assignment)}
                            >
                              {assignment.title}
                            </h5>
                            <Badge bg={statusBadge.bg} className="d-flex align-items-center">
                              <span className="me-1">{statusBadge.icon}</span>
                              {statusBadge.text}
                            </Badge>
                          </div>
                          <div className="d-flex align-items-center mb-2">
                            <Badge 
                              bg="secondary" 
                              className="me-2" 
                              style={{cursor: 'pointer'}}
                              onClick={() => handleViewDetails(assignment)}
                            >
                              {assignment.subject}
                            </Badge>
                            <Badge bg="light" text="dark" className="me-2">{assignment.marks} marks</Badge>
                            {assignment.grade && (
                              <Badge bg="success">Grade: {assignment.grade}/{assignment.marks}</Badge>
                            )}
                          </div>
                          <p className="text-muted mb-2" style={{fontSize: '0.9rem'}}>
                            {assignment.description.substring(0, 100)}{assignment.description.length > 100 ? '...' : ''}
                          </p>
                          {assignment.createdBy && (
                            <small className="text-muted">Created by: {assignment.createdBy}</small>
                          )}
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
                          {assignment.status !== 'submitted' && assignment.status !== 'overdue' && (
                            <small className={daysRemaining <= 2 ? 'text-danger' : 'text-muted'}>
                              {daysRemaining > 0 ? `${daysRemaining} days remaining` : 'Due today'}
                            </small>
                          )}
                          {assignment.submittedDate && (
                            <small className="text-success d-block mt-1">
                              Submitted on {new Date(assignment.submittedDate).toLocaleDateString()}
                            </small>
                          )}
                        </div>
                        {assignment.status === 'pending' || assignment.status === 'in-progress' ? (
                          <Button 
                            variant="primary" 
                            className="w-100"
                            onClick={() => handleSubmit(assignment)}
                          >
                            <UploadIcon size={16} className="me-2" />
                            Submit Assignment
                          </Button>
                        ) : assignment.status === 'submitted' ? (
                          <Button variant="success" className="w-100" disabled>
                            <CheckCircleIcon size={16} className="me-2" />
                            Submitted
                          </Button>
                        ) : (
                          <Button variant="danger" className="w-100" onClick={() => handleSubmit(assignment)}>
                            <AlertTriangleIcon size={16} className="me-2" />
                            Submit Now
                          </Button>
                        )}
                      </div>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* Submit Modal */}
      <Modal show={showSubmitModal} onHide={() => setShowSubmitModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Submit Assignment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedAssignment && (
            <>
              <h6 className="mb-3">{selectedAssignment.title}</h6>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Upload Your Work *</Form.Label>
                  <Form.Control
                    type="file"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx,.zip"
                  />
                  <Form.Text className="text-muted">
                    Accepted formats: PDF, DOC, DOCX, ZIP
                  </Form.Text>
                </Form.Group>
                {submissionFile && (
                  <Alert variant="info">
                    Selected file: {submissionFile.name}
                  </Alert>
                )}
              </Form>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowSubmitModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmitAssignment} disabled={!submissionFile}>
            Submit Assignment
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Detail Modal */}
      <Modal show={showDetailModal} onHide={() => setShowDetailModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Assignment Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedAssignment && (
            <>
              <div className="mb-4">
                <h4 className="text-primary mb-3">{selectedAssignment.title}</h4>
                <div className="d-flex align-items-center mb-3">
                  <Badge bg="secondary" className="me-2">{selectedAssignment.subject}</Badge>
                  <Badge bg="light" text="dark" className="me-2">{selectedAssignment.marks} marks</Badge>
                  {selectedAssignment.grade && (
                    <Badge bg="success">Grade: {selectedAssignment.grade}/{selectedAssignment.marks}</Badge>
                  )}
                </div>
              </div>

              <Card className="mb-3" style={{background: '#f8fafc'}}>
                <Card.Body>
                  <h6 className="text-primary mb-2">Description</h6>
                  <p className="mb-0">{selectedAssignment.description}</p>
                </Card.Body>
              </Card>

              <Row className="mb-3">
                <Col md={6}>
                  <Card style={{background: '#f8fafc'}}>
                    <Card.Body>
                      <div className="d-flex align-items-center mb-2">
                        <CalendarIcon size={16} className="me-2" color="#6b7280" />
                        <strong>Assigned Date</strong>
                      </div>
                      <p className="mb-0">{new Date(selectedAssignment.assignedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={6}>
                  <Card style={{background: '#f8fafc'}}>
                    <Card.Body>
                      <div className="d-flex align-items-center mb-2">
                        <CalendarIcon size={16} className="me-2" color="#6b7280" />
                        <strong>Due Date</strong>
                      </div>
                      <p className="mb-0">{new Date(selectedAssignment.dueDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>

              {selectedAssignment.submittedDate && (
                <Alert variant="success">
                  <strong>Submitted on:</strong> {new Date(selectedAssignment.submittedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </Alert>
              )}

              {selectedAssignment.createdBy && (
                <Alert variant="info">
                  <strong>Created by:</strong> {selectedAssignment.createdBy}
                </Alert>
              )}
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDetailModal(false)}>
            Close
          </Button>
          {selectedAssignment && (selectedAssignment.status === 'pending' || selectedAssignment.status === 'overdue') && (
            <Button variant="primary" onClick={() => {
              setShowDetailModal(false);
              handleSubmit(selectedAssignment);
            }}>
              Submit Assignment
            </Button>
          )}
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Assignments;