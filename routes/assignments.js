const express = require('express');
const router = express.Router();

// Get pending assignments for user
router.get('/pending/:userId', (req, res) => {
  const mockAssignments = [
    {
      id: '1',
      title: 'Calculus Problem Set',
      description: 'Solve problems 1-20 from Chapter 5',
      subject: { name: 'Mathematics', code: 'MATH101' },
      faculty: 'Dr. Smith',
      assignedDate: new Date(Date.now() - 86400000), // 1 day ago
      dueDate: new Date(Date.now() + 172800000), // 2 days from now
      maxMarks: 100,
      status: 'pending'
    },
    {
      id: '2',
      title: 'Physics Lab Report',
      description: 'Write a detailed report on the optics experiment',
      subject: { name: 'Physics', code: 'PHY101' },
      faculty: 'Prof. Johnson',
      assignedDate: new Date(Date.now() - 259200000), // 3 days ago
      dueDate: new Date(Date.now() + 86400000), // 1 day from now
      maxMarks: 50,
      status: 'pending'
    }
  ];
  
  res.json(mockAssignments);
});

// Get all assignments for a subject
router.get('/subject/:subjectId', (req, res) => {
  const mockAssignments = [
    {
      id: '1',
      title: 'Calculus Problem Set',
      dueDate: new Date('2024-01-15'),
      maxMarks: 100,
      submissions: 23,
      totalStudents: 30
    },
    {
      id: '2',
      title: 'Linear Algebra Quiz',
      dueDate: new Date('2024-01-20'),
      maxMarks: 50,
      submissions: 18,
      totalStudents: 30
    }
  ];
  
  res.json(mockAssignments);
});

// Submit assignment
router.post('/submit', (req, res) => {
  const { assignmentId, studentId, files } = req.body;
  
  console.log(`Mock: Assignment submission - Assignment: ${assignmentId}, Student: ${studentId}`);
  
  res.json({ 
    success: true, 
    message: 'Assignment submitted successfully (mock)',
    submissionId: Date.now().toString()
  });
});

// Create new assignment
router.post('/', (req, res) => {
  const assignment = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date()
  };
  
  console.log('Mock: Creating new assignment:', assignment.title);
  
  res.status(201).json(assignment);
});

module.exports = router;