import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Table, Badge, Modal } from 'react-bootstrap';
import { FileTextIcon, LinkIcon, TrashIcon, DownloadIcon, VideoIcon } from '../components/Icons';

const ResourceLinks = ({ user }) => {
  const [resourceType, setResourceType] = useState('link');
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [section, setSection] = useState('');
  const [link, setLink] = useState('');
  const [file, setFile] = useState(null);
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [resources, setResources] = useState([]);
  const [assignedSections, setAssignedSections] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    loadAssignedSections();
    loadResources();
  }, []);

  const loadAssignedSections = () => {
    const sectionFaculty = JSON.parse(localStorage.getItem('sectionFaculty') || '{}');
    const sections = [];
    
    Object.keys(sectionFaculty).forEach(sectionName => {
      const faculty = sectionFaculty[sectionName]?.find(f => f.email === user.email);
      if (faculty) {
        sections.push({
          name: sectionName,
          subject: faculty.subject
        });
      }
    });
    
    setAssignedSections(sections);
  };

  const loadResources = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/resources');
      const data = await response.json();
      
      if (data.success) {
        // Filter resources uploaded by current teacher
        const myResources = data.data.filter(r => r.uploadedBy === user.email);
        setResources(myResources);
      }
    } catch (error) {
      console.error('Error loading resources:', error);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const validTypes = [
        'application/pdf',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'application/vnd.ms-powerpoint'
      ];
      
      if (validTypes.includes(selectedFile.type)) {
        setFile(selectedFile);
      } else {
        setMessage({ type: 'danger', text: 'Invalid file type. Only PDF, DOCX, XLSX, PPTX allowed.' });
        e.target.value = '';
      }
    }
  };

  const isValidYouTubeUrl = (url) => {
    const pattern = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/;
    return pattern.test(url);
  };

  const handleUpload = () => {
    if (!title || !subject || !section) {
      setMessage({ type: 'danger', text: 'Please fill all required fields' });
      return;
    }

    if (resourceType === 'link' && !link) {
      setMessage({ type: 'danger', text: 'Please provide a link' });
      return;
    }

    if (resourceType === 'youtube' && !link) {
      setMessage({ type: 'danger', text: 'Please provide a YouTube link' });
      return;
    }

    if (resourceType === 'youtube' && !isValidYouTubeUrl(link)) {
      setMessage({ type: 'danger', text: 'Please provide a valid YouTube URL' });
      return;
    }

    if (resourceType === 'file' && !file) {
      setMessage({ type: 'danger', text: 'Please select a file' });
      return;
    }

    const newResource = {
      id: Date.now().toString(),
      title,
      subject,
      section,
      type: resourceType,
      description,
      teacherEmail: user.email,
      teacherName: user.name,
      uploadedAt: new Date().toISOString()
    };

    if (resourceType === 'file') {
      const reader = new FileReader();
      reader.onload = (e) => {
        newResource.fileData = e.target.result;
        newResource.fileName = file.name;
        newResource.fileType = file.type;
        saveResource(newResource);
      };
      reader.readAsDataURL(file);
    } else {
      newResource.link = link;
      saveResource(newResource);
    }
  };

  const saveResource = async (resource) => {
    try {
      const response = await fetch('http://localhost:5000/api/resources/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: resource.subject,
          title: resource.title,
          description: resource.description,
          fileUrl: resource.link || resource.fileData,
          fileType: resource.type,
          uploadedBy: user.email,
          section: resource.section
        })
      });
      
      if (response.ok) {
        setMessage({ type: 'success', text: 'Resource uploaded successfully!' });
        resetForm();
        loadResources();
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      } else {
        setMessage({ type: 'danger', text: 'Error uploading resource. Please try again.' });
      }
    } catch (error) {
      console.error('Error saving resource:', error);
      setMessage({ type: 'danger', text: 'Error uploading resource. Please try again.' });
    }
  };

  const resetForm = () => {
    setTitle('');
    setSubject('');
    setSection('');
    setLink('');
    setFile(null);
    setDescription('');
    setResourceType('link');
    const fileInput = document.getElementById('fileInput');
    if (fileInput) fileInput.value = '';
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      const resourceToDelete = resources.find(r => r.id === deleteId);
      const response = await fetch(`http://localhost:5000/api/resources/${resourceToDelete.subject}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        setMessage({ type: 'success', text: 'Resource deleted successfully!' });
        loadResources();
        setShowDeleteModal(false);
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      } else {
        setMessage({ type: 'danger', text: 'Error deleting resource. Please try again.' });
      }
    } catch (error) {
      console.error('Error deleting resource:', error);
      setMessage({ type: 'danger', text: 'Error deleting resource. Please try again.' });
    }
  };

  const handleDownload = (resource) => {
    if (resource.type === 'file') {
      const link = document.createElement('a');
      link.href = resource.fileData;
      link.download = resource.fileName;
      link.click();
    } else {
      window.open(resource.link, '_blank');
    }
  };

  const getFileIcon = (type) => {
    if (type === 'youtube') return <VideoIcon size={20} color="#ff0000" />;
    if (type === 'link') return <LinkIcon size={20} color="#3b82f6" />;
    return <FileTextIcon size={20} color="#10b981" />;
  };

  const getFileExtension = (fileName) => {
    return fileName?.split('.').pop().toUpperCase() || 'FILE';
  };

  return (
    <Container fluid className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2 className="text-primary">Resource Management</h2>
          <p className="text-muted">Upload and share study materials with your students</p>
        </Col>
      </Row>

      {message.text && (
        <Alert variant={message.type} dismissible onClose={() => setMessage({ type: '', text: '' })}>
          {message.text}
        </Alert>
      )}

      {assignedSections.length === 0 && (
        <Alert variant="warning">
          <strong>No Sections Assigned</strong>
          <p className="mb-0">You need to be assigned to a section by the admin to upload resources.</p>
        </Alert>
      )}

      <Row className="mb-4">
        <Col lg={5}>
          <Card className="shadow-lg border-0" style={{borderRadius: '20px'}}>
            <Card.Body className="p-4">
              <h5 className="mb-4 text-primary border-bottom pb-2">Upload New Resource</h5>
              
              <Form.Group className="mb-3">
                <Form.Label>Resource Type *</Form.Label>
                <Form.Select value={resourceType} onChange={(e) => setResourceType(e.target.value)}>
                  <option value="link">Web Link / Google Drive</option>
                  <option value="youtube">YouTube Video</option>
                  <option value="file">File Upload (PDF, DOCX, XLSX, PPTX)</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Title *</Form.Label>
                <Form.Control
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Chapter 5 Notes, Calculus Tutorial"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Subject *</Form.Label>
                <Form.Control
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Mathematics, Physics"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Section *</Form.Label>
                <Form.Select value={section} onChange={(e) => setSection(e.target.value)}>
                  <option value="">Select Section</option>
                  {assignedSections.map((sec, idx) => (
                    <option key={idx} value={sec.name}>{sec.name} - {sec.subject}</option>
                  ))}
                </Form.Select>
              </Form.Group>

              {(resourceType === 'link' || resourceType === 'youtube') && (
                <Form.Group className="mb-3">
                  <Form.Label>{resourceType === 'youtube' ? 'YouTube URL' : 'Link URL'} *</Form.Label>
                  <Form.Control
                    type="url"
                    value={link}
                    onChange={(e) => setLink(e.target.value)}
                    placeholder={resourceType === 'youtube' ? 'https://www.youtube.com/watch?v=...' : 'https://drive.google.com/...'}
                  />
                </Form.Group>
              )}

              {resourceType === 'file' && (
                <Form.Group className="mb-3">
                  <Form.Label>Upload File *</Form.Label>
                  <Form.Control
                    id="fileInput"
                    type="file"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
                  />
                  <Form.Text className="text-muted">
                    Supported: PDF, DOCX, XLSX, PPTX (Max 5MB recommended)
                  </Form.Text>
                </Form.Group>
              )}

              <Form.Group className="mb-3">
                <Form.Label>Description (Optional)</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief description of the resource"
                />
              </Form.Group>

              <div className="d-flex gap-2">
                <Button variant="primary" onClick={handleUpload} disabled={assignedSections.length === 0}>
                  Upload Resource
                </Button>
                <Button variant="outline-secondary" onClick={resetForm}>
                  Clear
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={7}>
          <Card className="shadow-lg border-0" style={{borderRadius: '20px'}}>
            <Card.Body className="p-4">
              <h5 className="mb-4 text-primary border-bottom pb-2">My Uploaded Resources</h5>
              
              {resources.length === 0 ? (
                <div className="text-center py-5">
                  <FileTextIcon size={48} color="#cbd5e1" className="mb-3" />
                  <h6 className="text-muted">No resources uploaded yet</h6>
                  <p className="text-muted small">Start by uploading your first resource</p>
                </div>
              ) : (
                <div style={{maxHeight: '600px', overflowY: 'auto'}}>
                  {resources.map((resource) => (
                    <Card key={resource.id} className="mb-3 border-0 shadow-sm" style={{borderRadius: '12px'}}>
                      <Card.Body className="p-3">
                        <div className="d-flex justify-content-between align-items-start">
                          <div className="d-flex align-items-start flex-grow-1">
                            <div className="me-3">
                              {getFileIcon(resource.type)}
                            </div>
                            <div className="flex-grow-1">
                              <h6 className="mb-1">{resource.title}</h6>
                              <div className="d-flex gap-2 mb-2">
                                <Badge bg="primary">{resource.subject}</Badge>
                                <Badge bg="info">Section {resource.section}</Badge>
                                {resource.type === 'file' && (
                                  <Badge bg="success">{getFileExtension(resource.fileName)}</Badge>
                                )}
                                {resource.type === 'youtube' && (
                                  <Badge bg="danger">YouTube</Badge>
                                )}
                              </div>
                              {resource.description && (
                                <p className="mb-2 small text-muted">{resource.description}</p>
                              )}
                              <small className="text-muted">
                                Uploaded on {new Date(resource.uploadedAt).toLocaleDateString()}
                              </small>
                            </div>
                          </div>
                          <div className="d-flex gap-2">
                            <Button 
                              variant="outline-primary" 
                              size="sm"
                              onClick={() => handleDownload(resource)}
                            >
                              {resource.type === 'file' ? <DownloadIcon size={16} /> : 'Open'}
                            </Button>
                            <Button 
                              variant="outline-danger" 
                              size="sm"
                              onClick={() => handleDelete(resource.id)}
                            >
                              <TrashIcon size={16} />
                            </Button>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  ))}
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete this resource? This action cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default ResourceLinks;