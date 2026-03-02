const express = require('express');
const router = express.Router();

// Get upcoming classes
router.get('/upcoming/:userId', (req, res) => {
  const mockClasses = [
    {
      id: '1',
      subject: { name: 'Mathematics', code: 'MATH101' },
      faculty: 'Dr. Smith',
      startTime: new Date(Date.now() + 3600000), // 1 hour from now
      location: 'Room 101',
      section: 'A',
      topicsToDiscuss: ['Calculus', 'Integration']
    },
    {
      id: '2',
      subject: { name: 'Physics', code: 'PHY101' },
      faculty: 'Prof. Johnson',
      startTime: new Date(Date.now() + 7200000), // 2 hours from now
      location: 'Lab 201',
      section: 'A',
      topicsToDiscuss: ['Quantum Mechanics', 'Wave Functions']
    }
  ];
  
  res.json(mockClasses);
});

// Get all classes for a section
router.get('/section/:section', (req, res) => {
  const mockClasses = [
    {
      id: '1',
      subject: { name: 'Mathematics', code: 'MATH101' },
      faculty: 'Dr. Smith',
      startTime: '10:00 AM',
      endTime: '11:00 AM',
      location: 'Room 101',
      type: 'lecture',
      topicsDiscussed: ['Derivatives', 'Limits'],
      attendance: 85
    },
    {
      id: '2',
      subject: { name: 'Physics', code: 'PHY101' },
      faculty: 'Prof. Johnson',
      startTime: '2:00 PM',
      endTime: '3:30 PM',
      location: 'Lab 201',
      type: 'lab',
      topicsDiscussed: ['Optics', 'Refraction'],
      attendance: 92
    }
  ];
  
  res.json(mockClasses);
});

// Record attendance
router.post('/attendance', (req, res) => {
  const { classId, studentId, status } = req.body;
  
  console.log(`Mock: Recording attendance - Class: ${classId}, Student: ${studentId}, Status: ${status}`);
  
  res.json({ 
    success: true, 
    message: 'Attendance recorded successfully (mock)' 
  });
});

module.exports = router;