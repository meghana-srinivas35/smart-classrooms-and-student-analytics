const mongoose = require('mongoose');

const performanceSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
  metrics: {
    attendanceScore: { type: Number, default: 0 },
    assignmentScore: { type: Number, default: 0 },
    participationScore: { type: Number, default: 0 },
    overallScore: { type: Number, default: 0 }
  },
  analytics: {
    strengths: [{ type: String }],
    weaknesses: [{ type: String }],
    suggestions: [{ type: String }],
    predictedGrade: { type: String },
    improvementAreas: [{ type: String }]
  },
  monthlyProgress: [{
    month: { type: String },
    score: { type: Number },
    attendance: { type: Number },
    assignments: { type: Number }
  }],
  lastUpdated: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Performance', performanceSchema);