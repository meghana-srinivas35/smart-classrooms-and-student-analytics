import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, ProgressBar } from 'react-bootstrap';

const Subjects = ({ user }) => {
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    setSubjects([
      { 
        name: 'Mathematics', 
        code: 'MATH101', 
        faculty: 'Dr. Smith', 
        credits: 4,
        attendance: 78,
        grade: 'B+',
        syllabus: 60,
        totalClasses: 45,
        attendedClasses: 35
      },
      { 
        name: 'Physics', 
        code: 'PHY101', 
        faculty: 'Prof. Johnson', 
        credits: 3,
        attendance: 92,
        grade: 'A',
        syllabus: 80,
        totalClasses: 40,
        attendedClasses: 37
      },
      { 
        name: 'Chemistry', 
        code: 'CHEM101', 
        faculty: 'Dr. Brown', 
        credits: 3,
        attendance: 88,
        grade: 'B',
        syllabus: 40,
        totalClasses: 42,
        attendedClasses: 37
      },
      { 
        name: 'Computer Science', 
        code: 'CS101', 
        faculty: 'Prof. Davis', 
        credits: 4,
        attendance: 95,
        grade: 'A+',
        syllabus: 100,
        totalClasses: 38,
        attendedClasses: 36
      }
    ]);
  }, []);

  const getAttendanceBadge = (attendance) => {
    if (attendance >= 75) return 'success';
    if (attendance >= 65) return 'warning';
    return 'danger';
  };

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2 className="text-primary">My Subjects</h2>
        </Col>
      </Row>
      <Row>
        {subjects.map((subject, index) => (
          <Col md={6} lg={4} key={index} className="mb-4">
            <Card className="shadow-sm border-0 h-100" style={{borderRadius: '15px'}}>
              <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h5 className="text-primary mb-1">{subject.name}</h5>
                    <small className="text-muted">{subject.code}</small>
                  </div>
                  <Badge bg={getAttendanceBadge(subject.attendance)} style={{fontSize: '0.9rem'}}>
                    {subject.attendance}%
                  </Badge>
                </div>
                
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <small className="text-muted">Faculty</small>
                    <small><strong>{subject.faculty}</strong></small>
                  </div>
                  <div className="d-flex justify-content-between mb-1">
                    <small className="text-muted">Credits</small>
                    <small><strong>{subject.credits}</strong></small>
                  </div>
                  <div className="d-flex justify-content-between mb-1">
                    <small className="text-muted">Grade</small>
                    <Badge bg="info">{subject.grade}</Badge>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <small className="text-muted">Classes Attended</small>
                    <small><strong>{subject.attendedClasses}/{subject.totalClasses}</strong></small>
                  </div>
                </div>

                <div>
                  <div className="d-flex justify-content-between mb-1">
                    <small className="text-muted">Syllabus Progress</small>
                    <small><strong>{subject.syllabus}%</strong></small>
                  </div>
                  <ProgressBar 
                    now={subject.syllabus} 
                    variant={subject.syllabus >= 75 ? 'success' : subject.syllabus >= 50 ? 'info' : 'warning'} 
                    style={{height: '8px'}} 
                  />
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Subjects;