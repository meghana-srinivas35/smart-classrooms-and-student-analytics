import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Table, Badge, Alert, Tabs, Tab } from 'react-bootstrap';
import { FileTextIcon, TrashIcon, UploadIcon } from '../components/Icons';

const Reports = ({ user }) => {
  const [results, setResults] = useState([]);
  const [csvFile, setCsvFile] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);
  const [semester, setSemester] = useState('');
  const [examType, setExamType] = useState('');

  useEffect(() => {
    if (user.role === 'admin') {
      fetchAllResults();
    }
  }, [user]);

  const fetchAllResults = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/results');
      const data = await response.json();
      setResults(data.results || []);
    } catch (error) {
      console.error('Error fetching results:', error);
    }
  };

  const handleBulkUpload = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      if (!csvFile) {
        throw new Error('Please select a CSV file');
      }

      // Read CSV file
      const text = await csvFile.text();
      const lines = text.trim().split('\n');
      
      if (lines.length < 2) {
        throw new Error('CSV must have at least a header row and one data row');
      }

      const studentsData = [];
      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',').map(v => v.trim());
        if (values.length < 2) continue;
        
        const student = {
          enrollmentNumber: values[0],
          studentName: values[1],
          subjects: [],
          totalMarks: 0,
          percentage: 0,
          cgpa: 0
        };
        
        for (let j = 2; j < values.length; j++) {
          const subjectData = values[j].split(':');
          if (subjectData.length === 3) {
            student.subjects.push({
              name: subjectData[0].trim(),
              marks: parseInt(subjectData[1].trim()),
              grade: subjectData[2].trim()
            });
          }
        }
        
        student.totalMarks = student.subjects.reduce((sum, s) => sum + s.marks, 0);
        const maxMarks = student.subjects.length * 100;
        student.percentage = maxMarks > 0 ? ((student.totalMarks / maxMarks) * 100).toFixed(2) : 0;
        student.cgpa = (student.percentage / 10).toFixed(2);
        
        studentsData.push(student);
      }

      if (studentsData.length === 0) {
        throw new Error('No valid student data found in CSV');
      }

      const response = await fetch('http://localhost:5000/api/results/bulk-publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          semester,
          examType,
          students: studentsData,
          publishedBy: user.name
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ 
          type: 'success', 
          text: `${data.message}. ${data.errors.length > 0 ? `Errors: ${data.errors.join(', ')}` : ''}` 
        });
        setCsvFile(null);
        setSemester('');
        setExamType('');
        document.getElementById('csvFileInput').value = '';
        fetchAllResults();
      } else {
        setMessage({ type: 'danger', text: data.error || 'Failed to publish results' });
      }
    } catch (error) {
      setMessage({ type: 'danger', text: `Error: ${error.message}` });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (resultId) => {
    if (!window.confirm('Are you sure you want to delete this result?')) return;

    try {
      const response = await fetch(`http://localhost:5000/api/results/${resultId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'Result deleted successfully' });
        fetchAllResults();
      } else {
        setMessage({ type: 'danger', text: 'Failed to delete result' });
      }
    } catch (error) {
      setMessage({ type: 'danger', text: 'Error connecting to server' });
    }
  };

  const sampleCSV = `EnrollmentNumber,StudentName,Subject1:Marks:Grade,Subject2:Marks:Grade,Subject3:Marks:Grade
CS2021001,John Doe,Mathematics:85:A,Physics:78:B+,Chemistry:92:A+
CS2021002,Jane Smith,Mathematics:90:A+,Physics:88:A,Chemistry:85:A`;

  // Admin View
  if (user.role === 'admin') {
    return (
      <Container fluid className="py-4">
        <Row className="mb-4">
          <Col>
            <h2 className="d-flex align-items-center">
              <FileTextIcon size={32} className="me-2" />
              Publish Student Results (Bulk Upload)
            </h2>
            <p className="text-muted">Upload results for multiple students at once</p>
          </Col>
        </Row>

        {message.text && (
          <Alert variant={message.type} onClose={() => setMessage({ type: '', text: '' })} dismissible>
            {message.text}
          </Alert>
        )}

        <Row>
          <Col lg={6}>
            <Card className="shadow-sm mb-4">
              <Card.Body>
                <Tabs defaultActiveKey="bulk" className="mb-3">
                  <Tab eventKey="bulk" title="Bulk Upload">
                    <Form onSubmit={handleBulkUpload}>
                      <Form.Group className="mb-3">
                        <Form.Label>Semester *</Form.Label>
                        <Form.Select
                          value={semester}
                          onChange={(e) => setSemester(e.target.value)}
                          required
                        >
                          <option value="">Select Semester</option>
                          {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                            <option key={sem} value={sem}>Semester {sem}</option>
                          ))}
                        </Form.Select>
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Exam Type *</Form.Label>
                        <Form.Select
                          value={examType}
                          onChange={(e) => setExamType(e.target.value)}
                          required
                        >
                          <option value="">Select Exam Type</option>
                          <option value="Mid-Semester">Mid-Semester</option>
                          <option value="End-Semester">End-Semester</option>
                          <option value="Internal Assessment">Internal Assessment</option>
                          <option value="Final Exam">Final Exam</option>
                        </Form.Select>
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Upload CSV File *</Form.Label>
                        <Form.Control
                          id="csvFileInput"
                          type="file"
                          accept=".csv"
                          onChange={(e) => setCsvFile(e.target.files[0])}
                          required
                        />
                        <Form.Text className="text-muted">
                          Upload a CSV file with format: EnrollmentNumber,StudentName,Subject:Marks:Grade,... See sample below.
                        </Form.Text>
                      </Form.Group>
                      
                      {csvFile && (
                        <Alert variant="info" className="mb-3">
                          Selected file: <strong>{csvFile.name}</strong> ({(csvFile.size / 1024).toFixed(2)} KB)
                        </Alert>
                      )}

                      <Button variant="primary" type="submit" disabled={loading} className="w-100">
                        <UploadIcon size={16} className="me-2" />
                        {loading ? 'Publishing...' : 'Publish Results for All Students'}
                      </Button>
                    </Form>
                  </Tab>
                  
                  <Tab eventKey="sample" title="Sample Format">
                    <div className="bg-light p-3 rounded" style={{ maxHeight: '400px', overflowY: 'auto' }}>
                      <h6>Sample CSV Format:</h6>
                      <p className="small text-muted">Format: EnrollmentNumber,StudentName,Subject:Marks:Grade,...</p>
                      <pre style={{ fontSize: '11px', whiteSpace: 'pre-wrap' }}>{sampleCSV}</pre>
                      <Button 
                        variant="outline-primary" 
                        size="sm"
                        onClick={() => {
                          navigator.clipboard.writeText(sampleCSV);
                          setMessage({ type: 'info', text: 'Sample CSV copied to clipboard!' });
                        }}
                      >
                        Copy Sample
                      </Button>
                    </div>
                  </Tab>
                </Tabs>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={6}>
            <Card className="shadow-sm">
              <Card.Body>
                <h5 className="mb-3">Published Results ({results.length})</h5>
                <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                  <Table hover responsive>
                    <thead>
                      <tr>
                        <th>Enrollment No.</th>
                        <th>Student Name</th>
                        <th>Semester</th>
                        <th>Exam Type</th>
                        <th>CGPA</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.length > 0 ? (
                        results.map((result) => (
                          <tr key={result.id}>
                            <td>{result.enrollmentNumber}</td>
                            <td>{result.studentName}</td>
                            <td>Sem {result.semester}</td>
                            <td>{result.examType}</td>
                            <td>{result.cgpa}</td>
                            <td>
                              <Button
                                variant="outline-danger"
                                size="sm"
                                onClick={() => handleDelete(result.id)}
                              >
                                <TrashIcon size={14} />
                              </Button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="6" className="text-center text-muted">
                            No results published yet
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </Table>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    );
  }

  // Faculty/Student View - Not allowed
  return (
    <Container fluid className="py-4">
      <Alert variant="warning">
        This page is only accessible to Admin.
      </Alert>
    </Container>
  );
};

export default Reports;
