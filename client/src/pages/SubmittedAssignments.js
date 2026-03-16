import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button, Table, Modal, Form, Alert } from 'react-bootstrap';
import { FileTextIcon, CheckCircleIcon, ClockIcon, UserIcon, CalendarIcon } from '../components/Icons';

const SubmittedAssignments = ({ user }) => {
  const [submissions, setSubmissions] = useState([]);
  const [filteredSubmissions, setFilteredSubmissions] = useState([]);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [showGradeModal, setShowGradeModal] = useState(false);
  const [gradeData, setGradeData] = useState({ grade: '', feedback: '' });
  const [filterSection, setFilterSection] = useState('all');
  const [filterSubject, setFilterSubject] = useState('all');

  useEffect(() => {
    // Load submissions from localStorage
    const allSubmissions = JSON.parse(localStorage.getItem('assignmentSubmissions') || '[]');
    
    // Filter submissions for this faculty
    const facultySubmissions = allSubmissions.filter(sub => 
      sub.facultyEmails.includes(user.email)
    );
    
    setSubmissions(facultySubmissions);
    setFilteredSubmissions(facultySubmissions);
  }, [user.email]);

  useEffect(() => {
    // Apply filters
    let filtered = submissions;
    
    if (filterSection !== 'all') {
      filtered = filtered.filter(sub => sub.studentSection === filterSection);
    }
    
    if (filterSubject !== 'all') {
      filtered = filtered.filter(sub => sub.subject === filterSubject);
    }
    
    setFilteredSubmissions(filtered);
  }, [filterSection, filterSubject, submissions]);

  const handleGrade = (submission) => {
    setSelectedSubmission(submission);
    setGradeData({ 
      grade: submission.grade || '', 
      feedback: submission.feedback || '' 
    });
    setShowGradeModal(true);
  };

  const handleSubmitGrade = () => {
    if (gradeData.grade) {
      // Update submission with grade
      const allSubmissions = JSON.parse(localStorage.getItem('assignmentSubmissions') || '[]');
      const updatedSubmissions = allSubmissions.map(sub =>
        sub.id === selectedSubmission.id
          ? { ...sub, grade: parseInt(gradeData.grade), feedback: gradeData.feedback, gradedDate: new Date().toISOString() }
          : sub
      );
      
      localStorage.setItem('assignmentSubmissions', JSON.stringify(updatedSubmissions));
      
      // Update local state
      const updatedLocal = submissions.map(sub =>
        sub.id === selectedSubmission.id
          ? { ...sub, grade: parseInt(gradeData.grade), feedback: gradeData.feedback, gradedDate: new Date().toISOString() }
          : sub
      );
      setSubmissions(updatedLocal);
      
      setShowGradeModal(false);
      setSelectedSubmission(null);
      setGradeData({ grade: '', feedback: '' });
    }
  };

  const stats = {
    total: filteredSubmissions.length,
    graded: filteredSubmissions.filter(s => s.grade !== null).length,
    pending: filteredSubmissions.filter(s => s.grade === null).length
  };

  const sections = [...new Set(submissions.map(s => s.studentSection))];
  const subjects = [...new Set(submissions.map(s => s.subject))];

  return (
    <Container fluid className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2 className="text-primary mb-0">Submitted Assignments</h2>
          <p className="text-muted">Review and grade student submissions</p>
        </Col>
      </Row>

      {/* Stats Cards */}
      <Row className="mb-4 g-3">
        <Col md={4}>
          <Card className="shadow-sm border-0" style={{borderRadius: '15px', borderLeft: '4px solid #3b82f6'}}>
            <Card.Body className="p-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <small className="text-muted">Total Submissions</small>
                  <h3 className="mb-0 mt-1" style={{color: '#3b82f6'}}>{stats.total}</h3>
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
                  <small className="text-muted">Graded</small>
                  <h3 className="mb-0 mt-1" style={{color: '#10b981'}}>{stats.graded}</h3>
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
                  <small className="text-muted">Pending Review</small>
                  <h3 className="mb-0 mt-1" style={{color: '#f59e0b'}}>{stats.pending}</h3>
                </div>
                <div style={{width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <ClockIcon size={24} color="#f59e0b" />
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Filters */}
      <Row className="mb-4">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Filter by Section</Form.Label>
            <Form.Select value={filterSection} onChange={(e) => setFilterSection(e.target.value)}>
              <option value="all">All Sections</option>
              {sections.map(section => (
                <option key={section} value={section}>Section {section}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group>
            <Form.Label>Filter by Subject</Form.Label>
            <Form.Select value={filterSubject} onChange={(e) => setFilterSubject(e.target.value)}>
              <option value="all">All Subjects</option>
              {subjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      {/* Submissions Table */}
      <Row>
        <Col>
          <Card className="shadow-sm border-0" style={{borderRadius: '15px'}}>
            <Card.Body className="p-4">
              <h5 className="text-primary mb-4">Submissions</h5>
              {filteredSubmissions.length > 0 ? (
                <Table hover responsive>
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Assignment</th>
                      <th>Subject</th>
                      <th>Section</th>
                      <th>Submitted Date</th>
                      <th>File</th>
                      <th>Grade</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSubmissions.map((submission) => (
                      <tr key={submission.id}>
                        <td>
                          <div className="d-flex align-items-center">
                            <UserIcon size={16} className="me-2" />
                            <div>
                              <strong>{submission.studentName}</strong>
                              <br />
                              <small className="text-muted">{submission.studentEmail}</small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <strong>{submission.assignmentTitle}</strong>
                        </td>
                        <td>
                          <Badge bg="secondary">{submission.subject}</Badge>
                        </td>
                        <td>
                          <Badge bg="info">Section {submission.studentSection}</Badge>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            <CalendarIcon size={14} className="me-1" />
                            <small>{new Date(submission.submittedDate).toLocaleDateString()}</small>
                          </div>
                        </td>
                        <td>
                          <Badge bg="light" text="dark" style={{cursor: 'pointer'}}>
                            <FileTextIcon size={12} className="me-1" />
                            {submission.fileName}
                          </Badge>
                        </td>
                        <td>
                          {submission.grade !== null ? (
                            <Badge bg="success">{submission.grade}/{submission.marks}</Badge>
                          ) : (
                            <Badge bg="warning">Not Graded</Badge>
                          )}
                        </td>
                        <td>
                          <Button 
                            variant={submission.grade !== null ? "outline-primary" : "primary"}
                            size="sm"
                            onClick={() => handleGrade(submission)}
                          >
                            {submission.grade !== null ? 'Update Grade' : 'Grade'}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <div className="text-center py-5">
                  <FileTextIcon size={48} color="#cbd5e1" className="mb-3" />
                  <h5 className="text-muted">No Submissions Yet</h5>
                  <p className="text-muted">Student submissions will appear here</p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Grade Modal */}
      <Modal show={showGradeModal} onHide={() => setShowGradeModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Grade Assignment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedSubmission && (
            <>
              <Alert variant="info">
                <strong>Student:</strong> {selectedSubmission.studentName}<br />
                <strong>Assignment:</strong> {selectedSubmission.assignmentTitle}<br />
                <strong>Total Marks:</strong> {selectedSubmission.marks}
              </Alert>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Grade (out of {selectedSubmission.marks}) *</Form.Label>
                  <Form.Control
                    type="number"
                    min="0"
                    max={selectedSubmission.marks}
                    value={gradeData.grade}
                    onChange={(e) => setGradeData({...gradeData, grade: e.target.value})}
                    placeholder="Enter grade"
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Feedback</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    value={gradeData.feedback}
                    onChange={(e) => setGradeData({...gradeData, feedback: e.target.value})}
                    placeholder="Enter feedback for the student (optional)"
                  />
                </Form.Group>
              </Form>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowGradeModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmitGrade} disabled={!gradeData.grade}>
            Submit Grade
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default SubmittedAssignments;
