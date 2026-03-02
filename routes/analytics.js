const express = require('express');
const router = express.Router();

// Mock analytics with AI insights
router.get('/performance/:studentId', (req, res) => {
  const mockPerformance = {
    performance: [
      {
        subject: { name: 'Mathematics', code: 'MATH101' },
        metrics: {
          attendanceScore: 85,
          assignmentScore: 78,
          participationScore: 82,
          overallScore: 81.7
        }
      },
      {
        subject: { name: 'Physics', code: 'PHY101' },
        metrics: {
          attendanceScore: 92,
          assignmentScore: 88,
          participationScore: 85,
          overallScore: 88.3
        }
      }
    ],
    aiInsights: {
      strengths: ['Strong performance in Physics', 'Consistent attendance'],
      weaknesses: ['Mathematics needs improvement'],
      suggestions: ['Focus more on Mathematics assignments', 'Attend extra tutorials'],
      predictedGrade: 'B+',
      improvementAreas: ['Problem-solving skills', 'Mathematical concepts']
    }
  };
  
  res.json(mockPerformance);
});

router.get('/subject/:subjectId', (req, res) => {
  const mockAnalytics = {
    averageScore: 76.5,
    topPerformers: [
      { name: 'Alice Johnson', score: 92 },
      { name: 'Bob Smith', score: 89 }
    ],
    needsAttention: [
      { name: 'Charlie Brown', score: 58 },
      { name: 'Diana Prince', score: 62 }
    ],
    attendanceRate: 84.2
  };
  
  res.json(mockAnalytics);
});

router.post('/update-scores', (req, res) => {
  // Mock score update
  console.log('Mock: Updating AI-based scores for all students');
  res.json({ message: 'Scores updated successfully (mock)' });
});

module.exports = router;