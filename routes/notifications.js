const express = require('express');
const router = express.Router();

// Mock notifications
router.get('/:userId', (req, res) => {
  const mockNotifications = [
    {
      id: '1',
      title: 'Class Reminder',
      message: 'Mathematics class starts in 15 minutes at Room 101',
      type: 'reminder',
      priority: 'high',
      isRead: false,
      createdAt: new Date()
    },
    {
      id: '2',
      title: 'Assignment Due',
      message: 'Physics Lab Report is due tomorrow',
      type: 'assignment',
      priority: 'medium',
      isRead: false,
      createdAt: new Date(Date.now() - 3600000)
    },
    {
      id: '3',
      title: 'Performance Update',
      message: 'Your overall score has improved to 85%',
      type: 'grade',
      priority: 'low',
      isRead: true,
      createdAt: new Date(Date.now() - 7200000)
    }
  ];
  
  res.json(mockNotifications);
});

router.post('/', (req, res) => {
  const notification = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date()
  };
  
  console.log('Mock notification created:', notification);
  res.status(201).json(notification);
});

router.post('/check-deadlines', (req, res) => {
  console.log('Mock: Checking assignment deadlines and creating notifications');
  res.json({ message: 'Deadline notifications created (mock)' });
});

router.patch('/:id/read', (req, res) => {
  console.log(`Mock: Marking notification ${req.params.id} as read`);
  res.json({ message: 'Notification marked as read (mock)' });
});

module.exports = router;