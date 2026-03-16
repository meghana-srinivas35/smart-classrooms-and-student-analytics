import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button, Form } from 'react-bootstrap';
import { FileTextIcon, LinkIcon, VideoIcon, DownloadIcon, BookIcon } from '../components/Icons';
import StudentDataService from '../services/StudentDataService';

const StudentResources = ({ user }) => {
  const [resources, setResources] = useState([]);
  const [filteredResources, setFilteredResources] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    loadResources();
  }, []);

  const loadResources = () => {
    const studentSection = user.section || 'A';
    const allResources = StudentDataService.getResourcesForStudent(studentSection);
    setResources(allResources);
    setFilteredResources(allResources);
    
    const uniqueSubjects = [...new Set(allResources.map(r => r.subject))];
    setSubjects(uniqueSubjects);
  };

  useEffect(() => {
    if (selectedSubject === 'all') {
      setFilteredResources(resources);
    } else {
      setFilteredResources(resources.filter(r => r.subject === selectedSubject));
    }
  }, [selectedSubject, resources]);

  const getFileIcon = (type) => {
    if (type === 'youtube') return <VideoIcon size={24} color="#ff0000" />;
    if (type === 'link') return <LinkIcon size={24} color="#3b82f6" />;
    return <FileTextIcon size={24} color="#10b981" />;
  };

  const getFileExtension = (fileName) => {
    return fileName?.split('.').pop().toUpperCase() || 'FILE';
  };

  const handleOpen = (resource) => {
    if (resource.type === 'file') {
      const link = document.createElement('a');
      link.href = resource.fileData;
      link.download = resource.fileName;
      link.click();
    } else {
      window.open(resource.link, '_blank');
    }
  };

  return (
    <Container fluid className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2 className="text-primary">Study Resources</h2>
          <p className="text-muted">Access materials shared by your teachers</p>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={3}>
          <Form.Group>
            <Form.Label>Filter by Subject</Form.Label>
            <Form.Select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)}>
              <option value="all">All Subjects</option>
              {subjects.map((subject, idx) => (
                <option key={idx} value={subject}>{subject}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={9}>
          <div className="d-flex align-items-center justify-content-end">
            <Badge bg="primary" className="me-2 px-3 py-2">
              {filteredResources.length} Resources Available
            </Badge>
          </div>
        </Col>
      </Row>

      {filteredResources.length === 0 ? (
        <Card className="shadow-lg border-0" style={{ borderRadius: '20px' }}>
          <Card.Body className="p-5 text-center">
            <BookIcon size={64} color="#cbd5e1" className="mb-3" />
            <h5 className="text-muted">No Resources Available</h5>
            <p className="text-muted">Your teachers haven't shared any resources yet</p>
          </Card.Body>
        </Card>
      ) : (
        <Row className="g-4">
          {filteredResources.map((resource) => (
            <Col md={6} lg={4} key={resource.id}>
              <Card className="shadow-sm border-0 h-100" style={{ borderRadius: '15px', transition: 'transform 0.3s ease' }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <Card.Body className="p-4">
                  <div className="d-flex align-items-start mb-3">
                    <div className="me-3">
                      {getFileIcon(resource.type)}
                    </div>
                    <div className="flex-grow-1">
                      <h6 className="mb-2">{resource.title}</h6>
                      <div className="d-flex gap-2 mb-2 flex-wrap">
                        <Badge bg="primary">{resource.subject}</Badge>
                        {resource.type === 'file' && (
                          <Badge bg="success">{getFileExtension(resource.fileName)}</Badge>
                        )}
                        {resource.type === 'youtube' && (
                          <Badge bg="danger">YouTube</Badge>
                        )}
                        {resource.type === 'link' && (
                          <Badge bg="info">Link</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {resource.description && (
                    <p className="small text-muted mb-3">{resource.description}</p>
                  )}
                  
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">By {resource.teacherName}</small>
                    <Button 
                      variant="primary" 
                      size="sm"
                      onClick={() => handleOpen(resource)}
                    >
                      {resource.type === 'file' ? (
                        <>
                          <DownloadIcon size={14} className="me-1" />
                          Download
                        </>
                      ) : (
                        'Open'
                      )}
                    </Button>
                  </div>
                  
                  <div className="mt-2">
                    <small className="text-muted">
                      Uploaded {new Date(resource.uploadedAt).toLocaleDateString()}
                    </small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default StudentResources;
