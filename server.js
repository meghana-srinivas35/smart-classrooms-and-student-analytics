const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIo = require('socket.io');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: "*" } });

// Middleware
app.use(cors());
app.use(express.json());

// Mock data storage
const mockData = {
  users: [
    { id: '1', name: 'John Doe', email: 'john@example.com', role: 'student', section: 'A', semester: 6 },
    { id: '2', name: 'Dr. Smith', email: 'smith@example.com', role: 'faculty', department: 'CS' }
  ],
  classes: [
    { id: '1', subject: 'Mathematics', faculty: 'Dr. Smith', section: 'A', startTime: new Date(), location: 'Room 101' },
    { id: '2', subject: 'Physics', faculty: 'Prof. Johnson', section: 'A', startTime: new Date(), location: 'Lab 201' }
  ],
  assignments: [
    { id: '1', title: 'Calculus Problem Set', subject: 'Mathematics', dueDate: new Date('2024-01-15'), maxMarks: 100 },
    { id: '2', title: 'Physics Lab Report', subject: 'Physics', dueDate: new Date('2024-01-18'), maxMarks: 50 }
  ],
  notifications: []
};

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/classes', require('./routes/classes'));
app.use('/api/assignments', require('./routes/assignments'));
app.use('/api/analytics', require('./routes/analytics'));
app.use('/api/notifications', require('./routes/notifications'));

// Make mock data available globally
app.locals.mockData = mockData;

// Socket.io for real-time notifications
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('join-class', (classId) => {
    socket.join(classId);
  });
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Mock notification sender
setInterval(() => {
  const notifications = [
    'Class reminder: Mathematics starts in 15 minutes',
    'Assignment due tomorrow: Physics Lab Report',
    'New announcement posted for Computer Science'
  ];
  
  const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];
  io.emit('notification', {
    title: 'Smart Classroom Alert',
    message: randomNotification,
    type: 'reminder',
    timestamp: new Date()
  });
}, 30000);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});