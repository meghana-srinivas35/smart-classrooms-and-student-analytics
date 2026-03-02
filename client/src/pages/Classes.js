import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge, ProgressBar, Button } from 'react-bootstrap';

const Classes = ({ user }) => {
  const [timetableImage, setTimetableImage] = useState(null);
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    const fetchTimetable = async () => {
      try {
        const division = `Division ${user.section || 'A'}`;
        const response = await fetch(`/api/timetable/image/${division}`);
        const data = await response.json();
        if (data.success && data.image) {
          setTimetableImage(data.image);
        }
      } catch (error) {
        console.error('Error fetching timetable:', error);
      }
    };

    const fetchResources = async () => {
      try {
        const response = await fetch('/api/resources');
        const data = await response.json();
        if (data.success) {
          setSubjects(data.resources);
        }
      } catch (error) {
        console.error('Error fetching resources:', error);
      }
    };

    fetchTimetable();
    fetchResources();
  }, [user.section]);

  return (
    <Container className="mt-4">
      <Row className="mb-4 align-items-center">
        <Col>
          <h2 className="text-primary mb-0">Timetable</h2>
        </Col>
        <Col className="text-end">
          <h4 className="text-muted mb-0">Division {user.section || 'A'}</h4>
        </Col>
      </Row>
      <Row>
        <Col>
          {timetableImage ? (
            <img src={timetableImage} alt="Timetable" style={{maxWidth: '100%', height: 'auto'}} />
          ) : (
            <p className="text-muted">No timetable uploaded yet</p>
          )}
        </Col>
      </Row>

      <Row className="mt-4">
        <Col>
          <Card className="shadow-sm border-0" style={{borderRadius: '15px'}}>
            <Card.Body className="p-4">
              <h5 className="text-primary mb-3">Class Teacher Details</h5>
              <div className="mb-2">
                <strong>Name:</strong> Prof. Sarah Johnson
              </div>
              <div className="mb-2">
                <strong>Email:</strong> sarah.johnson@university.edu
              </div>
              <div className="mb-2">
                <strong>Phone:</strong> +1 (555) 123-4567
              </div>
              <div>
                <strong>Office:</strong> Room 305, Faculty Building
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
                <Col md={3} className="mb-4 text-center">
                  <div className="mb-3">
                    <svg width="120" height="120">
                      <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" strokeWidth="10"/>
                      <circle 
                        cx="60" 
                        cy="60" 
                        r="50" 
                        fill="none" 
                        stroke="#fbbf24" 
                        strokeWidth="10"
                        strokeDasharray={`${78 * 3.14} ${(100 - 78) * 3.14}`}
                        strokeDashoffset="78.5"
                        transform="rotate(-90 60 60)"
                      />
                      <text x="60" y="60" textAnchor="middle" dy="7" fontSize="24" fontWeight="bold" fill="#fbbf24">78%</text>
                    </svg>
                  </div>
                  <h6>Mathematics</h6>
                  <Badge bg="warning">Warning Zone</Badge>
                  <div className="mt-2 small text-muted">Need 3 more classes</div>
                </Col>
                <Col md={3} className="mb-4 text-center">
                  <div className="mb-3">
                    <svg width="120" height="120">
                      <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" strokeWidth="10"/>
                      <circle 
                        cx="60" 
                        cy="60" 
                        r="50" 
                        fill="none" 
                        stroke="#22c55e" 
                        strokeWidth="10"
                        strokeDasharray={`${92 * 3.14} ${(100 - 92) * 3.14}`}
                        strokeDashoffset="78.5"
                        transform="rotate(-90 60 60)"
                      />
                      <text x="60" y="60" textAnchor="middle" dy="7" fontSize="24" fontWeight="bold" fill="#22c55e">92%</text>
                    </svg>
                  </div>
                  <h6>Physics</h6>
                  <Badge bg="success">Safe</Badge>
                  <div className="mt-2 small text-muted">Excellent attendance</div>
                </Col>
                <Col md={3} className="mb-4 text-center">
                  <div className="mb-3">
                    <svg width="120" height="120">
                      <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" strokeWidth="10"/>
                      <circle 
                        cx="60" 
                        cy="60" 
                        r="50" 
                        fill="none" 
                        stroke="#22c55e" 
                        strokeWidth="10"
                        strokeDasharray={`${88 * 3.14} ${(100 - 88) * 3.14}`}
                        strokeDashoffset="78.5"
                        transform="rotate(-90 60 60)"
                      />
                      <text x="60" y="60" textAnchor="middle" dy="7" fontSize="24" fontWeight="bold" fill="#22c55e">88%</text>
                    </svg>
                  </div>
                  <h6>Chemistry</h6>
                  <Badge bg="success">Safe</Badge>
                  <div className="mt-2 small text-muted">Good attendance</div>
                </Col>
                <Col md={3} className="mb-4 text-center">
                  <div className="mb-3">
                    <svg width="120" height="120">
                      <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" strokeWidth="10"/>
                      <circle 
                        cx="60" 
                        cy="60" 
                        r="50" 
                        fill="none" 
                        stroke="#22c55e" 
                        strokeWidth="10"
                        strokeDasharray={`${95 * 3.14} ${(100 - 95) * 3.14}`}
                        strokeDashoffset="78.5"
                        transform="rotate(-90 60 60)"
                      />
                      <text x="60" y="60" textAnchor="middle" dy="7" fontSize="24" fontWeight="bold" fill="#22c55e">95%</text>
                    </svg>
                  </div>
                  <h6>Computer Science</h6>
                  <Badge bg="success">Safe</Badge>
                  <div className="mt-2 small text-muted">Outstanding attendance</div>
                </Col>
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
                <Col md={6} className="mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <strong>Mathematics</strong>
                    <div>
                      <Badge bg="warning" className="me-2">Attendance: 78%</Badge>
                      <Badge bg="info">Grade: B+</Badge>
                    </div>
                  </div>
                  <div className="d-flex justify-content-between mb-1">
                    <small className="text-muted">Unit 3 of 5 Completed</small>
                    <small><strong>60%</strong></small>
                  </div>
                  <ProgressBar now={60} variant="success" style={{height: '8px'}} />
                </Col>
                <Col md={6} className="mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <strong>Physics</strong>
                    <div>
                      <Badge bg="success" className="me-2">Attendance: 92%</Badge>
                      <Badge bg="success">Grade: A</Badge>
                    </div>
                  </div>
                  <div className="d-flex justify-content-between mb-1">
                    <small className="text-muted">Unit 4 of 5 Completed</small>
                    <small><strong>80%</strong></small>
                  </div>
                  <ProgressBar now={80} variant="info" style={{height: '8px'}} />
                </Col>
                <Col md={6} className="mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <strong>Chemistry</strong>
                    <div>
                      <Badge bg="success" className="me-2">Attendance: 88%</Badge>
                      <Badge bg="info">Grade: B</Badge>
                    </div>
                  </div>
                  <div className="d-flex justify-content-between mb-1">
                    <small className="text-muted">Unit 2 of 5 Completed</small>
                    <small><strong>40%</strong></small>
                  </div>
                  <ProgressBar now={40} variant="warning" style={{height: '8px'}} />
                </Col>
                <Col md={6} className="mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <strong>Computer Science</strong>
                    <div>
                      <Badge bg="success" className="me-2">Attendance: 95%</Badge>
                      <Badge bg="success">Grade: A+</Badge>
                    </div>
                  </div>
                  <div className="d-flex justify-content-between mb-1">
                    <small className="text-muted">Unit 5 of 5 Completed</small>
                    <small><strong>100%</strong></small>
                  </div>
                  <ProgressBar now={100} variant="success" style={{height: '8px'}} />
                </Col>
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
                {subjects.length > 0 ? (
                  subjects.map((subject, index) => (
                    <Col md={6} key={index} className="mb-3">
                      <Card className="border">
                        <Card.Body className="p-3">
                          <div className="d-flex justify-content-between align-items-center">
                            <h6 className="mb-0">{subject.subject}</h6>
                            <Button 
                              variant="primary" 
                              size="sm"
                              onClick={() => window.open(subject.driveLink, '_blank')}
                            >
                              Materials
                            </Button>
                          </div>
                          <small className="text-muted d-block mt-2">
                            Lecture Notes • Question Papers • References
                          </small>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))
                ) : (
                  <Col>
                    <p className="text-muted">No resources uploaded yet</p>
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

export default Classes;