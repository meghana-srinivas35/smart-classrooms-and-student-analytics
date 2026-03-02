import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';

const TimetableUpload = () => {
  const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
  
  const [division, setDivision] = useState('Division A');
  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageFile(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async () => {
    if (!imageFile) {
      setMessage({ type: 'danger', text: 'Please select an image' });
      return;
    }

    try {
      const response = await fetch('/api/timetable/upload-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ division, image: imageFile })
      });
      const data = await response.json();
      
      if (data.success) {
        setMessage({ type: 'success', text: `Timetable uploaded successfully for ${division}!` });
        setImageFile(null);
      } else {
        setMessage({ type: 'danger', text: 'Failed to upload timetable' });
      }
    } catch (error) {
      setMessage({ type: 'danger', text: 'Error uploading timetable' });
    }
  };

  if (user.role !== 'teacher' && user.role !== 'admin') {
    return (
      <Container className="mt-4">
        <Alert variant="warning">
          <h4>Access Denied</h4>
          <p>Only faculty members can upload timetables.</p>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2 className="text-primary">Upload Timetable</h2>
        </Col>
      </Row>

      {message.text && (
        <Alert variant={message.type} onClose={() => setMessage({ type: '', text: '' })} dismissible>
          {message.text}
        </Alert>
      )}

      <Row className="mb-4">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Division</Form.Label>
            <Form.Control
              type="text"
              value={division}
              onChange={(e) => setDivision(e.target.value)}
              placeholder="e.g., Division A"
            />
          </Form.Group>
        </Col>
      </Row>

      <Card className="shadow-lg border-0" style={{borderRadius: '20px'}}>
        <Card.Body className="p-4">
          <h5 className="mb-4 text-primary">Upload Timetable Image</h5>
          
          <Form.Group className="mb-4">
            <Form.Label>Select Timetable Image</Form.Label>
            <Form.Control
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />
          </Form.Group>

          {imageFile && (
            <div className="mb-4">
              <h6>Preview:</h6>
              <img src={imageFile} alt="Timetable Preview" style={{maxWidth: '100%', maxHeight: '400px'}} />
            </div>
          )}

          <Button variant="primary" onClick={handleUpload}>
            Upload Timetable
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default TimetableUpload;
