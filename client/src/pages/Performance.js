import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, ProgressBar, Alert, Table, Badge, Button, Form } from 'react-bootstrap';
import { TrophyIcon, CheckCircleIcon, FileTextIcon, CalendarIcon, ClockIcon } from '../components/Icons';
import StudentDataService from '../services/StudentDataService';

const Performance = ({ user }) => {
  const [performance, setPerformance] = useState(null);
  const [results, setResults] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [selectedSemester, setSelectedSemester] = useState('all');
  const [attendanceData, setAttendanceData] = useState([]);

  useEffect(() => {
    const subjects = StudentDataService.getSubjects();
    const stats = StudentDataService.getStudentStats();
    
    setPerformance({
      overallScore: stats.overallScore,
      subjects: subjects
    });
    
    fetchStudentResults();
    loadAttendanceData();
  }, []);
  
  useEffect(() => {
    // Filter results by semester
    if (selectedSemester === 'all') {
      setFilteredResults(results);
    } else {
      setFilteredResults(results.filter(r => r.semester === selectedSemester));
    }
  }, [selectedSemester, results]);
  
  const fetchStudentResults = async () => {
    try {
      const enrollmentNumber = user.enrollmentNumber || 'CS2021001';
      const response = await fetch(`http://localhost:5000/api/results/student/${enrollmentNumber}`);
      const data = await response.json();
      setResults(data.results || []);
      setFilteredResults(data.results || []);
    } catch (error) {
      console.error('Error fetching results:', error);
    }
  };
  
  const loadAttendanceData = () => {
    const saved = localStorage.getItem(`attendance_${user.id}`);
    if (saved) {
      setAttendanceData(JSON.parse(saved));
    }
  };

  const calculateAttendanceRate = () => {
    if (attendanceData.length === 0) return 0;
    const workingDays = attendanceData.filter(d => !d.isWeekend);
    const totalClasses = workingDays.length * 4;
    const attendedClasses = workingDays.reduce((sum, d) => sum + d.count, 0);
    return totalClasses > 0 ? Math.round((attendedClasses / totalClasses) * 100) : 0;
  };

  const getRecentAttendance = () => {
    return attendanceData
      .filter(d => !d.isWeekend)
      .slice(-10)
      .reverse();
  };

  const getTodayAttendance = () => {
    const today = new Date().toISOString().split('T')[0];
    const todayData = attendanceData.find(d => d.date === today);
    return todayData ? todayData.count : 0;
  };
  
  const downloadPDF = (result) => {
    // Create a simple HTML-based PDF using print functionality
    const printWindow = window.open('', '', 'height=600,width=800');
    
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Result Report - ${result.enrollmentNumber}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 40px;
            color: #333;
          }
          .header {
            text-align: center;
            border-bottom: 3px solid #3b82f6;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .header h1 {
            color: #3b82f6;
            margin: 0;
            font-size: 28px;
          }
          .header h2 {
            color: #666;
            margin: 10px 0 0 0;
            font-size: 18px;
            font-weight: normal;
          }
          .info-section {
            margin: 30px 0;
            background: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
          }
          .info-row {
            display: flex;
            justify-content: space-between;
            margin: 10px 0;
          }
          .info-label {
            font-weight: bold;
            color: #555;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
          }
          th, td {
            border: 1px solid #ddd;
            padding: 12px;
            text-align: left;
          }
          th {
            background-color: #3b82f6;
            color: white;
            font-weight: bold;
          }
          tr:nth-child(even) {
            background-color: #f8f9fa;
          }
          .summary {
            margin-top: 30px;
            padding: 20px;
            background: #e7f3ff;
            border-left: 4px solid #3b82f6;
          }
          .summary-item {
            margin: 10px 0;
            font-size: 16px;
          }
          .summary-label {
            font-weight: bold;
            color: #3b82f6;
          }
          .footer {
            margin-top: 50px;
            text-align: center;
            color: #999;
            font-size: 12px;
            border-top: 1px solid #ddd;
            padding-top: 20px;
          }
          @media print {
            body { padding: 20px; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>SMART CLASSROOMS ANALYTICS</h1>
          <h2>Student Result Report</h2>
        </div>
        
        <div class="info-section">
          <div class="info-row">
            <div><span class="info-label">Student Name:</span> ${result.studentName}</div>
            <div><span class="info-label">Enrollment No:</span> ${result.enrollmentNumber}</div>
          </div>
          <div class="info-row">
            <div><span class="info-label">Semester:</span> ${result.semester}</div>
            <div><span class="info-label">Exam Type:</span> ${result.examType}</div>
          </div>
          <div class="info-row">
            <div><span class="info-label">Published Date:</span> ${new Date(result.publishDate).toLocaleDateString()}</div>
          </div>
        </div>
        
        <h3 style="color: #3b82f6; margin-top: 30px;">Subject-wise Results</h3>
        <table>
          <thead>
            <tr>
              <th>Subject Name</th>
              <th>Marks Obtained</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            ${result.subjects.map(s => `
              <tr>
                <td>${s.name}</td>
                <td>${s.marks}</td>
                <td><strong>${s.grade}</strong></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        
        <div class="summary">
          <h3 style="color: #3b82f6; margin-top: 0;">Performance Summary</h3>
          <div class="summary-item">
            <span class="summary-label">Total Marks:</span> ${result.totalMarks}
          </div>
          <div class="summary-item">
            <span class="summary-label">Percentage:</span> ${result.percentage}%
          </div>
          <div class="summary-item">
            <span class="summary-label">CGPA:</span> ${result.cgpa}
          </div>
        </div>
        
        <div class="footer">
          <p>This is a computer-generated document. No signature is required.</p>
          <p>&copy; ${new Date().getFullYear()} Smart Classrooms Analytics. All rights reserved.</p>
        </div>
        
        <script>
          window.onload = function() {
            window.print();
            setTimeout(function() { window.close(); }, 100);
          }
        </script>
      </body>
      </html>
    `;
    
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };
  
  // Get unique semesters from results
  const availableSemesters = [...new Set(results.map(r => r.semester))].sort();

  if (!performance) return <div>Loading...</div>;

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2 className="d-flex align-items-center">
            <TrophyIcon size={32} className="me-2" />
            Performance & Results
          </h2>
          <p className="text-muted">Track your academic performance, exam results, and attendance</p>
        </Col>
      </Row>
      
      {/* Attendance Section */}
      <Row className="mb-4">
        <Col>
          <Card className="shadow-lg border-0" style={{ borderRadius: '20px' }}>
            <Card.Body className="p-4">
              <h4 className="mb-4 text-primary border-bottom pb-2">Attendance Overview</h4>
              
              <Row className="mb-4 g-3">
                <Col md={4}>
                  <Card className="border-0 h-100" style={{ borderRadius: '15px', background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', color: 'white' }}>
                    <Card.Body className="p-3">
                      <div className="d-flex align-items-center mb-2">
                        <CheckCircleIcon size={24} color="white" />
                        <h6 className="ms-2 mb-0">Overall Attendance</h6>
                      </div>
                      <h2 style={{ fontSize: '2.5rem', fontWeight: '700' }}>{calculateAttendanceRate()}%</h2>
                      <p className="mb-0" style={{ opacity: '0.9', fontSize: '0.9rem' }}>This Semester</p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={4}>
                  <Card className="border-0 h-100" style={{ borderRadius: '15px', background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)', color: 'white' }}>
                    <Card.Body className="p-3">
                      <div className="d-flex align-items-center mb-2">
                        <CalendarIcon size={24} color="white" />
                        <h6 className="ms-2 mb-0">Today's Attendance</h6>
                      </div>
                      <h2 style={{ fontSize: '2.5rem', fontWeight: '700' }}>{getTodayAttendance()}/4</h2>
                      <p className="mb-0" style={{ opacity: '0.9', fontSize: '0.9rem' }}>Classes Attended</p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={4}>
                  <Card className="border-0 h-100" style={{ borderRadius: '15px', background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)', color: 'white' }}>
                    <Card.Body className="p-3">
                      <div className="d-flex align-items-center mb-2">
                        <ClockIcon size={24} color="white" />
                        <h6 className="ms-2 mb-0">Total Days</h6>
                      </div>
                      <h2 style={{ fontSize: '2.5rem', fontWeight: '700' }}>{attendanceData.filter(d => !d.isWeekend).length}</h2>
                      <p className="mb-0" style={{ opacity: '0.9', fontSize: '0.9rem' }}>Working Days</p>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>

              <h5 className="mb-3 text-primary">Recent Attendance History</h5>
              <div className="table-responsive">
                <Table hover size="sm">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Classes Attended</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getRecentAttendance().length > 0 ? (
                      getRecentAttendance().map((day, idx) => (
                        <tr key={idx}>
                          <td>{new Date(day.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</td>
                          <td>{day.count}/4</td>
                          <td>
                            {day.count >= 3 ? (
                              <Badge bg="success">Good</Badge>
                            ) : day.count >= 2 ? (
                              <Badge bg="warning" text="dark">Average</Badge>
                            ) : day.count > 0 ? (
                              <Badge bg="danger">Low</Badge>
                            ) : (
                              <Badge bg="secondary">Absent</Badge>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3" className="text-center text-muted">No attendance records yet</td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
              
              <Alert variant="info" className="mt-3 mb-0">
                <small><strong>Note:</strong> Attendance is marked by faculty members. Contact your class teacher if you notice any discrepancies.</small>
              </Alert>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      
      {/* Published Results Section */}
      {results.length > 0 && (
        <Row className="mb-4">
          <Col>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="mb-0">Published Exam Results</h4>
              <Form.Select 
                value={selectedSemester} 
                onChange={(e) => setSelectedSemester(e.target.value)}
                style={{ width: '200px' }}
              >
                <option value="all">All Semesters</option>
                {availableSemesters.map(sem => (
                  <option key={sem} value={sem}>Semester {sem}</option>
                ))}
              </Form.Select>
            </div>
            
            {filteredResults.length > 0 ? (
              filteredResults.map((result) => (
                <Card key={result.id} className="shadow-sm mb-4">
                  <Card.Header className="bg-primary text-white">
                    <Row className="align-items-center">
                      <Col>
                        <h5 className="mb-0">{result.examType} - Semester {result.semester}</h5>
                      </Col>
                      <Col className="text-end">
                        <Badge bg="light" text="dark" className="fs-6 me-2">
                          CGPA: {result.cgpa}
                        </Badge>
                        <Button 
                          variant="light" 
                          size="sm" 
                          onClick={() => downloadPDF(result)}
                          className="d-inline-flex align-items-center"
                        >
                          <FileTextIcon size={16} className="me-1" />
                          Download Report
                        </Button>
                      </Col>
                    </Row>
                  </Card.Header>
                  <Card.Body>
                    <Row className="mb-3">
                      <Col md={4}>
                        <strong>Student Name:</strong> {result.studentName}
                      </Col>
                      <Col md={4}>
                        <strong>Enrollment No:</strong> {result.enrollmentNumber}
                      </Col>
                      <Col md={4}>
                        <strong>Percentage:</strong> {result.percentage}%
                      </Col>
                    </Row>

                    <h6 className="mb-3">Subject-wise Results:</h6>
                    <Table bordered hover>
                      <thead>
                        <tr>
                          <th>Subject</th>
                          <th>Marks</th>
                          <th>Grade</th>
                        </tr>
                      </thead>
                      <tbody>
                        {result.subjects.map((subject, index) => (
                          <tr key={index}>
                            <td>{subject.name}</td>
                            <td>{subject.marks}</td>
                            <td>
                              <Badge bg={subject.grade === 'A' || subject.grade === 'A+' ? 'success' : subject.grade === 'B' ? 'primary' : 'warning'}>
                                {subject.grade}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>

                    <div className="text-end">
                      <strong>Total Marks: {result.totalMarks}</strong>
                    </div>
                  </Card.Body>
                </Card>
              ))
            ) : (
              <Alert variant="info">
                No results found for the selected semester.
              </Alert>
            )}
          </Col>
        </Row>
      )}
      
      {/* Performance Overview Section */}
      <Row className="mb-4">
        <Col>
          <Card className="shadow-lg border-0" style={{ borderRadius: '20px' }}>
            <Card.Body className="p-4">
              <h4 className="mb-4 text-primary border-bottom pb-2">Academic Performance</h4>
              
              <Row className="mb-4">
                <Col md={3}>
                  <Card className="border-0 text-center" style={{ borderRadius: '15px', background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', color: 'white' }}>
                    <Card.Body className="p-4">
                      <TrophyIcon size={40} color="white" className="mb-3" />
                      <h2 style={{ fontSize: '3rem', fontWeight: '700' }}>{performance.overallScore}%</h2>
                      <p className="mb-0" style={{ fontSize: '1rem', opacity: '0.9' }}>Overall Score</p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={9}>
                  <Row className="g-3">
                    {performance.subjects.map((subject, index) => {
                      const getScoreColor = (score) => {
                        if (score >= 85) return '#22c55e';
                        if (score >= 70) return '#3b82f6';
                        if (score >= 60) return '#f59e0b';
                        return '#ef4444';
                      };
                      
                      const getGradeBg = (grade) => {
                        if (grade.startsWith('A')) return 'success';
                        if (grade.startsWith('B')) return 'primary';
                        if (grade.startsWith('C')) return 'warning';
                        return 'danger';
                      };
                      
                      return (
                        <Col md={6} key={index}>
                          <Card className="border-0 shadow-sm h-100" style={{ borderRadius: '12px' }}>
                            <Card.Body className="p-3">
                              <div className="d-flex justify-content-between align-items-start mb-2">
                                <h6 className="mb-0" style={{ fontSize: '1rem', fontWeight: '600' }}>{subject.name}</h6>
                                <Badge bg={getGradeBg(subject.grade)} className="px-2 py-1">{subject.grade}</Badge>
                              </div>
                              <div className="d-flex align-items-center justify-content-between mb-2">
                                <div style={{ flex: 1, marginRight: '15px' }}>
                                  <div className="d-flex justify-content-between mb-1">
                                    <small className="text-muted">Score</small>
                                    <small style={{ fontWeight: '600', color: getScoreColor(subject.score) }}>{subject.score}%</small>
                                  </div>
                                  <div style={{ height: '8px', background: '#e5e7eb', borderRadius: '10px', overflow: 'hidden' }}>
                                    <div style={{ height: '100%', width: `${subject.score}%`, background: getScoreColor(subject.score), borderRadius: '10px', transition: 'width 0.3s ease' }}></div>
                                  </div>
                                </div>
                              </div>
                              <div className="d-flex align-items-center justify-content-between">
                                <small className="text-muted">Attendance</small>
                                <small style={{ fontWeight: '600', color: subject.attendance >= 75 ? '#22c55e' : '#ef4444' }}>{subject.attendance}%</small>
                              </div>
                            </Card.Body>
                          </Card>
                        </Col>
                      );
                    })}
                  </Row>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Performance;