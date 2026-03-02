import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Table } from 'react-bootstrap';

const ResourceLinks = () => {
  const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const [subject, setSubject] = useState('');
  const [driveLink, setDriveLink] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [resources, setResources] = useState([]);

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    try {
      const response = await fetch('/api/resources');
      const data = await response.json();
      if (data.success) {
        setResources(data.resources);
      }
    } catch (error) {
      console.error('Error fetching resources:', error);
    }
  };

  const handleUpload = async () => {
    if (!subject || !driveLink) {
      setMessage({ type: 'danger', text: 'Please fill all fields' });
      return;
    }

    try {
      const response = await fetch('/api/resources/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, driveLink })
      });
      const data = await response.json();
      
      if (data.success) {
        setMessage({ type: 'success', text: 'Resource link uploaded successfully!' });
        setSubject('');
        setDriveLink('');
        fetchResources();
      } else {
        setMessage({ type: 'danger', text: 'Failed to upload resource link' });
      }
    } catch (error) {
      setMessage({ type: 'danger', text: 'Error uploading resource link' });
    }
  };

  if (user.role !== 'teacher' && user.role !== 'admin') {
    return (
      <Container className="mt-4">
        <Alert variant="warning">
          <h4>Access Denied</h4>
          <p>Only faculty members can manage resource links.</p>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2 className="text-primary">Manage Resource Links</h2>
        </Col>
      </Row>

      {message.text && (
        <Alert variant={message.type} onClose={() => setMessage({ type: '', text: '' })} dismissible>
          {message.text}
        </Alert>
      )}

      <Row className="mb-4">
        <Col md={6}>
          <Card className="shadow-sm border-0" style={{borderRadius: '15px'}}>
            <Card.Body className="p-4">
              <h5 className="mb-4 text-primary">Add Resource Link</h5>
              
              <Form.Group className="mb-3">
                <Form.Label>Subject Name</Form.Label>
                <Form.Control
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Mathematics"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Google Drive Link</Form.Label>
                <Form.Control
                  type="text"
                  value={driveLink}
                  onChange={(e) => setDriveLink(e.target.value)}
                  placeholder="https://drive.google.com/drive/folders/..."
                />
              </Form.Group>

              <Button variant="primary" onClick={handleUpload}>
                Upload Link
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="shadow-sm border-0" style={{borderRadius: '15px'}}>
            <Card.Body className="p-4">
              <h5 className="mb-4 text-primary">Existing Resources</h5>
              <Table striped hover>
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Link</th>
                  </tr>
                </thead>
                <tbody>
                  {resources.map((resource, index) => (
                    <tr key={index}>
                      <td>{resource.subject}</td>
                      <td>
                        <a href={resource.driveLink} target="_blank" rel="noopener noreferrer">
                          View
                        </a>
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

export default ResourceLinks;
