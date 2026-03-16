import React from 'react';
import { Navbar as BSNavbar, Nav, Badge, Dropdown } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { 
  GraduationCapIcon, UserIcon, UsersIcon, BarChartIcon, BellIcon, 
  BookIcon, FileTextIcon, TrophyIcon, SchoolIcon, AwardIcon, LogOutIcon, LockIcon, BrainIcon
} from '../components/Icons';

const Navbar = ({ user, onLogout, notifications, onThemeToggle, onLogin }) => {
  const unreadCount = notifications.filter(n => !n.isRead).length;
  const location = useLocation();

  const handleDemoUserSwitch = (userData) => {
    if (onLogin) {
      // Create a mock token based on role
      const token = `mock-token-${userData.role}-${userData.id}`;
      onLogin(userData, token);
      window.location.href = '/dashboard';
    }
  };

  const getDemoUsers = () => {
    // Get system users from localStorage
    const systemUsers = JSON.parse(localStorage.getItem('systemUsers') || '[]');
    
    switch(user?.role) {
      case 'student':
        // Students can only switch to other students
        return systemUsers.filter(u => u.role === 'student').slice(0, 3);
      case 'teacher':
        // Teachers can only switch to other teachers
        return systemUsers.filter(u => u.role === 'teacher').slice(0, 3);
      case 'admin':
        // Admins can switch to any role
        return [
          ...systemUsers.filter(u => u.role === 'student').slice(0, 2),
          ...systemUsers.filter(u => u.role === 'teacher').slice(0, 2),
          ...systemUsers.filter(u => u.role === 'admin').slice(0, 1)
        ];
      default:
        return [];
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
          { path: '/resources', label: 'Resources', icon: <BookIcon size={16} /> },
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
          { path: '/submitted-assignments', label: 'Submissions', icon: <FileTextIcon size={16} /> }
        ];
      case 'admin':
        return [
          ...common,
          { path: '/register-faculty', label: 'Register Faculty', icon: <UserIcon size={16} /> },
          { path: '/users', label: 'Users', icon: <UsersIcon size={16} /> },
          { path: '/classes', label: 'All Classes', icon: <SchoolIcon size={16} /> },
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
        
        <Nav className="ms-auto">
          <Dropdown className="me-2">
            <Dropdown.Toggle variant="outline-primary">
              <BellIcon size={16} />
              {unreadCount > 0 && <Badge bg="danger" className="ms-1">{unreadCount}</Badge>}
            </Dropdown.Toggle>
            <Dropdown.Menu align="end" className="notifications-dropdown-menu">
              <Dropdown.Header>
                <BellIcon size={16} className="me-2" />
                Notifications
              </Dropdown.Header>
              {notifications.length > 0 ? (
                notifications.slice(0, 5).map((notification, index) => (
                  <Dropdown.Item key={index}>
                    <div>
                      <strong>{notification.title}</strong>
                      <br />
                      <small className="text-muted">{notification.message}</small>
                    </div>
                  </Dropdown.Item>
                ))
              ) : (
                <Dropdown.Item>No notifications</Dropdown.Item>
              )}
            </Dropdown.Menu>
          </Dropdown>
          
          <Dropdown>
            <Dropdown.Toggle variant="outline-primary">
              {getRoleIcon(user.role)}
              <span className="ms-2">User</span>
            </Dropdown.Toggle>
            <Dropdown.Menu align="end">
              <Dropdown.Header>Welcome, {user.name}!</Dropdown.Header>
              <Dropdown.Item as={Link} to="/change-password">
                <LockIcon size={16} className="me-2" />
                Change Password
              </Dropdown.Item>
              {user.role !== 'admin' && (
                <>
                  <Dropdown.Divider />
                  <Dropdown.Header>Switch Demo User:</Dropdown.Header>
                  <Dropdown.Item onClick={() => handleDemoUserSwitch(
                    { id: '1', name: 'John Doe', email: 'student@test.com', role: 'student', section: 'A', semester: 6 },
                    'mock-token-student'
                  )}>
                    <GraduationCapIcon size={14} className="me-2" />
                    Student (John Doe)
                  </Dropdown.Item>
                  <Dropdown.Item onClick={() => handleDemoUserSwitch(
                    { id: '2', name: 'Dr. Smith', email: 'teacher@test.com', role: 'teacher', department: 'CS' },
                    'mock-token-teacher'
                  )}>
                    <UserIcon size={14} className="me-2" />
                    Teacher (Dr. Smith)
                  </Dropdown.Item>
                  <Dropdown.Item onClick={() => handleDemoUserSwitch(
                    { id: '3', name: 'Admin User', email: 'admin@test.com', role: 'admin', department: 'Administration' },
                    'mock-token-admin'
                  )}>
                    <UsersIcon size={14} className="me-2" />
                    Admin (Admin User)
                  </Dropdown.Item>
                </>
              )}
              <Dropdown.Divider />
              <Dropdown.Item onClick={onLogout}>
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