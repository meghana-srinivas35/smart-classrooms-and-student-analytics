import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button, Form } from 'react-bootstrap';

const Students = ({ user }) => {
  const [students, setStudents] = useState([]);
  const [selectedClass, setSelectedClass] = useState('all');

  useEffect(() => {
    // Mock students data for teachers
    setStudents([
      { id: '1', name: 'John Doe', email: 'john@test.com', section: 'A', attendance: 85, performance: 82, status: 'active' },
      { id: '2', name: 'Jane Smith', email: 'jane@test.com', section: 'A', attendance: 92, performance: 88, status: 'active' },
      { id: '3', name: 'Bob Johnson', email: 'bob@test.com', section: 'B', attendance: 78, performance: 75, status: 'active' },
      { id: '4', name: 'Alice Brown', email: 'alice@test.com', section: 'A', attendance: 95, performance: 91, status: 'active' }
    ]);
  }, []);

  const getPerformanceBadge = (score) => {
    if (score >= 85) return 'success';
    if (score >= 70) return 'warning';
    return 'danger';
  };

  const filteredStudents = selectedClass === 'all' 
    ? students 
    : students.filter(s => s.section === selectedClass);

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <h3>Student Management</h3>
          <p className="text-muted">Manage and monitor student performance</p>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={4}>
          <Form.Select 
            value={selectedClass} 
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            <option value="all">All Sections</option>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
          </Form.Select>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h5>Students List ({filteredStudents.length} students)</h5>
            </Card.Header>
            <Card.Body>
              <Table striped bordered hover responsive>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Section</th>
                    <th>Attendance</th>
                    <th>Performance</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map(student => (
                    <tr key={student.id}>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>
                        <Badge bg="info">{student.section}</Badge>
                      </td>
                      <td>
                        <Badge bg={student.attendance >= 85 ? 'success' : 'warning'}>
                          {student.attendance}%
                        </Badge>
                      </td>
                      <td>
                        <Badge bg={getPerformanceBadge(student.performance)}>
                          {student.performance}%
                        </Badge>
                      </td>
                      <td>
                        <Badge bg={student.status === 'active' ? 'success' : 'secondary'}>
                          {student.status}
                        </Badge>
                      </td>
                      <td>
                        <Button size="sm" variant="outline-primary" className="me-2">
                          View Details
                        </Button>
                        <Button size="sm" variant="outline-secondary">
                          Send Message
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
        <Col md={4}>
          <Card>
            <Card.Header><h6>Quick Stats</h6></Card.Header>
            <Card.Body>
              <p><strong>Total Students:</strong> {students.length}</p>
              <p><strong>Average Attendance:</strong> {Math.round(students.reduce((sum, s) => sum + s.attendance, 0) / students.length)}%</p>
              <p><strong>Average Performance:</strong> {Math.round(students.reduce((sum, s) => sum + s.performance, 0) / students.length)}%</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Students;