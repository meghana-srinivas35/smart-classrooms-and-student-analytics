import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Alert, ProgressBar, Button } from 'react-bootstrap';
import { 
  GraduationCapIcon, UserIcon, UsersIcon, BarChartIcon, TrophyIcon, 
  CalendarIcon, ClockIcon, CheckCircleIcon, BrainIcon, CalculatorIcon, 
  AtomIcon, FlaskIcon, MonitorIcon, StarIcon, LightbulbIcon, AlertTriangleIcon
} from '../components/Icons';

const Dashboard = ({ user }) => {
  const [dashboardData, setDashboardData] = useState(null);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [attendanceData, setAttendanceData] = useState([]);

  // Generate mock attendance data for the semester (16 weeks)
  const generateAttendanceData = () => {
    const data = [];
    const startDate = new Date('2024-01-15'); // Semester start
    const daysInSemester = 112; // 16 weeks
    
    for (let i = 0; i < daysInSemester; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      
      // Skip weekends
      if (date.getDay() === 0 || date.getDay() === 6) {
        data.push({ date: date.toISOString().split('T')[0], count: 0, isWeekend: true });
        continue;
      }
      
      // Random attendance (0-4 classes per day)
      const count = Math.random() > 0.1 ? Math.floor(Math.random() * 4) + 1 : 0;
      data.push({ date: date.toISOString().split('T')[0], count, isWeekend: false });
    }
    return data;
  };

  useEffect(() => {
    // Load saved profile photo
    const savedPhoto = localStorage.getItem(`profilePhoto_${user.id}`);
    if (savedPhoto) {
      setProfilePhoto(savedPhoto);
    }
    
    // Generate attendance data
    setAttendanceData(generateAttendanceData());
    
    // Role-based dashboard data
    const data = {
      student: {
        title: 'Student Dashboard',
        stats: {
          overallScore: 82,
          attendanceRate: 85,
          pendingAssignments: 3,
          completedAssignments: 12
        },
        subjects: [
          { name: 'Mathematics', score: 78, attendance: 85, icon: <CalculatorIcon size={20} /> },
          { name: 'Physics', score: 88, attendance: 92, icon: <AtomIcon size={20} /> },
          { name: 'Chemistry', score: 80, attendance: 88, icon: <FlaskIcon size={20} /> }
        ],
        insights: {
          strengths: ['Strong performance in Physics', 'Consistent attendance'],
          suggestions: ['Focus more on Mathematics', 'Complete pending assignments']
        }
      },
      teacher: {
        title: 'Teacher Dashboard',
        stats: {
          totalStudents: 45,
          totalClasses: 8,
          pendingGrades: 12,
          avgClassAttendance: 87
        },
        classes: [
          { name: 'Mathematics A', students: 25, attendance: 92, icon: <CalculatorIcon size={20} /> },
          { name: 'Mathematics B', students: 20, attendance: 85, icon: <CalculatorIcon size={20} /> }
        ],
        insights: {
          highlights: ['High attendance in Math A', 'Good assignment submission rate'],
          concerns: ['Math B needs attention', 'Some students struggling with calculus']
        }
      },
      admin: {
        title: 'Admin Dashboard',
        stats: {
          totalStudents: 450,
          totalTeachers: 25,
          totalClasses: 120,
          systemUptime: '99.8%'
        },
        departments: [
          { name: 'Computer Science', students: 150, teachers: 8, icon: <MonitorIcon size={20} /> },
          { name: 'Mathematics', students: 120, teachers: 6, icon: <CalculatorIcon size={20} /> },
          { name: 'Physics', students: 180, teachers: 11, icon: <AtomIcon size={20} /> }
        ],
        insights: {
          performance: ['Overall system performance good', 'High user engagement'],
          alerts: ['Server maintenance due next week', 'New semester registration opens soon']
        }
      }
    };
    
    setDashboardData(data[user.role] || data.student);
  }, [user.role]);

  const handlePhotoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          
          // Resize to max 200x200
          const maxSize = 200;
          let { width, height } = img;
          
          if (width > height) {
            if (width > maxSize) {
              height = (height * maxSize) / width;
              width = maxSize;
            }
          } else {
            if (height > maxSize) {
              width = (width * maxSize) / height;
              height = maxSize;
            }
          }
          
          canvas.width = width;
          canvas.height = height;
          ctx.drawImage(img, 0, 0, width, height);
          
          const compressedData = canvas.toDataURL('image/jpeg', 0.7);
          setProfilePhoto(compressedData);
          localStorage.setItem(`profilePhoto_${user.id}`, compressedData);
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setProfilePhoto(null);
    localStorage.removeItem(`profilePhoto_${user.id}`);
  };

  if (!dashboardData) return <div>Loading...</div>;

  const renderStudentDashboard = () => (
    <>
      {/* Academic Overview */}
      <Row className="mb-4">
        <Col>
          <Card className="shadow-lg border-0" style={{borderRadius: '20px'}}>
            <Card.Body className="p-5">
              <h4 className="mb-4 text-primary border-bottom pb-2">Academic Overview</h4>
              <Row>
                <Col md={6} className="mb-4">
                  <div className="p-4 bg-light rounded">
                    <h5 className="text-primary mb-3">Current Semester</h5>
                    <div className="mb-2"><strong>Semester:</strong> 6th Semester</div>
                    <div className="mb-2"><strong>Academic Year:</strong> 2023-24</div>
                    <div className="mb-2"><strong>CGPA:</strong> 8.2/10</div>
                    <div className="mb-0"><strong>Credits Completed:</strong> 142/180</div>
                  </div>
                </Col>
                <Col md={6} className="mb-4">
                  <div className="p-4 bg-light rounded">
                    <h5 className="text-primary mb-3">Quick Stats</h5>
                    <div className="mb-2"><strong>Overall Attendance:</strong> 85%</div>
                    <div className="mb-2"><strong>Pending Assignments:</strong> 3</div>
                    <div className="mb-2"><strong>Upcoming Exams:</strong> 2</div>
                    <div className="mb-0"><strong>Class Rank:</strong> 12/45</div>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Up Next Timeline & Notice Board */}
      <Row className="mb-4">
        <Col md={6}>
          <Card className="shadow-lg border-0" style={{borderRadius: '20px', height: '100%'}}>
            <Card.Body className="p-4">
              <h5 className="mb-4 text-primary d-flex align-items-center">
                <ClockIcon size={20} className="me-2" />
                Up Next
              </h5>
              <div className="timeline">
                <div className="timeline-item mb-4 d-flex">
                  <div className="timeline-marker" style={{width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#3b82f6', marginTop: '5px', marginRight: '15px', flexShrink: 0}}></div>
                  <div style={{flex: 1}}>
                    <div className="d-flex justify-content-between align-items-start mb-1" style={{gap: '15px'}}>
                      <strong className="text-primary">Mathematics Lecture</strong>
                      <span className="badge bg-danger" style={{whiteSpace: 'nowrap'}}>In 30 mins</span>
                    </div>
                    <small className="text-muted">Room 101 • Prof. Smith</small>
                  </div>
                </div>
                <div className="timeline-item mb-4 d-flex">
                  <div className="timeline-marker" style={{width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#3b82f6', marginTop: '5px', marginRight: '15px', flexShrink: 0}}></div>
                  <div style={{flex: 1}}>
                    <div className="d-flex justify-content-between align-items-start mb-1" style={{gap: '15px'}}>
                      <strong className="text-primary">Physics Assignment Due</strong>
                      <span className="badge bg-warning text-dark" style={{whiteSpace: 'nowrap'}}>In 2 hours</span>
                    </div>
                    <small className="text-muted">Lab Report Submission</small>
                  </div>
                </div>
                <div className="timeline-item mb-0 d-flex">
                  <div className="timeline-marker" style={{width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#3b82f6', marginTop: '5px', marginRight: '15px', flexShrink: 0}}></div>
                  <div style={{flex: 1}}>
                    <div className="d-flex justify-content-between align-items-start mb-1" style={{gap: '15px'}}>
                      <strong className="text-primary">Chemistry Lab</strong>
                      <span className="badge bg-success" style={{whiteSpace: 'nowrap'}}>Tomorrow 10 AM</span>
                    </div>
                    <small className="text-muted">Lab 201 • Dr. Johnson</small>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="shadow-lg border-0" style={{borderRadius: '20px', height: '100%'}}>
            <Card.Body className="p-4">
              <h5 className="mb-4 text-primary d-flex align-items-center">
                <CalendarIcon size={20} className="me-2" />
                Notice Board
              </h5>
              <div className="notice-board" style={{maxHeight: '250px', overflowY: 'auto'}}>
                <div className="notice-item mb-3 p-3 bg-light rounded">
                  <div className="d-flex justify-content-between align-items-start mb-1">
                    <strong className="text-primary">Mid-Semester Exams Schedule Released</strong>
                    <small className="text-muted">2 hours ago</small>
                  </div>
                  <small className="text-muted">Check the academic portal for detailed schedule.</small>
                </div>
                <div className="notice-item mb-3 p-3 bg-light rounded">
                  <div className="d-flex justify-content-between align-items-start mb-1">
                    <strong className="text-primary">Library Timings Extended</strong>
                    <small className="text-muted">1 day ago</small>
                  </div>
                  <small className="text-muted">Library will remain open till 10 PM during exam week.</small>
                </div>
                <div className="notice-item mb-0 p-3 bg-light rounded">
                  <div className="d-flex justify-content-between align-items-start mb-1">
                    <strong className="text-primary">Guest Lecture on AI/ML</strong>
                    <small className="text-muted">2 days ago</small>
                  </div>
                  <small className="text-muted">Industry expert session scheduled for next Friday.</small>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      
      <Row>
        <Col>
          <Card className="shadow-lg border-0" style={{borderRadius: '20px'}}>
            <Card.Body className="p-5">
              <h4 className="mb-4 text-primary border-bottom pb-2">Attendance Overview</h4>
              <div className="mb-3">
                <small className="text-muted">16 weeks of semester attendance • Each square represents a day</small>
              </div>
              <div className="attendance-graph mb-4" style={{overflowX: 'auto'}}>
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(16, 1fr)', gap: '3px', minWidth: '800px'}}>
                  {Array.from({length: 16}, (_, weekIndex) => (
                    <div key={weekIndex} style={{display: 'grid', gridTemplateRows: 'repeat(7, 1fr)', gap: '2px'}}>
                      {Array.from({length: 7}, (_, dayIndex) => {
                        const dataIndex = weekIndex * 7 + dayIndex;
                        const dayData = attendanceData[dataIndex];
                        if (!dayData) return <div key={dayIndex} style={{width: '12px', height: '12px'}}></div>;
                        
                        const getColor = (count, isWeekend) => {
                          if (isWeekend) return '#f1f5f9';
                          if (count === 0) return '#f1f5f9';
                          if (count === 1) return '#dcfce7';
                          if (count === 2) return '#bbf7d0';
                          if (count === 3) return '#86efac';
                          return '#22c55e';
                        };
                        
                        return (
                          <div
                            key={dayIndex}
                            style={{
                              width: '12px',
                              height: '12px',
                              backgroundColor: getColor(dayData.count, dayData.isWeekend),
                              borderRadius: '2px',
                              border: '1px solid #e2e8f0',
                              cursor: 'pointer'
                            }}
                            title={`${dayData.date}: ${dayData.isWeekend ? 'Weekend' : `${dayData.count} classes`}`}
                          ></div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <span className="me-2 small text-muted">Less</span>
                  <div className="d-flex gap-1">
                    <div style={{width: '12px', height: '12px', backgroundColor: '#f1f5f9', borderRadius: '2px', border: '1px solid #e2e8f0'}}></div>
                    <div style={{width: '12px', height: '12px', backgroundColor: '#dcfce7', borderRadius: '2px', border: '1px solid #e2e8f0'}}></div>
                    <div style={{width: '12px', height: '12px', backgroundColor: '#bbf7d0', borderRadius: '2px', border: '1px solid #e2e8f0'}}></div>
                    <div style={{width: '12px', height: '12px', backgroundColor: '#86efac', borderRadius: '2px', border: '1px solid #e2e8f0'}}></div>
                    <div style={{width: '12px', height: '12px', backgroundColor: '#22c55e', borderRadius: '2px', border: '1px solid #e2e8f0'}}></div>
                  </div>
                  <span className="ms-2 small text-muted">More</span>
                </div>
                <div className="text-muted small">
                  Total classes attended: {attendanceData.filter(d => !d.isWeekend && d.count > 0).length} days
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );

  const renderTeacherDashboard = () => (
    <>
      <Row className="mb-4">
        <Col md={3}>
          <div className="stats-card">
            <UsersIcon size={32} color="white" className="mb-2" />
            <h3>{dashboardData.stats.totalStudents}</h3>
            <p>Total Students</p>
          </div>
        </Col>
        <Col md={3}>
          <div className="stats-card success">
            <GraduationCapIcon size={32} color="white" className="mb-2" />
            <h3>{dashboardData.stats.totalClasses}</h3>
            <p>Classes</p>
          </div>
        </Col>
        <Col md={3}>
          <div className="stats-card warning">
            <ClockIcon size={32} color="white" className="mb-2" />
            <h3>{dashboardData.stats.pendingGrades}</h3>
            <p>Pending Grades</p>
          </div>
        </Col>
        <Col md={3}>
          <div className="stats-card">
            <CalendarIcon size={32} color="white" className="mb-2" />
            <h3>{dashboardData.stats.avgClassAttendance}%</h3>
            <p>Avg Attendance</p>
          </div>
        </Col>
      </Row>
      <Row>
        <Col md={8}>
          <Card className="mb-4">
            <Card.Header className="d-flex align-items-center">
              <GraduationCapIcon size={20} className="me-2" />
              <h5 className="mb-0">Class Performance</h5>
            </Card.Header>
            <Card.Body>
              {dashboardData.classes.map((cls, index) => (
                <div key={index} className="mb-4 p-3 border rounded" style={{borderLeft: '4px solid #4f46e5'}}>
                  <div className="d-flex align-items-center mb-2">
                    <span className="me-2">{cls.icon}</span>
                    <h6 className="mb-0">{cls.name}</h6>
                  </div>
                  <p className="text-muted mb-2">Students: {cls.students} | Attendance: {cls.attendance}%</p>
                  <ProgressBar now={cls.attendance} variant={cls.attendance > 85 ? 'success' : 'warning'} style={{height: '6px'}} />
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card>
            <Card.Header className="d-flex align-items-center">
              <BarChartIcon size={20} className="me-2" />
              <h5 className="mb-0">Teaching Insights</h5>
            </Card.Header>
            <Card.Body>
              <Alert variant="success">
                <div className="d-flex align-items-center mb-2">
                  <StarIcon size={16} className="me-2" />
                  <strong>Highlights:</strong>
                </div>
                <ul className="mb-0">{dashboardData.insights.highlights.map((h, i) => <li key={i}>{h}</li>)}</ul>
              </Alert>
              <Alert variant="warning">
                <div className="d-flex align-items-center mb-2">
                  <AlertTriangleIcon size={16} className="me-2" />
                  <strong>Concerns:</strong>
                </div>
                <ul className="mb-0">{dashboardData.insights.concerns.map((c, i) => <li key={i}>{c}</li>)}</ul>
              </Alert>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );

  const renderAdminDashboard = () => (
    <>
      <Row className="mb-4">
        <Col md={3}>
          <div className="stats-card">
            <GraduationCapIcon size={32} color="white" className="mb-2" />
            <h3>{dashboardData.stats.totalStudents}</h3>
            <p>Students</p>
          </div>
        </Col>
        <Col md={3}>
          <div className="stats-card success">
            <UserIcon size={32} color="white" className="mb-2" />
            <h3>{dashboardData.stats.totalTeachers}</h3>
            <p>Teachers</p>
          </div>
        </Col>
        <Col md={3}>
          <div className="stats-card">
            <GraduationCapIcon size={32} color="white" className="mb-2" />
            <h3>{dashboardData.stats.totalClasses}</h3>
            <p>Classes</p>
          </div>
        </Col>
        <Col md={3}>
          <div className="stats-card warning">
            <BarChartIcon size={32} color="white" className="mb-2" />
            <h3>{dashboardData.stats.systemUptime}</h3>
            <p>Uptime</p>
          </div>
        </Col>
      </Row>
      <Row>
        <Col md={8}>
          <Card className="mb-4">
            <Card.Header className="d-flex align-items-center">
              <GraduationCapIcon size={20} className="me-2" />
              <h5 className="mb-0">Department Overview</h5>
            </Card.Header>
            <Card.Body>
              {dashboardData.departments.map((dept, index) => (
                <div key={index} className="mb-4 p-3 border rounded" style={{borderLeft: '4px solid #10b981'}}>
                  <div className="d-flex align-items-center mb-2">
                    <span className="me-2">{dept.icon}</span>
                    <h6 className="mb-0">{dept.name}</h6>
                  </div>
                  <div className="row">
                    <div className="col-6">
                      <span className="badge bg-primary me-2 d-flex align-items-center w-auto">
                        <GraduationCapIcon size={12} className="me-1" />
                        {dept.students}
                      </span>
                      <small className="text-muted">Students</small>
                    </div>
                    <div className="col-6">
                      <span className="badge bg-success d-flex align-items-center w-auto">
                        <UserIcon size={12} className="me-1" />
                        {dept.teachers}
                      </span>
                      <small className="text-muted">Teachers</small>
                    </div>
                  </div>
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card>
            <Card.Header className="d-flex align-items-center">
              <BarChartIcon size={20} className="me-2" />
              <h5 className="mb-0">System Insights</h5>
            </Card.Header>
            <Card.Body>
              <Alert variant="success">
                <div className="d-flex align-items-center mb-2">
                  <CheckCircleIcon size={16} className="me-2" />
                  <strong>Performance:</strong>
                </div>
                <ul className="mb-0">{dashboardData.insights.performance.map((p, i) => <li key={i}>{p}</li>)}</ul>
              </Alert>
              <Alert variant="info">
                <div className="d-flex align-items-center mb-2">
                  <AlertTriangleIcon size={16} className="me-2" />
                  <strong>Alerts:</strong>
                </div>
                <ul className="mb-0">{dashboardData.insights.alerts.map((a, i) => <li key={i}>{a}</li>)}</ul>
              </Alert>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );

  const getRoleIcon = () => {
    switch(user.role) {
      case 'student': return <GraduationCapIcon size={24} />;
      case 'teacher': return <UserIcon size={24} />;
      case 'admin': return <UsersIcon size={24} />;
      default: return <UserIcon size={24} />;
    }
  };

  return (
    <Container fluid className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2 className="dashboard-title text-primary">{dashboardData.title}</h2>
        </Col>
      </Row>
      
      <Row className="mb-5 justify-content-center">
        <Col lg={10} xl={8}>
          <Card className="shadow-lg border-0" style={{borderRadius: '20px'}}>
            <Card.Body className="p-5">
              <Row className="align-items-center">
                <Col md={4} className="text-center">
                  <div 
                    className="mb-4" 
                    onClick={() => document.getElementById('photoInput').click()}
                    style={{ cursor: 'pointer' }}
                  >
                    {profilePhoto ? (
                      <img 
                        src={profilePhoto} 
                        alt="Profile" 
                        style={{width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', border: '5px solid #3b82f6'}}
                      />
                    ) : (
                      <div style={{width: '150px', height: '150px', borderRadius: '50%', backgroundColor: 'rgba(59, 130, 246, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', border: '5px solid #3b82f6'}}>
                        <UserIcon size={60} />
                      </div>
                    )}
                  </div>
                  <h3 className="mb-2 text-primary">{user.name}</h3>
                  <div className="d-flex align-items-center justify-content-center mb-3">
                    {getRoleIcon()}
                    <span className="ms-2 badge bg-primary fs-6 px-3 py-2">{user.role.charAt(0).toUpperCase() + user.role.slice(1)}</span>
                  </div>
                  <input 
                    id="photoInput"
                    type="file" 
                    accept="image/*" 
                    onChange={handlePhotoUpload}
                    style={{display: 'none'}}
                  />
                </Col>
                <Col md={8}>
                  <div className="ps-md-4">
                    <h4 className="mb-4 text-primary border-bottom pb-2">User Information</h4>
                    <Row>
                      <Col sm={6} className="mb-3">
                        <div className="p-3 bg-light rounded">
                          <strong className="text-muted d-block mb-1">Full Name</strong>
                          <span className="fs-5">{user.name}</span>
                        </div>
                      </Col>
                      <Col sm={6} className="mb-3">
                        <div className="p-3 bg-light rounded">
                          <strong className="text-muted d-block mb-1">ID Number</strong>
                          <span className="fs-5">{user.role === 'student' ? 'STU2024001' : user.role === 'teacher' ? 'TCH2024001' : 'ADM2024001'}</span>
                        </div>
                      </Col>
                      <Col sm={6} className="mb-3">
                        <div className="p-3 bg-light rounded">
                          <strong className="text-muted d-block mb-1">Division</strong>
                          <span className="fs-5">{user.role === 'student' ? 'Division A' : user.role === 'teacher' ? 'Faculty Division' : 'Admin Division'}</span>
                        </div>
                      </Col>
                      <Col sm={6} className="mb-3">
                        <div className="p-3 bg-light rounded">
                          <strong className="text-muted d-block mb-1">Department</strong>
                          <span className="fs-5">{user.role === 'student' ? 'Computer Science Engineering' : user.role === 'teacher' ? 'Mathematics Department' : 'Administration'}</span>
                        </div>
                      </Col>
                    </Row>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      
      {user.role === 'student' && renderStudentDashboard()}
      {user.role === 'teacher' && renderTeacherDashboard()}
      {user.role === 'admin' && renderAdminDashboard()}
    </Container>
  );
};

export default Dashboard;