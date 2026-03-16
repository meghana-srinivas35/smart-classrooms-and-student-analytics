import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge, ProgressBar, Button, Modal, Form } from 'react-bootstrap';
import StudentDataService from '../services/StudentDataService';

const Classes = ({ user }) => {
  const [timetableImage, setTimetableImage] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [selectedSection, setSelectedSection] = useState(null);
  const [sections, setSections] = useState(['A', 'B', 'C']);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newSectionName, setNewSectionName] = useState('');
  const [showAddFacultyModal, setShowAddFacultyModal] = useState(false);
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const [facultyData, setFacultyData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    office: ''
  });
  const [studentData, setStudentData] = useState({
    name: '',
    email: '',
    rollNumber: '',
    phone: ''
  });
  const [sectionFaculty, setSectionFaculty] = useState(() => {
    const saved = localStorage.getItem('sectionFaculty');
    return saved ? JSON.parse(saved) : {
      'A': [{ name: 'Prof. Sarah Johnson', email: 'sarah.johnson@university.edu', phone: '+1 (555) 123-4567', subject: 'Mathematics', office: 'Room 305' }],
      'B': [],
      'C': []
    };
  });
  const [sectionStudents, setSectionStudents] = useState(() => {
    const saved = localStorage.getItem('sectionStudents');
    return saved ? JSON.parse(saved) : {
      'A': [
        { name: 'John Doe', email: 'john@student.edu', rollNumber: 'CS001', phone: '+1 (555) 111-1111' },
        { name: 'Jane Smith', email: 'jane@student.edu', rollNumber: 'CS002', phone: '+1 (555) 222-2222' }
      ],
      'B': [],
      'C': []
    };
  });

  useEffect(() => {
    localStorage.setItem('sectionFaculty', JSON.stringify(sectionFaculty));
  }, [sectionFaculty]);

  useEffect(() => {
    localStorage.setItem('sectionStudents', JSON.stringify(sectionStudents));
  }, [sectionStudents]);

  useEffect(() => {
    if (user.role === 'student') {
      const timetables = JSON.parse(localStorage.getItem('sectionTimetables') || '{}');
      const sectionKey = `Section ${user.section || 'A'}`;
      if (timetables[sectionKey]) {
        setTimetableImage(timetables[sectionKey]);
      }
      
      // Load subjects from StudentDataService
      setSubjects(StudentDataService.getSubjects());
    }
  }, [user.section, user.role]);

  const handleCreateSection = () => {
    if (newSectionName.trim() && !sections.includes(newSectionName.trim())) {
      setSections([...sections, newSectionName.trim()]);
      setSectionFaculty({...sectionFaculty, [newSectionName.trim()]: []});
      setSectionStudents({...sectionStudents, [newSectionName.trim()]: []});
      setNewSectionName('');
      setShowCreateModal(false);
    }
  };

  const handleAddFaculty = () => {
    if (facultyData.name.trim() && facultyData.email.trim()) {
      setSectionFaculty({
        ...sectionFaculty,
        [selectedSection]: [...(sectionFaculty[selectedSection] || []), facultyData]
      });
      setFacultyData({ name: '', email: '', phone: '', subject: '', office: '' });
      setShowAddFacultyModal(false);
    }
  };

  const handleDeleteFaculty = (index) => {
    const updated = sectionFaculty[selectedSection].filter((_, i) => i !== index);
    setSectionFaculty({ ...sectionFaculty, [selectedSection]: updated });
  };

  const handleAddStudent = () => {
    if (studentData.name.trim() && studentData.email.trim() && studentData.rollNumber.trim()) {
      setSectionStudents({
        ...sectionStudents,
        [selectedSection]: [...(sectionStudents[selectedSection] || []), studentData]
      });
      setStudentData({ name: '', email: '', rollNumber: '', phone: '' });
      setShowAddStudentModal(false);
    }
  };

  const handleDeleteStudent = (index) => {
    const updated = sectionStudents[selectedSection].filter((_, i) => i !== index);
    setSectionStudents({ ...sectionStudents, [selectedSection]: updated });
  };

  // Get sections assigned to current faculty
  const getFacultySections = () => {
    const assignedSections = [];
    Object.keys(sectionFaculty).forEach(section => {
      const faculty = sectionFaculty[section]?.find(f => f.email === user.email);
      if (faculty) {
        assignedSections.push(section);
      }
    });
    return assignedSections;
  };

  // Faculty section overview - shows only assigned sections
  const renderFacultySectionOverview = () => {
    const assignedSections = getFacultySections();
    
    if (assignedSections.length === 0) {
      return (
        <Container className="mt-4">
          <Row>
            <Col className="text-center mt-5">
              <h3 className="text-muted">No Sections Assigned</h3>
              <p className="text-muted">You have not been assigned to any section yet. Please contact the admin.</p>
            </Col>
          </Row>
        </Container>
      );
    }

    return (
      <Container className="mt-4">
        <Row className="mb-4">
          <Col>
            <h2 className="text-primary mb-0">My Sections</h2>
            <p className="text-muted">Sections you are assigned to as class teacher</p>
          </Col>
        </Row>
        <Row>
          {assignedSections.map((section) => (
            <Col md={4} key={section} className="mb-4">
              <Card 
                className="shadow-sm border-0 h-100" 
                style={{borderRadius: '15px', cursor: 'pointer'}}
                onClick={() => setSelectedSection(section)}
              >
                <Card.Body className="p-4 text-center">
                  <h3 className="text-primary mb-3">Section {section}</h3>
                  <p className="text-muted mb-2">
                    <strong>{sectionStudents[section]?.length || 0}</strong> Students
                  </p>
                  <Button variant="primary" size="sm">Manage Section</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    );
  };

  // Faculty section details - can add students
  const renderFacultySectionDetails = () => (
    <Container className="mt-4">
      <Row className="mb-4 align-items-center">
        <Col>
          <Button variant="secondary" onClick={() => setSelectedSection(null)} className="me-3">
            ← Back
          </Button>
          <span className="h2 text-primary">Section {selectedSection}</span>
        </Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowAddStudentModal(true)}>
            + Add Student
          </Button>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card className="shadow-sm border-0" style={{borderRadius: '15px'}}>
            <Card.Body className="p-4">
              <h5 className="text-primary mb-4">Students in Section {selectedSection}</h5>
              {sectionStudents[selectedSection]?.length > 0 ? (
                <Table hover responsive>
                  <thead>
                    <tr>
                      <th>Roll Number</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sectionStudents[selectedSection].map((student, index) => (
                      <tr key={index}>
                        <td><Badge bg="primary">{student.rollNumber}</Badge></td>
                        <td><strong>{student.name}</strong></td>
                        <td>{student.email}</td>
                        <td>{student.phone}</td>
                        <td>
                          <Button 
                            variant="danger" 
                            size="sm"
                            onClick={() => handleDeleteStudent(index)}
                          >
                            Remove
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <p className="text-muted text-center">No students added yet</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Modal show={showAddStudentModal} onHide={() => setShowAddStudentModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add Student to Section {selectedSection}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Roll Number *</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter roll number"
                value={studentData.rollNumber}
                onChange={(e) => setStudentData({...studentData, rollNumber: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Name *</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter student name"
                value={studentData.name}
                onChange={(e) => setStudentData({...studentData, name: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email *</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email address"
                value={studentData.email}
                onChange={(e) => setStudentData({...studentData, email: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter phone number"
                value={studentData.phone}
                onChange={(e) => setStudentData({...studentData, phone: e.target.value})}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAddStudentModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleAddStudent}>
            Add Student
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );

  // Admin section overview
  const renderAdminSectionOverview = () => (
    <Container className="mt-4">
      <Row className="mb-4 align-items-center">
        <Col>
          <h2 className="text-primary mb-0">Section Management</h2>
        </Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowCreateModal(true)}>
            + Create New Section
          </Button>
        </Col>
      </Row>
      <Row>
        {sections.map((section) => (
          <Col md={4} key={section} className="mb-4">
            <Card className="shadow-sm border-0 h-100" style={{borderRadius: '15px', cursor: 'pointer'}} onClick={() => setSelectedSection(section)}>
              <Card.Body className="p-4 text-center">
                <h3 className="text-primary mb-3">Section {section}</h3>
                <p className="text-muted mb-0">Click to view details</p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal show={showCreateModal} onHide={() => setShowCreateModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Create New Section</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group>
              <Form.Label>Section Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter section name (e.g., D, E)"
                value={newSectionName}
                onChange={(e) => setNewSectionName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleCreateSection()}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleCreateSection}>
            Create Section
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );

  // Admin section details
  const renderAdminSectionDetails = () => (
    <Container className="mt-4">
      <Row className="mb-4 align-items-center">
        <Col>
          <Button variant="secondary" onClick={() => setSelectedSection(null)} className="me-3">
            ← Back
          </Button>
          <span className="h2 text-primary">Section {selectedSection}</span>
        </Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowAddFacultyModal(true)} className="me-2">
            + Add Faculty
          </Button>
          <Button variant="success" onClick={() => setShowAddStudentModal(true)}>
            + Add Student
          </Button>
        </Col>
      </Row>

      {/* Faculty Members */}
      <Row className="mb-4">
        <Col>
          <Card className="shadow-sm border-0" style={{borderRadius: '15px'}}>
            <Card.Body className="p-4">
              <h5 className="text-primary mb-4">Faculty Members</h5>
              {sectionFaculty[selectedSection]?.length > 0 ? (
                <Table hover responsive>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Subject</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Office</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sectionFaculty[selectedSection].map((faculty, index) => (
                      <tr key={index}>
                        <td><strong>{faculty.name}</strong></td>
                        <td><Badge bg="info">{faculty.subject}</Badge></td>
                        <td>{faculty.email}</td>
                        <td>{faculty.phone}</td>
                        <td>{faculty.office}</td>
                        <td>
                          <Button 
                            variant="danger" 
                            size="sm"
                            onClick={() => handleDeleteFaculty(index)}
                          >
                            Remove
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <p className="text-muted text-center">No faculty members added yet</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Students */}
      <Row>
        <Col>
          <Card className="shadow-sm border-0" style={{borderRadius: '15px'}}>
            <Card.Body className="p-4">
              <h5 className="text-primary mb-4">Students in Section {selectedSection}</h5>
              {sectionStudents[selectedSection]?.length > 0 ? (
                <Table hover responsive>
                  <thead>
                    <tr>
                      <th>Roll Number</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sectionStudents[selectedSection].map((student, index) => (
                      <tr key={index}>
                        <td><Badge bg="primary">{student.rollNumber}</Badge></td>
                        <td><strong>{student.name}</strong></td>
                        <td>{student.email}</td>
                        <td>{student.phone}</td>
                        <td>
                          <Button 
                            variant="danger" 
                            size="sm"
                            onClick={() => handleDeleteStudent(index)}
                          >
                            Remove
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <p className="text-muted text-center">No students added yet</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Add Faculty Modal */}
      <Modal show={showAddFacultyModal} onHide={() => setShowAddFacultyModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add Faculty to Section {selectedSection}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Name *</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter faculty name"
                value={facultyData.name}
                onChange={(e) => setFacultyData({...facultyData, name: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email *</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email address"
                value={facultyData.email}
                onChange={(e) => setFacultyData({...facultyData, email: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter phone number"
                value={facultyData.phone}
                onChange={(e) => setFacultyData({...facultyData, phone: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Subject</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter subject"
                value={facultyData.subject}
                onChange={(e) => setFacultyData({...facultyData, subject: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Office</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter office location"
                value={facultyData.office}
                onChange={(e) => setFacultyData({...facultyData, office: e.target.value})}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAddFacultyModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleAddFaculty}>
            Add Faculty
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Add Student Modal */}
      <Modal show={showAddStudentModal} onHide={() => setShowAddStudentModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add Student to Section {selectedSection}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Roll Number *</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter roll number"
                value={studentData.rollNumber}
                onChange={(e) => setStudentData({...studentData, rollNumber: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Name *</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter student name"
                value={studentData.name}
                onChange={(e) => setStudentData({...studentData, name: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email *</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email address"
                value={studentData.email}
                onChange={(e) => setStudentData({...studentData, email: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter phone number"
                value={studentData.phone}
                onChange={(e) => setStudentData({...studentData, phone: e.target.value})}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAddStudentModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleAddStudent}>
            Add Student
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );

  // Student/Teacher view - Original timetable view
  const renderStudentTeacherView = () => {
    // Get student's section information
    const studentSection = user.section || 'A';
    const sectionFaculty = JSON.parse(localStorage.getItem('sectionFaculty') || '{}');
    const assignedFaculty = sectionFaculty[studentSection] || [];
    const classTeacher = assignedFaculty.length > 0 ? assignedFaculty[0] : {
      name: 'Prof. Sarah Johnson',
      email: 'sarah.johnson@university.edu',
      phone: '+1 (555) 123-4567',
      office: 'Room 305, Faculty Building'
    };

    return (
      <Container className="mt-4">
        <Row className="mb-4 align-items-center">
          <Col>
            <h2 className="text-primary mb-0">My Section</h2>
            <p className="text-muted">Section {studentSection} - Class Information</p>
          </Col>
          <Col className="text-end">
            <h4 className="text-muted mb-0">Section {studentSection}</h4>
          </Col>
        </Row>
        
        {/* Timetable Section */}
        <Row className="mb-4">
          <Col>
            <Card className="shadow-sm border-0" style={{borderRadius: '15px'}}>
              <Card.Body className="p-4">
                <h5 className="text-primary mb-3">Class Timetable</h5>
                {timetableImage ? (
                  <img src={timetableImage} alt="Timetable" style={{maxWidth: '100%', height: 'auto'}} />
                ) : (
                  <div className="text-center py-5">
                    <p className="text-muted">No timetable uploaded yet for Section {studentSection}</p>
                    <small className="text-muted">Contact your class teacher for the latest timetable</small>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="mt-4">
          <Col>
            <Card className="shadow-sm border-0" style={{borderRadius: '15px'}}>
              <Card.Body className="p-4">
                <h5 className="text-primary mb-3">Class Teacher Details</h5>
                <div className="mb-2">
                  <strong>Name:</strong> {classTeacher.name}
                </div>
                <div className="mb-2">
                  <strong>Email:</strong> {classTeacher.email}
                </div>
                <div className="mb-2">
                  <strong>Phone:</strong> {classTeacher.phone}
                </div>
                <div className="mb-2">
                  <strong>Subject:</strong> {classTeacher.subject || 'Class Teacher'}
                </div>
                <div>
                  <strong>Office:</strong> {classTeacher.office}
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

      <Row className="mt-4">
        <Col>
          <Card className="shadow-sm border-0" style={{borderRadius: '15px'}}>
            <Card.Body className="p-4">
              <h5 className="text-primary mb-4">Subject-Wise Attendance</h5>
              <Row>
                {subjects.map((subject, idx) => {
                  const getAttendanceColor = (attendance) => {
                    if (attendance >= 85) return '#22c55e';
                    if (attendance >= 75) return '#fbbf24';
                    return '#ef4444';
                  };
                  
                  const getAttendanceBadge = (attendance) => {
                    if (attendance >= 85) return { bg: 'success', text: 'Safe' };
                    if (attendance >= 75) return { bg: 'warning', text: 'Warning Zone' };
                    return { bg: 'danger', text: 'Critical' };
                  };
                  
                  const badge = getAttendanceBadge(subject.attendance);
                  const color = getAttendanceColor(subject.attendance);
                  
                  return (
                    <Col md={3} key={idx} className="mb-4 text-center">
                      <div className="mb-3">
                        <svg width="120" height="120">
                          <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" strokeWidth="10"/>
                          <circle 
                            cx="60" 
                            cy="60" 
                            r="50" 
                            fill="none" 
                            stroke={color}
                            strokeWidth="10"
                            strokeDasharray={`${subject.attendance * 3.14} ${(100 - subject.attendance) * 3.14}`}
                            strokeDashoffset="78.5"
                            transform="rotate(-90 60 60)"
                          />
                          <text x="60" y="60" textAnchor="middle" dy="7" fontSize="24" fontWeight="bold" fill={color}>{subject.attendance}%</text>
                        </svg>
                      </div>
                      <h6>{subject.name}</h6>
                      <Badge bg={badge.bg}>{badge.text}</Badge>
                      <div className="mt-2 small text-muted">
                        {subject.attendedClasses}/{subject.totalClasses} classes
                      </div>
                    </Col>
                  );
                })}
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-4">
        <Col>
          <Card className="shadow-sm border-0" style={{borderRadius: '15px'}}>
            <Card.Body className="p-4">
              <h5 className="text-primary mb-4">Syllabus Progress Tracker</h5>
              <Row>
                {subjects.map((subject, idx) => {
                  const getProgressVariant = (progress) => {
                    if (progress >= 75) return 'success';
                    if (progress >= 50) return 'info';
                    return 'warning';
                  };
                  
                  const getAttendanceBadge = (attendance) => {
                    if (attendance >= 85) return 'success';
                    if (attendance >= 75) return 'warning';
                    return 'danger';
                  };
                  
                  return (
                    <Col md={6} key={idx} className="mb-3">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <strong>{subject.name}</strong>
                        <div>
                          <Badge bg={getAttendanceBadge(subject.attendance)} className="me-2">
                            Attendance: {subject.attendance}%
                          </Badge>
                          <Badge bg={subject.grade?.startsWith('A') ? 'success' : subject.grade?.startsWith('B') ? 'info' : 'warning'}>
                            Grade: {subject.grade}
                          </Badge>
                        </div>
                      </div>
                      <div className="d-flex justify-content-between mb-1">
                        <small className="text-muted">Syllabus Progress</small>
                        <small><strong>{subject.syllabus}%</strong></small>
                      </div>
                      <ProgressBar now={subject.syllabus} variant={getProgressVariant(subject.syllabus)} style={{height: '8px'}} />
                    </Col>
                  );
                })}
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-4">
        <Col>
          <Card className="shadow-sm border-0" style={{borderRadius: '15px'}}>
            <Card.Body className="p-4">
              <h5 className="text-primary mb-4">Subject-Specific Resources</h5>
              <Row>
                {StudentDataService.getResourcesForStudent(user.section || 'A').length > 0 ? (
                  StudentDataService.getResourcesForStudent(user.section || 'A').slice(0, 4).map((resource, index) => (
                    <Col md={6} key={index} className="mb-3">
                      <Card className="border">
                        <Card.Body className="p-3">
                          <div className="d-flex justify-content-between align-items-center">
                            <h6 className="mb-0">{resource.subject}</h6>
                            <Button 
                              variant="primary" 
                              size="sm"
                              onClick={() => {
                                if (resource.type === 'file') {
                                  const link = document.createElement('a');
                                  link.href = resource.fileData;
                                  link.download = resource.fileName;
                                  link.click();
                                } else {
                                  window.open(resource.link, '_blank');
                                }
                              }}
                            >
                              {resource.type === 'file' ? 'Download' : 'Open'}
                            </Button>
                          </div>
                          <small className="text-muted d-block mt-2">
                            {resource.title} • By {resource.teacherName}
                          </small>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))
                ) : (
                  <Col>
                    <p className="text-muted">No resources uploaded yet. Check the Resources page for all materials.</p>
                  </Col>
                )}
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
    );
  };

  return (
    <Container fluid className="mt-4">
      {user.role === 'admin' ? (
        selectedSection ? renderAdminSectionDetails() : renderAdminSectionOverview()
      ) : user.role === 'teacher' ? (
        selectedSection ? renderFacultySectionDetails() : renderFacultySectionOverview()
      ) : (
        renderStudentTeacherView()
      )}
    </Container>
  );
};

export default Classes;