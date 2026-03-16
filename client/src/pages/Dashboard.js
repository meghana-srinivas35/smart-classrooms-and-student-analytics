import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Alert, ProgressBar, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { 
  GraduationCapIcon, UserIcon, UsersIcon, BarChartIcon, TrophyIcon, 
  CalendarIcon, ClockIcon, CheckCircleIcon, BrainIcon, CalculatorIcon, 
  AtomIcon, FlaskIcon, MonitorIcon, StarIcon, LightbulbIcon, AlertTriangleIcon
} from '../components/Icons';
import StudentDataService from '../services/StudentDataService';
import FloatingAIAssistant from '../components/FloatingAIAssistant';

const Dashboard = ({ user }) => {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [attendanceData, setAttendanceData] = useState([]);
  const [assignedSections, setAssignedSections] = useState([]);
  const [totalStudents, setTotalStudents] = useState(0);

  const loadAttendanceData = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/attendance/${user.id}`);
      const data = await response.json();
      
      if (data.success && data.data.attendance.length > 0) {
        // Convert API data to graph format
        const graphData = [];
        const startDate = new Date('2024-01-15');
        const daysInSemester = 112;
        
        for (let i = 0; i < daysInSemester; i++) {
          const date = new Date(startDate);
          date.setDate(startDate.getDate() + i);
          const dateStr = date.toISOString().split('T')[0];
          
          if (date.getDay() === 0 || date.getDay() === 6) {
            graphData.push({ date: dateStr, count: 0, isWeekend: true });
          } else {
            // Count attendance for this date
            const dayAttendance = data.data.attendance.filter(a => a.date === dateStr && a.status === 'present');
            graphData.push({ date: dateStr, count: dayAttendance.length, isWeekend: false });
          }
        }
        return graphData;
      }
    } catch (error) {
      console.error('Error loading attendance:', error);
    }
    
    // Fallback to mock data
    const data = [];
    const startDate = new Date('2024-01-15');
    const daysInSemester = 112;
    
    for (let i = 0; i < daysInSemester; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      
      if (date.getDay() === 0 || date.getDay() === 6) {
        data.push({ date: dateStr, count: 0, isWeekend: true });
      } else {
        const count = Math.random() > 0.1 ? Math.floor(Math.random() * 4) + 1 : 0;
        data.push({ date: dateStr, count, isWeekend: false });
      }
    }
    return data;
  };

  useEffect(() => {
    // Load profile picture from database
    const loadProfilePicture = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/admin/users/${user.id}`);
        const data = await response.json();
        if (data.success && data.data.profilePicture) {
          setProfilePhoto(data.data.profilePicture);
        }
      } catch (error) {
        console.error('Error loading profile picture:', error);
      }
    };
    
    // Load teacher sections if user is a teacher
    const loadTeacherSections = async () => {
      if (user.role === 'teacher') {
        try {
          console.log('Loading sections for teacher:', user.id, user.email); // Debug log
          
          // Get current user data from database to get latest section assignments
          const response = await fetch(`http://localhost:5000/api/admin/users/${user.id}`);
          const data = await response.json();
          
          console.log('Teacher data from API:', data); // Debug log
          
          if (data.success && data.data.section) {
            console.log('Raw section data:', data.data.section); // Debug log
            
            // Parse comma-separated sections
            const sections = data.data.section.split(',').map(s => s.trim()).filter(s => s);
            console.log('Parsed sections:', sections); // Debug log
            
            // Get all students to count students per section
            const studentsResponse = await fetch('http://localhost:5000/api/admin/users');
            const studentsData = await studentsResponse.json();
            
            if (studentsData.users) {
              const students = studentsData.users.filter(u => u.role === 'student');
              console.log('All students:', students.length); // Debug log
              
              const sectionsWithCounts = sections.map(sectionName => {
                const sectionStudents = students.filter(s => s.section === sectionName);
                console.log(`Section ${sectionName} has ${sectionStudents.length} students`); // Debug log
                return {
                  name: sectionName,
                  students: sectionStudents.length,
                  subject: data.data.subject || 'Class Teacher'
                };
              });
              
              console.log('Final sections with counts:', sectionsWithCounts); // Debug log
              setAssignedSections(sectionsWithCounts);
              setTotalStudents(sectionsWithCounts.reduce((sum, sec) => sum + sec.students, 0));
            }
          } else {
            console.log('No sections found for teacher or API call failed'); // Debug log
            setAssignedSections([]);
            setTotalStudents(0);
          }
        } catch (error) {
          console.error('Error loading teacher sections:', error);
          setAssignedSections([]);
          setTotalStudents(0);
        }
      }
    };
    
    loadProfilePicture();
    loadTeacherSections();
    
    // Load attendance data
    loadAttendanceData().then(data => setAttendanceData(data));
    
    const stats = StudentDataService.getStudentStats();
    const subjects = StudentDataService.getSubjects();
    
    const data = {
      student: {
        title: 'Student Dashboard',
        stats: {
          overallScore: stats.overallScore,
          attendanceRate: stats.overallAttendance,
          pendingAssignments: stats.pendingAssignments,
          completedAssignments: stats.submittedAssignments
        },
        subjects: subjects.slice(0, 3).map(s => ({
          name: s.name,
          score: s.score,
          attendance: s.attendance,
          icon: <CalculatorIcon size={20} />
        }))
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
  }, [user.role, user.id]);

  const handlePhotoUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const img = new Image();
        img.onload = async () => {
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
          
          // Save to database
          try {
            await fetch(`http://localhost:5000/api/admin/users/${user.id}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ profilePicture: compressedData })
            });
          } catch (error) {
            console.error('Error saving profile picture:', error);
          }
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = async () => {
    setProfilePhoto(null);
    
    // Remove from database
    try {
      await fetch(`http://localhost:5000/api/admin/users/${user.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profilePicture: null })
      });
    } catch (error) {
      console.error('Error removing profile picture:', error);
    }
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
                    <div className="mb-2"><strong>Overall Attendance:</strong> {StudentDataService.getOverallAttendance()}%</div>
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
              <div className="mb-3 d-flex justify-content-between align-items-center">
                <small className="text-muted">16 weeks of semester attendance • Each square represents a day</small>
                <div className="d-flex align-items-center">
                  <strong className="text-primary me-2">{calculateAttendanceRate()}%</strong>
                  <small className="text-muted">Overall Attendance</small>
                </div>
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
                          if (count === 0) return '#fee2e2';
                          if (count === 1) return '#dcfce7';
                          if (count === 2) return '#bbf7d0';
                          if (count === 3) return '#86efac';
                          return '#22c55e';
                        };
                        
                        const getBorderColor = (count, isWeekend) => {
                          if (isWeekend) return '#e2e8f0';
                          if (count === 0) return '#fca5a5';
                          return '#e2e8f0';
                        };
                        
                        return (
                          <div
                            key={dayIndex}
                            style={{
                              width: '12px',
                              height: '12px',
                              backgroundColor: getColor(dayData.count, dayData.isWeekend),
                              borderRadius: '2px',
                              border: `1px solid ${getBorderColor(dayData.count, dayData.isWeekend)}`,
                              cursor: 'pointer',
                              transition: 'transform 0.2s ease'
                            }}
                            title={`${dayData.date}: ${dayData.isWeekend ? 'Weekend' : dayData.count === 0 ? 'Absent (0 classes)' : `${dayData.count} class${dayData.count > 1 ? 'es' : ''} attended`}`}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.3)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                          ></div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between flex-wrap">
                <div className="d-flex align-items-center mb-2">
                  <span className="me-2 small text-muted">Less</span>
                  <div className="d-flex gap-1">
                    <div style={{width: '12px', height: '12px', backgroundColor: '#fee2e2', borderRadius: '2px', border: '1px solid #fca5a5'}} title="Absent"></div>
                    <div style={{width: '12px', height: '12px', backgroundColor: '#dcfce7', borderRadius: '2px', border: '1px solid #e2e8f0'}} title="1 class"></div>
                    <div style={{width: '12px', height: '12px', backgroundColor: '#bbf7d0', borderRadius: '2px', border: '1px solid #e2e8f0'}} title="2 classes"></div>
                    <div style={{width: '12px', height: '12px', backgroundColor: '#86efac', borderRadius: '2px', border: '1px solid #e2e8f0'}} title="3 classes"></div>
                    <div style={{width: '12px', height: '12px', backgroundColor: '#22c55e', borderRadius: '2px', border: '1px solid #e2e8f0'}} title="4 classes"></div>
                  </div>
                  <span className="ms-2 small text-muted">More</span>
                </div>
                <div className="d-flex gap-4 mb-2">
                  <div className="text-muted small">
                    <strong className="text-primary">{attendanceData.filter(d => !d.isWeekend && d.count > 0).length}</strong> days attended
                  </div>
                  <div className="text-muted small">
                    <strong className="text-danger">{attendanceData.filter(d => !d.isWeekend && d.count === 0).length}</strong> days absent
                  </div>
                  <div className="text-muted small">
                    <strong className="text-success">{attendanceData.filter(d => !d.isWeekend).reduce((sum, d) => sum + d.count, 0)}</strong> total classes
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );

  const renderTeacherDashboard = () => {
    const totalSections = assignedSections.length;

    return (
      <>
        <Row className="mb-4 g-4">
          <Col md={6} lg={3}>
            <Card 
              className="shadow-lg border-0 h-100" 
              onClick={() => navigate('/classes')}
              style={{
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                color: 'white',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(59, 130, 246, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '';
              }}>
              <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '15px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backdropFilter: 'blur(10px)'
                  }}>
                    <UsersIcon size={32} color="white" />
                  </div>
                  <div style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: '10px',
                    padding: '5px 12px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>Active</div>
                </div>
                <h2 className="mb-2" style={{fontSize: '2.5rem', fontWeight: '700'}}>{totalStudents}</h2>
                <p className="mb-0" style={{fontSize: '1rem', opacity: '0.9', fontWeight: '500'}}>Total Students</p>
                <div className="mt-3" style={{fontSize: '0.85rem', opacity: '0.8'}}>Across all sections</div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} lg={3}>
            <Card 
              className="shadow-lg border-0 h-100" 
              onClick={() => navigate('/classes')}
              style={{
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
                color: 'white',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(96, 165, 250, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '';
              }}>
              <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '15px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backdropFilter: 'blur(10px)'
                  }}>
                    <GraduationCapIcon size={32} color="white" />
                  </div>
                  <div style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: '10px',
                    padding: '5px 12px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>Assigned</div>
                </div>
                <h2 className="mb-2" style={{fontSize: '2.5rem', fontWeight: '700'}}>{totalSections}</h2>
                <p className="mb-0" style={{fontSize: '1rem', opacity: '0.9', fontWeight: '500'}}>My Sections</p>
                <div className="mt-3" style={{fontSize: '0.85rem', opacity: '0.8'}}>Class teacher</div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} lg={3}>
            <Card 
              className="shadow-lg border-0 h-100" 
              onClick={() => navigate('/assignments')}
              style={{
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
                color: 'white',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(37, 99, 235, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '';
              }}>
              <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '15px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backdropFilter: 'blur(10px)'
                  }}>
                    <ClockIcon size={32} color="white" />
                  </div>
                  <div style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: '10px',
                    padding: '5px 12px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>Pending</div>
                </div>
                <h2 className="mb-2" style={{fontSize: '2.5rem', fontWeight: '700'}}>{dashboardData.stats.pendingGrades}</h2>
                <p className="mb-0" style={{fontSize: '1rem', opacity: '0.9', fontWeight: '500'}}>Pending Grades</p>
                <div className="mt-3" style={{fontSize: '0.85rem', opacity: '0.8'}}>To be graded</div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} lg={3}>
            <Card 
              className="shadow-lg border-0 h-100" 
              style={{
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%)',
                color: 'white',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                cursor: 'default'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(30, 64, 175, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '';
              }}>
              <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '15px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backdropFilter: 'blur(10px)'
                  }}>
                    <CalendarIcon size={32} color="white" />
                  </div>
                  <div style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: '10px',
                    padding: '5px 12px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>Good</div>
                </div>
                <h2 className="mb-2" style={{fontSize: '2.5rem', fontWeight: '700'}}>{dashboardData.stats.avgClassAttendance}%</h2>
                <p className="mb-0" style={{fontSize: '1rem', opacity: '0.9', fontWeight: '500'}}>Avg Attendance</p>
                <div className="mt-3" style={{fontSize: '0.85rem', opacity: '0.8'}}>Class average</div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        
        <Row>
          <Col md={12}>
            <Card className="shadow-lg border-0 mb-4" style={{borderRadius: '20px'}}>
              <Card.Body className="p-4">
                <div className="d-flex align-items-center mb-4 pb-3 border-bottom">
                  <div style={{
                    width: '45px',
                    height: '45px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '15px'
                  }}>
                    <GraduationCapIcon size={22} color="white" />
                  </div>
                  <h5 className="mb-0 text-primary" style={{fontSize: '1.4rem', fontWeight: '600'}}>My Sections Overview</h5>
                  <Button 
                    variant="outline-primary" 
                    size="sm" 
                    className="ms-auto"
                    onClick={() => window.location.reload()}
                    style={{borderRadius: '8px'}}
                  >
                    🔄 Refresh
                  </Button>
                </div>
                {assignedSections.length > 0 ? (
                  <Row className="g-3">
                    {assignedSections.map((section, index) => {
                      const gradients = [
                        'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                        'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
                        'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)'
                      ];
                      return (
                        <Col md={12} key={index}>
                          <Card 
                            className="border-0 shadow-sm h-100" 
                            onClick={() => navigate('/classes')}
                            style={{
                              borderRadius: '15px',
                              transition: 'all 0.3s ease',
                              cursor: 'pointer',
                              overflow: 'hidden'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.transform = 'translateX(8px)';
                              e.currentTarget.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.3)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.transform = 'translateX(0)';
                              e.currentTarget.style.boxShadow = '';
                            }}>
                            <div style={{
                              position: 'absolute',
                              left: 0,
                              top: 0,
                              bottom: 0,
                              width: '5px',
                              background: gradients[index % 3]
                            }}></div>
                            <Card.Body className="p-3" style={{paddingLeft: '20px'}}>
                              <div className="d-flex align-items-center justify-content-between">
                                <div className="d-flex align-items-center flex-grow-1">
                                  <div style={{
                                    width: '50px',
                                    height: '50px',
                                    borderRadius: '12px',
                                    background: gradients[index % 3],
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginRight: '15px'
                                  }}>
                                    <GraduationCapIcon size={24} color="white" />
                                  </div>
                                  <div>
                                    <h6 className="mb-1" style={{fontSize: '1.1rem', fontWeight: '600', color: '#1e293b'}}>Section {section.name}</h6>
                                    <small className="text-muted">{section.subject || 'Class Teacher'}</small>
                                  </div>
                                </div>
                                <div className="d-flex gap-3">
                                  <div 
                                    className="text-center" 
                                    style={{
                                      background: 'rgba(59, 130, 246, 0.1)',
                                      borderRadius: '12px',
                                      padding: '10px 20px',
                                      minWidth: '100px'
                                    }}>
                                    <div className="d-flex align-items-center justify-content-center mb-1">
                                      <UsersIcon size={16} color="#3b82f6" className="me-1" />
                                      <span style={{fontSize: '1.5rem', fontWeight: '700', color: '#3b82f6'}}>{section.students}</span>
                                    </div>
                                    <small className="text-muted" style={{fontSize: '0.75rem', fontWeight: '500'}}>Students</small>
                                  </div>
                                </div>
                              </div>
                            </Card.Body>
                          </Card>
                        </Col>
                      );
                    })}
                  </Row>
                ) : (
                  <div className="text-center py-5">
                    <UsersIcon size={48} color="#cbd5e1" className="mb-3" />
                    <h5 className="text-muted">No Sections Assigned</h5>
                    <p className="text-muted">You have not been assigned to any section yet. Please contact the admin.</p>
                    
                    {/* Debug Info */}
                    <div className="mt-4 p-3 bg-light rounded text-start" style={{fontSize: '0.8rem'}}>
                      <strong>Debug Info:</strong><br/>
                      User ID: {user.id}<br/>
                      User Email: {user.email}<br/>
                      User Section: {user.section || 'Not set'}<br/>
                      Assigned Sections: {assignedSections.length}<br/>
                      <small className="text-muted">Check browser console for detailed logs</small>
                    </div>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </>
    );
  };

  const renderAdminDashboard = () => (
    <>
      <Row className="mb-4 g-4">
        <Col md={6} lg={3}>
          <Card 
            className="shadow-lg border-0 h-100" 
            onClick={() => navigate('/users', { state: { filter: 'student' } })}
            style={{
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
              color: 'white',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(59, 130, 246, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '';
            }}>
            <Card.Body className="p-4">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '15px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backdropFilter: 'blur(10px)'
                }}>
                  <GraduationCapIcon size={32} color="white" />
                </div>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '10px',
                  padding: '5px 12px',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>+12%</div>
              </div>
              <h2 className="mb-2" style={{fontSize: '2.5rem', fontWeight: '700'}}>{dashboardData.stats.totalStudents}</h2>
              <p className="mb-0" style={{fontSize: '1rem', opacity: '0.9', fontWeight: '500'}}>Total Students</p>
              <div className="mt-3" style={{fontSize: '0.85rem', opacity: '0.8'}}>Active this semester</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card 
            className="shadow-lg border-0 h-100" 
            onClick={() => navigate('/users', { state: { filter: 'teacher' } })}
            style={{
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
              color: 'white',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(96, 165, 250, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '';
            }}>
            <Card.Body className="p-4">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '15px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backdropFilter: 'blur(10px)'
                }}>
                  <UserIcon size={32} color="white" />
                </div>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '10px',
                  padding: '5px 12px',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>+3</div>
              </div>
              <h2 className="mb-2" style={{fontSize: '2.5rem', fontWeight: '700'}}>{dashboardData.stats.totalTeachers}</h2>
              <p className="mb-0" style={{fontSize: '1rem', opacity: '0.9', fontWeight: '500'}}>Total Teachers</p>
              <div className="mt-3" style={{fontSize: '0.85rem', opacity: '0.8'}}>Faculty members</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card 
            className="shadow-lg border-0 h-100" 
            onClick={() => navigate('/classes')}
            style={{
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
              color: 'white',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(37, 99, 235, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '';
            }}>
            <Card.Body className="p-4">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '15px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backdropFilter: 'blur(10px)'
                }}>
                  <GraduationCapIcon size={32} color="white" />
                </div>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '10px',
                  padding: '5px 12px',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>+8</div>
              </div>
              <h2 className="mb-2" style={{fontSize: '2.5rem', fontWeight: '700'}}>{dashboardData.stats.totalClasses}</h2>
              <p className="mb-0" style={{fontSize: '1rem', opacity: '0.9', fontWeight: '500'}}>Total Classes</p>
              <div className="mt-3" style={{fontSize: '0.85rem', opacity: '0.8'}}>Scheduled courses</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card 
            className="shadow-lg border-0 h-100" 
            style={{
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%)',
              color: 'white',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'default'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(30, 64, 175, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '';
            }}>
            <Card.Body className="p-4">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '15px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backdropFilter: 'blur(10px)'
                }}>
                  <BarChartIcon size={32} color="white" />
                </div>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '10px',
                  padding: '5px 12px',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>Stable</div>
              </div>
              <h2 className="mb-2" style={{fontSize: '2.5rem', fontWeight: '700'}}>{dashboardData.stats.systemUptime}</h2>
              <p className="mb-0" style={{fontSize: '1rem', opacity: '0.9', fontWeight: '500'}}>System Uptime</p>
              <div className="mt-3" style={{fontSize: '0.85rem', opacity: '0.8'}}>Last 30 days</div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      
      <Row>
        <Col md={12}>
          <Card className="shadow-lg border-0 mb-4" style={{borderRadius: '20px'}}>
            <Card.Body className="p-4">
              <div className="d-flex align-items-center mb-4 pb-3 border-bottom">
                <div style={{
                  width: '45px',
                  height: '45px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '15px'
                }}>
                  <GraduationCapIcon size={22} color="white" />
                </div>
                <h5 className="mb-0 text-primary" style={{fontSize: '1.4rem', fontWeight: '600'}}>Department Overview</h5>
              </div>
              <Row className="g-3">
                {dashboardData.departments.map((dept, index) => {
                  const gradients = [
                    'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                    'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
                    'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)'
                  ];
                  return (
                    <Col md={12} key={index}>
                      <Card 
                        className="border-0 shadow-sm h-100" 
                        onClick={() => navigate('/users', { state: { department: dept.name } })}
                        style={{
                          borderRadius: '15px',
                          transition: 'all 0.3s ease',
                          cursor: 'pointer',
                          overflow: 'hidden'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'translateX(8px)';
                          e.currentTarget.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.3)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'translateX(0)';
                          e.currentTarget.style.boxShadow = '';
                        }}>
                        <div style={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: '5px',
                          background: gradients[index]
                        }}></div>
                        <Card.Body className="p-3" style={{paddingLeft: '20px'}}>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="d-flex align-items-center flex-grow-1">
                              <div style={{
                                width: '50px',
                                height: '50px',
                                borderRadius: '12px',
                                background: gradients[index],
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginRight: '15px'
                              }}>
                                <span style={{color: 'white'}}>{dept.icon}</span>
                              </div>
                              <div>
                                <h6 className="mb-1" style={{fontSize: '1.1rem', fontWeight: '600', color: '#1e293b'}}>{dept.name}</h6>
                                <small className="text-muted">Academic Department</small>
                              </div>
                            </div>
                            <div className="d-flex gap-3">
                              <div 
                                className="text-center" 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigate('/users', { state: { filter: 'students', department: dept.name } });
                                }}
                                style={{
                                  background: 'rgba(59, 130, 246, 0.1)',
                                  borderRadius: '12px',
                                  padding: '10px 20px',
                                  minWidth: '100px',
                                  cursor: 'pointer',
                                  transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.background = 'rgba(59, 130, 246, 0.2)';
                                  e.currentTarget.style.transform = 'scale(1.05)';
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)';
                                  e.currentTarget.style.transform = 'scale(1)';
                                }}>
                                <div className="d-flex align-items-center justify-content-center mb-1">
                                  <GraduationCapIcon size={16} color="#3b82f6" className="me-1" />
                                  <span style={{fontSize: '1.5rem', fontWeight: '700', color: '#3b82f6'}}>{dept.students}</span>
                                </div>
                                <small className="text-muted" style={{fontSize: '0.75rem', fontWeight: '500'}}>Students</small>
                              </div>
                              <div 
                                className="text-center" 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigate('/users', { state: { filter: 'teachers', department: dept.name } });
                                }}
                                style={{
                                  background: 'rgba(37, 99, 235, 0.1)',
                                  borderRadius: '12px',
                                  padding: '10px 20px',
                                  minWidth: '100px',
                                  cursor: 'pointer',
                                  transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.background = 'rgba(37, 99, 235, 0.2)';
                                  e.currentTarget.style.transform = 'scale(1.05)';
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.background = 'rgba(37, 99, 235, 0.1)';
                                  e.currentTarget.style.transform = 'scale(1)';
                                }}>
                                <div className="d-flex align-items-center justify-content-center mb-1">
                                  <UserIcon size={16} color="#2563eb" className="me-1" />
                                  <span style={{fontSize: '1.5rem', fontWeight: '700', color: '#2563eb'}}>{dept.teachers}</span>
                                </div>
                                <small className="text-muted" style={{fontSize: '0.75rem', fontWeight: '500'}}>Teachers</small>
                              </div>
                            </div>
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>
                  );
                })}
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );

  const calculateAttendanceRate = () => {
    return StudentDataService.getOverallAttendance();
  };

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
                    <span className="ms-2 badge bg-primary fs-6 px-3 py-2">{user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'User'}</span>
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
                      {user.role !== 'admin' && (
                        <>
                          <Col sm={6} className="mb-3">
                            <div className="p-3 bg-light rounded">
                              <strong className="text-muted d-block mb-1">Section</strong>
                              <span className="fs-5">{user.section ? `Section ${user.section}` : 'Not Assigned'}</span>
                            </div>
                          </Col>
                          <Col sm={6} className="mb-3">
                            <div className="p-3 bg-light rounded">
                              <strong className="text-muted d-block mb-1">Department</strong>
                              <span className="fs-5">{user.department || 'Computer Science Engineering'}</span>
                            </div>
                          </Col>
                        </>
                      )}
                    </Row>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      
      {user?.role === 'student' && renderStudentDashboard()}
      {user?.role === 'teacher' && renderTeacherDashboard()}
      {user?.role === 'admin' && renderAdminDashboard()}
      
      {/* Floating AI Assistant */}
      <FloatingAIAssistant user={user} />
    </Container>
  );
};

export default Dashboard;