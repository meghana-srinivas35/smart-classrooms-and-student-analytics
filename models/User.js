const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'faculty', 'admin'], default: 'student' },
  studentId: { type: String, unique: true, sparse: true },
  section: { type: String },
  semester: { type: Number },
  department: { type: String },
  subjects: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Subject' }],
  performance: {
    overallScore: { type: Number, default: 0 },
    subjectScores: [{
      subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
      score: { type: Number, default: 0 },
      attendance: { type: Number, default: 0 },
      assignments: { type: Number, default: 0 }
    }]
  },
  notifications: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Notification' }]
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);