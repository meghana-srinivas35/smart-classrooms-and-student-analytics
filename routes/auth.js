const express = require('express');
const router = express.Router();

// Mock authentication
router.post('/register', (req, res) => {
  const { name, email, role } = req.body;
  
  const user = {
    id: Date.now().toString(),
    name,
    email,
    role: role || 'student'
  };
  
  const token = 'mock-jwt-token-' + user.id;
  
  res.status(201).json({ token, user });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  
  // Mock user validation
  const user = {
    id: '1',
    name: 'John Doe',
    email: email,
    role: 'student'
  };
  
  const token = 'mock-jwt-token-' + user.id;
  
  res.json({ token, user });
});

module.exports = router;