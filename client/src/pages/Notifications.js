import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { ClockIcon, CalendarIcon, TrophyIcon, FileTextIcon } from '../components/Icons';

const Notifications = ({ user }) => {
  const [notifications, setNotifications] = useState({
    upNext: [],
    reminders: [],
    results: [],
    assignments: [],
    labManuals: []
  });
  const [timetable, setTimetable] = useState([]);

  // Fetch timetable from API based on user's division
  useEffect(() => {
    const fetchTimetable = async () => {
      try {
        const division = user.section || 'Division A'; // Get from user object
        const response = await fetch(`/api/timetable/${division}`);
        const data = await response.json();
        if (data.success) {
          setTimetable(data.timetable);
        }
      } catch (error) {
        console.error('Error fetching timetable:', error);
        // Fallback to default timetable
        setTimetable([
          { day: 1, subject: 'Mathematics', time: '09:00', duration: 60, location: 'Room 101', faculty: 'Prof. Smith' },
          { day: 1, subject: 'Physics', time: '11:00', duration: 60, location: 'Lab 201', faculty: 'Dr. Johnson' },
          { day: 2, subject: 'Computer Science', time: '10:00', duration: 60, location: 'Room 301', faculty: 'Prof. Davis' },
          { day: 3, subject: 'Chemistry', time: '09:00', duration: 60, location: 'Lab 202', faculty: 'Dr. Brown' },
          { day: 4, subject: 'Mathematics', time: '10:00', duration: 60, location: 'Room 101', faculty: 'Prof. Smith' },
          { day: 5, subject: 'Physics', time: '11:00', duration: 60, location: 'Room 201', faculty: 'Dr. Johnson' }
        ]);
      }
    };

    fetchTimetable();
  }, [user]);

  const getUpcomingClasses = () => {
    const now = new Date();
    const currentDay = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const currentTime = now.getHours() * 60 + now.getMinutes();

    const upcoming = [];

    // Get today's remaining classes
    const todayClasses = timetable.filter(cls => cls.day === currentDay);
    todayClasses.forEach(cls => {
      const [hours, minutes] = cls.time.split(':').map(Number);
      const classTime = hours * 60 + minutes;
      const timeDiff = classTime - currentTime;

      if (timeDiff > 0 && timeDiff <= 180) { // Within next 3 hours
        const timeStr = timeDiff < 60 ? `In ${timeDiff} mins` : `In ${Math.floor(timeDiff / 60)} hours`;
        upcoming.push({
          id: `today-${cls.subject}`,
          title: cls.subject,
          time: timeStr,
          location: cls.location,
          faculty: cls.faculty,
          isRead: false
        });
      }
    });

    // Get tomorrow's first 2 classes if today's classes are done
    if (upcoming.length < 2) {
      const tomorrowDay = currentDay === 5 ? 1 : currentDay + 1; // Skip weekend
      const tomorrowClasses = timetable.filter(cls => cls.day === tomorrowDay).slice(0, 2);
      tomorrowClasses.forEach(cls => {
        upcoming.push({
          id: `tomorrow-${cls.subject}`,
          title: cls.subject,
          time: `Tomorrow ${cls.time}`,
          location: cls.location,
          faculty: cls.faculty,
          isRead: false
        });
      });
    }

    return upcoming.slice(0, 3);
  };

  useEffect(() => {
    const updateNotifications = () => {
      setNotifications({
        upNext: getUpcomingClasses(),
        reminders: [
          { id: '3', title: 'Chemistry Class Rescheduled', message: 'Tomorrow\'s chemistry class moved to 2 PM', faculty: 'Dr. Brown', time: '2 hours ago', isRead: false },
          { id: '4', title: 'Mid-Semester Exam Notice', message: 'Mathematics exam scheduled for next Monday', faculty: 'Prof. Smith', time: '5 hours ago', isRead: true }
        ],
        results: [
          { id: '5', title: 'Physics Mid-Term Results', score: '88/100', grade: 'A', subject: 'Physics', time: '1 day ago', isRead: false },
          { id: '6', title: 'Mathematics Quiz 3', score: '45/50', grade: 'A', subject: 'Mathematics', time: '2 days ago', isRead: true }
        ],
        assignments: [
          { id: '7', title: 'Calculus Problem Set', subject: 'Mathematics', dueDate: 'Due in 2 days', status: 'pending', isRead: false },
          { id: '8', title: 'Physics Lab Report', subject: 'Physics', dueDate: 'Due tomorrow', status: 'pending', isRead: false },
          { id: '9', title: 'Chemistry Assignment', subject: 'Chemistry', dueDate: 'Submitted', status: 'submitted', isRead: true }
        ],
        labManuals: [
          { id: '10', title: 'Physics Lab Manual Updated', subject: 'Physics', message: 'New experiments added for Semester 6', time: '1 day ago', isRead: false },
          { id: '11', title: 'Chemistry Lab Safety Guidelines', subject: 'Chemistry', message: 'Updated safety protocols available', time: '3 days ago', isRead: true }
        ]
      });
    };

    updateNotifications();
    // Update every minute
    const interval = setInterval(updateNotifications, 60000);

    return () => clearInterval(interval);
  }, [timetable]); // Re-run when timetable changes

  const systemAlerts = [
    { id: 's1', title: 'Hall Ticket Released', message: 'Download your hall ticket for Mid-Semester exams', type: 'info', date: '2 days ago', isRead: false },
    { id: 's2', title: 'Exam Registration Deadline', message: 'Last date to register for End-Semester exams: Jan 25', type: 'warning', date: '1 day ago', isRead: false },
    { id: 's3', title: 'Fee Payment Reminder', message: 'Semester fee payment due by Jan 20', type: 'warning', date: '3 days ago', isRead: true },
    { id: 's4', title: 'Library Book Return', message: 'Return borrowed books before semester break', type: 'info', date: '5 days ago', isRead: true }
  ];

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2 className="text-primary">Notifications</h2>
        </Col>
      </Row>

      {/* Up Next Classes and System Alerts Side by Side */}
      <Row className="mb-4">
        <Col md={6}>
          <Card className="shadow-lg border-0" style={{borderRadius: '20px', height: '100%'}}>
            <Card.Body className="p-4">
              <h5 className="mb-4 text-primary d-flex align-items-center">
                <ClockIcon size={20} className="me-2" />
                Up Next Classes
              </h5>
              {notifications.upNext.length > 0 ? (
                notifications.upNext.map(item => (
                  <div key={item.id} className={`mb-3 p-3 rounded ${!item.isRead ? 'bg-light' : ''}`}>
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <strong className="text-primary">{item.title}</strong>
                        <div className="text-muted small mt-1">{item.location} • {item.faculty}</div>
                      </div>
                      <Badge bg="danger">{item.time}</Badge>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-muted text-center p-3">
                  No upcoming classes in the next 3 hours
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="shadow-lg border-0" style={{borderRadius: '20px', height: '100%'}}>
            <Card.Body className="p-4">
              <h5 className="mb-4 text-primary d-flex align-items-center">
                <CalendarIcon size={20} className="me-2" />
                System Alerts
              </h5>
              {systemAlerts.map(item => (
                <div key={item.id} className={`mb-3 p-3 rounded ${!item.isRead ? 'bg-light' : ''}`}>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <strong className="text-primary">{item.title}</strong>
                    <div>
                      <Badge bg={item.type === 'warning' ? 'warning' : 'info'} className="text-dark">
                        {item.type === 'warning' ? 'Urgent' : 'Info'}
                      </Badge>
                      {!item.isRead && <Badge bg="primary" className="ms-2">New</Badge>}
                    </div>
                  </div>
                  <p className="mb-1 small">{item.message}</p>
                  <small className="text-muted">{item.date}</small>
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Class Reminders by Faculty */}
      <Row className="mb-4">
        <Col>
          <Card className="shadow-lg border-0" style={{borderRadius: '20px'}}>
            <Card.Body className="p-4">
              <h5 className="mb-4 text-primary d-flex align-items-center">
                <CalendarIcon size={20} className="me-2" />
                Class Reminders
              </h5>
              {notifications.reminders.map(item => (
                <div key={item.id} className={`mb-3 p-3 rounded ${!item.isRead ? 'bg-light' : ''}`}>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <strong className="text-primary">{item.title}</strong>
                    {!item.isRead && <Badge bg="primary">New</Badge>}
                  </div>
                  <p className="mb-1">{item.message}</p>
                  <div className="d-flex justify-content-between">
                    <small className="text-muted">By {item.faculty}</small>
                    <small className="text-muted">{item.time}</small>
                  </div>
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Published Results */}
      <Row className="mb-4">
        <Col>
          <Card className="shadow-lg border-0" style={{borderRadius: '20px'}}>
            <Card.Body className="p-4">
              <h5 className="mb-4 text-primary d-flex align-items-center">
                <TrophyIcon size={20} className="me-2" />
                Published Results
              </h5>
              {notifications.results.map(item => (
                <div key={item.id} className={`mb-3 p-3 rounded ${!item.isRead ? 'bg-light' : ''}`}>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <div>
                      <strong className="text-primary">{item.title}</strong>
                      <div className="text-muted small mt-1">{item.subject}</div>
                    </div>
                    <div className="text-end">
                      <Badge bg="success" className="mb-1">{item.grade}</Badge>
                      {!item.isRead && <Badge bg="primary" className="ms-2">New</Badge>}
                      <div className="small text-muted mt-1">{item.score}</div>
                    </div>
                  </div>
                  <small className="text-muted">{item.time}</small>
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Assignments and Lab Manuals Side by Side */}
      <Row className="mb-4">
        <Col md={6}>
          <Card className="shadow-lg border-0" style={{borderRadius: '20px', height: '100%'}}>
            <Card.Body className="p-4">
              <h5 className="mb-4 text-primary d-flex align-items-center">
                <FileTextIcon size={20} className="me-2" />
                Assignments
              </h5>
              {notifications.assignments.map(item => (
                <div key={item.id} className={`mb-3 p-3 rounded ${!item.isRead ? 'bg-light' : ''}`}>
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <strong className="text-primary">{item.title}</strong>
                      <div className="text-muted small mt-1">{item.subject}</div>
                    </div>
                    <div className="text-end">
                      <Badge bg={item.status === 'pending' ? 'warning' : 'success'}>
                        {item.status === 'pending' ? item.dueDate : 'Submitted'}
                      </Badge>
                      {!item.isRead && <Badge bg="primary" className="ms-2">New</Badge>}
                    </div>
                  </div>
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="shadow-lg border-0" style={{borderRadius: '20px', height: '100%'}}>
            <Card.Body className="p-4">
              <h5 className="mb-4 text-primary d-flex align-items-center">
                <FileTextIcon size={20} className="me-2" />
                Lab Manuals
              </h5>
              {notifications.labManuals.map(item => (
                <div key={item.id} className={`mb-3 p-3 rounded ${!item.isRead ? 'bg-light' : ''}`}>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <strong className="text-primary">{item.title}</strong>
                    {!item.isRead && <Badge bg="primary">New</Badge>}
                  </div>
                  <p className="mb-1 small">{item.message}</p>
                  <div className="d-flex justify-content-between">
                    <small className="text-muted">{item.subject}</small>
                    <small className="text-muted">{item.time}</small>
                  </div>
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Notifications;