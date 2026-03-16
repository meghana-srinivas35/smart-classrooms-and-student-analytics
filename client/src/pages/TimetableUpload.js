import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Table, Badge } from 'react-bootstrap';
import * as XLSX from 'xlsx';

const TimetableUpload = ({ user }) => {
  const [selectedSection, setSelectedSection] = useState('');
  const [excelFile, setExcelFile] = useState(null);
  const [timetablePreview, setTimetablePreview] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [assignedSections, setAssignedSections] = useState([]);

  useEffect(() => {
    // Get faculty's assigned sections
    const sectionFaculty = JSON.parse(localStorage.getItem('sectionFaculty') || '{}');
    const sections = [];
    Object.keys(sectionFaculty).forEach(section => {
      const faculty = sectionFaculty[section]?.find(f => f.email === user.email);
      if (faculty) {
        sections.push(section);
      }
    });
    setAssignedSections(sections);
    if (sections.length > 0) {
      setSelectedSection(sections[0]);
    }
  }, [user.email]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setExcelFile(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = new Uint8Array(event.target.result);
          const workbook = XLSX.read(data, { type: 'array' });
          const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
          const htmlTable = XLSX.utils.sheet_to_html(firstSheet);
          
          // Convert to image using canvas
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          canvas.width = 1200;
          canvas.height = 800;
          ctx.fillStyle = 'white';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          
          // Create temporary div to render HTML
          const tempDiv = document.createElement('div');
          tempDiv.innerHTML = htmlTable;
          tempDiv.style.position = 'absolute';
          tempDiv.style.left = '-9999px';
          document.body.appendChild(tempDiv);
          
          // Convert to image
          setTimeout(() => {
            const imageData = canvas.toDataURL('image/png');
            setTimetablePreview(imageData);
            document.body.removeChild(tempDiv);
          }, 100);
        } catch (error) {
          setMessage({ type: 'danger', text: 'Error reading Excel file' });
        }
      };
      reader.readAsArrayBuffer(file);
    }
  };

  const handleUpload = () => {
    if (!excelFile) {
      setMessage({ type: 'danger', text: 'Please select an Excel file' });
      return;
    }

    if (!selectedSection) {
      setMessage({ type: 'danger', text: 'Please select a section' });
      return;
    }

    // Read Excel and convert to image
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        
        // Convert to HTML table
        const htmlTable = XLSX.utils.sheet_to_html(firstSheet, { header: '', footer: '' });
        
        // Create a styled HTML for better visualization
        const styledHtml = `
          <div style="padding: 20px; background: white; font-family: Arial;">
            <h2 style="text-align: center; color: #3b82f6; margin-bottom: 20px;">Section ${selectedSection} - Timetable</h2>
            ${htmlTable}
          </div>
        `;
        
        // Create canvas and render
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = 1400;
        canvas.height = 900;
        
        // White background
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Add title
        ctx.fillStyle = '#3b82f6';
        ctx.font = 'bold 32px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`Section ${selectedSection} - Timetable`, canvas.width / 2, 50);
        
        // Parse and draw table
        const jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
        const cellWidth = 180;
        const cellHeight = 60;
        const startX = 50;
        const startY = 100;
        
        ctx.font = '14px Arial';
        ctx.textAlign = 'left';
        
        jsonData.forEach((row, rowIndex) => {
          row.forEach((cell, colIndex) => {
            const x = startX + colIndex * cellWidth;
            const y = startY + rowIndex * cellHeight;
            
            // Draw cell border
            ctx.strokeStyle = '#cbd5e1';
            ctx.strokeRect(x, y, cellWidth, cellHeight);
            
            // Header row styling
            if (rowIndex === 0) {
              ctx.fillStyle = '#e0e7ff';
              ctx.fillRect(x, y, cellWidth, cellHeight);
              ctx.strokeRect(x, y, cellWidth, cellHeight);
              ctx.fillStyle = '#1e40af';
              ctx.font = 'bold 14px Arial';
            } else {
              ctx.fillStyle = '#1e293b';
              ctx.font = '13px Arial';
            }
            
            // Draw text
            const text = String(cell || '');
            const maxWidth = cellWidth - 10;
            ctx.fillText(text.substring(0, 20), x + 5, y + cellHeight / 2 + 5, maxWidth);
          });
        });
        
        const imageData = canvas.toDataURL('image/png');
        
        // Save to localStorage
        const timetables = JSON.parse(localStorage.getItem('sectionTimetables') || '{}');
        timetables[`Section ${selectedSection}`] = imageData;
        localStorage.setItem('sectionTimetables', JSON.stringify(timetables));
        
        setMessage({ type: 'success', text: `Timetable uploaded successfully for Section ${selectedSection}!` });
        setExcelFile(null);
        setTimetablePreview(imageData);
      } catch (error) {
        setMessage({ type: 'danger', text: 'Error processing Excel file' });
      }
    };
    reader.readAsArrayBuffer(excelFile);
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

  if (user.role === 'teacher' && assignedSections.length === 0) {
    return (
      <Container className="mt-4">
        <Alert variant="info">
          <h4>No Sections Assigned</h4>
          <p>You have not been assigned to any section yet. Please contact the admin.</p>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2 className="text-primary">Upload Timetable</h2>
          <p className="text-muted">Upload Excel timetable for your assigned sections</p>
        </Col>
      </Row>

      {message.text && (
        <Alert variant={message.type} onClose={() => setMessage({ type: '', text: '' })} dismissible>
          {message.text}
        </Alert>
      )}

      <Card className="shadow-lg border-0 mb-4" style={{borderRadius: '20px'}}>
        <Card.Body className="p-4">
          <h5 className="mb-4 text-primary">Upload Excel File</h5>
          
          <Row className="mb-4">
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Select Section *</Form.Label>
                <Form.Select
                  value={selectedSection}
                  onChange={(e) => setSelectedSection(e.target.value)}
                >
                  {assignedSections.map(section => (
                    <option key={section} value={section}>Section {section}</option>
                  ))}
                </Form.Select>
                <Form.Text className="text-muted">
                  Only your assigned sections are shown
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-4">
            <Form.Label>Select Excel File (.xlsx, .xls) *</Form.Label>
            <Form.Control
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileChange}
            />
            <Form.Text className="text-muted">
              Upload an Excel file containing the timetable. It will be converted to an image for students.
            </Form.Text>
          </Form.Group>

          {timetablePreview && (
            <div className="mb-4">
              <h6 className="text-primary mb-3">Preview:</h6>
              <div style={{border: '2px solid #e5e7eb', borderRadius: '10px', padding: '10px', background: '#f8fafc'}}>
                <img src={timetablePreview} alt="Timetable Preview" style={{maxWidth: '100%', height: 'auto', borderRadius: '8px'}} />
              </div>
            </div>
          )}

          <Button variant="primary" onClick={handleUpload} size="lg">
            Upload Timetable for Section {selectedSection}
          </Button>
        </Card.Body>
      </Card>

      <Card className="shadow-sm border-0" style={{borderRadius: '15px'}}>
        <Card.Body className="p-4">
          <h5 className="text-primary mb-3">Instructions</h5>
          <ol className="mb-0">
            <li className="mb-2">Select the section you want to upload the timetable for</li>
            <li className="mb-2">Choose an Excel file (.xlsx or .xls) containing the timetable</li>
            <li className="mb-2">The system will automatically convert it to an image</li>
            <li className="mb-2">Students in the selected section will see the timetable in their "My Classes" page</li>
            <li>You can update the timetable anytime by uploading a new file</li>
          </ol>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default TimetableUpload;