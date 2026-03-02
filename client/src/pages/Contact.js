import React, { useState } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Contact = () => {
  const [problem, setProblem] = useState('');
  const [showAlert, setShowAlert] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Store query in localStorage for admin to access
    const queries = JSON.parse(localStorage.getItem('adminQueries') || '[]');
    const newQuery = {
      id: Date.now(),
      problem: problem,
      timestamp: new Date().toISOString(),
      status: 'pending'
    };
    queries.push(newQuery);
    localStorage.setItem('adminQueries', JSON.stringify(queries));
    
    setShowAlert(true);
    setProblem('');
    
    setTimeout(() => setShowAlert(false), 3000);
  };

  return (
    <Container className="mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <Card>
            <Card.Header className="text-center">
              <h4 className="mb-0">Contact Administrator</h4>
              <p className="text-muted mt-2 mb-0">Tell us what problem you are facing</p>
            </Card.Header>
            <Card.Body>
              {showAlert && (
                <Alert variant="success">
                  Your problem has been reported successfully! Administrator will review it soon.
                </Alert>
              )}
              
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">What problem are you facing?</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={8}
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    placeholder="Please describe your problem in detail...\n\nFor example:\n- Login issues\n- Cannot access certain features\n- Technical errors\n- Account problems\n- Other issues"
                    required
                  />
                </Form.Group>
                
                <div className="d-flex justify-content-between">
                  <Link to="/login" className="btn btn-outline-secondary">
                    Back to Login
                  </Link>
                  <Button type="submit" variant="primary" size="lg">
                    Submit Problem Report
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </div>
      </div>
    </Container>
  );
};

export default Contact;