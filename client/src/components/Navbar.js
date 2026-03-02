import React from 'react';
import { Navbar as BSNavbar, Nav, Badge, Dropdown } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { 
  GraduationCapIcon, UserIcon, UsersIcon, BarChartIcon, BellIcon, 
  BookIcon, FileTextIcon, TrophyIcon, SchoolIcon, AwardIcon, LogOutIcon
} from '../components/Icons';

const Navbar = ({ user, onLogout, notifications, onThemeToggle, onLogin }) => {
  const unreadCount = notifications.filter(n => !n.isRead).length;
  const location = useLocation();

  const handleDemoUserSwitch = (userData, token) => {
    if (onLogin) {
      onLogin(userData, token);
      window.location.href = '/dashboard';
    }
  };

  const getRoleIcon = (role) => {
    switch(role) {
      case 'student': return <GraduationCapIcon size={16} color="#3b82f6" />;
      case 'teacher': return <UserIcon size={16} color="#3b82f6" />;
      case 'admin': return <UsersIcon size={16} color="#3b82f6" />;
      default: return <UserIcon size={16} color="#3b82f6" />;
    }
  };

  const getNavItems = () => {
    const common = [
      { path: '/dashboard', label: 'Dashboard', icon: <BarChartIcon size={16} /> },
      { path: '/notifications', label: 'Notifications', icon: <BellIcon size={16} /> }
    ];

    switch(user.role) {
      case 'student':
        return [
          ...common,
          { path: '/classes', label: 'My Classes', icon: <BookIcon size={16} /> },
          { path: '/assignments', label: 'Assignments', icon: <FileTextIcon size={16} /> },
          { path: '/subjects', label: 'Subjects', icon: <BookIcon size={16} /> },
          { path: '/performance', label: 'Performance', icon: <TrophyIcon size={16} /> }
        ];
      case 'teacher':
        return [
          ...common,
          { path: '/classes', label: 'Manage Classes', icon: <SchoolIcon size={16} /> },
          { path: '/timetable-upload', label: 'Upload Timetable', icon: <FileTextIcon size={16} /> },
          { path: '/resource-links', label: 'Resource Links', icon: <BookIcon size={16} /> },
          { path: '/assignments', label: 'Assignments', icon: <FileTextIcon size={16} /> },
          { path: '/students', label: 'Students', icon: <UsersIcon size={16} /> },
          { path: '/grades', label: 'Grades', icon: <AwardIcon size={16} /> }
        ];
      case 'admin':
        return [
          ...common,
          { path: '/users', label: 'Users', icon: <UsersIcon size={16} /> },
          { path: '/classes', label: 'All Classes', icon: <SchoolIcon size={16} /> },
          { path: '/timetable-upload', label: 'Upload Timetable', icon: <FileTextIcon size={16} /> },
          { path: '/resource-links', label: 'Resource Links', icon: <BookIcon size={16} /> },
          { path: '/subjects', label: 'Subjects', icon: <BookIcon size={16} /> },
          { path: '/reports', label: 'Reports', icon: <BarChartIcon size={16} /> }
        ];
      default:
        return common;
    }
  };

  return (
    <BSNavbar expand="lg" className="px-3">
      <BSNavbar.Brand as={Link} to="/dashboard" className="d-flex align-items-center">
        <GraduationCapIcon size={24} color="#3b82f6" />
        <span className="ms-2">Smart Classrooms</span>
        <span className="role-badge d-flex align-items-center">
          {getRoleIcon(user.role)}
          <span className="ms-1">{user.role.charAt(0).toUpperCase() + user.role.slice(1)}</span>
        </span>
      </BSNavbar.Brand>
      
      <BSNavbar.Toggle aria-controls="basic-navbar-nav" />
      <BSNavbar.Collapse id="basic-navbar-nav">
        <Nav className="me-auto">
          {getNavItems().map(item => (
            <Nav.Link 
              key={item.path} 
              as={Link} 
              to={item.path} 
              className={`mx-1 d-flex align-items-center ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="me-2">{item.icon}</span>
              {item.label}
            </Nav.Link>
          ))}
        </Nav>
        
        <Nav>
          <Dropdown align="end" className="me-2">
            <Dropdown.Toggle 
              variant="outline-light" 
              id="notifications-dropdown" 
              className="d-flex align-items-center"
              style={{ position: 'relative', zIndex: 1051 }}
            >
              <BellIcon size={16} />
              {unreadCount > 0 && <Badge bg="danger" className="ms-1">{unreadCount}</Badge>}
            </Dropdown.Toggle>
            
            <Dropdown.Menu 
              style={{ 
                width: '320px', 
                maxHeight: '400px', 
                overflowY: 'auto',
                position: 'absolute',
                zIndex: 1052,
                top: '100%',
                right: 0,
                left: 'auto'
              }}
            >
              <Dropdown.Header className="d-flex align-items-center">
                <BellIcon size={16} className="me-2" />
                Notifications
              </Dropdown.Header>
              {notifications.length > 0 ? (
                notifications.slice(0, 5).map((notification, index) => (
                  <Dropdown.Item key={index} className={!notification.isRead ? 'bg-light' : ''}>
                    <div className="d-flex align-items-start">
                      <BellIcon size={16} className="me-2 mt-1" />
                      <div>
                        <strong className="d-block">{notification.title}</strong>
                        <small className="text-muted">{notification.message}</small>
                      </div>
                    </div>
                  </Dropdown.Item>
                ))
              ) : (
                <Dropdown.Item>No notifications</Dropdown.Item>
              )}
            </Dropdown.Menu>
          </Dropdown>
          
          <Dropdown align="end">
            <Dropdown.Toggle 
              variant="outline-light" 
              id="user-dropdown" 
              className="d-flex align-items-center"
              style={{ position: 'relative', zIndex: 1051 }}
            >
              {getRoleIcon(user.role)}
              <span className="ms-2">{user.name}</span>
            </Dropdown.Toggle>
            
            <Dropdown.Menu
              style={{
                position: 'absolute',
                zIndex: 1052,
                top: '100%',
                right: 0,
                left: 'auto'
              }}
            >
              <Dropdown.Header>Welcome, {user.name}!</Dropdown.Header>
              <Dropdown.Divider />
              
              {/* Demo User Switching */}
              <Dropdown.Header className="text-muted">Switch Demo User:</Dropdown.Header>
              <Dropdown.Item 
                onClick={() => handleDemoUserSwitch(
                  { id: '1', name: 'John Doe', email: 'student@test.com', role: 'student', section: 'A', semester: 6 },
                  'mock-token-student'
                )}
                className="d-flex align-items-center"
              >
                <GraduationCapIcon size={14} className="me-2" />
                Student (John Doe)
              </Dropdown.Item>
              <Dropdown.Item 
                onClick={() => handleDemoUserSwitch(
                  { id: '2', name: 'Dr. Smith', email: 'teacher@test.com', role: 'teacher', department: 'CS' },
                  'mock-token-teacher'
                )}
                className="d-flex align-items-center"
              >
                <UserIcon size={14} className="me-2" />
                Teacher (Dr. Smith)
              </Dropdown.Item>
              <Dropdown.Item 
                onClick={() => handleDemoUserSwitch(
                  { id: '3', name: 'Admin User', email: 'admin@test.com', role: 'admin', department: 'Administration' },
                  'mock-token-admin'
                )}
                className="d-flex align-items-center"
              >
                <UsersIcon size={14} className="me-2" />
                Admin (Admin User)
              </Dropdown.Item>
              
              <Dropdown.Divider />
              <Dropdown.Item onClick={onLogout} className="d-flex align-items-center">
                <LogOutIcon size={16} className="me-2" />
                Logout
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </Nav>
      </BSNavbar.Collapse>
    </BSNavbar>
  );
};

export default Navbar;