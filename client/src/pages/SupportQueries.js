import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button, Modal, Form, Alert } from 'react-bootstrap';

const SupportQueries = () => {
  const [queries, setQueries] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedQuery, setSelectedQuery] = useState(null);
  const [resolutionMessage, setResolutionMessage] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchQueries();
  }, []);

  const fetchQueries = async () => {
    try {
      const response = await fetch('/api/support/queries');
      const data = await response.json();
      if (data.queries) {
        setQueries(data.queries);
      }
    } catch (error) {
      console.error('Error fetching queries:', error);
    }
  };

  const handleResolve = (query) => {
    setSelectedQuery(query);
    setResolutionMessage('');
    setShowModal(true);
  };

  const submitResolution = async () => {
    if (!resolutionMessage.trim()) {
      setMessage({ type: 'danger', text: 'Please enter a resolution message' });
      return;
    }

    try {
      const response = await fetch(`/api/support/queries/${selectedQuery.id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'resolved',
          resolutionMessage: resolutionMessage
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        setMessage({
          type: 'success',
          text: data.emailSent 
            ? 'Query resolved, email sent, and query deleted!' 
            : 'Query resolved and deleted (email failed to send)'
        });
        fetchQueries();
        setShowModal(false);
        setResolutionMessage('');
      } else {
        setMessage({ type: 'danger', text: data.error || 'Failed to resolve query' });
      }
    } catch (error) {
      setMessage({ type: 'danger', text: 'Error resolving query' });
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      pending: 'warning',
      resolved: 'success',
      closed: 'secondary'
    };
    return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
  };

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2 className="text-primary">Support Queries</h2>
        </Col>
      </Row>

      {message.text && (
        <Alert variant={message.type} dismissible onClose={() => setMessage({ type: '', text: '' })}>
          {message.text}
        </Alert>
      )}

      <Row>
        {queries.map((query) => (
          <Col md={6} key={query.id} className="mb-4">
            <Card className="shadow-sm border-0" style={{ borderRadius: '15px' }}>
              <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h5 className="text-primary mb-1">{query.name}</h5>
                    <small className="text-muted">{query.email}</small>
                  </div>
                  {getStatusBadge(query.status)}
                </div>

                <div className="mb-3">
                  <strong className="d-block mb-2">Query:</strong>
                  <p className="text-muted">{query.message}</p>
                </div>

                {query.resolutionMessage && (
                  <div className="mb-3 p-3 bg-light rounded">
                    <strong className="d-block mb-2">Resolution:</strong>
                    <p className="mb-0">{query.resolutionMessage}</p>
                  </div>
                )}

                <div className="d-flex justify-content-between align-items-center">
                  <small className="text-muted">
                    Submitted: {new Date(query.submittedAt).toLocaleDateString()}
                  </small>
                  <Button variant="success" size="sm" onClick={() => handleResolve(query)}>
                    Resolve & Send Email
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Resolve Query</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedQuery && (
            <>
              <div className="mb-3">
                <strong>User:</strong> {selectedQuery.name}
              </div>
              <div className="mb-3">
                <strong>Query:</strong>
                <p className="text-muted">{selectedQuery.message}</p>
              </div>
              <Form.Group>
                <Form.Label>Resolution Message *</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  value={resolutionMessage}
                  onChange={(e) => setResolutionMessage(e.target.value)}
                  placeholder="Explain how the issue was resolved..."
                />
                <Form.Text className="text-muted">
                  This message will be sent to the user via email. Query will be deleted after sending.
                </Form.Text>
              </Form.Group>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={submitResolution} disabled={!resolutionMessage}>
            Resolve & Send Email
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default SupportQueries;
