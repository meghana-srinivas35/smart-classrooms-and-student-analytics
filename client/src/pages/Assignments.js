import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button } from 'react-bootstrap';

const Assignments = ({ user }) => {
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    // Mock assignments data
    setAssignments([
      { id: '1', title: 'Calculus Problem Set', subject: 'Mathematics', dueDate: '2024-01-15', status: 'pending' },
      { id: '2', title: 'Physics Lab Report', subject: 'Physics', dueDate: '2024-01-18', status: 'submitted' },
      { id: '3', title: 'Chemistry Quiz', subject: 'Chemistry', dueDate: '2024-01-20', status: 'pending' }
    ]);
  }, []);

  return (
    <Container className="mt-4">
      <Row>
        <Col>
          <Card>
            <Card.Header><h4>My Assignments</h4></Card.Header>
            <Card.Body>
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Subject</th>
                    <th>Due Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {assignments.map(assignment => (
                    <tr key={assignment.id}>
                      <td>{assignment.title}</td>
                      <td>{assignment.subject}</td>
                      <td>{assignment.dueDate}</td>
                      <td>
                        <Badge bg={assignment.status === 'pending' ? 'warning' : 'success'}>
                          {assignment.status}
                        </Badge>
                      </td>
                      <td>
                        <Button size="sm" variant="primary" disabled={assignment.status === 'submitted'}>
                          {assignment.status === 'submitted' ? 'Submitted' : 'Submit'}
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
    </Container>
  );
};

export default Assignments;