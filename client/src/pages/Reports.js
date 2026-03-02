import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Form } from 'react-bootstrap';

const Reports = ({ user }) => {
  const [reportType, setReportType] = useState('attendance');
  const [reportData, setReportData] = useState([]);

  useEffect(() => {
    // Mock report data based on type
    const data = {
      attendance: [
        { class: 'Mathematics A', totalStudents: 25, avgAttendance: 92, date: '2024-01-15' },
        { class: 'Physics B', totalStudents: 20, avgAttendance: 85, date: '2024-01-15' },
        { class: 'Chemistry A', totalStudents: 22, avgAttendance: 88, date: '2024-01-15' }
      ],
      performance: [
        { subject: 'Mathematics', avgScore: 78, totalStudents: 45, passRate: 85 },
        { subject: 'Physics', avgScore: 82, totalStudents: 40, passRate: 90 },
        { subject: 'Chemistry', avgScore: 75, totalStudents: 42, passRate: 80 }
      ],
      system: [
        { metric: 'Total Users', value: 470, change: '+5%' },
        { metric: 'Active Sessions', value: 125, change: '+12%' },
        { metric: 'System Uptime', value: '99.8%', change: '+0.2%' },
        { metric: 'Storage Used', value: '65%', change: '+3%' }
      ]
    };
    
    setReportData(data[reportType] || []);
  }, [reportType]);

  const renderAttendanceReport = () => (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>Class</th>
          <th>Total Students</th>
          <th>Average Attendance</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        {reportData.map((item, index) => (
          <tr key={index}>
            <td>{item.class}</td>
            <td>{item.totalStudents}</td>
            <td>
              <span className={`badge bg-${item.avgAttendance >= 85 ? 'success' : 'warning'}`}>
                {item.avgAttendance}%
              </span>
            </td>
            <td>{item.date}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );

  const renderPerformanceReport = () => (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>Subject</th>
          <th>Average Score</th>
          <th>Total Students</th>
          <th>Pass Rate</th>
        </tr>
      </thead>
      <tbody>
        {reportData.map((item, index) => (
          <tr key={index}>
            <td>{item.subject}</td>
            <td>
              <span className={`badge bg-${item.avgScore >= 80 ? 'success' : 'warning'}`}>
                {item.avgScore}%
              </span>
            </td>
            <td>{item.totalStudents}</td>
            <td>
              <span className={`badge bg-${item.passRate >= 85 ? 'success' : 'warning'}`}>
                {item.passRate}%
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );

  const renderSystemReport = () => (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>Metric</th>
          <th>Value</th>
          <th>Change</th>
        </tr>
      </thead>
      <tbody>
        {reportData.map((item, index) => (
          <tr key={index}>
            <td>{item.metric}</td>
            <td><strong>{item.value}</strong></td>
            <td>
              <span className={`badge bg-${item.change.includes('+') ? 'success' : 'danger'}`}>
                {item.change}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <h3>System Reports</h3>
          <p className="text-muted">Generate and view system analytics reports</p>
        </Col>
        <Col xs="auto">
          <Button variant="success">
            Export Report
          </Button>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={4}>
          <Form.Select 
            value={reportType} 
            onChange={(e) => setReportType(e.target.value)}
          >
            <option value="attendance">Attendance Report</option>
            <option value="performance">Performance Report</option>
            <option value="system">System Report</option>
          </Form.Select>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h5>
                {reportType === 'attendance' && 'Attendance Report'}
                {reportType === 'performance' && 'Performance Report'}
                {reportType === 'system' && 'System Metrics Report'}
              </h5>
            </Card.Header>
            <Card.Body>
              {reportType === 'attendance' && renderAttendanceReport()}
              {reportType === 'performance' && renderPerformanceReport()}
              {reportType === 'system' && renderSystemReport()}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-4">
        <Col md={6}>
          <Card>
            <Card.Header><h6>Report Summary</h6></Card.Header>
            <Card.Body>
              {reportType === 'attendance' && (
                <>
                  <p><strong>Total Classes:</strong> {reportData.length}</p>
                  <p><strong>Overall Attendance:</strong> {Math.round(reportData.reduce((sum, r) => sum + r.avgAttendance, 0) / reportData.length)}%</p>
                </>
              )}
              {reportType === 'performance' && (
                <>
                  <p><strong>Total Subjects:</strong> {reportData.length}</p>
                  <p><strong>Overall Average:</strong> {Math.round(reportData.reduce((sum, r) => sum + r.avgScore, 0) / reportData.length)}%</p>
                </>
              )}
              {reportType === 'system' && (
                <>
                  <p><strong>System Status:</strong> Healthy</p>
                  <p><strong>Last Updated:</strong> {new Date().toLocaleString()}</p>
                </>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Reports;