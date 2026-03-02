import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Form, Modal } from 'react-bootstrap';

const Grades = ({ user }) => {
  const [grades, setGrades] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  useEffect(() => {
    // Mock grades data for teachers
    setGrades([
      { id: '1', studentName: 'John Doe', subject: 'Mathematics', assignment: 'Quiz 1', maxMarks: 100, obtainedMarks: 85, date: '2024-01-10' },
      { id: '2', studentName: 'Jane Smith', subject: 'Mathematics', assignment: 'Quiz 1', maxMarks: 100, obtainedMarks: 92, date: '2024-01-10' },
      { id: '3', studentName: 'Bob Johnson', subject: 'Mathematics', assignment: 'Assignment 1', maxMarks: 50, obtainedMarks: 38, date: '2024-01-08' },
      { id: '4', studentName: 'Alice Brown', subject: 'Mathematics', assignment: 'Quiz 1', maxMarks: 100, obtainedMarks: 95, date: '2024-01-10' }
    ]);
  }, []);

  const handleGradeUpdate = (gradeId, newMarks) => {
    setGrades(grades.map(grade => 
      grade.id === gradeId ? { ...grade, obtainedMarks: newMarks } : grade
    ));
  };

  const getGradeColor = (obtained, max) => {
    const percentage = (obtained / max) * 100;
    if (percentage >= 85) return 'success';
    if (percentage >= 70) return 'warning';
    return 'danger';
  };

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <h3>Grade Management</h3>
          <p className="text-muted">Manage student grades and assessments</p>
        </Col>
        <Col xs="auto">
          <Button variant="primary" onClick={() => setShowModal(true)}>
            Add New Grade
          </Button>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h5>Recent Grades</h5>
            </Card.Header>
            <Card.Body>
              <Table striped bordered hover responsive>
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Subject</th>
                    <th>Assignment</th>
                    <th>Marks</th>
                    <th>Percentage</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {grades.map(grade => (
                    <tr key={grade.id}>
                      <td>{grade.studentName}</td>
                      <td>{grade.subject}</td>
                      <td>{grade.assignment}</td>
                      <td>{grade.obtainedMarks}/{grade.maxMarks}</td>
                      <td>
                        <span className={`badge bg-${getGradeColor(grade.obtainedMarks, grade.maxMarks)}`}>
                          {Math.round((grade.obtainedMarks / grade.maxMarks) * 100)}%
                        </span>
                      </td>
                      <td>{grade.date}</td>
                      <td>
                        <Button size="sm" variant="outline-primary" className="me-2">
                          Edit
                        </Button>
                        <Button size="sm" variant="outline-danger">
                          Delete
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
        <Col md={6}>
          <Card>
            <Card.Header><h6>Grade Statistics</h6></Card.Header>
            <Card.Body>
              <p><strong>Total Grades:</strong> {grades.length}</p>
              <p><strong>Average Score:</strong> {Math.round(grades.reduce((sum, g) => sum + (g.obtainedMarks/g.maxMarks)*100, 0) / grades.length)}%</p>
              <p><strong>Highest Score:</strong> {Math.max(...grades.map(g => (g.obtainedMarks/g.maxMarks)*100)).toFixed(1)}%</p>
              <p><strong>Lowest Score:</strong> {Math.min(...grades.map(g => (g.obtainedMarks/g.maxMarks)*100)).toFixed(1)}%</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Add Grade Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Grade</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Student</Form.Label>
              <Form.Select>
                <option>Select Student</option>
                <option>John Doe</option>
                <option>Jane Smith</option>
                <option>Bob Johnson</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Assignment</Form.Label>
              <Form.Control type="text" placeholder="Assignment name" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Max Marks</Form.Label>
              <Form.Control type="number" placeholder="100" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Obtained Marks</Form.Label>
              <Form.Control type="number" placeholder="85" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => setShowModal(false)}>
            Save Grade
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Grades;