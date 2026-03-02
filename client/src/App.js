import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.css';

import FloatingParticles from './components/FloatingParticles';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Contact from './pages/Contact';
import Classes from './pages/Classes';
import Assignments from './pages/Assignments';
import Performance from './pages/Performance';
import Subjects from './pages/Subjects';
import Notifications from './pages/Notifications';
import Students from './pages/Students';
import Grades from './pages/Grades';
import Users from './pages/Users';
import Reports from './pages/Reports';

function AppContent({ user, notifications, handleLogin, handleLogout, toggleTheme }) {
  const location = useLocation();
  const showBackground = !(location.pathname === '/dashboard' && user?.role === 'student');

  return (
    <div className="App">
      {showBackground && <FloatingParticles />}
      {user && <Navbar user={user} onLogout={handleLogout} notifications={notifications} onThemeToggle={toggleTheme} onLogin={handleLogin} />}
      
      <Routes>
        <Route 
          path="/login" 
          element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/dashboard" />} 
        />
        <Route 
          path="/contact" 
          element={<Contact />} 
        />
        <Route 
          path="/dashboard" 
          element={user ? <Dashboard user={user} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/classes" 
          element={user ? <Classes user={user} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/assignments" 
          element={user ? <Assignments user={user} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/performance" 
          element={user && user.role === 'student' ? <Performance user={user} /> : <Navigate to="/dashboard" />} 
        />
        <Route 
          path="/subjects" 
          element={user ? <Subjects user={user} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/notifications" 
          element={user ? <Notifications user={user} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/students" 
          element={user && user.role === 'teacher' ? <Students user={user} /> : <Navigate to="/dashboard" />} 
        />
        <Route 
          path="/grades" 
          element={user && user.role === 'teacher' ? <Grades user={user} /> : <Navigate to="/dashboard" />} 
        />
        <Route 
          path="/users" 
          element={user && user.role === 'admin' ? <Users user={user} /> : <Navigate to="/dashboard" />} 
        />
        <Route 
          path="/reports" 
          element={user && user.role === 'admin' ? <Reports user={user} /> : <Navigate to="/dashboard" />} 
        />
        <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
      </Routes>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([
    { id: '1', title: 'Welcome!', message: 'Welcome to Smart Classroom Analytics', isRead: false }
  ]);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogin = (userData, token) => {
    setUser(userData);
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  const toggleTheme = () => {
    // Theme toggle disabled - using system default
  };

  return (
    <Router>
      <AppContent 
        user={user}
        notifications={notifications}
        handleLogin={handleLogin}
        handleLogout={handleLogout}
        toggleTheme={toggleTheme}
      />
    </Router>
  );
}

export default App;