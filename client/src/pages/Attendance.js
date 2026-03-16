import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Alert } from 'react-bootstrap';
import { CheckCircleIcon, CalendarIcon, ClockIcon } from '../components/Icons';

const Attendance = ({ user }) => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [todayClasses, setTodayClasses] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadAttendanceData();
    loadTodayClasses();
  }, [user.id]);

  const loadAttendanceData = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/attendance/${user.id}`);
      const data = await response.json();
      
      if (data.success && data.data.attendance.length > 0) {
        // Convert API data to display format
        const attendanceByDate = {};
        data.data.attendance.forEach(record => {
          if (!attendanceByDate[record.date]) {
            attendanceByDate[record.date] = 0;
          }
          if (record.status === 'present') {
            attendanceByDate[record.date]++;
          }
        });
        
        const formattedData = Object.keys(attendanceByDate).map(date => ({
          date,
          count: attendanceByDate[date],
          isWeekend: false
        }));
        
        setAttendanceData(formattedData);
      }
    } catch (error) {
      console.error('Error loading attendance:', error);
    }
  };

  const loadTodayClasses = () => {
    const today = new Date().toISOString().split('T')[0];
    const classes = [
      { id: 1, name: 'Mathematics', time: '09:00 AM', room: '101', teacher: 'Prof. Smith', marked: false },
      { id: 2, name: 'Physics', time: '11:00 AM', room: '202', teacher: 'Dr. Johnson', marked: false },
      { id: 3, name: 'Chemistry', time: '02:00 PM', room: '303', teacher: 'Prof. Williams', marked: false },
      { id: 4, name: 'Computer Science', time: '04:00 PM', room: '404', teacher: 'Dr. Brown', marked: false }
    ];

    // Check which classes are already marked
    const todayAttendance = attendanceData.find(d => d.date === today);
    if (todayAttendance) {
      classes.forEach((cls, idx) => {
        if (idx < todayAttendance.count) {
          cls.marked = true;
        }
      });
    }

    setTodayClasses(classes);
  };

  const markAttendance = async (classId) => {
    const today = new Date().toISOString().split('T')[0];
    const classInfo = todayClasses.find(c => c.id === classId);
    
    try {
      const response = await fetch('http://localhost:5000/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student_id: user.id,
          subject: classInfo.name,
          date: today,
          status: 'present'
        })
      });
      
      if (response.ok) {
        const updatedClasses = todayClasses.map(cls => 
          cls.id === classId ? { ...cls, marked: true } : cls
        );
        setTodayClasses(updatedClasses);
        
        // Reload attendance data
        loadAttendanceData();
        
        setMessage('Attendance marked successfully!');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      console.error('Error marking attendance:', error);
      setMessage('Error marking attendance. Please try again.');
      setTimeout(() => setMessage(''), 3000);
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

  return (
    <Container fluid className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2 className="text-primary">Attendance Management</h2>
        </Col>
      </Row>

      {message && (
        <Alert variant="success" dismissible onClose={() => setMessage('')}>
          {message}
        </Alert>
      )}

      <Row className="mb-4 g-4">
        <Col md={4}>
          <Card className="shadow-lg border-0 h-100" style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', color: 'white' }}>
            <Card.Body className="p-4">
              <div className="d-flex align-items-center mb-3">
                <CheckCircleIcon size={32} color="white" />
                <h5 className="ms-3 mb-0">Overall Attendance</h5>
              </div>
              <h1 style={{ fontSize: '3rem', fontWeight: '700' }}>{calculateAttendanceRate()}%</h1>
              <p className="mb-0" style={{ opacity: '0.9' }}>This Semester</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-lg border-0 h-100" style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)', color: 'white' }}>
            <Card.Body className="p-4">
              <div className="d-flex align-items-center mb-3">
                <CalendarIcon size={32} color="white" />
                <h5 className="ms-3 mb-0">Classes Today</h5>
              </div>
              <h1 style={{ fontSize: '3rem', fontWeight: '700' }}>{todayClasses.filter(c => c.marked).length}/{todayClasses.length}</h1>
              <p className="mb-0" style={{ opacity: '0.9' }}>Attended</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-lg border-0 h-100" style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)', color: 'white' }}>
            <Card.Body className="p-4">
              <div className="d-flex align-items-center mb-3">
                <ClockIcon size={32} color="white" />
                <h5 className="ms-3 mb-0">Total Days</h5>
              </div>
              <h1 style={{ fontSize: '3rem', fontWeight: '700' }}>{attendanceData.filter(d => !d.isWeekend).length}</h1>
              <p className="mb-0" style={{ opacity: '0.9' }}>Working Days</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col>
          <Card className="shadow-lg border-0" style={{ borderRadius: '20px' }}>
            <Card.Body className="p-4">
              <h4 className="mb-4 text-primary border-bottom pb-2">Today's Classes</h4>
              <Row className="g-3">
                {todayClasses.map(cls => (
                  <Col md={6} key={cls.id}>
                    <Card className="border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                      <Card.Body className="p-4">
                        <div className="d-flex justify-content-between align-items-start mb-3">
                          <div>
                            <h5 className="text-primary mb-1">{cls.name}</h5>
                            <small className="text-muted">{cls.teacher}</small>
                          </div>
                          {cls.marked ? (
                            <Badge bg="success" className="px-3 py-2">
                              <CheckCircleIcon size={16} className="me-1" />
                              Present
                            </Badge>
                          ) : (
                            <Badge bg="warning" text="dark" className="px-3 py-2">Pending</Badge>
                          )}
                        </div>
                        <div className="mb-3">
                          <div className="d-flex align-items-center mb-2">
                            <ClockIcon size={16} className="me-2 text-muted" />
                            <span>{cls.time}</span>
                          </div>
                          <div className="d-flex align-items-center">
                            <CalendarIcon size={16} className="me-2 text-muted" />
                            <span>Room {cls.room}</span>
                          </div>
                        </div>
                        {!cls.marked && (
                          <Button 
                            variant="primary" 
                            className="w-100"
                            onClick={() => markAttendance(cls.id)}
                          >
                            Mark Attendance
                          </Button>
                        )}
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card className="shadow-lg border-0" style={{ borderRadius: '20px' }}>
            <Card.Body className="p-4">
              <h4 className="mb-4 text-primary border-bottom pb-2">Recent Attendance History</h4>
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Classes Attended</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getRecentAttendance().map((day, idx) => (
                      <tr key={idx}>
                        <td>{new Date(day.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td>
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
                    ))}
                  </tbody>
                </table>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Attendance;
