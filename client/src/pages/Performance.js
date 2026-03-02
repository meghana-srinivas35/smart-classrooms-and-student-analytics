import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, ProgressBar, Alert } from 'react-bootstrap';

const Performance = ({ user }) => {
  const [performance, setPerformance] = useState(null);

  useEffect(() => {
    // Mock performance data
    setPerformance({
      overallScore: 82,
      subjects: [
        { name: 'Mathematics', score: 78, attendance: 85 },
        { name: 'Physics', score: 88, attendance: 92 },
        { name: 'Chemistry', score: 80, attendance: 88 }
      ],
      insights: {
        strengths: ['Strong performance in Physics', 'Consistent attendance'],
        suggestions: ['Focus more on Mathematics', 'Improve problem-solving skills']
      }
    });
  }, []);

  if (!performance) return <div>Loading...</div>;

  return (
    <Container className="mt-4">
      <Row>
        <Col md={8}>
          <Card className="mb-4">
            <Card.Header><h4>Subject Performance</h4></Card.Header>
            <Card.Body>
              {performance.subjects.map((subject, index) => (
                <div key={index} className="mb-3">
                  <div className="d-flex justify-content-between">
                    <span>{subject.name}</span>
                    <span>{subject.score}%</span>
                  </div>
                  <ProgressBar now={subject.score} variant={subject.score > 80 ? 'success' : subject.score > 60 ? 'warning' : 'danger'} />
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="mb-4">
            <Card.Header><h5>Overall Score</h5></Card.Header>
            <Card.Body className="text-center">
              <h2 className="text-primary">{performance.overallScore}%</h2>
            </Card.Body>
          </Card>
          <Card>
            <Card.Header><h5>AI Insights</h5></Card.Header>
            <Card.Body>
              <Alert variant="success">
                <strong>Strengths:</strong>
                <ul>
                  {performance.insights.strengths.map((strength, index) => (
                    <li key={index}>{strength}</li>
                  ))}
                </ul>
              </Alert>
              <Alert variant="warning">
                <strong>Suggestions:</strong>
                <ul>
                  {performance.insights.suggestions.map((suggestion, index) => (
                    <li key={index}>{suggestion}</li>
                  ))}
                </ul>
              </Alert>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Performance;